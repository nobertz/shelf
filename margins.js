/* Trim Margins: a PDF's pages with the white space around the words cut off, so everything is bigger.
   The file is never changed: only the part of each page that's shown. Highlights and drawings are always kept in whole-page
   terms, so they stay in the right place with trimming on or off. */
const WHOLE={x:0,y:0,w:1,h:1};
// the part of page i that's shown, as fractions of the whole page (null: all of it).
// `box` is what most pages get, one for left and one for right pages; `own` is for pages that need more room, or all of it (null)
function cropOf(i){const t=R.trim;if(!t)return null;const o=t.own[i];return o!==undefined?o:t.box[i%2];}
const Margins={
  // every page the PDF hands out from here on is cut to size, for the reader, the rooms and the little pictures alike
  wrap(doc){
    const get=doc.getPage.bind(doc);
    doc.getPage=async n=>{const p=await get(n);if(doc===R.doc)this.cut(p,n-1);return p;};
    return doc;
  },
  cut(p,i){
    const info=p._pageInfo,all=p._all||(p._all=[...info.view]),c=cropOf(i);info.view=all;if(!c)return;
    const v=p.getViewport({scale:1}),a=v.convertToPdfPoint(c.x*v.width,c.y*v.height),b=v.convertToPdfPoint((c.x+c.w)*v.width,(c.y+c.h)*v.height);
    info.view=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
  },
  // where the print is on page i: [left, top, right, bottom] as fractions of the page. null: nothing on it
  async ink(doc,i){
    const p=await doc.getPage(i+1);p._pageInfo.view=p._all||p._pageInfo.view;const v1=p.getViewport({scale:1}),v=p.getViewport({scale:260/v1.width});this.cut(p,i);
    const c=document.createElement('canvas'),W=c.width=260,H=c.height=Math.max(8,Math.min(1200,Math.round(v.height))),g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,W,H);
    await p.render({canvasContext:g,viewport:v}).promise;
    const d=g.getImageData(0,0,W,H).data,lum=new Uint8Array(W*H),hist=new Uint32Array(16);c.width=c.height=0;
    for(let k=0;k<lum.length;k++){lum[k]=(d[k*4]*54+d[k*4+1]*183+d[k*4+2]*19)>>8;hist[lum[k]>>4]++;}
    // the paper is whatever shade there's most of, so a gray or yellowed scan works too
    let top=0;for(let k=1;k<16;k++)if(hist[k]>hist[top])top=k;
    // a dark or colored page is a cover or a picture, not paper: that's shown whole
    let R0=0,G0=0,B0=0,n0=0;for(let k=0;k<lum.length;k+=7)if(lum[k]>>4===top){R0+=d[k*4];G0+=d[k*4+1];B0+=d[k*4+2];n0++;}if(top<9||Math.max(R0,G0,B0)-Math.min(R0,G0,B0)>70*n0)return[0,0,1,1];
    const paper=top*16+8,cols=new Uint16Array(W),rows=new Uint16Array(H);
    for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++)if(Math.abs(lum[k]-paper)>40){cols[x]++;rows[y]++;}
    const first=(a,n)=>{for(let k=0;k<n;k++)if(a[k]>1)return k;return -1;},last=(a,n)=>{for(let k=n-1;k>=0;k--)if(a[k]>1)return k+1;return -1;};
    const x0=first(cols,W),y0=first(rows,H);return x0<0||y0<0?null:[x0/W,y0/H,last(cols,W)/W,last(rows,H)/H];
  },
  full:b=>b[2]-b[0]>.94&&b[3]-b[1]>.94,
  pad(b){const px=Math.max(.012,(b[2]-b[0])*.03),py=Math.max(.01,(b[3]-b[1])*.022),x=Math.max(0,b[0]-px),y=Math.max(0,b[1]-py);return{x,y,w:Math.min(1,b[2]+px)-x,h:Math.min(1,b[3]+py)-y};},
  // look at pages from all through the book and work out a size that suits nearly all of them
  async plan(doc,num){
    const n=Math.min(num,24),picks=[...new Set(Array.from({length:n},(_,k)=>n===1?0:Math.round(k*(num-1)/(n-1))).flatMap((p,k)=>k%2===p%2?[p]:[Math.min(num-1,p+1)]))],got=[];
    for(const i of picks){try{const b=await this.ink(doc,i);if(b)got.push([i,b]);}catch(e){}}
    const good=got.filter(([,b])=>!this.full(b)),box=[0,1].map(q=>{const l=good.filter(([i])=>i%2===q).map(x=>x[1]);if(!l.length)return null;const at=(k,f)=>{const s=l.map(b=>b[k]).sort((a,b)=>a-b);return s[Math.round((s.length-1)*f)];};return this.pad([at(0,.12),at(1,.12),at(2,.88),at(3,.88)]);});
    if(!box[0]&&!box[1])return null;box[0]=box[0]||{...box[1]};box[1]=box[1]||{...box[0]};
    // left and right pages are the same size, wherever their margins are, so the words don't change size from page to page
    const w=Math.max(box[0].w,box[1].w),y=Math.min(box[0].y,box[1].y),h=Math.max(box[0].y+box[0].h,box[1].y+box[1].h)-y;
    for(const b of box){b.x=clamp(b.x+(b.w-w)/2,0,1-w);b.w=w;b.y=y;b.h=h;}
    if(w>.95&&h>.95)return null;
    const t={box,own:{}},seen=new Set();for(const [i,b] of got){this.room(t,i,b);seen.add(i);}return{t,seen};
  },
  // a page with something outside the usual size gets as much more as it needs, so nothing is ever cut off
  room(t,i,b){
    if(this.full(b)){t.own[i]=null;return true;}
    const c=t.box[i%2],e=.004;if(b[0]>=c.x-e&&b[1]>=c.y-e&&b[2]<=c.x+c.w+e&&b[3]<=c.y+c.h+e)return false;
    const q=this.pad(b),x=Math.min(c.x,q.x),y=Math.min(c.y,q.y);t.own[i]={x,y,w:Math.max(c.x+c.w,q.x+q.w)-x,h:Math.max(c.y+c.h,q.y+q.h)-y};return true;
  },
  // checked just before a page is drawn for the first time. True if it turned out to need its own size
  async check(i){
    const t=R.trim,doc=R.doc;if(!t||R.trimSeen.has(i)||t.own[i]!==undefined)return false;R.trimSeen.add(i);
    let b=null;try{b=await this.ink(doc,i);}catch(e){}
    if(!b||doc!==R.doc||t!==R.trim||!this.room(t,i,b))return false;
    this.keep();R.sizes[i]=this.size(i);const pos=getPos();layout();drawHL(i);if(i<pos.p)goTo(pos.p,pos.f);return true;
  },
  keep(){const b=R.book,t=R.trim;clearTimeout(this.kt);this.kt=setTimeout(()=>{if(b.trim===t)saveBook(b);},900);},
  size(i){const f=R.pageSize||R.sizes[i],c=cropOf(i)||WHOLE;return{w:f.w*c.w,h:f.h*c.h};},
  // the switch in Aa
  async set(on){
    const b=R.book,doc=R.doc;if(!doc||bookFmt(b)!=='pdf')return false;
    if(on){const busy=toast('Trimming the margins…',{sticky:true});let r=null;try{r=await this.plan(doc,R.num);}finally{busy.close();}if(doc!==R.doc)return false;if(!r){toast('These pages have no margins to trim');return false;}this.redo(r.t,r.seen);b.trim=r.t;}
    else{this.redo(null,new Set());b.trim=null;}
    await saveBook(b);return on;
  },
  // show every page again at its new size, with the same line at the top of the screen
  redo(t,seen){
    const pos=getPos(),c0=cropOf(pos.p)||WHOLE,y=c0.y+clamp(pos.f,0,1)*c0.h;
    R.trim=t;R.trimSeen=seen;for(let i=0;i<R.num;i++)R.sizes[i]=this.size(i);
    for(const k of R.tasks.values())try{k.cancel();}catch(e){}for(const i of [...R.rendered])unrender(i);
    R.thumbs=new Map();R.gthumbs=new Map();R.tq=[];R.words=new Map();const c=cropOf(pos.p)||WHOLE;
    layout();goTo(pos.p,pos.f>0?clamp((y-c.y)/c.h,0,.95):0);loadSizes(R.doc);buildScrubber();updateUI();for(let i=0;i<R.num;i++)drawHL(i);
    if(in3d()){stopFireside();startFireside();}
  },
};
// the whole page's place on the screen, even when only part of it is showing
function wholeRect(i,r){const c=cropOf(i);if(!c)return r;const width=r.width/c.w,height=r.height/c.h,left=r.left-c.x*width,top=r.top-c.y*height;return{left,top,width,height,right:left+width,bottom:top+height};}
// a layer that belongs to the whole page (highlights, drawings) hangs over the edges of what's showing
function placeWhole(e,i){const c=cropOf(i);if(!c){if(e.style.left)e.style.cssText='';return;}e.style.cssText=`left:${-c.x/c.w*100}%;top:${-c.y/c.h*100}%;width:${100/c.w}%;height:${100/c.h}%;right:auto;bottom:auto`;}
const shownY=(i,y)=>{const c=cropOf(i);return c?(y-c.y)/c.h:y;};
