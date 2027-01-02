/* Read-aloud (user, Dec 31): headphones in the top bar. The phone's own voice reads the page, the sentence it's on is lit
   (and the word, when the voice says where it is), and the pages turn by themselves, in the normal reader and in the rooms.
   The words and where they sit come from Marks.words, so both views show the same thing. The player comes and goes with the
   reader's controls, so it never sits on the words while you read along.
   iPhone rules this keeps to: the first speak() has to happen inside the tap; speaking straight after cancel() is swallowed,
   so there's a short wait; pausing is stopping and starting the sentence again; and it can't go on with the screen locked.
   v104: two kinds of voice. The light ones (light.js, Bella and Bruno) are first choice; the phone's own are the other. speak() picks;
   everything else, the lit words, the page turning and the player, is the same for both, and for any voice added later. */
const Aloud=(()=>{
  const syn=()=>window.speechSynthesis;
  const RATES=[.8,1,1.15,1.3,1.5,1.75,2];
  // joke and robot voices that phones and Macs list beside the real ones
  const JOKE=/^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|deranged|hysterical|princess|pipe organ|agnes|bruce|vicki|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
  let on=false,playing=false,run=0,list=[],at=0,page=0,cur=null,word=-1,utt=null,raf=0,mine=0,lock=null,quietT=0,lost=0,cancelled=0,epoch=0,waiting=false,noLight=false,slowSaid=false,dry=0,prog=null,hand=0,left=null,said=new Map();const nextUp=new Map();

  /* ---------- what to say ---------- */
  const END=/[.!?…]["'”’)\]»]*$/,ABBR=/^["'“‘(\[]*(mr|mrs|ms|dr|st|prof|capt|col|gen|lieut|lt|sgt|rev|hon|messrs|mme|mlle|jr|sr|vs|etc|e\.g|i\.e|cf|no|vol|ch|p|pp|[a-z])\.$/i;
  const norm=l=>l.map(w=>w.t).join(' ').toLowerCase().replace(/[\divxlc]+/g,'').replace(/[^\p{L}]+/gu,'');
  // a page's words in lines, without what isn't part of the story: page numbers and running heads (PDFs only), and note numbers
  const lines=ws=>{const out=[];for(const w of ws){const l=out[out.length-1],k=l&&l[l.length-1];if(l&&Math.abs(w.y+w.h/2-k.y-k.h/2)<Math.max(w.h,k.h)*.55&&w.x>k.x-.01)l.push(w);else out.push([w]);}return out;};
  async function wordsOn(p){
    if(p<0||p>=R.num)return[];
    let L=lines(await Marks.words(p));
    if(!R.doc.reflow&&L.length>2){
      const near=[];for(const q of [p-2,p-1,p+1,p+2])if(q>=0&&q<R.num)try{const m=lines(await Marks.words(q));if(m.length)near.push(norm(m[0]),norm(m[m.length-1]));}catch(e){}
      const junk=l=>l[0].y<.13||l[0].y>.87?(/^[\s\divxlc.\-–—|[\]]+$/i.test(l.map(w=>w.t).join(' '))||(norm(l).length>2&&near.includes(norm(l)))):false;
      while(L.length>1&&junk(L[0]))L.shift();while(L.length>1&&junk(L[L.length-1]))L.pop();
    }
    const hs=L.flat().map(w=>w.h).sort((a,b)=>a-b),mid=hs[hs.length>>1]||0;
    return L.map(l=>{const lh=Math.max(...l.map(w=>w.h));return l.filter(w=>!(/^[\[(]?[\d*†‡]{1,3}[\])]?$/.test(w.t)&&w.h<lh*.8)).map((w,k)=>({...w,first:!k,big:lh>mid*1.22}));}).flat();
  }
  // the page as sentences: [{words, text, at: where each word starts in the text}]
  function sentences(ws){
    const out=[],ys=[],st=new Map();let s=[];for(const w of ws)if(w.first)ys.push([w.p,w.y]);
    ys.forEach(([p,y],i)=>{const b=ys[i-1];if(b&&b[0]===p&&y>b[1]){const k=Math.round((y-b[1])*400);st.set(k,(st.get(k)||0)+1);}});
    const step=[...st].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).map(x=>x[0]/400)[0]||0;let ly=null;   // (how far apart lines usually are here)
    const push=br=>{if(s.some(w=>/[\p{L}\d]/u.test(w.t))){s.brk=br;out.push(s);}s=[];};
    ws.forEach((w,i)=>{
      const b=ws[i-1];
      if(b&&w.first&&s.length&&(w.big!==b.big||step&&w.p===b.p&&w.y-ly>step*1.5&&!/^\p{Ll}/u.test(w.t)))push(true);if(w.first)ly=w.y;   // (a heading, or a gap between paragraphs)
      s.push(w);const n=ws[i+1];
      if(n&&!w.gap&&!n.first)return;
      if(END.test(w.t)&&!ABBR.test(w.t)&&(!n||!/^["'“‘(\[]*\p{Ll}/u.test(n.t)))push();
      else if(s.length>34&&/[,;:—]["'”’)]*$/.test(w.t))push();   // (a very long sentence, at a pause)
      else if(s.length>70)push();
    });
    push();return out;
  }
  const roman=s=>{const V={I:1,V:5,X:10,L:50};return[...s].reduce((n,c,i,a)=>n+(V[c]<(V[a[i+1]]||0)?-V[c]:V[c]),0);};
  function say(ws){
    let t='';const at=[];
    ws.forEach((w,i)=>{
      const b=ws[i-1];let q=w.t.replace(/[\u00ad\u2060\ufeff]/g,'');
      if(b){if(w.first&&/\p{L}[-\u00ad]$/u.test(b.t)&&/^\p{Ll}/u.test(q)&&!b.gapless)t=t.replace(/-$/,'');else if(b.gap||w.first&&!(R.doc.reflow&&!b.gap))t+=' ';}
      at.push(t.length);t+=q;
    });
    if(ws.length===1&&/^[IVXL]+\.?$/.test(t))t=String(roman(t.replace('.','')));   // (a chapter number)
    return{ws,text:t,at,p:ws[0].p,pz:ws[ws.length-1].p,brk:ws.brk};
  }
  // page p's sentences. One that runs on over the page goes with this page, and the next page starts after it
  const heads=new Map(),ahead=new Map(),forget=()=>{epoch++;heads.clear();ahead.clear();nextUp.clear();};
  async function load(p,early){
    const me=run,ep=epoch,gone=()=>early?ep!==epoch||!on:me!==run,ws=await wordsOn(p);if(gone())return null;const S=sentences(ws.slice(heads.get(p)||0)),z=S[S.length-1];
    if(z&&p+1<R.num&&!END.test(z[z.length-1].t)&&!z[z.length-1].big){
      const nx=await wordsOn(p+1);if(gone())return null;
      if(nx.length&&!nx[0].big){const f=sentences(nx)[0]||[];if(f.length&&z.length+f.length<110){z.push(...f);heads.set(p+1,nx.indexOf(f[f.length-1])+1);}}
    }
    return(who()>=0?together(S):S).map(say);
  }
  // "No." on its own comes out clipped from a light voice, so a sentence of a word or two is said along with the next one
  function together(S){const out=[];for(let i=0;i<S.length;i++){let s=S[i];while(s.length<3&&!s.brk&&S[i+1]&&!S[i+1][0].first&&S[i+1][0].p===s[0].p&&!s[0].big){const n=S[++i],j=s.concat(n);j.brk=n.brk;s=j;}out.push(s);}return out;}

  /* ---------- the voice ---------- */
  // which light voice it is (0 or 1), or -1 for the phone's own
  function who(){if(noLight||!Light.able())return-1;const v=SET.voice;return!v||v==='light:0'?0:v==='light:1'?1:-1;}
  const lang=()=>(navigator.language||'en').split('-')[0];
  function voices(all){const v=syn()?syn().getVoices():[],l=lang(),ok=v.filter(x=>!JOKE.test(x.name));const same=ok.filter(x=>x.lang.replace('_','-').split('-')[0]===l);return all||!same.length?ok:same;}
  function voice(){
    const all=syn()?syn().getVoices():[],pick=SET.voice&&all.find(v=>v.voiceURI===SET.voice);if(pick)return pick;
    const v=voices(),score=x=>(/premium/i.test(x.name+x.voiceURI)?6:0)+(/enhanced/i.test(x.name+x.voiceURI)?5:0)+(/siri/i.test(x.name+x.voiceURI)?4:0)+(x.lang.replace('_','-')===navigator.language?2:0)+(x.default?1.5:0)+(/samantha|daniel|karen|moira/i.test(x.name)?1:0);
    return v.slice().sort((a,b)=>score(b)-score(a))[0]||null;
  }
  const niceName=v=>v.name.replace(/\s*\((.*?)\)/,(m,x)=>/enhanced|premium/i.test(x)?` (${x})`:'').replace(/^(Google|Microsoft)\s+/,'');
  function hush(){Light.hush();if(waiting){waiting=false;bar();}clearTimeout(quietT);utt=null;const s=syn();if(s&&(s.speaking||s.pending)){s.cancel();cancelled=performance.now();}}
  // the tap itself has to make a sound (nearly), or an iPhone never lets the voice start
  function wake(){if(who()>=0){Light.wake();if(Light.got)return;}const s=syn();if(!s||s.speaking||s.pending)return;try{s.resume();const u=new SpeechSynthesisUtterance('.');u.volume=.01;u.rate=2;s.speak(u);}catch(e){}}
  function speak(){
    const me=++run,k=list[at];if(!k||!playing)return;
    // nothing is ever said over and over: a third start of the same sentence, without you touching anything, goes on to the next one instead
    const again=page+'|'+at+'|'+k.text,times=(said.get(again)||0)+1;said.set(again,times);if(times>2){next();return;}
    const from=left&&left.text===k.text?left.ch:0;left=null;   // (paused halfway: go on from that word)
    cur=k;word=-1;light();reveal(k,0);if(window.Stats)Stats.touch();bar();const L=who();if(L>=0){speakLight(k,me,L,from);return;}
    const go=(tries=0)=>{
      if(me!==run||!playing)return;const s=syn(),u=utt=new SpeechSynthesisUtterance(from?k.text.slice(from):k.text),v=voice();if(v){u.voice=v;u.lang=v.lang;}else u.lang=navigator.language||'en-US';
      u.rate=SET.voiceRate||1;let started=0,heard=false;
      u.onstart=()=>{started=performance.now();lost=0;};
      u.onboundary=e=>{if(me!==run||e.name&&e.name!=='word')return;heard=true;let i=k.at.length-1;while(i>0&&k.at[i]>e.charIndex+from)i--;word=i;over(k,i);if(!started)started=performance.now();};
      u.onend=()=>{if(me!==run)return;clearTimeout(quietT);next();};
      u.onerror=e=>{if(me!==run)return;clearTimeout(quietT);if(e.error==='interrupted'||e.error==='canceled'){return;}if(tries<1){setTimeout(()=>go(tries+1),250);return;}stuck(e.error);};
      s.resume();s.speak(u);
      // no word from it at all: try once more, then say so. A voice that doesn't report words still turns the page about on time
      const t0=performance.now(),len=Math.max(900,k.text.length*62/u.rate);
      let idle=0;(function watch(){if(me!==run||utt!==u)return;const now=performance.now();if(!started&&s.speaking&&!s.pending&&now-t0>400)started=now;   // (some iPhones never say that it started, or that it's done)
        if(started&&!s.speaking&&!s.pending){idle=idle||now;if(now-idle>900){next();return;}}else idle=0;
        if(!started&&now-t0>3500&&!s.speaking){if(tries<1){s.cancel();cancelled=now;setTimeout(()=>go(tries+1),260);}else stuck('silent');return;}
        if(started&&!heard&&k.pz!==k.p){const f=(now-started)/len,i=k.ws.findIndex(w=>w.p!==k.p);if(f>i/k.ws.length)over(k,i);}
        quietT=setTimeout(watch,240);})();
    };
    const w=150-(performance.now()-cancelled);w>0?setTimeout(go,w):go();
  }
  // the light voices: this sentence now, and the next few made ready while it's being said, over the page too
  function speakLight(k,me,L,from){
    const rate=SET.voiceRate||1,mine=()=>me===run&&playing,fresh=!Light.has(k.text,L,rate);if(fresh)Light.clear();
    if(!Light.got)getting(0);
    const c=Light.clip(k.text,L,rate,fresh);let n=k.text.length,i=at+1;
    // about a minute and a half is kept ready, so a phone that's warm or busy with a room has something in hand
    for(;i<list.length&&i<at+16&&n<1300;i++){n+=list[i].text.length;Light.clip(list[i].text,L,rate,fresh&&i===at+1);}
    if(i>=list.length&&n<1300&&page+1<R.num){const q=page+1,ep=epoch;if(!ahead.has(q))ahead.set(q,load(q,true).catch(()=>null));ahead.get(q).then(l=>{if(ep!==epoch||!on||!playing||who()!==L||!l)return;nextUp.set(q,l[0]);let c=n;for(const x of l.slice(0,14)){if(c>1300)break;c+=x.text.length;Light.clip(x.text,L,rate);}});}
    let waits=0;
    Light.play(c,{gap:k.brk?.5:.26,from,
      then:()=>{const x=at+1<list.length?list[at+1]:nextUp.get(page+1);return x&&Light.has(x.text,L,rate)?Light.clip(x.text,L,rate):null;},
      word:ch=>{if(!mine())return;gotIt();let i=k.at.length-1;while(i>0&&k.at[i]>ch)i--;word=i;over(k,i);},
      wait:y=>{if(!mine())return;if(y)dry++;waiting=y;bar();if(!y)gotIt();},
      end:()=>{if(!mine())return;if(!slowSaid&&Light.slow>1&&dry>1){slowSaid=true;toast('This voice is a lot for your phone',{ms:9000,action:{label:'Use Phone’s Voice',on:()=>{SET.voice='phone';saveSettings();Light.clear();if(playing){hush();run++;forget();wake();speak();}bar();}}});}next();},
      bad:why=>{if(!mine())return;console.warn('light voice:',why);gotIt();if(why==='sound'){pause();setChrome(true);toast('The sound was interrupted. Press play to carry on',{ms:3600});return;}
        const net=!Light.got;noLight=true;Light.clear();waiting=false;toast(net?'Couldn’t get the reading voices, so this is your phone’s voice for now':'That voice wouldn’t start, so this is your phone’s voice for now',{ms:4600});speak();}});
  }
  // the one download, with how far it's got
  function getting(f){if(!prog&&!f)prog=toast('Getting the voices…',{sticky:true});if(prog&&f)prog.set(f<1?`Getting the voices… ${Math.round(f*100)}%`:'Getting ready to read…');}
  function gotIt(){if(prog){prog.close();prog=null;}}
  function stuck(why){console.warn('read aloud:',why);pause();toast('The voice didn’t start. Check that your phone isn’t on silent, then press play again',{ms:4600});}
  // the voice has crossed onto the next page
  function over(k,i){const p=k.ws[i]&&k.ws[i].p;if(p!=null&&p!==R.cur&&p>k.p&&!k.turned){k.turned=true;turnTo(p);}}
  async function next(){
    if(!playing)return;if(at+1<list.length){at++;speak();return;}
    await open(page+1,1);
  }
  // go to page p (or the first one after it, in direction d, that has words) and read from sentence `from`
  async function open(p,d=1,from=0){
    const me=++run;let n=0;
    for(;p>=0&&p<R.num&&n<40;p+=d,n++){
      let l=null;try{l=ahead.has(p)&&d>0?await ahead.get(p):null;if(me!==run)return;ahead.delete(p);if(!l)l=await load(p);}catch(e){if(me!==run)return;}if(me!==run)return;
      if(l&&l.length){page=p;list=l;at=from<0?l.length-1:Math.min(from,l.length-1);if(p!==R.cur&&!(l[at].p!==R.cur&&l[at].pz===R.cur))turnTo(l[at].p);if(playing)speak();else{cur=list[at];word=-1;light();bar();}return;}
    }
    if(n>=40||p<0||(!list.length&&p>=R.num)){const none=!list.length;stop();toast(none?'These pages are pictures, so there are no words to read out':'No more words to read out here',{ms:3200});return;}
    // the end of the book
    const last=R.num-1;stop();if(R.cur!==last)turnTo(last);if(in3d()&&!R.book.finished){R.atEnd=true;R.finOff=false;updateFin();}setChrome(true);toast('The end');
  }

  /* ---------- the page ---------- */
  function turnTo(p){
    if(p===R.cur||!R.open)return;mine=performance.now();
    if(in3d()){const f=Fireside.state();
      if(f.closed||f.burning||f.soaking||f.flying||f.ashes||f.eaten||f.fetch||f.out){pause();return;}
      // the next leaf is turned by hand, so to speak; anywhere else it just goes there
      if(p===R.cur+1&&Fireside.turnPage&&(!f.side||f.side>0||p%2)&&sideAfter(p)&&Fireside.turnPage(1)){setTimeout(()=>{if(on&&R.cur!==p)Fireside.setPage(p);},1500);return;}
      Fireside.setPage(p);R.fsSync=true;goTo(p);R.fsSync=false;return;}
    goTo(p,0,!SET.vertical&&Math.abs(p-R.cur)===1);
  }
  // is p on the leaf after the one that's open? (both pages of the open one can already be seen)
  function sideAfter(p){return!Fireside.pageToScreen(p,[[.5,.5]]);}
  // keep the sentence in sight when the page is longer than the screen
  function reveal(k){
    if(in3d()||!R.pgs[k.p])return;const w=k.ws[0],pg=R.pgs[k.p],r=pg.getBoundingClientRect(),c=cropOf(k.p)||WHOLE,y=r.top+(w.y-c.y)/c.h*r.height,h=innerHeight;
    if(k.p!==R.cur&&k.pz!==R.cur)return;
    if(y>SA.top+70&&y<h*.72)return;mine=performance.now();
    if(SET.vertical)$('#scroller').scrollBy({top:y-h*.26,behavior:'smooth'});else{const s=R.slots[k.p];if(s&&s.scrollHeight>s.clientHeight+4)s.scrollBy({top:y-h*.26,left:0,behavior:'smooth'});}
  }
  const boxes=(k,p)=>mergeRects(k.ws.filter(w=>w.p===p).map(({x,y,w,h})=>({p,x,y,w,h})),.07);
  function light(){
    $$('#pages .aloud').forEach(e=>e.remove());const svg=$('#aloudmk');if(svg)svg.innerHTML='';if(!on||!cur)return;
    if(!in3d())for(const p of new Set([cur.p,cur.pz])){const pg=R.pgs[p];if(!pg)continue;const e=el('<div class="aloud"></div>');if(R.trim)placeWhole(e,p);
      e.innerHTML=boxes(cur,p).map(r=>`<i style="left:${r.x*100}%;top:${r.y*100}%;width:${r.w*100}%;height:${r.h*100}%"></i>`).join('')+`<b data-p="${p}" hidden></b>`;pg.append(e);}
    if(!raf)raf=requestAnimationFrame(follow);
  }
  // the lit sentence and word, following the page around in the rooms
  let shown='';
  function follow(){
    raf=0;if(!on||!R.open)return;
    /* twenty looks a second are enough to follow the words; every frame only while the page itself is moving */
    if(in3d()&&!Fireside.still())raf=requestAnimationFrame(follow);else raf=setTimeout(follow,playing?50:100);const k=cur;if(!k)return;const w=word>=0&&playing?k.ws[word]:null,room=in3d();
    if(!room){if(!$('#pages .aloud')&&R.pgs[k.p])light();for(const b of $$('#pages .aloud b')){const hit=w&&w.p===+b.dataset.p;b.hidden=!hit;if(hit)b.style.cssText=`left:${w.x*100-.4}%;top:${w.y*100}%;width:${w.w*100+.8}%;height:${w.h*100}%`;}if(shown){shown='';$('#aloudmk').innerHTML='';}return;}
    let h='';const poly=(p,r,c)=>{const n=6,top=[],low=[];for(let i=0;i<=n;i++){top.push(Marks.toPaper(p,r.x+r.w*i/n,r.y));low.unshift(Marks.toPaper(p,r.x+r.w*i/n,r.y+r.h));}const q=Fireside.pageToScreen(p,[...top,...low]);if(q)h+=`<polygon class="${c}" points="${q.map(z=>z[0].toFixed(1)+','+z[1].toFixed(1)).join(' ')}"/>`;};
    for(const p of new Set([k.p,k.pz]))for(const r of k.box&&k.box[p]||((k.box=k.box||{})[p]=boxes(k,p)))poly(p,r,'s');if(w){poly(w.p,w,'w');LockIn.at(w);}
    if(h!==shown){shown=h;$('#aloudmk').innerHTML=h;}
  }

  /* ---------- the player ---------- */
  let ico_=null;const ico=()=>ico_||(ico_={head:sv('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.8" y="13.4" width="4.6" height="7" rx="2" fill="currentColor"/><rect x="16.6" y="13.4" width="4.6" height="7" rx="2" fill="currentColor"/>',{s:27}),pause:sv('<rect x="6.2" y="5" width="4" height="14" rx="1.2"/><rect x="13.8" y="5" width="4" height="14" rx="1.2"/>',{fill:1,s:28}),play:sv('<path d="M7.5 4.8v14.4l11.5-7.2z"/>',{fill:1,s:28}),
    prev:sv('<path d="M18.5 5.5v13L9 12z"/><rect x="5" y="5.5" width="2.6" height="13" rx="1"/>',{fill:1,s:25}),next:sv('<path d="M5.5 5.5v13L15 12z"/><rect x="16.4" y="5.5" width="2.6" height="13" rx="1"/>',{fill:1,s:25})});   // (made when first needed: the page's own helpers load after this file)
  function bar(){
    window.Hearth&&Hearth.under(on&&playing);const b=$('#aloudbar');if(!b)return;b.hidden=!on;$('#reader').classList.toggle('aloudon',on);const h=$('[data-r=aloud]');if(h){h.classList.toggle('on',on);h.setAttribute('aria-pressed',on);}if(!on)return;
    const key=(playing?1:0)+'|'+(SET.voiceRate||1)+(playing&&waiting?'w':'')+(SET.scene?'s':'');if(b._k===key)return;b._k=key;
    b.innerHTML=`<button data-al="rate" class="art" aria-label="Speed">${(SET.voiceRate||1).toString().replace(/^0/,'')}×</button><button data-al="prev" aria-label="Back a sentence">${ico().prev}</button><button data-al="play" class="apl${playing&&waiting?' wait':''}" aria-label="${playing?'Pause':'Play'}">${playing?ico().pause:ico().play}</button><button data-al="next" aria-label="Skip a sentence">${ico().next}</button><button data-al="voice" class="avo" aria-label="Choose a voice">Voice</button>${SET.scene?`<button data-al="vol" aria-label="Background volume">${I.vol}</button>`:''}<button data-al="x" aria-label="Stop reading aloud">${I.x}</button>`;
  }
  async function awake(yes){try{if(yes&&navigator.wakeLock&&!lock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null;});if(!playing&&lock)lock.release();}else if(!yes&&lock){lock.release();lock=null;}}catch(e){lock=null;}}
  function start(){
    if(on||!R.open||!R.doc)return;if(!Light.able()&&(!syn()||!window.SpeechSynthesisUtterance)){toast('This browser can’t read aloud');return;}
    if(!SET.voiceAsked&&Light.able()&&!Light.got&&navigator.onLine!==false){offer();return;}
    noLight=false;if(who()>=0&&!Light.got&&navigator.onLine===false){noLight=true;toast('The reading voices need the internet once, to download. This is your phone’s voice',{ms:4200});}
    if(who()>=0&&Light.tries()>=2){noLight=true;toast('That voice was too much for this phone last time, so this is the phone’s own. You can try it again under Voice',{ms:5200});}
    wake();if(Marks.on)Marks.toggle(false);if(R.inkMode)toggleInk(false);if(R.searchOpen)closeSearch();
    on=playing=true;said.clear();dry=0;list=[];at=0;forget();cur=null;setChrome(true);bar();awake(true);
    let p=Math.max(0,R.cur);if(in3d()){const f=Fireside.state();if(f.closed&&Fireside._open)Fireside._open();if(!f.side){for(const q of [p-1])if(q>=0&&!sideAfter(q)&&q<p)p=q;}}   // (sitting back, both pages can be seen: from the left one)
    open(p,1,0);clearTimeout(R.hideT);R.hideT=setTimeout(()=>{if(on&&playing&&!R.panel)setChrome(false);},3200);
  }
  // the first time: the good voices are a download, so ask. (The tap on a button here is the tap the sound needs)
  async function offer(){
    const v=await ask({title:'Read with better voices?',message:`Bella and Bruno sound more like people than your phone’s own voice. They’re a ${Light.MB} MB download, once, and then they work offline.`,buttons:[{label:'Phone’s voice',value:'phone'},{label:'Download',value:'light',bold:true}]});
    SET.voiceAsked=1;if(v==='phone'){if(!SET.voice||/^light:/.test(SET.voice))SET.voice='phone';}else if(!/^light:/.test(SET.voice||''))SET.voice='light:0';saveSettings();start();
  }
  function stop(){if(!on)return;run++;on=playing=false;left=null;hush();gotIt();Light.rest();forget();cur=null;list=[];light();awake(false);bar();const b=$('#aloudbar');if(b)b._k='';shown='';}
  function pause(){if(!playing)return;run++;left=cur&&word>0&&cur.at[word]?{text:cur.text,ch:cur.at[word]}:null;playing=false;hush();gotIt();Light.rest();word=-1;awake(false);bar();}
  function play(){if(!on)return start();if(playing)return;wake();said.clear();playing=true;awake(true);bar();if(list.length&&(list[at].p===R.cur||list[at].pz===R.cur||in3d()&&!sideAfter(list[at].p)))speak();else open(R.cur,1,0);clearTimeout(R.hideT);R.hideT=setTimeout(()=>{if(on&&playing&&!R.panel)setChrome(false);},2200);}
  function skip(d){
    if(!on)return;hush();run++;left=null;wakeSoon();const n=at+d;
    if(n>=0&&n<list.length){at=n;const p=list[at].p;if(p!==R.cur)turnTo(p);if(playing)speak();else{cur=list[at];word=-1;light();reveal(cur);}}
    else if(d>0)open(page+1,1,0);else if(page>0)open(page-1,-1,-1);else{at=0;if(playing)speak();}
  }
  const wakeSoon=()=>{clearTimeout(R.hideT);if(playing)R.hideT=setTimeout(()=>{if(on&&playing&&!R.panel)setChrome(false);},3500);};
  const again=()=>{if(playing){hush();run++;speak();}};
  function click(t){
    const b=t.closest('[data-al]');if(!b)return false;const k=b.dataset.al;
    if(k==='play')playing?pause():play();else if(k==='prev')skip(-1);else if(k==='next')skip(1);else if(k==='x')stop();
    else if(k==='rate'){R.panel=true;openMenu(b,RATES.map(r=>({label:r===1?'Normal speed':r+'×',checked:(SET.voiceRate||1)===r,on:()=>{SET.voiceRate=r;saveSettings();bar();again();}})),{title:'Speed',onClose:()=>{R.panel=false;wakeSoon();}});}
    else if(k==='voice')voiceMenu(b);
    else if(k==='vol'){const c=el('<div class="volpop"><div class="d-row volrow"></div></div>');volSlider(c.firstChild);R.panel=true;openMenu(b,[],{title:'Background sounds',content:c,onClose:()=>{R.panel=false;wakeSoon();}});}   // (the voice is the phone's own volume buttons)
    return true;
  }
  function voiceMenu(b,all){
    const L=who(),now=L>=0?null:voice(),v=voices(all),place=x=>{try{const [l,r]=x.lang.replace('_','-').split('-');return all?new Intl.DisplayNames([navigator.language||'en'],{type:'language'}).of(x.lang.replace('_','-')):r&&new Intl.DisplayNames([navigator.language||'en'],{type:'region'}).of(r)||'';}catch(e){return x.lang;}};
    R.panel=true;let more=false;
    const pick=x=>()=>{SET.voice=x;SET.voiceAsked=1;noLight=false;if(/^light:/.test(x)){Light.tries(0);if(!Light.got&&navigator.onLine===false){toast('That voice needs the internet once, to download');return;}}wake();saveSettings();if(playing){forget();again();}};
    const light=!all&&Light.able()?[{header:'Natural'+(Light.got?'':` · ${Light.MB} MB, once`)},...Light.PEOPLE.map((x,i)=>({label:x.name,checked:i===L,on:pick(x.id)})),v.length&&{header:'Your phone’s own'}]:[];
    const m=openMenu(b,[...light,...v.map(x=>({label:niceName(x)+(place(x)?' · '+place(x):''),checked:!!now&&x.voiceURI===now.voiceURI,on:pick(x.voiceURI)})),!all&&voices(true).length>v.length&&'sep',!all&&voices(true).length>v.length&&{label:'Other languages…',checked:false,on:()=>{more=true;setTimeout(()=>voiceMenu(b,true),0);}}],{title:light.length?'':v.length?'Voice':'No voices found on this phone',onClose:()=>{if(!more)R.panel=false;wakeSoon();}});
    m.el.querySelector('.ck svg')?.closest('.mi')?.scrollIntoView({block:'center'});
  }
  for(const e of ['pointerdown','pointerup','pointercancel','touchend','wheel','keydown'])addEventListener(e,()=>{hand=performance.now();said.clear();},{capture:true,passive:true});
  // (scrolling down) the sentence is still on the screen
  function inSight(k){if(in3d()||!SET.vertical||!R.pgs[k.p])return false;const w=k.ws[k.ws.length-1],pg=R.pgs[w.p];if(!pg)return false;const r=pg.getBoundingClientRect(),c=cropOf(w.p)||WHOLE,y=r.top+(w.y-c.y)/c.h*r.height;return y>SA.top&&y<innerHeight-30;}
  // you turned the page yourself: carry on from there
  let moveT=0;
  function moved(){
    if(!on||!R.open)return;const k=list[at];if(k&&(R.cur===k.p||R.cur===k.pz)||performance.now()-mine<1700)return;
    // only if it really was you: a slow page turn of its own, or the page under the one being read, used to look like one and start the page over
    if(performance.now()-hand>6000||k&&inSight(k))return;
    clearTimeout(moveT);moveT=setTimeout(()=>{const k=list[at];if(!on||!R.open||k&&(R.cur===k.p||R.cur===k.pz))return;if(in3d()&&k&&!sideAfter(k.p))return;hush();run++;forget();list=[];cur=null;light();open(R.cur,1,0);},playing?650:250);
  }
  // the text was laid out again (a new size): find the same sentence
  async function relaid(){if(!on)return;const was=cur&&cur.text,pl=playing;hush();const me=++run;forget();cur=null;list=[];
    if(was)for(const p of [R.cur,R.cur+1,R.cur-1]){if(p<0||p>=R.num)continue;let l=[];try{l=await wordsOn(p).then(sentences);l=(who()>=0?together(l):l).map(say);}catch(e){}if(me!==run)return;const i=l.findIndex(x=>x.text.slice(0,40)===was.slice(0,40)||was.startsWith(x.text)&&x.text.length>20);if(i>=0){playing=pl;await open(p,1,i);return;}}
    open(R.cur,1,0);}
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(playing)pause();}});
  addEventListener('pagehide',()=>{if(on)hush();});Light.onGot(getting);
  if(syn()&&syn().addEventListener)syn().addEventListener('voiceschanged',()=>{});   // (asks for the list early: the first answer is often empty)
  if(syn())setTimeout(()=>syn().getVoices(),1500);
  return{get icon(){return ico().head;},click,moved,relaid,stop,pause,play,toggle:()=>on?stop():start(),on:()=>on,_:()=>({on,playing,at,page,list,cur,word,waiting,who:who()}),_load:load,_voices:voices};
})();
