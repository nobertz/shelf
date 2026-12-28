// Reading stats: streaks, goals and the Home page. Everything is worked out from the reading sessions, so there's
// no separate streak counter to get out of step (and restoring a backup brings the streak back too).
// It uses index.html's globals (SET, BOOKS, DB, I, el, esc, openSheet...).
const Stats=(()=>{
  const STREAK_SEC=300;          // five minutes keeps the streak going; the daily goal is separate
  const FREEZE_EVERY=7,FREEZE_MAX=2;
  const pad=n=>String(n).padStart(2,'0');
  const key=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const day=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12);};
  const add=(k,n)=>{const d=day(k);d.setDate(d.getDate()+n);return key(d);};
  const minT=s=>{const m=Math.floor(s/60+1e-6);return m<60?`${m}m`:`${Math.floor(m/60)}h${m%60?` ${m%60}m`:''}`;};
  let S=[],D=null;               // sessions, and the same by day: key -> {s, p, b:{bookId: seconds}}
  // sessions from before v40 only knew the first and last page, so jumping ahead looked like reading: hold them to a believable pace
  const pagesOf=s=>s.pages!=null?s.pages:Math.max(0,Math.min((s.toPage||0)-(s.fromPage||0),Math.round((s.seconds||0)/25)));
  function days(){
    if(D)return D;D=new Map();
    for(const s of S){if(!s||!s.date)continue;let d=D.get(s.date);if(!d)D.set(s.date,d={s:0,p:0,b:{}});d.s+=s.seconds||0;d.p+=pagesOf(s);d.b[s.bookId]=(d.b[s.bookId]||0)+(s.seconds||0);}
    return D;
  }
  async function load(){try{S=await DB.all('sessions');}catch(e){S=[];}D=null;}
  function push(s){S.push(s);D=null;}
  const sec=k=>days().get(k)?.s||0;
  // walk from the first day read to today. Every 7 days read earns a freeze (2 at most); a missed day uses one up by itself
  function streak(today=key(),dm=days()){
    const ks=[...dm.keys()].filter(k=>k<=today).sort();const out={run:0,best:0,freezes:0,frozen:new Set(),today:(dm.get(today)?.s||0)>=STREAK_SEC,next:FREEZE_EVERY};
    if(!ks.length)return out;let n=0;
    for(let k=ks[0],i=0;k<=today&&i<4000;k=add(k,1),i++){
      if((dm.get(k)?.s||0)>=STREAK_SEC){out.run++;n++;if(n%FREEZE_EVERY===0)out.freezes=Math.min(FREEZE_MAX,out.freezes+1);out.best=Math.max(out.best,out.run);}
      else if(k===today)break;
      else if(out.run&&out.freezes){out.freezes--;out.frozen.add(k);}
      else{out.run=0;n=0;}
    }
    out.next=FREEZE_EVERY-n%FREEZE_EVERY;return out;
  }
  function weekStart(k=key()){let f=7;try{const l=new Intl.Locale(navigator.language);f=(l.getWeekInfo?l.getWeekInfo():l.weekInfo||{}).firstDay||7;}catch(e){}return add(k,-((day(k).getDay()-f%7+7)%7));}
  const week=(k=key())=>{const a=weekStart(k);return Array.from({length:7},(_,i)=>add(a,i));};
  const sum=ks=>ks.reduce((a,k)=>{const d=days().get(k);if(d){a.s+=d.s;a.p+=d.p;if(d.s>=STREAK_SEC)a.n++;}return a;},{s:0,p:0,n:0});
  const goals=()=>({min:SET.goalMin||15,days:SET.goalDays||5,books:SET.goalBooks||12});
  const finishedBetween=(a,b)=>[...BOOKS.filter(x=>x.finished&&x.finishedAt),...(SET.gone||[])].filter(x=>{const t=x.finishedAt;return t>=a&&t<b;}).sort((x,y)=>x.finishedAt-y.finishedAt);

  /* ---------- Home ---------- */
  const ui={range:'week',month:null,pick:null};
  const FLAME=(on,s=58)=>`<svg class="flm${on?' on':''}" viewBox="0 0 48 60" width="${s*.8}" height="${s}" aria-hidden="true"><path class="f1" d="M25 2c2 10 17 17 17 35a18 18 0 0 1-36 3c-1-10 5-15 8-21 1 5 3 8 6 9 3-9 0-17 5-26Z"/><path class="f2" d="M25 28c1 6 9 9 9 17a10 10 0 0 1-20 1c0-6 4-8 5-12 1 3 2 4 4 5 1-4 0-7 2-11Z"/></svg>`;
  const SNOW='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4 11l3.3-.8L6.5 7M20 13l-3.3.8.8 3.2M4 13l3.3.8-.8 3.2M20 11l-3.3-.8.8-3.2"/></svg>';
  const ring=(f,size,w,inner='',cls='')=>{const r=(size-w)/2,c=2*Math.PI*r;return`<span class="ring ${cls}" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}"/><circle class="v" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}" stroke-dasharray="${Math.min(1,f)*c} ${c}" ${f>0?'':'style="opacity:0"'}/></svg><span>${inner}</span></span>`;};
  // The page itself is one glance: today, this week, your book, and four tiles. Each tile (and the streak) opens the full story.
  function heroHTML(st){
    const G=goals(),t=sec(key()),m=Math.floor(t/60),left=Math.max(1,Math.ceil((STREAK_SEC-t)/60)),mins=n=>`${n} minute${n===1?'':'s'}`,ks=week(),today=key(),n=sum(ks).n;
    const msg=st.today?(t>=G.min*60?'Daily goal done. Nice work!':`${mins(Math.ceil((G.min*60-t)/60))} to your daily goal`):st.run?`Read ${mins(left)} to keep your streak`:t>0?`${mins(left)} more starts a streak`:'Read 5 minutes to start a streak';
    return`<section class="hx"><h1>${greeting()}</h1><button class="hxs" data-sh="streak" aria-label="${st.run} day streak. ${msg}. See your calendar">${FLAME(st.today,44)}<span><b>${st.run}</b><i>day streak</i></span></button>
      <button class="hxr" data-st="goals" aria-label="${m} of ${G.min} minutes read today. Change your goals">${ring(t/60/G.min,84,7,`<b>${m}</b><i>of ${G.min} min</i>`)}</button>
      <button class="wk" data-sh="streak" aria-label="This week: ${n} of ${G.days} days. See your calendar">${ks.map(k=>{const s=sec(k),ok=s>=STREAK_SEC,fz=st.frozen.has(k);
      return`<span class="wd${k===today?' now':''}${k>today?' fut':''}${ok?' ok':fz?' fz':''}"><i>${day(k).toLocaleDateString(undefined,{weekday:'narrow'})}</i><em>${ok?I.check:fz?SNOW:''}</em></span>`;}).join('')}</button></section>`;
  }
  function tilesHTML(){
    const w=week().map(k=>({s:sec(k),now:k===key()})),mx=Math.max(60,...w.map(x=>x.s)),G=goals().books,y=new Date().getFullYear(),n=finishedBetween(+new Date(y,0,1),+new Date(y+1,0,1)).length,all=[...days().values()],c=chaos();
    const tile=(k,name,big,sub,art)=>`<button class="tile" data-sh="${k}"><span class="tn">${name}</span><b>${big}</b><i>${sub}</i>${art}</button>`,wrecked=c.fire+c.soak+c.eaten+c.bites+c.torn+(c.topple||0)+(c.panes||0)+(c.kod||0);
    const top=[['🔥',c.fire],['💧',c.soak],['🐕',c.eaten],['🦷',c.bites],['📄',c.torn],['💥',c.topple||0],['🪟',c.panes||0],['💫',c.kod||0]].filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]).join(' ');
    return`<div class="tiles">${tile('time','Reading time',minT(w.reduce((a,x)=>a+x.s,0)),'this week',`<span class="mb">${w.map(x=>`<u class="${x.now?'now':''}" style="height:${x.s?Math.max(12,x.s/mx*100):6}%"></u>`).join('')}</span>`)}
      ${tile('books','Books',`${n}<small> of ${G}</small>`,`finished in ${y}`,`<span class="mp"><u style="width:${Math.min(100,n/G*100)}%"></u></span>`)}
      ${tile('records','All time',minT(all.reduce((a,d)=>a+d.s,0)),`over ${all.filter(d=>d.s>=60).length} days`,'')}
      ${tile('chaos','Chaos',wrecked,wrecked===1?'act of destruction':'acts of destruction',top?`<span class="me">${top}</span>`:'')}</div>`;
  }
  const SHEETS={streak:['Your streak',()=>streakHTML(streak())+calHTML(streak())],time:['Reading time',()=>rangeHTML()+GOALS],books:['Books this year',()=>yearHTML()+GOALS],records:['Records',()=>recordsHTML()],chaos:['Chaos record',()=>chaosHTML()]};
  const GOALS='<button class="stg" data-st="goals">Change your goals</button>';
  function openDetail(k){
    if(k==='time')ui.range='week';if(k==='streak'){ui.month=null;ui.pick=null;}
    const [title,html]=SHEETS[k],sh=openSheet({title,half:true});sh.el.classList.add('stsh');sh.body.innerHTML=html();
    sh.body.onclick=e=>{const g=e.target.closest('[data-st=goals]');if(g){sh.close();goalSheet();return;}click(e.target);};
  }
  function streakHTML(st){
    const G=goals(),n=sum(week()).n;
    return`<div class="trio"><div><b>${st.run}</b><i>day${st.run===1?'':'s'} now</i></div><div><b>${st.best}</b><i>best ever</i></div><div><b>${n}<small> of ${G.days}</small></b><i>days this week</i></div></div>
      <button data-st="freeze" class="frz${st.freezes?' on':''}">${SNOW}<span><b>${st.freezes} streak freeze${st.freezes===1?'':'s'}</b><i>${st.freezes?'Covers a missed day by itself':`${st.next} more reading day${st.next===1?'':'s'} to earn one`}</i></span></button>`;
  }
  function contHTML(cur){
    if(!cur)return BOOKS.length?`<div class="cplaque empty" ><div class="cpm"><div class="cpl">Nothing open right now</div><div class="cpt">Pick a book to start your streak</div></div><button class="cpgo" data-gotab="library" aria-label="Go to the Shelf">${I.lib}</button></div>`
      :`<div class="cplaque empty"><div class="cpm"><div class="cpl">Welcome</div><div class="cpt">Import your first book</div></div><button class="cpgo" data-a="import" aria-label="Import">${I.plus}</button></div>`;
    const pct=Math.max(1,Math.round((cur.progress||0)*100)),tl=timeLeft(cur);
    return`<div class="cplaque" data-id="${cur.id}" data-a="resume"><div class="cpc">${coverImg(cur)}</div><div class="cpm"><div class="cpl">Continue reading</div><div class="cpt">${esc(cur.title)}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="cps">Page ${(cur.lastPage||0)+1} of ${cur.pages}${tl?` · about ${tl} left`:` · ${pct}%`}</div></div><button class="cpgo" data-a="resume" aria-label="Resume reading">${I.play}</button></div>`;
  }
  // how long the rest of this book should take, from your own pace in it (once there's enough to go on)
  function timeLeft(b){
    let s=0,p=0;for(const x of S)if(x.bookId===b.id&&x.pages!=null){s+=x.seconds||0;p+=x.pages;}
    if(p<10||!b.pages)return'';const left=(b.pages-(b.lastPage||0)-1)*s/p;return left>60?minT(Math.max(60,left)):'';
  }
  function rangeData(){
    const t=key(),d=day(t);let bars,prev,name,a,b;
    if(ui.range==='week'){const ks=week();bars=ks.map(k=>({l:day(k).toLocaleDateString(undefined,{weekday:'narrow'}),t:day(k).toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'}),ks:[k],fut:k>t,now:k===t}));const n=ks.indexOf(t)+1;prev=ks.slice(0,n).map(k=>add(k,-7));name='last week';}
    else if(ui.range==='month'){const n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),k0=t.slice(0,8);bars=Array.from({length:n},(_,i)=>{const k=k0+pad(i+1);return{l:i%7===0?String(i+1):'',t:day(k).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}),ks:[k],fut:k>t,now:k===t};});
      const p0=new Date(d.getFullYear(),d.getMonth()-1,1,12),pn=new Date(d.getFullYear(),d.getMonth(),0).getDate();prev=Array.from({length:Math.min(d.getDate(),pn)},(_,i)=>`${p0.getFullYear()}-${pad(p0.getMonth()+1)}-${pad(i+1)}`);name='last month';}
    else{const y=d.getFullYear(),all=[...days().keys()];bars=Array.from({length:12},(_,i)=>{const m=new Date(y,i,1,12),k=`${y}-${pad(i+1)}-`;return{l:m.toLocaleDateString(undefined,{month:'narrow'}),t:m.toLocaleDateString(undefined,{month:'long'}),ks:all.filter(q=>q.startsWith(k)),fut:i>d.getMonth(),now:i===d.getMonth()};});
      const pt=`${y-1}${t.slice(4)}`;prev=all.filter(q=>q.startsWith(`${y-1}-`)&&q<=pt);name='last year';}
    for(const x of bars)Object.assign(x,sum(x.ks));
    if(ui.range==='year'){a=new Date(d.getFullYear(),0,1);b=new Date(d.getFullYear()+1,0,1);}else if(ui.range==='month'){a=new Date(d.getFullYear(),d.getMonth(),1);b=new Date(d.getFullYear(),d.getMonth()+1,1);}else{const w=week();a=day(w[0]);a.setHours(0);b=new Date(a);b.setDate(b.getDate()+7);}
    return{bars,tot:sum(bars.flatMap(x=>x.ks)),prev:sum(prev),name,fin:finishedBetween(+a,+b).length};
  }
  function rangeHTML(){
    const r=rangeData(),G=goals(),line=ui.range!=='year'?G.min*60:0,mx=Math.max(line*1.15,60,...r.bars.map(b=>b.s)),d=r.tot.s-r.prev.s;
    const cmp=r.prev.s<60?'':Math.abs(d)<60?`Same as this point ${r.name}`:`${minT(Math.abs(d))} ${d>0?'more':'less'} than this point ${r.name}`;
    return`<section id="stRange"><div class="sg">${[['week','Week'],['month','Month'],['year','Year']].map(([k,l])=>`<button data-rg="${k}" class="${ui.range===k?'on':''}" aria-pressed="${ui.range===k}">${l}</button>`).join('')}</div>
      <div class="trio"><div><b>${minT(r.tot.s)}</b><i>read</i></div><div><b>${r.tot.p}</b><i>page${r.tot.p===1?'':'s'}</i></div><div><b>${r.fin}</b><i>finished</i></div></div>
      <div class="barsw"><div class="tip" id="stTip" aria-live="polite">${cmp||'Tap a bar for details'}</div><div class="bars n${r.bars.length>12?'m':''}">${line?`<span class="gl" style="bottom:${line/mx*100}%"><em>goal</em></span>`:''}${r.bars.map((b,i)=>`<button data-bar="${i}" class="${b.now?'now':''}${b.fut?' fut':''}" aria-label="${esc(b.t)}: ${minT(b.s)}, ${b.p} pages"><span style="height:${b.s?Math.max(3,b.s/mx*100):0}%"></span></button>`).join('')}</div><div class="bl">${r.bars.map(b=>`<i class="${b.now?'now':''}">${b.l}</i>`).join('')}</div></div></section>`;
  }
  function calHTML(st){
    const t=key(),m=ui.month||t.slice(0,7),[y,mo]=m.split('-').map(Number),first=`${m}-01`,n=new Date(y,mo,0).getDate(),lead=Math.round((day(first)-day(weekStart(first)))/864e5),G=goals().min*60;
    const lv=s=>s<60?0:s<STREAK_SEC?1:s<G?2:s<G*2?3:4;const names=week().map(k=>day(k).toLocaleDateString(undefined,{weekday:'narrow'}));
    const pk=ui.pick&&ui.pick.startsWith(m)?ui.pick:null;let det='';
    if(pk){const d=days().get(pk);const bs=d?Object.entries(d.b).sort((a,b)=>b[1]-a[1]).map(([id])=>book(id)?.title).filter(Boolean):[];
      det=`<b>${day(pk).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}</b> ${d&&d.s>=60?`${minT(d.s)}, ${d.p} page${d.p===1?'':'s'}${bs.length?` · ${esc(bs.slice(0,2).join(', '))}${bs.length>2?` +${bs.length-2}`:''}`:''}`:st.frozen.has(pk)?'Missed, but a streak freeze covered it':'No reading'}`;}
    return`<section id="stCal"><div class="ch"><h2>${day(first).toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h2><div class="nv"><button data-mo="-1" aria-label="Previous month">‹</button><button data-mo="1" aria-label="Next month" ${m>=t.slice(0,7)?'disabled':''}>›</button></div></div>
      <div class="cal">${names.map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(lead)}${Array.from({length:n},(_,i)=>{const k=`${m}-${pad(i+1)}`,s=sec(k);return`<button data-day="${k}" ${k>t?'disabled':''} class="l${lv(s)}${k===t?' now':''}${k===pk?' pk':''}${st.frozen.has(k)?' fz':''}" aria-label="${day(k).toLocaleDateString(undefined,{month:'long',day:'numeric'})}: ${minT(s)}">${st.frozen.has(k)?SNOW:i+1}</button>`;}).join('')}</div>
      <div class="cald">${det||'<span class="lg">Less<i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>More</span>'}</div></section>`;
  }
  function yearHTML(){
    const y=new Date().getFullYear(),G=goals().books,f=finishedBetween(+new Date(y,0,1),+new Date(y+1,0,1)),n=f.length,cells=Math.max(Math.min(G,24),n);
    return`<section><div class="bk1"><b>${n}</b> of ${G} in ${y}</div><div class="yb">${Array.from({length:cells},(_,i)=>f[i]?`<span class="got">${f[i].id&&book(f[i].id)?coverImg(book(f[i].id)):`<div class="ph">${esc(f[i].title||'')}</div>`}</span>`:`<span>${i+1}</span>`).join('')}</div><p class="sm">${n?(n>=G?'You did it! Raise the goal if you want more.':`${G-n} to go. Mark a book as Finished and it lands here.`):'Finish a book and its cover lands here.'}</p></section>`;
  }
  function recordsHTML(){
    if(!S.length)return'<p class="sm">Read for a few minutes and your records start here.</p>';let long=0,best=['',0],hrs=new Array(24).fill(0),ts=0,tp=0;
    for(const s of S){long=Math.max(long,s.seconds||0);if(s.end)hrs[new Date(s.end-(s.seconds||0)*500).getHours()]+=s.seconds||0;if(s.pages!=null){ts+=s.seconds;tp+=s.pages;}}
    for(const [k,d] of days())if(d.s>best[1])best=[k,d.s];
    const blk=[['Late nights',22,28],['Mornings',5,12],['Afternoons',12,17],['Evenings',17,22]].map(([l,a,b])=>{let s=0;for(let h=a;h<b;h++)s+=hrs[h%24];if(a===22)s+=hrs[4];return[l,s];}).sort((a,b)=>b[1]-a[1])[0];
    const all=[...days().values()].reduce((a,d)=>a+d.s,0),rows=[['Best streak',(n=>`${n} day${n===1?'':'s'}`)(streak().best)],['Longest sitting',minT(long)],['Best day',best[1]>=60?`${minT(best[1])} on ${day(best[0]).toLocaleDateString(undefined,{month:'short',day:'numeric'})}`:'–'],['You mostly read',blk[1]>=60?blk[0]:'–'],tp>=20&&['Your pace',`${Math.max(1,Math.round(tp/(ts/3600)))} pages an hour`],['All time',`${minT(all)} over ${[...days().values()].filter(d=>d.s>=60).length} days`]].filter(Boolean);
    return`<section><dl class="rec">${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`;
  }
  /* ---------- the chaos record ---------- */
  function chaos(){
    if(!SET.chaos){const c={fire:0,soak:0,eaten:0,bites:0,torn:0,hoops:0,fixed:0};   // start from the damage that's already there
      for(const b of BOOKS){const d=b.damage;if(!d)continue;if(d.burn>.02)c.fire++;if(d.crinkle>.02)c.soak++;if(d.chew>=.999)c.eaten++;c.bites+=(d.bites||[]).length;c.torn+=Object.keys(d.torn||{}).length;}SET.chaos=c;}
    return SET.chaos;
  }
  function wreck(k,n=1,as=k){if(!(n>0))return;const c=chaos();c[k]=(c[k]||0)+n;saveSettings();Repair.rattle(as,n);}
  function chaosHTML(){
    const c=chaos(),it=[['🔥',c.fire,'into the fire'],['💧',c.soak,'soaked'],['🐕',c.eaten,'eaten whole'],['🦷',c.bites,'dog bites'],['📄',c.torn,'pages torn'],['💥',c.topple||0,(c.topple||0)===1?'bookcase toppled':'bookcases toppled'],['🪟',c.panes||0,(c.panes||0)===1?'pane broken':'panes broken'],['🏀',c.hoops,'baskets'],['🤕',c.bonk||0,'hit'+((c.bonk||0)===1?'':'s')+' on Cornelius'],['💫',c.kod||0,'knocked flat'],['😬',c.teeth||0,(c.teeth||0)===1?'tooth lost':'teeth lost'],['🩹',c.fixed,'repaired']];
    return`<section><div class="chs">${it.map(([e,n,l])=>`<div><span>${e}</span><b>${n}</b><i>${l}</i></div>`).join('')}</div></section>`;
  }
  function render(v){
    const st=streak(),cur=BOOKS.filter(b=>b.lastOpenedAt&&!b.finished&&b.hasFile&&!isAshes(b)&&!isEaten(b)).sort((a,b)=>b.lastOpenedAt-a.lastOpenedAt)[0]||null;
    v.innerHTML=`<div class="hwin"></div><div class="dashb">${heroHTML(st)}${contHTML(cur)}${tilesHTML()}</div>`;
  }
  const swap=(id,html)=>{const o=document.getElementById(id);if(o)o.replaceWith(el(html));};
  // taps on the Home page; true when it was one of ours
  function click(t){
    const o=t.closest('[data-sh]');if(o){openDetail(o.dataset.sh);return true;}
    const g=t.closest('[data-st]');if(g){g.dataset.st==='goals'?goalSheet():freezeInfo();return true;}
    const r=t.closest('[data-rg]');if(r){ui.range=r.dataset.rg;swap('stRange',rangeHTML());return true;}
    const b=t.closest('[data-bar]');if(b){const x=rangeData().bars[+b.dataset.bar];document.querySelectorAll('#stRange [data-bar]').forEach(q=>q.classList.toggle('sel',q===b));document.getElementById('stTip').innerHTML=`<b>${esc(x.t)}</b> ${x.s>=60?`${minT(x.s)}, ${x.p} page${x.p===1?'':'s'}`:'No reading'}`;return true;}
    const m=t.closest('[data-mo]');if(m){const [y,mo]=(ui.month||key().slice(0,7)).split('-').map(Number),d=new Date(y,mo-1+ +m.dataset.mo,1,12);ui.month=key(d).slice(0,7);ui.pick=null;swap('stCal',calHTML(streak()));return true;}
    const k=t.closest('[data-day]');if(k){ui.pick=ui.pick===k.dataset.day?null:k.dataset.day;swap('stCal',calHTML(streak()));return true;}
    return false;
  }
  function freezeInfo(){const s=streak();ask({title:'Streak freezes',message:`A streak freeze covers a day you miss, all by itself, so your streak survives. You earn one for every 7 days you read and can hold 2. ${s.freezes>=FREEZE_MAX?'You’re fully stocked.':`${s.next} more reading day${s.next===1?'':'s'} to your next one.`}`,buttons:[{label:'Got it',value:true,bold:true}]});}
  function goalSheet(){
    const G=goals(),sh=openSheet({title:'Reading Goals',half:true,onClose:()=>{if(SET.tab==='home'&&!R.open)window.render();}});
    const rows=[['goalMin','Every day','minutes',G.min,5,5,240],['goalDays','Every week','days',G.days,1,1,7],['goalBooks','This year','books',G.books,1,1,200]];
    sh.body.innerHTML=`<div class="goals">${rows.map(([k,l,u,v])=>`<div class="gr" data-k="${k}"><span>${l}</span><button data-d="-1" aria-label="Less">−</button><b><em>${v}</em> ${u}</b><button data-d="1" aria-label="More">+</button></div>`).join('')}<p>Reading for 5 minutes keeps your streak, even on days you don’t reach your daily goal. Only time spent reading counts, not throwing the book around.</p></div>`;
    sh.body.onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const r=b.closest('.gr'),[k,,,,st,a,z]=rows.find(x=>x[0]===r.dataset.k),em=r.querySelector('em');SET[k]=Math.max(a,Math.min(z,+em.textContent+st*+b.dataset.d));em.textContent=SET[k];saveSettings();};
  }

  /* ---------- timing a reading session ---------- */
  // Only reading counts: the book open, on screen, and something touched in the last few minutes. Pages count once
  // you've spent a few seconds on them, so skipping ahead doesn't.
  const TICK=5000,IDLE=5*60e3,DWELL=4000;let T=null;
  function begin(b,p){T={id:b.id,ms:0,pages:new Set(),p,at:Date.now(),act:Date.now(),last:Date.now(),from:p,day:key()};}
  function touch(){if(T)T.act=Date.now();}
  function resume(){if(T){T.last=T.act=T.at=Date.now();if(T.day!==key())T.day=key();}}
  function reading(){
    if(!T||document.hidden||!R.open||!R.doc)return false;if(Date.now()-T.act>IDLE)return false;
    if(SET.scene&&window.Fireside&&Fireside.active()){const s=Fireside.state();if(s.closed||s.flying||s.tossing||s.burning||s.soaking||s.fetch||s.pet||s.ashes||s.eaten)return false;}
    return true;
  }
  function page(p){if(!T||p===T.p)return;const n=Date.now(),d=p-T.p;if(n-T.at>=DWELL&&n-T.at<IDLE+6e4)for(let q=T.p;q<=(d===2?T.p+1:T.p);q++)T.pages.add(q);T.p=p;T.at=n;T.act=n;}
  // a reflowable book was laid out again: page numbers changed, so start counting from here
  function moved(p){if(T){T.p=p;T.at=Date.now();}}
  function tick(){if(!T)return;const n=Date.now(),d=Math.min(TICK*1.5,n-T.last);T.last=n;if(T.day!==key())flush();if(reading())T.ms+=d;}
  setInterval(tick,TICK);
  // save what's been read so far (when the book closes, the app goes to the background, or midnight passes)
  function flush(end){
    if(!T)return null;tick2();const n=Date.now(),x=T;let r=null;
    if(end&&n-x.at>=DWELL&&x.ms>=1e4)x.pages.add(x.p);
    if(x.ms>=1e4){
      const before=(D=null,sec(x.day)),s={id:uid(),bookId:x.id,date:x.day,end:n,seconds:Math.round(x.ms/1000),fromPage:x.from,toPage:x.p,pages:x.pages.size};
      push(s);DB.put('sessions',s).catch(()=>{});const b=book(x.id);if(b)b.readSeconds=(b.readSeconds||0)+s.seconds;
      const after=before+s.seconds,g=goals().min*60;r={s,streakHit:before<STREAK_SEC&&after>=STREAK_SEC,goalHit:before<g&&after>=g};
      x.ms=0;x.pages=new Set();x.from=x.p;x.at=n;
    }
    x.day=key();if(end)T=null;return r;
  }
  function tick2(){const n=Date.now();if(reading()||document.hidden&&n-T.act<IDLE&&n-T.last<TICK*1.5)T.ms+=Math.min(TICK*1.5,n-T.last);T.last=n;}
  return{load,push,render,click,streak,days,key,add,sum,week,goals,wreck,chaos,begin,touch,page,moved,resume,flush,timeLeft,minT,_sessions:()=>S,_set:s=>{S=s;D=null;},_T:()=>T};
})();
