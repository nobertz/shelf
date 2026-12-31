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
  // (Dec 28: the user couldn't tell whether a highlight had been kept. Now it's kept the moment you lift your finger, in the
  // last color you used, and the bar that follows changes it, adds a note, copies it or takes it off again. There's a pen and
  // an eraser too, for drawing on the page; drawings are the normal reader's ink, so both show them)
  on:false,sel:null,tool:'hl',last:null,st:null,
  toggle(on=!this.on){
    if(on&&!in3d())return;this.on=on;this.unlast();this.drop();this.st=null;if(!on){$('#markopts').hidden=true;$('#markstrip').classList.remove('tall');}$('#reader').classList.toggle('marking',on);$('[data-r=mark]').classList.toggle('on',on);$('#markbar').hidden=!on;if(on){R.undo=[];this.pop=false;this.bar();}this.frame();updateFin();
    if(on){setChrome(true);this.ready();}
  },
  // (Dec 28, the user on v76: the tools should look more different, and drawing should come as a pen or a highlighter-style
  // marker, in three sizes. `SET.pen` = {t: 'pen' | 'marker', s: 0 to 2, pc: pen color, mc: marker color (a highlight color)})
  pen(){return Object.assign({t:'pen',s:1,pc:INK_COLORS[0],mc:'yellow'},SET.pen||{});},
  WIDTH:{pen:[.0026,.0048,.009],marker:[.015,.027,.042]},
  // (Dec 30, the user's screenshot of Apple's tools: the tools stand in a tray as little drawings of the real thing, the chosen
  // one raised; the color well, or tapping the chosen tool again, opens a small panel of sizes and colors above the tray.
  // Pen and Marker are drawing (tool 'draw', `SET.pen.t`), Highlight words is 'hl', then the eraser)
  // (Dec 30, user: the freehand pens should be clearly apart from the word highlighter. A switch on top of the strip,
  // Draw | Highlight Text: Draw is the tray of pen, marker and eraser; Highlight Text is a row of highlight colors)
  pop:false,
  kind(){return this.tool==='draw'?this.pen().t:this.tool;},
  setTool(m){
    const was=this.kind(),seg=m==='draw';
    if(m==='pen'||m==='marker'){const p=this.pen();p.t=m;SET.pen=p;saveSettings();m='draw';}
    if(m==='draw'&&!SET.tipPen){SET.tipPen=1;saveSettings();toast('Draw with one finger · two fingers move the page',{ms:2400});}
    else if(m==='hl'&&was!=='hl')toast('Drag across the words',{ms:1500});
    const k=m==='draw'?this.pen().t:m;this.pop=!seg&&k===was&&k!=='eraser'&&k!=='hl'?!this.pop:false;
    this.tool=m;this.unlast();this.drop();this.bar();
  },
  setPen(k,v){
    if(k==='c'&&this.tool==='hl'){SET.hlColor=v;saveSettings();return this.bar();}
    const p=this.pen();if(k==='c')p[p.t==='pen'?'pc':'mc']=v;else p[k]=v;SET.pen=p;saveSettings();if(k==='c')this.pop=false;this.bar();
  },
  // (v97) the notes strip: its own, not a tab of the markup switch
  noteBar(){
    const c=SET.stickyColor||'yellow',bar=$('#markbar');bar.classList.add('tray');$('#markopts').hidden=true;$('#markstrip').classList.remove('tall');
    $('#markstrip').innerHTML=`<div class="mseg"><button data-mt="draw" aria-pressed="false">${I.markup}Draw</button><button data-mt="hl" aria-pressed="false"><span class="hla">A</span>Highlight</button><button data-mt="note" class="on" aria-pressed="true">${I.sticky}Note</button></div>`;
    bar.innerHTML='<span class="trayhint">Tap the page to stick a note</span>'+Object.keys(STICKY).map(k=>`<button class="hdot${c===k?' on':''}" data-nc="${k}" style="background:${STICKY[k]}" aria-label="${k} note"></button>`).join('')+'<button class="done" data-r="markdone">Done</button>';
    this.frame();
  },
  inkColor(p=this.pen()){return p.t==='pen'?p.pc:HL_HEX[p.mc]||HL_HEX.yellow;},
  bar(){
    if(this.tool==='note')return this.noteBar();
    const p=this.pen(),k=this.kind(),hl=k==='hl',mc=HL_HEX[p.mc]||HL_HEX.yellow,cur={pen:p.pc,marker:mc}[k]||'#8e8e93';
    $('#markstrip').innerHTML=`<div class="mseg"><button data-mt="draw" class="${hl?'':'on'}" aria-pressed="${!hl}">${I.markup}Draw</button><button data-mt="hl" class="${hl?'on':''}" aria-pressed="${hl}"><span class="hla">A</span>Highlight</button><button data-mt="note" aria-pressed="false">${I.sticky}Note</button></div>`;
    const bar=$('#markbar');bar.classList.add('tray');const undo=`<button class="trayside" data-r="markundo" aria-label="Undo">${I.undo}</button>`,done='<button class="done" data-r="markdone">Done</button>';
    if(hl)bar.innerHTML=undo+HL_COLORS.map(c=>`<button class="hdot${SET.hlColor===c?' on':''}" data-mic="${c}" style="background:${HL_HEX[c]}" aria-label="${c}"></button>`).join('')+done;
    else{
      bar.innerHTML=undo+[['pen','Pen',p.pc],['marker','Marker',mc],['eraser','Eraser','']].map(([m,l,c])=>toolStick(m,c,k===m,l,`data-mt="${m}"`)).join('')+colorWell(cur,'data-r="markpop"',k==='eraser')+done;}
    const o=$('#markopts'),show=this.on&&this.pop&&!hl&&k!=='eraser';o.hidden=!show;$('#markstrip').classList.toggle('tall',show);
    if(show){
      const cs=k==='pen'?INK_COLORS.map(c=>[c,c,INK_NAMES[c]]):HL_COLORS.map(c=>[c,HL_HEX[c],c[0].toUpperCase()+c.slice(1)]),on=k==='pen'?p.pc:p.mc;
      const sz=[0,1,2].map(i=>{const d=k==='pen'?[5,9,14][i]:[9,14,20][i];return `<button class="sz${p.s===i?' on':''}" data-msz="${i}" aria-label="${['Thin','Medium','Thick'][i]}"><i style="width:${d}px;height:${d}px;background:${k==='pen'&&p.pc==='#1c1c1e'?'#e9e2d4':cur};opacity:${k==='pen'?1:.6}"></i></button>`;}).join('')+'<span class="vs"></span>';
      o.innerHTML=sz+cs.map(([key,c,l])=>`<button class="cdot${on===key?' on':''}" data-mic="${key}" style="background:${c}" aria-label="${l}"></button>`).join('');
    }
    this.frame();
  },
  // the bar has a strip of its own along the bottom, and the camera fits the page into the rest, so it never sits on the words
  frame(){
    if(!window.Fireside)return;const c=$('#reader .fside'),b=c&&c.getBoundingClientRect(),s=$('#markstrip'),z=s.getBoundingClientRect();
    Fireside.setMark(this.on,this.on?parseFloat(getComputedStyle(s).paddingTop)||0:0,this.on&&b?Math.max(0,b.bottom-z.top):0);
  },
  ready(){if(this.on&&R.doc)for(const p of [R.cur,R.cur+1,R.cur-1])if(p>=0&&p<R.num)this.words(p).catch(()=>{});},
  drop(){if(!this.sel)return;this.sel=null;R.pendingSel=null;if(!this.last){$('#selbar').hidden=true;$('#markbar').hidden=!this.on;}$('#marks').innerHTML='';updateFin();},
  // the highlight you've just made: the bar under it works on that one for a few seconds
  showLast(a){this.last=a;const b=$('#selbar');b.classList.add('last');b.querySelectorAll('[data-hc]').forEach(d=>d.classList.toggle('on',d.dataset.hc===a.color));b.hidden=false;$('#markbar').hidden=true;clearTimeout(this.lt);this.lt=setTimeout(()=>this.unlast(),5000);updateFin();},
  unlast(){clearTimeout(this.lt);if(!this.last)return;this.last=null;const b=$('#selbar');b.classList.remove('last');b.hidden=true;$('#markbar').hidden=!this.on;updateFin();},
  async recolor(c){const a=this.last;if(!a)return;a.color=c;await DB.put('annots',a);redrawMarks(a);SET.hlColor=c;saveSettings();this.showLast(a);},
  async unmark(){const a=this.last;if(!a)return;this.unlast();await delAnnot(a);redrawMarks(a);toast('Highlight removed',{ms:1400});},
  touch(kind,p,u,v){
    if(this.tool==='note'&&this.on)return;   // (placing notes: only taps count)
    if(this.tool!=='hl')return this.ink(kind,p,u,v);
    if(kind==='cancel'){this.drop();return;}
    if(kind==='start'){
      this.unlast();this.drop();const s=this.sel={p,a:this.toPage(p,u,v),rects:[],color:HL_HEX[SET.hlColor]||HL_HEX.yellow};s.b=s.a;$('#markbar').hidden=true;
      this.words(p).then(w=>{if(this.sel!==s)return;if(!w.length){this.drop();toast('This page is a picture, so there are no words to highlight',{ms:3200});return;}s.words=w;s.i=this.near(w,s.a,p);this.pick();if(s.done)this.done();}).catch(()=>this.drop());
      return;
    }
    const s=this.sel;if(!s)return;if(kind==='move'){s.b=this.toPage(p,u,v);this.pick();}if(kind==='end'){s.done=true;if(s.words)this.done();}
  },
  pick(){const s=this.sel;if(!s||!s.words)return;const j=this.near(s.words,s.b,s.p),lo=Math.min(s.i,j),hi=Math.max(s.i,j);if(s.lo===lo&&s.hi===hi)return;Object.assign(s,{lo,hi,rects:mergeRects(s.words.slice(lo,hi+1).map(({p,x,y,w,h})=>({p,x,y,w,h})),.07)});this.show();},
  done(){const s=this.sel;if(!s.rects.length){this.drop();return;}R.pendingSel={text:s.words.slice(s.lo,s.hi+1).map(w=>w.t+(w.gap?' ':'')).join('').trim(),rects:s.rects};createHighlight(SET.hlColor||'yellow',false,true);},
  // what's picked so far, laid over the page on the screen. It follows the page if you pinch or slide it with two fingers
  show(){
    if(this.raf)return;const box=$('#marks');
    const go=()=>{const s=this.sel;if(!s){this.raf=0;box.innerHTML='';return;}this.raf=requestAnimationFrame(go);let h='';
      for(const r of s.rects){const n=6,top=[],low=[];for(let k=0;k<=n;k++){top.push(this.toPaper(s.p,r.x+r.w*k/n,r.y));low.unshift(this.toPaper(s.p,r.x+r.w*k/n,r.y+r.h));}
        const q=Fireside.pageToScreen(s.p,[...top,...low]);if(q)h+=`<polygon points="${q.map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}"/>`;}
      if(h!==s.h){s.h=h;box.innerHTML=h;}box.style.fill=s.saved?s.color:'rgba(255,244,214,.3)';box.style.stroke=s.saved?'none':'#b8862e';box.style.strokeWidth='1.6';box.style.strokeOpacity=1;box.style.strokeDasharray=s.saved?'':'5 3';};
    this.raf=requestAnimationFrame(go);
  },
  // a color was chosen: leave the picked words lit until the page has been drawn again with the highlight on it
  keep(color){const s=this.sel;if(!s)return;s.color=HL_HEX[color];s.saved=true;clearTimeout(this.t);this.t=setTimeout(()=>{if(this.sel===s)this.drop();},3000);if(!this.last)$('#markbar').hidden=!this.on;},
  drawn(p){const s=this.sel;if(s&&s.saved&&s.p===p)setTimeout(()=>{if(this.sel===s)this.drop();},60);if(this.inked&&this.inked.p===p&&!this.st){const k=this.inked;setTimeout(()=>{if(this.inked===k&&!this.st){this.inked=null;$('#marks').innerHTML='';}},60);}},
  /* ---- the pen and the eraser ---- */
  ink(kind,p,u,v){
    if(kind==='cancel'){this.st=null;this.inked=null;$('#marks').innerHTML='';return;}
    const q=this.toPage(p,u,v),pt=[+q.x.toFixed(4),+q.y.toFixed(4)];
    if(this.tool==='eraser'){if(kind!=='end')this.rub(p,pt);return;}
    if(kind==='start'){this.unlast();const P=this.pen();this.st={p,a:{type:'ink',page:p,tool:P.t,color:this.inkColor(P),w:this.WIDTH[P.t][P.s],pts:[pt]}};this.inked=this.st;this.trace();return;}
    const s=this.st;if(!s)return;
    if(kind==='move'){if(p!==s.p)return;const l=s.a.pts[s.a.pts.length-1];if(Math.hypot(pt[0]-l[0],pt[1]-l[1])>.0015)s.a.pts.push(pt);return;}
    if(kind==='end'){this.st=null;addAnnot(s.a).then(a=>{R.undo.push({add:a});Fireside.refreshPages([s.p]);setTimeout(()=>{if(this.inked===s&&!this.st){this.inked=null;$('#marks').innerHTML='';}},1500);});}
  },
  // the line you're drawing, over the page on the screen, until the page has been drawn again with it on
  trace(){
    if(this.traf)return;const box=$('#marks');
    const go=()=>{const s=this.inked;if(!s){this.traf=0;return;}this.traf=requestAnimationFrame(go);const a=s.a,e=Fireside.pageToScreen(s.p,[this.toPaper(s.p,.1,.5),this.toPaper(s.p,.9,.5)]),q=Fireside.pageToScreen(s.p,a.pts.map(([x,y])=>this.toPaper(s.p,x,y)));if(!q||!e)return;
      const w=Math.max(1.5,a.w*Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1])/.8*(cropOf(s.p)||WHOLE).w);box.style.fill='none';box.style.stroke=a.color;box.style.strokeWidth=w.toFixed(1);box.style.strokeDasharray='';box.style.strokeOpacity=a.tool==='marker'?.4:1;box.style.strokeLinecap=a.tool==='marker'?'butt':'round';box.style.strokeLinejoin='round';
      box.innerHTML=q.length>1?`<polyline points="${q.map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}"/>`:`<circle cx="${q[0][0]}" cy="${q[0][1]}" r="${w/2}" style="fill:${a.color}"/>`;};
    this.traf=requestAnimationFrame(go);
  },
  rub(p,pt){
    const z=R.sizes[p],asp=z?z.h/z.w:1.45;let hit=false;
    for(const a of [...R.annots]){if(a.type!=='ink'||a.page!==p)continue;const thr=.022+a.w/2;if(a.pts.some(q=>Math.hypot(q[0]-pt[0],(q[1]-pt[1])*asp)<thr)){delAnnot(a);R.undo.push({del:a});hit=true;}}
    if(hit)Fireside.refreshPages([p]);
  },
  async undo(){
    const u=R.undo.pop();if(!u)return toast('Nothing to undo',{ms:1000});
    if(u.add){await delAnnot(u.add);Fireside.refreshPages([u.add.page]);}
    if(u.del){R.annots.push(u.del);await DB.put('annots',u.del);Fireside.refreshPages([u.del.page]);}
  },
  // a tap on the page. True if it was for a highlight
  tap(p,u,v,x,y){
    if(this.tool==='note'){if(!this.on)return false;const q=this.toPage(p,u,v);placeSticky(p,q.x,q.y);return true;}
    if(this.sel&&!this.sel.saved){this.drop();return true;}
    if(this.last){this.unlast();return true;}
    const q=this.toPage(p,u,v),a=[...R.annots].reverse().find(a=>a.type==='hl'&&a.rects.some(r=>r.p===p&&q.x>=r.x-.008&&q.x<=r.x+r.w+.008&&q.y>=r.y-.006&&q.y<=r.y+r.h+.006));
    if(!a)return false;highlightMenu(a,x,y);return true;
  },
};
