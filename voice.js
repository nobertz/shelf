// Cornelius's voice: real recorded babble (v78). One clip per line, in the tone that fits it, instead of a beep every few letters.
// The clips are in assets/voice/<tone>-NN.m4a. They play through Hearth's audio (scene.js), so the Scene Sounds switch silences them too.
// repair.js decides the tone (Repair's toneOf) and calls Voice.play(tone, ms); if a clip isn't ready, play() returns false and he beeps as before.
window.Voice=(()=>{
  // jittery is the user's "more nervous"; greeting, hmm, damage (found damage), surprised and neutral came in v82
  const N={calm:4,nervous:8,jittery:5,panicked:8,screaming:3,wailing:4,dazed:4,ouch:15,annoyed:9,cross:7,furious:3,presenting:1,greeting:2,hmm:3,damage:2,surprised:2,neutral:4};
  const VOL=.62,SPREAD=.09;            // loudness against the other sounds, and how far each play's pitch may wander (±4.5%)
  const bufs={},asked={},last={};let ctx=null,cur=null,next=0;
  const url=(t,i)=>`assets/voice/${t}-${String(i).padStart(2,'0')}.m4a`;
  const decode=(c,a)=>new Promise((ok,no)=>{try{const p=c.decodeAudioData(a,ok,no);p&&p.catch&&p.catch(no);}catch(e){no(e);}});
  // fetch and decode one tone's clips, once per audio context (Hearth makes a new one if iOS kills the old)
  function load(t){
    const c=window.Hearth&&Hearth.snd.ctx;if(!c||!N[t])return;
    if(ctx!==c){ctx=c;for(const k in asked)delete asked[k];for(const k in bufs)delete bufs[k];}
    if(asked[t])return;asked[t]=1;
    Promise.all(Array.from({length:N[t]},(_,i)=>fetch(url(t,i+1)).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(a=>decode(c,a)).catch(()=>null)))
      .then(l=>{if(ctx===c)bufs[t]=l.filter(Boolean);});
  }
  const warm=()=>{for(const t in N)load(t);};
  function stop(fade=.07){
    clearTimeout(next);next=0;const s=cur;cur=null;if(!s)return;
    try{const g=s.g.gain,now=ctx.currentTime;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+fade);s.src.stop(now+fade+.02);}catch(e){}
  }
  function one(t){
    const l=bufs[t];let i=Math.floor(Math.random()*l.length);if(l.length>1&&i===last[t])i=(i+1+Math.floor(Math.random()*(l.length-1)))%l.length;last[t]=i;
    const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=l[i];src.playbackRate.value=1+(Math.random()-.5)*SPREAD;
    g.gain.value=VOL;src.connect(g);g.connect(Hearth.snd.out);src.start();const s={src,g,t,dur:l[i].duration/src.playbackRate.value};cur=s;
    src.onended=()=>{if(cur===s)cur=null;};return s;
  }
  // play one clip of tone t. ms is roughly how long the line takes to type: a long line gets a second clip if the first runs out early
  function play(t,ms=0){
    if(!window.Hearth||!Hearth.snd.ok()||!N[t])return false;
    load(t);const l=bufs[t];if(!l||!l.length||ctx!==Hearth.snd.ctx)return false;
    stop(.05);const s=one(t);
    if(ms/1000>s.dur+.45&&!/^(screaming|wailing|dazed|greeting|surprised|hmm|damage)$/.test(t))next=setTimeout(()=>{next=0;if(cur===s||!cur)one(t);},s.dur*1000+120);
    return true;
  }
  // start loading a few seconds after the sound first wakes up (the first tap), so his first line has its clips ready
  if(window.Hearth&&Hearth.unlock){const u=Hearth.unlock;let soon=0;Hearth.unlock=function(){const r=u.apply(this,arguments);if(!soon)soon=setTimeout(()=>{soon=0;warm();},2500);return r;};}
  return{play,stop,warm,load,tones:Object.keys(N),count:N,ready:t=>!!(bufs[t]&&bufs[t].length&&ctx===(window.Hearth&&Hearth.snd.ctx))};
})();
