// The Repair tab: the librarian's lines, and the order things happen in when you bring him a book.
// How he looks and moves is in src3d/src/librarian.js (through Lib3D.desk...). Uses index.html's globals.
const Repair=(()=>{
  const NAME='Mr. Quill';
  /* ---------- what's wrong with it ---------- */
  const tornN=b=>Object.keys(b.damage?.torn||{}).length;
  function kinds(b){
    const d=b.damage||{},o=[];
    if(isAshes(b))return[['ash',1]];if(isEaten(b))return[['eaten',1]];
    if(d.burn>.01)o.push(['burn',.25+.75*d.burn]);
    if(d.crinkle>.01||d.wet>.01)o.push(['soak',.2+.6*Math.max(d.crinkle||0,d.wet||0)]);
    if((d.bites||[]).length||d.chew>.01)o.push(['chew',Math.min(.95,.25+(d.bites||[]).length*.03+(d.chew||0)*.6)]);
    if(tornN(b))o.push(['torn',Math.min(.9,.15+tornN(b)*.05)]);
    if(!o.length&&d.slob>.01)o.push(['slob',.2]);
    return o.sort((a,b)=>b[1]-a[1]);
  }
  const severity=b=>Math.min(1,kinds(b).reduce((s,[,v],i)=>s+v*(i?.35:1),0));
  const pct=v=>Math.max(1,Math.round(v*100));
  function label(b){
    const d=b.damage||{},k=kinds(b).map(x=>x[0]),n=tornN(b);
    const L={ash:'Burned to ash',eaten:'Eaten by the dog',burn:`${pct(d.burn||0)}% burned`,soak:'Water damage',chew:'Chewed',torn:`${n} page${n===1?'':'s'} torn out`,slob:'Slobbery'};
    return L[k[0]]+(k.length>1?` +${k.length-1} more`:'');
  }
  /* ---------- what he says ---------- */
  const LINES={
    clean:['Nothing broken today? Suspicious. Show me your hands.','Every book in one piece. I’m choosing to be proud of you.','All quiet. I might even finish my tea.'],
    hello:['Welcome to Repairs. What did you do?','Ah. You again. Let’s see it.','Repairs desk. Please speak softly and confess clearly.','I heard you coming. The books went quiet.'],
    poke:['Do you mind?','Glasses! Mind the glasses!','This is a library, not a petting zoo.','Yes? What? What is it?'],
    look:['Let’s have a look at it, then…','Give it here. Gently. GENTLY.','Hmm. It’s lighter than it should be…','It can’t be that bad. It’s never that… bad…'],
    pile:['And where’s the book? This is just a…','What’s this you’ve spilled on my…'],
    gasp:{low:['Oh dear.','Oh, no no no.','Ah. AH.'],mid:['WHAT happened to it?!','Oh, you MONSTER!','My poor, sweet BOOK!'],high:['AAAAAAAH!','WHAT HAVE YOU DONE?!','NOOOOOOOO!'],ash:['THIS IS ASH!','WHERE IS THE REST OF IT?!'],eaten:['IT’S IN PIECES!','WHO ATE THIS?!']},
    ash:[['furious','This is a PILE. It used to have CHAPTERS!'],['plead','I can’t shelve this! I’d need a jar!'],['rant','You didn’t burn a bit of it. You burned the WHOLE THING. That takes commitment!'],['despair','Dust to dust. I just didn’t think it’d be a Tuesday sort of thing.']],
    eaten:[['furious','That’s not a book, that’s LEFTOVERS!'],['plead','He ate the ending! Now only the dog knows how it ends!'],['rant','He has a bowl! With FOOD in it!'],['despair','I’ve read books cover to cover. I’ve never met anyone who took it so literally.']],
    burn:[['rant','You had a whole fireplace full of perfectly good logs!'],['plead','Paper. Fire. They have never ONCE got along!'],['furious','It’s still WARM!'],['rant','When people say a book is hot right now, THIS IS NOT WHAT THEY MEAN!']],
    soak:[['rant','It’s a book, not a SPONGE!'],['plead','The pages have gone wavy. I could go surfing on chapter three!'],['furious','There was a puddle, there was a book, and you thought: YES!'],['despair','I squeezed it. It’s… still dripping.']],
    chew:[['plead','Are those TEETH marks? Please tell me it was the dog.'],['rant','A book is food for the MIND! The MIND!'],['furious','There’s a bite out of the corner! A whole BITE!'],['despair','He’s a good boy. He’s a very good boy. I’m still upset.']],
    torn:[['rant','They stay IN. That’s the whole idea of a book. The pages stay IN!'],['plead','{n} gone! What if one of those was the good bit?!'],['furious','You ripped them out with your HANDS? Like some kind of BEAR?!']],
    slob:[['rant','Why is it sticky?'],['despair','No. Don’t tell me. I’m going to wash my hands for an hour.']],
    more:{burn:'And it’s BURNED! On top of everything else!',soak:'And it’s SOAKED! Of course it is! Why not!',chew:'And something has been CHEWING on it!',torn:'And there are pages MISSING!'},
    again:[['furious','And it’s THIS one again! I used my GOOD glue on this!'],['rant','I fixed this one already. I remember it. It remembers YOU.']],
    many:['That’s {k} times now. This book flinches when you walk in.'],
    ok:['…Fine. Stand back.','Give it here. I’ll get the good glue.','Don’t touch anything. Don’t even look at anything.','Right. Sleeves up.'],
    work:['(hammering)','(something is being glued)','(was that a saw?)','(quiet, furious muttering)','(a very long piece of tape)','(sneezing)'],
    done:['There. Good as new. Try reading it this time.','Fixed. You may hold it. With BOTH hands.','All better. If it comes back with so much as a crease, I’ll know.','Look at that. Gorgeous. Now go, before I change my mind.','Mended. No charge. Your guilt is payment enough.'],
  };
  const used={};
  // a random line, but not one you've just heard
  function pick(k,a=LINES[k]){const u=used[k]=used[k]||[];let c=a.map((_,i)=>i).filter(i=>!u.includes(i));if(!c.length){u.length=0;c=a.map((_,i)=>i);}const i=c[Math.random()*c.length|0];u.push(i);while(u.length>a.length-1)u.shift();return a[i];}
  function script(b){
    const ks=kinds(b),s=severity(b),k=ks[0]?ks[0][0]:'slob',out=[],n=tornN(b),fill=t=>t.replace('{n}',n===1?'A page':`${n} pages`).replace('{k}',(b.fixes||0)+1);
    const want=s<.35?1:s<.7?2:3,seen=[];for(let i=0;i<want*3&&out.length<want;i++){const l=pick(k);if(seen.includes(l))continue;seen.push(l);out.push([l[0],fill(l[1])]);}
    // save the angriest for last
    out.sort((a,b)=>(a[0]==='furious')-(b[0]==='furious'));
    if(ks[1]&&LINES.more[ks[1][0]]&&out.length)out.splice(1,0,['rant',LINES.more[ks[1][0]]]);
    if((b.fixes||0)>=2)out.push(['stern',fill(LINES.many[0])]);else if(b.fixes)out.push(pick('again'));
    const g=k==='ash'||k==='eaten'?k:s<.35?'low':s<.7?'mid':'high';
    return{s,heap:k==='ash'||k==='eaten',gasp:pick('gasp-'+g,LINES.gasp[g]),rants:out};
  }

  /* ---------- the page ---------- */
  let run=0,now=null,fast=false,tapped=null,say='',saidFor='',pokeT=0;
  const D=(f,...a)=>{if(L3.ok&&Lib3D[f])return Lib3D[f](...a);};
  const sfx=(n,...a)=>{if(!SET.sceneSound||!window.Hearth)return;try{const f=Hearth.snd[n];f&&f.apply(Hearth.snd,a);}catch(e){}};
  const broken=()=>BOOKS.filter(isDamaged).sort((a,b)=>severity(b)-severity(a));
  function render(v){
    if(now&&$('#rpDlg'))return;          // he's busy: leave the scene alone
    const l=broken(),key=l.length?'hello':'clean';if(saidFor!==key||!say){say=pick(key);saidFor=key;}
    v.innerHTML=`<div class="hdr"><h1 class="big">Repair</h1></div>${L3.ok?'':'<div style="height:12vh"></div>'}<div class="rpan" id="rpPan"><div class="rnm">${NAME}</div><p class="rsay" id="rpSay">${esc(say)}</p>${l.length?`<div class="rlist">${l.map(b=>`<button class="rbk" data-fix="${b.id}"><span class="rc${isAshes(b)||isEaten(b)?' lost':''}">${isAshes(b)||isEaten(b)?(b.cover?`<img src="${b.cover}" alt="">`:`<div class="ph">${esc(b.title)}</div>`):coverImg(b)}</span><span class="rm"><b>${esc(b.title)}</b><i>${label(b)}</i></span></button>`).join('')}</div>`:'<p class="rnone">Books you burn, soak, tear or feed to the dog end up here.</p>'}</div>`;
    if(L3.ok&&!now){D('deskMood',l.length?'idle':'greet');}
  }
  // how much of the screen he has to himself
  const insets=()=>{const h=$('#view .hdr'),p=$('#rpPan')||$('#rpDlg');return[h?h.getBoundingClientRect().bottom-14:70,p?innerHeight-p.getBoundingClientRect().top+4:240];};
  function click(t){
    const f=t.closest('[data-fix]');if(f){visit(book(f.dataset.fix));return true;}
    if(t.closest('[data-rp=skip]')){fast=true;tapped&&tapped();return true;}
    if(t.closest('#rpDlg')){tapped&&tapped();return true;}
    return false;
  }
  // taps on the 3D scene
  function scene(ev){
    if(ev==='hit'){sfx('thud',.7);return;}
    if(now){tapped&&tapped();return;}
    if(ev==='poke'){D('deskMood','poked');sfx('mumble',1.35);say=pick('poke');const p=$('#rpSay');if(p)p.textContent=say;clearTimeout(pokeT);pokeT=setTimeout(()=>{if(!now)D('deskMood',broken().length?'idle':'greet');},1100);}
  }
  function leave(){if(!now)return;run++;now=null;tapped=null;D('deskTalk',false);D('deskWork',false);D('deskBook',null);D('deskMood','idle');const d=$('#rpDlg');if(d)d.remove();}

  /* ---------- a visit ---------- */
  const gone=new Error('left the desk');
  const wait=(ms,me)=>new Promise((ok,no)=>{const t0=performance.now();(function f(){if(me!==run)return no(gone);if(fast||performance.now()-t0>=ms)return ok();setTimeout(f,40);})();});
  // type a line out while he talks. A tap finishes the line, and the next tap (or a few seconds) moves on
  function speak(text,me,o={}){
    return new Promise((ok,no)=>{
      const p=$('#rpTxt'),nx=$('#rpNext');if(!p){return me!==run?no(gone):ok();}
      p.className='rtx'+(o.cls?' '+o.cls:'');nx.style.opacity=0;let i=0,done=false,tm,due=performance.now();
      const fin=()=>{clearTimeout(tm);tapped=null;D('deskTalk',false);me!==run?no(gone):ok();};
      const end=()=>{if(done)return;done=true;p.textContent=text;D('deskTalk',false);if(o.auto!=null){tm=setTimeout(fin,fast?0:o.auto);}else{nx.style.opacity=1;tm=setTimeout(fin,fast?0:1000+text.length*28);}};
      tapped=()=>{clearTimeout(tm);if(!done){end();if(fast)fin();}else fin();};
      if(fast){p.textContent=text;return fin();}
      if(!o.quiet)D('deskTalk',true);
      (function f(){if(me!==run)return no(gone);if(done)return;i=Math.min(text.length,i+(o.all?999:1));p.textContent=text.slice(0,i);const c=text[i-1];if(!o.quiet&&/[a-z]/i.test(c)&&i%3===1)sfx('mumble',o.pitch||1);if(i>=text.length)return end();
        // (by the clock, so a busy phone doesn't make him talk slowly)
        due+=/[.!?…]/.test(c)&&text[i]===' '?230:c===','?110:27;const left=due-performance.now();left>4?setTimeout(f,left):left<-400?(due=performance.now(),setTimeout(f,0)):f();})();
    });
  }
  async function heal(b){b.damage=null;b.coverDmg='';b.fixes=(b.fixes||0)+1;await saveBook(b);Stats.wreck('fixed');if(R.edge&&R.edge.id===b.id)R.edge=null;}
  async function visit(b){
    if(!b||now||!isDamaged(b))return;if(window.Hearth&&SET.sceneSound)Hearth.unlock();
    const me=++run;now=b;fast=false;const c=script(b);clearTimeout(pokeT);
    const pan=$('#rpPan');if(pan)pan.remove();
    $('#view').append(el(`<div class="rpan rdlg" id="rpDlg" role="log"><div class="rnm">${NAME}</div><button class="rskip" data-rp="skip">Skip</button><p class="rtx" id="rpTxt"></p><span class="rnx" id="rpNext" style="opacity:0">▾</span></div>`));l3Insets();
    let fixed=false;
    try{
      if(L3.ok){for(let i=0;i<100&&!Lib3D.deskReady();i++)await new Promise(r=>setTimeout(r,50));}if(me!==run)throw gone;
      // it lands on his counter
      D('deskBook',l3Books([b])[0],'drop');D('deskMood','idle');await wait(950,me);
      D('deskMove','held');D('deskMood',c.heap?'poke':'look');await wait(350,me);await speak(pick(c.heap?'pile':'look'),me,{auto:450});
      // then he sees it
      D('deskMood','shock',c.s);sfx('gasp',c.s);setTimeout(()=>{if(me===run&&!fast)D('deskMove','desk');},160);
      await wait(280+c.s*260,me);await speak(c.gasp,me,{all:true,quiet:true,auto:900+c.s*1100,cls:c.s>.6?'loud':'big'});
      for(const [m,t] of c.rants){D('deskMood',m);await speak(t,me,{pitch:m==='furious'?1.3:m==='despair'?.8:1.08,cls:m==='furious'?'mad':''});}
      D('deskMood','give');D('deskMove','held');await speak(pick('ok'),me,{pitch:.92,auto:700});
      // down he goes
      D('deskDuck');D('deskMove','down');await wait(480,me);D('deskWork',true);
      await heal(b);fixed=true;const info=l3Books([b])[0];
      for(const w of Array.from({length:c.s<.6?2:3},()=>pick('work'))){if(fast)break;const p=$('#rpTxt');p.className='rtx nar';p.textContent=w;/saw/.test(w)?sfx('saw'):/glue|tape/.test(w)?sfx('squish'):/mutter/.test(w)?[0,160,300,520,640].forEach(d=>setTimeout(()=>sfx('mumble',.8),d)):/sneez/.test(w)?sfx('sneeze'):sfx('hammer');await wait(1350,me);}
      fast=false;D('deskBook',info,'down');await wait(180,me);
      D('deskWork',false);D('deskMove','show');D('deskMood','proud');await wait(420,me);D('deskSparkle');sfx('chime');
      await speak(pick('done'),me,{pitch:1.05});
      D('deskMood','stern');D('deskMove','gone');await wait(750,me);
      now=null;tapped=null;$('#rpDlg')?.remove();D('deskBook',null);say=broken().length?'Next.':'And that’s everything. Go on. Read something.';saidFor=broken().length?'hello':'clean';window.render();toast(`“${b.title}” is back on your shelf, good as new`);
    }catch(e){
      if(e!==gone){console.error('repair',e);if(!fixed)await heal(b);leave();window.render();}
      else if(me+1<run||!now){/* he was left in the middle of it: the book stays as it was unless it had been mended */}
    }
  }
  // from anywhere else in the app: shut the book, go to his desk and hand it over
  async function bring(b){
    if(!b)return;if(R.open)await closeReader();closeOverlays();closePicker();
    SET.tab='repair';saveSettings();window.render();$('#view').scrollTop=0;setTimeout(()=>{if(SET.tab==='repair'&&!R.open)visit(book(b.id));},350);
  }
  return{render,click,scene,leave,visit,bring,insets,label,kinds,severity,script,busy:()=>!!now};
})();
