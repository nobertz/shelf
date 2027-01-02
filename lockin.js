/* Lock In (v111, the user's idea): press one button and wherever you are turns into black, quiet space with the book in the middle.
   Five minutes by default; a ring of light behind the book fills as they pass, and when they're up you stay until you decide to leave.
   No stars or points for reading here, on purpose (user). The 3D side is space.js and "Lock In" in fireside.js; this is the clock, the sound,
   the focus line, the buttons, and the way in and out.
   While it's on, SET.scene is 'space', but saveSettings keeps the place you came from, so a closed app never opens into space. */
const LockIn=(()=>{
  const TIMES=[5,10,15,25,0];
  let L=null,wake=null;   // L: {from: the room to go back to ('' = plain page), saved: SET.scene before, min, ms, last, over, run, leaving, snd}
  const sound=()=>SET.lockSound||'space',kind=()=>sound()==='noise'?'noise':'space',quiet=()=>sound()==='off';
  const icon=(s=24)=>sv('<circle cx="12" cy="12" r="4.1" fill="currentColor" stroke="none"/><path d="M15.6 6.4c3.4-1.5 5.9-1.8 6.5-.7.9 1.6-2.9 5.4-8.4 8.5S3 18.6 2.1 17c-.6-1.1.8-3.2 3.6-5.4"/>',{s,w:1.7});
  const lineIcon=()=>sv('<path d="M4 5h16M4 19h16" opacity=".4"/><path d="M4 10h16M4 14h11" stroke-width="2.6"/>',{s:25});

  /* ---------- pictures of where you were, for the room to come apart from ---------- */
  const paper=()=>({light:'#ffffff',sepia:'#f3e8cf',gray:'#c7c7c7',night:'#1a1a1a'})[SET.theme]||'#ffffff';
  function canvas(){const c=document.createElement('canvas'),k=Math.min(2,devicePixelRatio||1),f=$('#reader .fside'),h=f&&f.clientHeight||innerHeight;c.width=Math.round(innerWidth*k);c.height=Math.round(h*k);const g=c.getContext('2d');g.scale(k,k);g.w=innerWidth;g.h=h;return g;}
  // the plain page, as it looks now (or an empty one, on the way back)
  function pageShot(bare){
    const g=canvas();g.fillStyle=bare?paper():'#000';g.fillRect(0,0,g.w,g.h);if(bare)return g.canvas;
    const mul=SET.theme==='sepia'?'#efe0c2':SET.theme==='gray'?'#c6c6c6':'';
    for(const pg of R.pgs){if(!pg)continue;const r=pg.getBoundingClientRect();if(r.bottom<0||r.top>g.h||r.right<0||r.left>g.w)continue;g.fillStyle=paper();g.fillRect(r.left,r.top,r.width,r.height);
      if(SET.theme!=='night')for(const c of pg.querySelectorAll('canvas')){const q=c.getBoundingClientRect();if(c.width&&q.width)try{g.drawImage(c,q.left,q.top,q.width,q.height);}catch(e){}}
      if(mul){g.globalCompositeOperation='multiply';g.fillStyle=mul;g.fillRect(r.left,r.top,r.width,r.height);g.globalCompositeOperation='source-over';}}
    return g.canvas;
  }
  // Home's own room, without the cards
  function homeShot(){
    const g=canvas();g.fillStyle='#160e08';g.fillRect(0,0,g.w,g.h);
    try{const D=Lib3D.debug(),c=D.renderer.domElement,r=c.getBoundingClientRect();if(L3.ok&&r.width){D.renderer.render(D.scene,D.camera);g.drawImage(c,r.left,r.top,r.width,r.height);g.fillStyle='rgba(10,5,2,.28)';g.fillRect(0,0,g.w,g.h);}}catch(e){}
    return g.canvas;
  }

  /* ---------- in ---------- */
  const ready=()=>{if(window.Fireside&&Fireside.lock)return true;toast(window.__lib3dFail?'Lock In couldn’t load. Check your connection, then reopen Bad Books':'Lock In is still getting ready. Try again in a moment',{ms:3200});return false;};
  function make(from){const m=SET.lockMin??5;L={from,saved:SET.scene||'',min:m,ms:0,last:0,over:false,run:false,leaving:false,snd:window.Hearth?Hearth.snd.on:true};}
  // from the reader: the plain page, or any room
  function start(){
    if(L||!R.open||!R.doc||!ready())return;const room=in3d();
    if(R.searchOpen)closeSearch();if(Marks.on)Marks.toggle(false);if(R.inkMode)toggleInk(false);if(R.noteMode)toggleNotes(false);closeOverlays();
    make(room?SET.scene:'');go(room?null:pageShot());
  }
  // from Home: opens the book you're in the middle of, straight into space
  async function open(id){
    const b=book(id);if(!b||L||R.open||R.opening||!ready())return;if(isAshes(b)||isEaten(b)||!b.hasFile){openBook(id);return;}
    Hearth.unlock();make(SET.scene||'');const shot=L.shot=homeShot();if(!$('#scroller'))buildReaderDOM();shot.className='lkshot';$('#reader').append(shot);
    await openBook(id);if(!R.open||(L&&L.shot)){shot.remove();if(!R.open)drop();}
  }
  const waiting=()=>!!(L&&L.shot&&!L.going);
  function enter(){L.going=true;go(L.shot,true);}
  function go(cover,dark){
    Hearth.unlock();SET.scene='space';keepAwake(true);setChrome(false);$('#reader').classList.add('locking');
    try{fsInit();const ok=Fireside.lock({...roomInfo(),cover,dark,dirty:isDamaged(R.book),calm:REDUCED});if(!ok)throw new Error('lock in');}catch(e){firesideFailed(e);}
  }
  // the 3D side says how far it's got
  function stage(k){
    if(!L)return;const rd=$('#reader');
    if(k==='begin'){
      rd.classList.remove('locking');rd.classList.add('scene','space');if(L.shot){const s=L.shot;L.shot=null;s.remove();}setLoading(false);
      for(const t of R.tasks.values())try{t.cancel();}catch(e){}for(const i of [...R.rendered])unrender(i);
      Hearth.volume(SET.sceneVol??1);Hearth.start(!quiet(),kind());if(!quiet())Hearth.snd.voidIn();updateFin();
    }else if(k==='in'){L.run=true;L.last=performance.now();ring();pill();lines(true);setChrome(true);hideSoon(4500);}
    else if(k==='leaving'){if(L.from)Hearth.start(SET.sceneSound,L.from);else Hearth.snd.fireStop();}
    else if(k==='out'){const from=L.from,saved=L.saved;end();SET.scene=from||saved;
      rd.classList.remove('space');if(from)updateFin();else{SET.scene='';stopFireside();}setChrome(true);hideSoon(2500);saveSettings();}
  }
  const hideSoon=ms=>{clearTimeout(R.hideT);R.hideT=setTimeout(()=>{if(R.open&&!R.panel&&!Marks.on)setChrome(false);},ms);};

  /* ---------- out ---------- */
  function leave(){
    if(!L||L.leaving||!L.run&&!Fireside.state().transit)return;if(Marks.on)Marks.toggle(false);closeOverlays();setChrome(false);card(false);
    const dirty=isDamaged(R.book);L.leaving=true;L.run=false;pill();Fireside.line({on:false});if(!quiet())Hearth.snd.voidOut();
    Promise.resolve(Fireside.unlock(L.from,{cover:L.from?null:pageShot(true),dirty,fresh:true,calm:REDUCED})).then(ok=>{if(!ok&&L&&L.leaving)stage('out');}).catch(e=>firesideFailed(e));
  }
  function end(){const was=L;L=null;keepAwake(false);card(false);pill();const rd=$('#reader');rd&&rd.classList.remove('locking');if(was&&window.Hearth&&!was.from)Hearth.snd.on=was.snd;if(window.Fireside&&Fireside.line)Fireside.line({on:false});}
  // the book is being closed, or the room failed: no ceremony
  function drop(){if(!L)return;const s=L.saved;if(L.shot)L.shot.remove();end();SET.scene=s;$('#reader')&&$('#reader').classList.remove('space');}

  /* ---------- the clock: only time spent here counts, so it waits if you leave the app ---------- */
  const left=()=>Math.max(0,L.min*60e3-L.ms);
  const ring=flash=>{if(window.Fireside)Fireside.ring(L.min&&!L.kept?Math.min(1,L.ms/(L.min*60e3)):null,flash);};
  setInterval(()=>{
    if(!L||!L.run)return;const n=performance.now(),d=n-L.last;L.last=n;if(document.hidden)return;L.ms+=Math.min(d,1500);if(!L.min||L.over)return;
    if(left()<=0){L.over=true;ring(true);if(!quiet())Hearth.snd.chime();pill();card(true);}else{ring();pill();}
  },250);
  function setTime(m){
    if(!L)return;SET.lockMin=m;saveSettings();if(L.over||m&&L.ms>=m*60e3)L.ms=0;L.min=m;L.over=L.kept=false;card(false);ring();pill();
  }
  const label=()=>{if(!L.min)return'No timer';if(L.over)return`${L.min} minutes done`;const m=Math.ceil(left()/60e3);return left()<60e3?'Under a minute left':`${m} min left`;};
  function pill(){const b=$('#lkpill');if(!b)return;b.hidden=!L||!L.run;if(b.hidden)return;const t=label();if(b._t!==t){b._t=t;b.innerHTML=`<span>${t}</span>${I.down}`;b.setAttribute('aria-label',`${t}. Time, sound and focus line`);}}
  // time's up: a small word at the bottom, and it goes away by itself. You stay as long as you like
  let cardT=0;
  function card(on){const c=$('#lkcard');if(!c)return;clearTimeout(cardT);c.hidden=!on;$('#lkpill').classList.toggle('off',on);if(on){c.innerHTML=`<span>${L.min} minutes done</span><button class="tb" data-r="lkkeep">Keep going</button><button class="pbtn" data-r="unlock">Done</button>`;cardT=setTimeout(keep,20000);}}
  function keep(){card(false);if(L&&L.over){L.kept=true;ring();}}

  /* ---------- the focus line ---------- */
  let seen=null;
  async function lines(first){
    if(!L||!L.run||!window.Fireside)return;const on=!!SET.lockLine,b=$('[data-r=lkline]');if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);}
    if(!on){seen=null;Fireside.line({on:false});return;}const p=R.cur,doc=R.doc,key=p+'|'+(doc.key||'');if(seen===key&&!first){Fireside.line({on:true});return;}seen=key;
    let ws=[];try{ws=await Marks.words(p);}catch(e){}if(!L||!L.run||R.cur!==p||R.doc!==doc||!SET.lockLine)return;
    const r=ws.map(w=>({a:Marks.toPaper(p,0,w.y)[1],b:Marks.toPaper(p,0,w.y+w.h)[1]})).sort((x,y)=>x.a+x.b-y.a-y.b),rows=[];
    for(const w of r){const m=(w.a+w.b)/2,h=w.b-w.a,l=rows[rows.length-1];if(l&&m-l.m/l.n<Math.max(h,l.h)*.5){l.m+=m;l.n++;l.h=Math.max(l.h,h);}else rows.push({m,n:1,h});}
    const ys=rows.map(l=>l.m/l.n),gaps=ys.slice(1).map((y,i)=>y-ys[i]).sort((x,y)=>x-y),step=gaps.length?gaps[gaps.length*.4|0]:.04;
    Fireside.line({on:true,rows:ys,h:clamp(step*1.5,.018,.16),first:true});
  }
  function setLine(on){SET.lockLine=on;saveSettings();lines(true);if(on&&!SET.tipLine){SET.tipLine=1;saveSettings();toast('Slide a finger up or down to move the lines',{ms:2800});}if(on&&window.Fireside&&!Fireside.state().side)Fireside.setView(Fireside.state().page%2?-1:1);}
  // a voice is reading: the lines follow it
  function at(w){if(L&&L.run&&SET.lockLine&&w&&w.p===R.cur)Fireside.line({y:Marks.toPaper(w.p,0,w.y+w.h/2)[1]});}

  /* ---------- what you can change, behind the time ---------- */
  function setSound(k){SET.lockSound=k;saveSettings();Hearth.start(!quiet(),kind());if(!quiet())Hearth.unlock();}
  function menu(anchor){
    R.panel=true;setChrome(true);const seg=(k,o,v)=>`<div class="seg">${o.map(([x,l])=>`<button class="${v===x?'on':''}" data-${k}="${x}" aria-pressed="${v===x}">${l}</button>`).join('')}</div>`;
    const c=el(`<div class="disp lkm"><div class="d-row stack"><span>Minutes</span>${seg('lt',TIMES.map(t=>[t,t||'No timer']),L.min)}</div>
      <div class="d-row stack"><span>Sound</span>${seg('ls',[['space','Space'],['noise','White noise'],['off','Off']],sound())}</div><div class="d-row volrow"${quiet()?' hidden':''}></div>
      <div class="d-row"><span>Focus Line<small class="dsub">Lights the lines you’re on and dims the rest</small></span><button class="sw${SET.lockLine?' on':''}" data-ll aria-label="Focus line"></button></div></div>`);
    volSlider($('.volrow',c));const pick=(b,k)=>$$(`[data-${k}]`,c).forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
    c.onclick=e=>{const t=e.target.closest('[data-lt]'),s=e.target.closest('[data-ls]'),l=e.target.closest('[data-ll]');if(!L)return;
      if(t){setTime(+t.dataset.lt);pick(t,'lt');}if(s){setSound(s.dataset.ls);pick(s,'ls');$('.volrow',c).hidden=quiet();}if(l){setLine(!SET.lockLine);l.classList.toggle('on',!!SET.lockLine);}};
    openMenu(anchor,[],{content:c,onClose:()=>{R.panel=false;if(L)hideSoon(2500);}});
  }
  function click(r,b){
    if(r==='lock')start();else if(r==='unlock')leave();else if(r==='lkset')menu(b);else if(r==='lkline')setLine(!SET.lockLine);else if(r==='lkkeep')keep();else return false;return true;
  }
  // a page can take longer to read than the phone waits before it goes dark
  async function keepAwake(yes){try{if(yes&&navigator.wakeLock&&!document.hidden){if(!wake){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null;});if(!L&&wake)wake.release();}}else if(!yes&&wake){wake.release();wake=null;}}catch(e){wake=null;}}
  document.addEventListener('visibilitychange',()=>{if(L&&!document.hidden){L.last=performance.now();keepAwake(true);}});
  return{get on(){return!!L;},get whole(){return!!L&&!L.leaving;},get sounds(){return!quiet();},get home(){return L?L.saved:null;},kind,icon,lineIcon,start,open,waiting,enter,stage,leave,drop,click,at,moved:()=>{if(L&&L.run)lines();},_:()=>L,_skip:ms=>{if(L)L.ms+=ms;}};
})();
