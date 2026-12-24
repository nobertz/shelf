// The Repair tab: the librarian's lines, and the order things happen in when you bring him a book.
// How he looks and moves is in src3d/src/librarian.js (through Lib3D.desk...). Uses index.html's globals.
const Repair=(()=>{
  const NAME='Cornelius';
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
  // FIND: what he discovers as he goes through a book: [how he holds it, the face he pulls, what he says]. The holds and faces are in librarian.js.
  const FIND={
    burn:[['held','grimace','Is it… is it meant to be this CRUNCHY?'],['open','scream','The pages! They’re TOAST! Actual TOAST!'],['side','swoon','I can still smell the smoke. I need to sit down. I don’t have a chair.'],['desk','hide','Is it still on fire? Just tell me if it’s still on fire.'],['sniff','puffed','(He is refusing to breathe it in.)'],['back','wobble','It’s black. It’s black back here TOO.'],['held','nails','Who burns a book? Who? Is it you? It’s you, isn’t it.']],
    soak:[['shake','wail','It’s DRIPPING! Books aren’t supposed to DRIP!'],['side','wobble','It’s gone all… puffy. Why is it PUFFY?'],['sniff','puffed','(It smells like pond.)'],['open','nails','I turned a page and it SQUELCHED at me.'],['held','peek','I can’t look. I’m looking. Oh, I wish I hadn’t looked.'],['back','grimace','That’s fine. That’s only a tide line. On a BOOK.']],
    chew:[['side','nails','Those are TEETH marks. Something BIT it.'],['desk','hide','The thing that bit it. Is it here? Is it in the ROOM?'],['back','scream','It goes all the way THROUGH!'],['sniff','puffed','(It is still warm. And damp.)'],['held','wobble','There’s a corner missing. Corners are my FAVOURITE part!'],['open','peek','Somebody ate page twelve. Somebody ATE it.']],
    torn:[['open','scream','Where are the PAGES?!'],['shake','wail','{n}! Just… GONE!'],['side','wobble','What if one of them was the GOOD bit?'],['open','swoon','There’s only the edges left. The little ragged edges…'],['held','nails','It’s lighter. Why is it lighter? Why is it LIGHTER?']],
    slob:[['sniff','puffed','(He has touched it. He regrets it.)'],['held','grimace','It’s… moist.'],['side','wobble','It’s stuck to my hand. Why is it stuck to my HAND?']],
    ash:[['desk','grimace','That’s… that’s not a book. That’s a SPRINKLE.'],['desk','wail','It had a COVER! It had a little RIBBON!'],['desk','nails','Nobody sneeze. Nobody SNEEZE.'],['desk','swoon','I think I breathed some in. I think I breathed in chapter one.'],['desk','peek','Is that a bit of spine? Oh no. Oh, that IS a bit of spine.'],['desk','hide','What did it ever do to YOU?']],
    eaten:[['desk','scream','It’s in PIECES! It’s in tiny little PIECES!'],['desk','wail','He ate the ENDING! Now only the dog knows how it ends!'],['desk','nails','How big is this dog? Roughly? Does he know where I work?'],['desk','swoon','There’s spit on it. There’s spit on ALL of it.'],['desk','wobble','Maybe if I just… push the bits together…']],
  };
  const LINES={
    clean:['Nothing’s broken? Nothing at all? …What aren’t you telling me?','No damage today. Good. Great. I’m only sweating because it’s warm.','Oh! It’s you. You didn’t bring one. Oh, thank goodness.'],
    hello:['Oh no. You’ve got that look. Which one is it?','Hi! Hello. Please say you only came to chat.','Is it bad? It’s bad. Don’t tell me. No, tell me.','Just… put it down gently. Everything’s fine. I’m fine.'],
    poke:['AH! Don’t DO that!','Please don’t tap me. I bruise.','Was that a noise? Did you hear a noise?','I nearly dropped my glasses!'],
    first:['Okay. Okay okay okay. Let’s have a little look…','It’s probably just a scuff. It’s a scuff. Please be a scuff.','Deep breaths. How bad can it be…'],
    pile:['Oh, you’ve spilled something. Where’s the… book…','And the book is… under this?'],
    next:['And what’s this…','Oh no, there’s more.','Wait. Turn it round.','Don’t look inside. I’m looking inside.','What’s that bit?'],
    top:{low:['It’s RUINED! …It’s a bit ruined.','I can’t cope with this!','THERE’S A MARK ON IT!'],mid:['WHAT DID YOU DO?!','OH NO OH NO OH NO!','MY HEART! MY POOR HEART!'],high:['AAAAAAAAAH!','NOOOOOOOOO!','WHYYYYYYYY?!'],ash:['IT’S DUST!','IT’S ALL GONE!'],eaten:['HE ATE A WHOLE BOOK!','NOT THE DOG!']},
    wake:['…I’m fine. I’m up. Is it still there? …It’s still there.','…I had a lovely dream. All the books had covers.','…Sorry. I do that.'],
    again:['And it’s the SAME ONE! We only just got it better!','I know this book. We’ve MET. I told it that it was safe now!'],
    many:['That’s {k} times. {k}! It shakes when it hears you coming. So do I.'],
    calm:['In through the nose… out through the… okay. Okay. I can fix this.','Happy thoughts. Dust jackets. Bookmarks. Okay. Give it here.','I’m calm. I’m calm. Where’s my glue? WHERE’S MY GLUE? I’m calm.'],
    work:['(nervous hammering)','(something is being glued)','(was that a saw?)','(whispering “it’s okay, it’s okay”)','(a very long piece of tape)','(sneezing)','(hammering, then “ow”)'],
    done:['There! It’s okay. It’s okay! We’re all okay. Aren’t we?','All better! Please, please be nice to it.','I fixed it! My hands are still shaking, but I fixed it!','Good as new. I need a lie-down.'],
    bonk:['OW! That was my HEAD!','You threw that. At ME. A LIBRARIAN.','My glasses! Are my glasses okay?!','I felt that in my cardigan!'],
    bell:['Coming! I mean… I’m already here.','Yes! Hello! What broke?','You rang. Oh no. Why did you ring?'],
    fine:['This one’s… fine? There’s nothing wrong with it. Is this a trick?','Not a scratch! Can I just hold it for a while?','It’s perfect. Take it away before something happens to it.'],
    bye:['You’ll be careful? Promise? …You didn’t promise.','Okay! Bye! See you never! I mean soon! I mean never.','No fire. No water. No dog. Say it with me.'],
  };
  const used={};
  // a random line, but not one you've just heard
  function pick(k,a=LINES[k]){const u=used[k]=used[k]||[];let c=a.map((_,i)=>i).filter(i=>!u.includes(i));if(!c.length){u.length=0;c=a.map((_,i)=>i);}const i=c[Math.random()*c.length|0];u.push(i);while(u.length>a.length-1)u.shift();return a[i];}
  // what he'll find in this book, a different face each time, and how badly he takes it
  function script(b){
    const ks=kinds(b),s=severity(b),k=ks[0]?ks[0][0]:'slob',n=tornN(b),fill=t=>t.replace('{n}',n===1?'A page':`${n} pages`).replace(/\{k\}/g,(b.fixes||0)+1);
    const want=s<.35?2:s<.7?3:4,faces=new Set(),finds=[];
    for(let i=0;i<30&&finds.length<want;i++){const kind=(ks[i%Math.max(1,ks.length)]||['slob'])[0],f=pick('find-'+kind,FIND[kind]);if(faces.has(f[1])||finds.some(x=>x[2]===f[2]))continue;faces.add(f[1]);finds.push([f[0],f[1],fill(f[2])]);}
    const g=k==='ash'||k==='eaten'?k:s<.35?'low':s<.7?'mid':'high';
    return{s,heap:k==='ash'||k==='eaten',finds,top:pick('top-'+g,LINES.top[g]),faint:s>=.85,again:(b.fixes||0)>=2?fill(LINES.many[0]):b.fixes?pick('again'):''};
  }

  /* ---------- the page ---------- */
  let run=0,now=null,fast=false,tapped=null,say='',saidFor='',pokeT=0,bonkT=-1e5;
  const D=(f,...a)=>{if(L3.ok&&Lib3D[f])return Lib3D[f](...a);};
  const sfx=(n,...a)=>{if(!SET.sceneSound||!window.Hearth)return;try{const f=Hearth.snd[n];f&&f.apply(Hearth.snd,a);}catch(e){}};
  const broken=()=>BOOKS.filter(isDamaged).sort((a,b)=>severity(b)-severity(a));
  function render(v){
    if(now&&$('#rpDlg'))return;          // he's busy: leave the scene alone
    const l=broken(),key=l.length?'hello':'clean';if(saidFor!==key||!say){say=pick(key);saidFor=key;}
    v.innerHTML=`<div class="hdr"><h1 class="big">Desk</h1></div>${L3.ok?'':'<div style="height:12vh"></div>'}<div class="rpan" id="rpPan"><div class="rnm">${NAME}</div><p class="rsay" id="rpSay">${esc(say)}</p>${l.length?`<div class="rlist">${l.map(b=>`<button class="rbk" data-fix="${b.id}"><span class="rc${isAshes(b)||isEaten(b)?' lost':''}">${isAshes(b)||isEaten(b)?(b.cover?`<img src="${b.cover}" alt="">`:`<div class="ph">${esc(b.title)}</div>`):coverImg(b)}</span><span class="rm"><b>${esc(b.title)}</b><i>${label(b)}</i></span></button>`).join('')}</div>`:'<p class="rnone">Books you burn, soak, tear or feed to the dog end up here.</p>'}</div>`;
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
    // something was thrown at him, or somebody rang his bell
    if(ev==='bonk'||ev==='bell'){if(ev==='bonk'){sfx('eek',.7);bonkT=performance.now();}if(now)return;react(ev,ev==='bonk'?'poked':'greet');return;}
    if(now){tapped&&tapped();return;}
    if(ev==='poke'){D('deskMood','poked');sfx('mumble',1.35);say=pick('poke');const p=$('#rpSay');if(p)p.textContent=say;clearTimeout(pokeT);pokeT=setTimeout(()=>{if(!now)D('deskMood',broken().length?'idle':'greet');},1100);}
  }
  function react(key,mood){D('deskMood',mood);sfx('mumble',1.3);say=pick(key);const p=$('#rpSay');if(p)p.textContent=say;clearTimeout(pokeT);pokeT=setTimeout(()=>{if(!now)D('deskMood',broken().length?'idle':'greet');},1500);}
  // a book was put down on his counter. If it's hurt he gets to work on it; false means ask again in a moment
  function give(b){
    if(!b||SET.tab!=='repair')return true;if(now)return false;if(!isDamaged(b)){if(performance.now()-bonkT>6000)react('fine','peer');return true;}   // (not when you've just hit him with it)
    visit(b,true);return true;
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
      const end=()=>{if(done)return;done=true;p.textContent=text;D('deskTalk',false);if(o.auto!=null){tm=setTimeout(fin,fast?0:o.auto);}else{nx.style.opacity=1;tm=setTimeout(fin,fast?0:850+text.length*26);}};
      tapped=()=>{clearTimeout(tm);if(!done){end();if(fast)fin();}else fin();};
      if(fast){p.textContent=text;return fin();}
      if(!o.quiet)D('deskTalk',true);
      (function f(){if(me!==run)return no(gone);if(done)return;i=Math.min(text.length,i+(o.all?999:1));p.textContent=text.slice(0,i);const c=text[i-1];if(!o.quiet&&/[a-z]/i.test(c)&&i%3===1)sfx('mumble',o.pitch||1);if(i>=text.length)return end();
        // (by the clock, so a busy phone doesn't make him talk slowly)
        due+=/[.!?…]/.test(c)&&text[i]===' '?230:c===','?110:27;const left=due-performance.now();left>4?setTimeout(f,left):left<-400?(due=performance.now(),setTimeout(f,0)):f();})();
    });
  }
  const hush=()=>{const p=$('#rpTxt'),n=$('#rpNext');if(p)p.textContent='';if(n)n.style.opacity=0;};
  async function heal(b){b.damage=null;b.coverDmg='';b.fixes=(b.fixes||0)+1;await saveBook(b);Stats.wreck('fixed');if(R.edge&&R.edge.id===b.id)R.edge=null;}
  async function visit(b,here){
    if(!b||now||!isDamaged(b))return;if(window.Hearth&&SET.sceneSound)Hearth.unlock();
    const me=++run;now=b;fast=false;const c=script(b);clearTimeout(pokeT);
    const pan=$('#rpPan');if(pan)pan.remove();
    $('#view').append(el(`<div class="rpan rdlg" id="rpDlg" role="log"><div class="rnm">${NAME}</div><button class="rskip" data-rp="skip">Skip</button><p class="rtx" id="rpTxt"></p><span class="rnx" id="rpNext" style="opacity:0">▾</span></div>`));l3Insets();
    let fixed=false;
    try{
      if(L3.ok){for(let i=0;i<100&&!Lib3D.deskReady();i++)await new Promise(r=>setTimeout(r,50));}if(me!==run)throw gone;
      // he sees it coming, and it lands on his counter
      D('deskMood','brace');D('deskTake',b.id);D('deskBook',l3Books([b])[0],here?'desk':'drop');await wait(here?500:950,me);
      const nar=t=>t[0]==='(',line=(t,o)=>speak(t,me,nar(t)?{quiet:true,cls:'nar',...o}:{pitch:1.18,...o});
      D('deskMove','held');D('deskMood',c.heap?'poke':'peer');await wait(300,me);await line(pick(c.heap?'pile':'first'),{auto:350});
      // he goes through it bit by bit, and pulls a different face at everything he finds
      for(let i=0;i<c.finds.length;i++){
        const [how,face,t]=c.finds[i],look=how==='desk'&&!c.heap?'held':how;
        if(i){D('deskMood',c.heap?'poke':'peer');D('deskMove',look);if(i===1||i===3)await line(pick('next'),{auto:250});else await wait(650,me);}else{D('deskMove',look);await wait(450,me);}
        if(how!==look)D('deskMove',how);hush();D('deskMood',face);sfx(face==='scream'?'gasp':face==='wail'?'whimper':'eek',.6);await wait(face==='puffed'?500:380,me);
        await line(t,{pitch:face==='swoon'?.95:1.3,cls:nar(t)?'nar':/scream|wail/.test(face)?'mad':''});
      }
      if(c.again){D('deskMood','wobble');sfx('eek',.5);await line(c.again,{pitch:1.25});}
      // and then it all gets too much
      hush();D('deskMood','shock',Math.max(.35,c.s));D('deskMove','desk');sfx('gasp',Math.max(.45,c.s));await wait(300+c.s*200,me);await speak(c.top,me,{all:true,quiet:true,auto:900+c.s*900,cls:c.s>.6?'loud':'big'});
      if(c.faint&&!fast){hush();D('deskMood','faint');await wait(560,me);sfx('thud',1);await line('(thud)',{all:true,auto:1300});D('deskMood','hide');await wait(350,me);await line(pick('wake'),{pitch:.95});}
      hush();D('deskMood','breathe');sfx('breath');await wait(500,me);await line(pick('calm'),{pitch:1});
      D('deskMood','give');D('deskMove','held');await wait(520,me);
      // down he goes
      hush();D('deskDuck');D('deskMove','down');await wait(480,me);D('deskWork',true);
      await heal(b);fixed=true;const info=l3Books([b])[0];
      for(const w of Array.from({length:c.s<.6?2:3},()=>pick('work'))){if(fast)break;const p=$('#rpTxt');p.className='rtx nar';p.textContent=w;/saw/.test(w)?sfx('saw'):/glue|tape/.test(w)?sfx('squish'):/whisper/.test(w)?[0,160,300,520,640].forEach(d=>setTimeout(()=>sfx('mumble',.8),d)):/sneez/.test(w)?sfx('sneeze'):sfx('hammer');await wait(1350,me);}
      fast=false;hush();D('deskBook',info,'down');await wait(180,me);
      D('deskWork',false);D('deskMove','show');D('deskMood','proud');await wait(420,me);D('deskSparkle');sfx('chime');
      await line(pick('done'),{auto:900});
      D('deskMood','thumb');D('deskMove','gone');await line(pick('bye'),{auto:1300});
      now=null;tapped=null;$('#rpDlg')?.remove();D('deskBook',null);say=broken().length?'There’s… there’s another one?':'That’s all of them. I’m going to go and hug a dictionary.';saidFor=broken().length?'hello':'clean';window.render();toast(`“${b.title}” is back on your shelf, good as new`);
    }catch(e){
      if(e!==gone){console.error('repair',e);if(!fixed)await heal(b);leave();window.render();}
      else if(me+1<run||!now){/* he was left in the middle of it: the book stays as it was unless it had been mended */}
    }
  }
  // from anywhere else in the app: shut the book, go to his desk and hand it over
  async function bring(b){
    if(!b)return;if(R.open)await closeReader();closeOverlays();closePicker();putBack(true);
    goTab('repair');setTimeout(()=>{if(SET.tab==='repair'&&!R.open)visit(book(b.id));},350);
  }
  return{render,click,scene,leave,visit,give,bring,insets,label,kinds,severity,script,busy:()=>!!now};
})();
