/* Highlights in the 3D rooms: drawn on the pages, and made by dragging a finger across the words with the highlighter on.
   Everything is kept exactly as the normal reader keeps it (fractions of the whole page), so both always show the same. */
const Marks={
  // from a spot on the paper to a spot on the whole page, and back. (`fit`: a page of another shape sits in the middle of the paper)
  toPage(p,u,v){const f=R.fit.get(p)||WHOLE,c=cropOf(p)||WHOLE;return{x:c.x+(u-f.x)/f.w*c.w,y:c.y+(v-f.y)/f.h*c.h};},
  toPaper(p,x,y){const f=R.fit.get(p)||WHOLE,c=cropOf(p)||WHOLE;return[f.x+(x-c.x)/c.w*f.w,f.y+(y-c.y)/c.h*f.h];},
  // this page's highlights, drawings and notes, onto the picture of it
  paint(g,p,W,H){
    const A=R.annots.filter(a=>a.type==='hl'?a.rects.some(r=>r.p===p):a.type==='ink'&&a.page===p);if(!A.length)return;
    const f=R.fit.get(p)||WHOLE,c=cropOf(p)||WHOLE,X=x=>this.toPaper(p,x,0)[0]*W,Y=y=>this.toPaper(p,0,y)[1]*H;
    g.save();g.beginPath();g.rect(f.x*W,f.y*H,f.w*W,f.h*H);g.clip();
    for(const a of A)if(a.type==='hl'){g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.62;g.fillStyle=HL_HEX[a.color]||HL_HEX.yellow;for(const r of a.rects)if(r.p===p)g.fillRect(X(r.x),Y(r.y),X(r.x+r.w)-X(r.x),Y(r.y+r.h)-Y(r.y));g.restore();}
    const w=W*f.w/c.w,h=H*f.h/c.h;g.save();g.translate(X(0),Y(0));for(const a of A)if(a.type==='ink')strokePath(g,a,w,h);g.restore();
    for(const a of A)if(a.type==='hl'&&a.note&&a.rects[0].p===p){const s=W*.045,x=(f.x+f.w)*W-s*1.15,y=Math.max(2,Y(a.rects[0].y));g.fillStyle='#ffd60a';g.beginPath();g.roundRect?g.roundRect(x,y,s,s,s*.2):g.rect(x,y,s,s);g.fill();g.fillStyle='#7a5b00';for(const k of [.3,.48,.66])g.fillRect(x+s*.22,y+s*k,s*(k>.6?.34:.56),s*.075);}
    g.restore();
  },
  // every word on a page and where it is, in reading order. `gap`: a space comes after it
  words(i){
    if(R.words.has(i))return R.words.get(i);
    const job=(async()=>{
      const doc=R.doc,page=await doc.getPage(i+1),v1=page.getViewport({scale:1}),sf=700/v1.width,vp=page.getViewport({scale:sf}),c=cropOf(i)||WHOLE;
      const host=el(`<div class="pg" style="position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;overflow:visible;width:${vp.width}px;height:${vp.height}px;--scale-factor:${sf}"><div class="textLayer" style="overflow:visible"></div></div>`),tl=host.firstChild;$('#reader').append(host);
      const out=[];
      try{
        await pdfjsLib.renderTextLayer({textContentSource:page.streamTextContent?page.streamTextContent():await page.getTextContent(),container:tl,viewport:vp,textDivs:[]}).promise;
        const o=host.getBoundingClientRect(),rg=document.createRange(),space=()=>{if(out.length)out[out.length-1].gap=true;};
        const walk=n=>{
          if(n.nodeType===3){const t=n.data;for(const m of t.matchAll(/\s+|\S+/g)){if(/^\s/.test(m[0])){space();continue;}
              rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const r=rg.getBoundingClientRect();if(r.width<1||r.height<2)continue;
              const x=c.x+(r.left-o.left)/vp.width*c.w,y=c.y+(r.top-o.top)/vp.height*c.h,w=r.width/vp.width*c.w,h=r.height/vp.height*c.h,l=out[out.length-1];
              if(l&&!l.gap&&(Math.abs(l.y-y)>h*.5?!doc.reflow:x-(l.x+l.w)>h*.2*vp.height/vp.width))l.gap=true;
              if(x+w>c.x&&x<c.x+c.w&&y+h>c.y&&y<c.y+c.h)out.push({t:m[0],p:i,x,y,w,h,gap:false});}}
          else if(n.nodeName==='BR')space();else for(const k of n.childNodes)walk(k);
        };walk(tl);
      }finally{host.remove();}
      return out;
    })();
    R.words.set(i,job);job.catch(()=>R.words.delete(i));return job;
  },
  // the word nearest a spot: the right line matters more than the right column
  near(w,a,p){const s=R.sizes[p],asp=s?s.h/s.w:1.45;let k=0,best=1e9;w.forEach((q,i)=>{const dx=Math.max(q.x-a.x,0,a.x-q.x-q.w),dy=Math.max(q.y-a.y,0,a.y-q.y-q.h)*asp*4,d=dx*dx+dy*dy;if(d<best){best=d;k=i;}});return k;},
  /* ---- the highlighter ---- */
  on:false,sel:null,
  toggle(on=!this.on){
    if(on&&!in3d())return;this.on=on;this.drop();$('#reader').classList.toggle('marking',on);$('[data-r=mark]').classList.toggle('on',on);$('#markbar').hidden=!on;this.frame();updateFin();
    if(on){setChrome(true);this.ready();}
  },
  // the bar has a strip of its own along the bottom, and the camera fits the page into the rest, so it never sits on the words
  frame(){
    if(!window.Fireside)return;const c=$('#reader .fside'),b=c&&c.getBoundingClientRect(),s=$('#markstrip'),z=s.getBoundingClientRect();
    Fireside.setMark(this.on,this.on?parseFloat(getComputedStyle(s).paddingTop)||0:0,this.on&&b?Math.max(0,b.bottom-z.top):0);
  },
  ready(){if(this.on&&R.doc)for(const p of [R.cur,R.cur+1,R.cur-1])if(p>=0&&p<R.num)this.words(p).catch(()=>{});},
  drop(){if(!this.sel)return;this.sel=null;R.pendingSel=null;$('#selbar').hidden=true;$('#markbar').hidden=!this.on;$('#marks').innerHTML='';updateFin();},
  touch(kind,p,u,v){
    if(kind==='cancel'){this.drop();return;}
    if(kind==='start'){
      this.drop();const s=this.sel={p,a:this.toPage(p,u,v),rects:[],color:HL_HEX[SET.hlColor]||HL_HEX.yellow};s.b=s.a;$('#markbar').hidden=true;
      this.words(p).then(w=>{if(this.sel!==s)return;if(!w.length){this.drop();toast('This page is a picture, so there are no words to highlight',{ms:3200});return;}s.words=w;s.i=this.near(w,s.a,p);this.pick();if(s.done)this.done();}).catch(()=>this.drop());
      return;
    }
    const s=this.sel;if(!s)return;if(kind==='move'){s.b=this.toPage(p,u,v);this.pick();}if(kind==='end'){s.done=true;if(s.words)this.done();}
  },
  pick(){const s=this.sel;if(!s||!s.words)return;const j=this.near(s.words,s.b,s.p),lo=Math.min(s.i,j),hi=Math.max(s.i,j);if(s.lo===lo&&s.hi===hi)return;Object.assign(s,{lo,hi,rects:mergeRects(s.words.slice(lo,hi+1).map(({p,x,y,w,h})=>({p,x,y,w,h})),.07)});this.show();},
  done(){const s=this.sel;R.pendingSel={text:s.words.slice(s.lo,s.hi+1).map(w=>w.t+(w.gap?' ':'')).join('').trim(),rects:s.rects};$('#selbar').hidden=false;updateFin();},
  // what's picked so far, laid over the page on the screen. It follows the page if you pinch or slide it with two fingers
  show(){
    if(this.raf)return;const box=$('#marks');
    const go=()=>{const s=this.sel;if(!s){this.raf=0;box.innerHTML='';return;}this.raf=requestAnimationFrame(go);let h='';
      for(const r of s.rects){const n=6,top=[],low=[];for(let k=0;k<=n;k++){top.push(this.toPaper(s.p,r.x+r.w*k/n,r.y));low.unshift(this.toPaper(s.p,r.x+r.w*k/n,r.y+r.h));}
        const q=Fireside.pageToScreen(s.p,[...top,...low]);if(q)h+=`<polygon points="${q.map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}"/>`;}
      if(h!==s.h){s.h=h;box.innerHTML=h;}box.style.fill=s.color;};
    this.raf=requestAnimationFrame(go);
  },
  // a color was chosen: leave the picked words lit until the page has been drawn again with the highlight on it
  keep(color){const s=this.sel;if(!s)return;s.color=HL_HEX[color];s.saved=true;clearTimeout(this.t);this.t=setTimeout(()=>{if(this.sel===s)this.drop();},3000);$('#markbar').hidden=!this.on;},
  drawn(p){const s=this.sel;if(s&&s.saved&&s.p===p)setTimeout(()=>{if(this.sel===s)this.drop();},60);},
  // a tap on the page. True if it was for a highlight
  tap(p,u,v,x,y){
    if(this.sel&&!this.sel.saved){this.drop();return true;}
    const q=this.toPage(p,u,v),a=[...R.annots].reverse().find(a=>a.type==='hl'&&a.rects.some(r=>r.p===p&&q.x>=r.x-.008&&q.x<=r.x+r.w+.008&&q.y>=r.y-.006&&q.y<=r.y+r.h+.006));
    if(!a)return false;highlightMenu(a,x,y);return true;
  },
};
