/* The light reading voices, Bella and Bruno (user's picks from the listening page, Dec 31: "they sound more natural").
   They run on the phone itself: voice/worker.js turns a sentence into sound away from the page, and this plays it and says which
   word it's on. About 32 MB comes down once, the first time, into a cache of its own (sw.js leaves that alone), then it works offline.
   Aloud (aloud.js) does the rest. The phone's own voices are still there, and an App Store version can add Apple's better ones beside them. */
const Light=(()=>{
  const PEOPLE=[{id:'light:0',name:'Bella'},{id:'light:1',name:'Bruno'}],KEEP='bad-books-voices-1',MB=32;
  let w=null,seq=0,ready=null,stuck=false,behind=false,ctx=null,out=null,cur=null,got=false,sleepT=0,ends={},slow=[];const clips=new Map();
  const able=()=>!!(window.Worker&&window.WebAssembly&&window.DecompressionStream&&window.caches&&(window.AudioContext||window.webkitAudioContext));
  const look=()=>able()?caches.has(KEEP).then(y=>y?caches.open(KEEP).then(c=>c.keys()).then(k=>{got=k.length>=4;}):0).catch(()=>{}):Promise.resolve();
  // two tries in a row that never got as far as speaking: the phone ran out of room and closed the app. Don't do that to them again
  const tries=n=>{try{if(n===undefined)return+localStorage.getItem('lightTry')||0;n?localStorage.setItem('lightTry',n):localStorage.removeItem('lightTry');}catch(e){}return 0;};

  function worker(){
    clearTimeout(sleepT);if(w)return w;if(got)tries(tries()+1);
    w=new Worker('voice/worker.js?v=1',{type:'module'});
    w.onmessage=({data:m})=>{
      if(m.t==='got'){if(!got&&ends.got)ends.got(m.f);if(m.f>=1&&!got){got=true;tries(tries()+1);}return;}
      if(m.t==='bad'){if(m.id)for(const[k,c]of clips)if(c.id===m.id){c.bad=m.why;clips.delete(k);}return;}
      if(m.t!=='part')return;tries(0);
      for(const c of clips.values())if(c.id===m.id){c.parts.push(m);if(m.last)c.done=true;const s=m.pcm.length/24000;if(s>1){slow.push(m.took/s);if(slow.length>5)slow.shift();}break;}
    };
    w.onerror=e=>{const why=e.message||'worker';e.preventDefault&&e.preventDefault();for(const c of clips.values())if(!c.done)c.bad=why;clips.clear();try{w.terminate();}catch(x){}w=null;};
    return w;
  }
  const key=(t,who,rate)=>who+'|'+rate+'|'+t;
  const has=(t,who,rate)=>clips.has(key(t,who,rate));
  // a sentence as sound: made now if it's new, kept for a while if not
  function clip(text,who,rate,quick){
    const k=key(text,who,rate);let c=clips.get(k);if(c){clips.delete(k);clips.set(k,c);return c;}
    c={id:++seq,parts:[],done:false,bad:null};clips.set(k,c);worker().postMessage({t:'say',id:c.id,text,who,speed:rate,quick:!!quick});
    for(const[q,x]of clips){if(clips.size<=48)break;if(x.done&&!(cur&&cur.c===x))clips.delete(q);}
    return c;
  }
  // forget what was lined up and isn't made yet
  function clear(){behind=false;if(w)w.postMessage({t:'drop',id:seq+1});for(const[k,c]of clips)if(!c.done)clips.delete(k);}

  // has to be called from inside a tap, or an iPhone keeps it silent. "playback" is what keeps the silent switch from muting a book
  function wake(){
    try{
      clearTimeout(offT);
      if(navigator.audioSession)navigator.audioSession.type='playback';
      if(ctx&&stuck){try{ctx.close();}catch(e){}ctx=null;stuck=false;}   // (its clock stopped: start a fresh one)
      if(!ctx||ctx.state==='closed'){ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.connect(ctx.destination);}
      if(ctx.state!=='running')ctx.resume();const s=ctx.createBufferSource();s.buffer=ctx.createBuffer(1,1,24000);s.connect(ctx.destination);s.start();
    }catch(e){}
  }
  function end(p){if(!p)return;clearInterval(p.iv);if(p.pre)end(p.pre);p.pre=null;try{const t=ctx.currentTime;p.g.gain.cancelScheduledValues(t);p.g.gain.setValueAtTime(1,t);p.g.gain.linearRampToValueAtTime(0,t+.03);for(const s of p.src)s.stop(t+.04);}catch(e){}}
  function hush(){const p=cur,r=ready;cur=ready=null;end(p);end(r);}
  // done for now: give the phone its sound settings back, and after a minute the memory too
  // (v110) the words fade first and the sound sleeps after: cut short while the app was being left, it could hang as a whine. And the phone's
  // sound settings aren't touched on the way out, only once you're back
  let offT=0;
  function off(){clearTimeout(offT);offT=setTimeout(()=>{try{if(ctx&&ctx.state==='running')ctx.suspend();if(navigator.audioSession&&!document.hidden)navigator.audioSession.type='auto';}catch(e){}},90);}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!cur&&ctx&&ctx.state!=='running')off();});
  function rest(){hush();clear();off();clearTimeout(sleepT);sleepT=setTimeout(function nap(){if(w&&!got){sleepT=setTimeout(nap,60000);return;}if(w){w.terminate();w=null;clips.clear();if(tries())tries(0);}},60000);}   // (a download that's under way is let finish)
  /* say a clip. on: {word(char), end(), wait(yes), bad(why), gap, then(), from}
     (v108, user: it paused between sections, and once read one over and over.) Sentences are lined up on the sound's own clock now:
     `then` gives the next clip, which is booked to start exactly when this one's pause is over, so a busy phone can't leave a hole
     between them. `from` starts at a word, so Play goes on from where you paused instead of saying the sentence again. */
  function begin(c,on,from){const p={c,on,n:0,t:0,at:0,from:from||0,marks:[],m:-1,src:[],waiting:false,off:0,since:performance.now(),g:ctx.createGain()};p.g.connect(out);return p;}
  function feed(p){
    while(p.n<p.c.parts.length){const q=p.c.parts[p.n++];if(!q.pcm.length)continue;let cut=0;
      if(p.from){const k=q.at.find(x=>x[0]>=p.from);if(!k)continue;cut=Math.max(0,k[1]-.03);p.from=0;}
      const b=ctx.createBuffer(1,q.pcm.length,24000);b.getChannelData(0).set(q.pcm);const s=ctx.createBufferSource(),at=Math.max(ctx.currentTime+.025,p.t||p.at);s.buffer=b;s.connect(p.g);s.start(at,cut);p.src.push(s);
      for(const[ch,t]of q.at)if(t>=cut-.01)p.marks.push([at+t-cut,ch]);p.t=at+b.duration-cut;}
  }
  function play(c,on){
    let p;if(ready&&ready.c===c&&!on.from){p=cur=ready;ready=null;p.on=on;}else{hush();p=cur=begin(c,on,on.from);}
    let was=-1,still=performance.now();
    const tick=()=>{
      if(cur!==p)return;const on=p.on,T=performance.now(),now=ctx.currentTime;if(c.bad){hush();on.bad(c.bad);return;}
      // the phone took the sound away for a moment (a call, a notification, another app). What's lined up keeps its place, so ask for it back and carry on
      if(ctx.state!=='running'){if(!p.off){p.off=T;on.wait(true);p.waiting=true;}if(T-(p.asked||0)>500){p.asked=T;try{ctx.resume().catch(()=>{});}catch(e){}}if(T-p.off>9000){hush();on.bad('sound');}still=T;return;}
      if(p.off){p.off=0;p.waiting=false;on.wait(false);}
      if(now!==was){was=now;still=T;}else if(T-still>2500&&!document.hidden){stuck=true;hush();on.bad('sound');return;}   // (it says it's running, but its clock has stopped)
      // once it has fallen behind, wait for a good stretch before starting again: one pause now and then is better than one in every sentence
      if(behind&&!p.t){const n=on.then&&on.then();if((!c.done||n&&!n.done)&&T-p.since<14000){if(!p.waiting){p.waiting=true;on.wait(true);}return;}behind=false;}
      feed(p);
      const heard=now-Math.min(.3,ctx.outputLatency||ctx.baseLatency||0);let i=p.m;while(i+1<p.marks.length&&p.marks[i+1][0]<=heard+.03)i++;if(i!==p.m){p.m=i;on.word(p.marks[i][1]);if(cur!==p)return;}
      const dry=!c.done&&now>=p.t-.01;if(dry!==p.waiting){p.waiting=dry;if(dry&&p.t)behind=true;on.wait(dry);}
      if(!c.done||p.n<c.parts.length)return;const over=p.t+(on.gap||.24);
      if(!p.pre&&on.then){const n=on.then();if(n&&n!==c&&!n.bad&&n.parts.length){p.pre=begin(n,{});p.pre.at=over;}}if(p.pre)feed(p.pre);
      if(now>=over-(p.pre?.03:0)){clearInterval(p.iv);cur=null;const r=ready=p.pre||null;p.pre=null;if(r)setTimeout(()=>{if(ready===r){ready=null;end(r);}},500);on.end();}
    };
    p.iv=setInterval(tick,40);tick();
  }
  setTimeout(look,1200);
  return{PEOPLE,MB,able,look,get got(){return got;},/* still making speech */get working(){if(w)for(const c of clips.values())if(!c.done&&!c.bad)return true;return false;},get slow(){return slow.length>=4&&slow.reduce((a,b)=>a+b,0)/slow.length;},tries,has,clip,clear,wake,hush,rest,play,onGot:f=>{ends.got=f;},_:()=>({ctx,cur,clips,w,slow})};
})();
