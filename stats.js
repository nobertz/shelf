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

  /* ---------- Home (v80, from the user's sketch): a streak pill by the window, Welcome Back, your book, the streak card
     (tap it for the numbers), the books finished this year, then Records and Goals ---------- */
  const ui={range:'week',month:null,pick:null,open:false};
  const FLAME=(on,s=58)=>`<svg class="flm${on?' on':''}" viewBox="0 0 48 60" width="${s*.8}" height="${s}" aria-hidden="true"><path class="f1" d="M25 2c2 10 17 17 17 35a18 18 0 0 1-36 3c-1-10 5-15 8-21 1 5 3 8 6 9 3-9 0-17 5-26Z"/><path class="f2" d="M25 28c1 6 9 9 9 17a10 10 0 0 1-20 1c0-6 4-8 5-12 1 3 2 4 4 5 1-4 0-7 2-11Z"/></svg>`;
  const SNOW='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M4 11l3.3-.8L6.5 7M20 13l-3.3.8.8 3.2M4 13l3.3.8-.8 3.2M20 11l-3.3-.8.8-3.2"/></svg>';
  const TROPHY='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4"/></svg>';
  const TARGET='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>';
  const PENCIL='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/></svg>';
  const ring=(f,size,w,inner='',cls='')=>{const r=(size-w)/2,c=2*Math.PI*r;return`<span class="ring ${cls}" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}"/><circle class="v" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${w}" stroke-dasharray="${Math.min(1,f)*c} ${c}" ${f>0?'':'style="opacity:0"'}/></svg><span>${inner}</span></span>`;};
  const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
  function todayLeft(){const G=goals(),t=sec(key()),left=Math.ceil((G.min*60-t)/60);return{G,t,f:t/60/G.min,left,done:left<=0};}
  // the pill by the window: the streak, and how today is going
  function pillHTML(st){const d=todayLeft();return`<button class="hpill" data-sh="streak" aria-label="${plural(st.run,'day')} streak. ${d.done?'Daily goal done':`${d.left} min left today`}. See your calendar">${FLAME(st.today,19)}<b>${plural(st.run,'day')}</b>${ring(d.f,26,3.5)}</button>`;}
  /* the streak card (v84, from prototype C): the week across the top with today's ring, and tapped open: Record, This week and
     Freezes, the month with a flowing gold line under the current streak (freeze days in blue), then reading time in bars */
  const SNOWD='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>';
  // the days of the streak you're on now (through yesterday until today's 5 minutes are in)
  function runDays(st){const out=new Set();if(!st.run)return out;let k=st.today?key():add(key(),-1);for(let i=0;i<4000&&(sec(k)>=STREAK_SEC||st.frozen.has(k));i++,k=add(k,-1))out.add(k);return out;}
  function streakHTML2(st){
    const d=todayLeft(),ks=week(),today=key(),C=2*Math.PI*12.5;
    const wk=ks.map(k=>{const s=sec(k),ok=s>=STREAK_SEC,fz=st.frozen.has(k),nm=day(k).toLocaleDateString(undefined,{weekday:'narrow'});
      const dot=k===today?`<svg class="tr" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12.5"/><circle class="v" cx="15" cy="15" r="12.5" stroke-dasharray="${(Math.min(1,d.f)*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 15 15)"${d.f>0?'':' style="opacity:0"'}/><circle class="c${d.done?' on':''}" cx="15" cy="15" r="8"/></svg>`
        :`<em class="${ok?'ok':fz?'fz':k>today?'fut':''}">${fz&&!ok?SNOWD:''}</em>`;
      return`<span class="wd${k===today?' now':''}"><i>${nm}</i><span class="wdd">${dot}</span></span>`;}).join('');
    const G=goals(),n=sum(ks).n;
    const body=ui.open?`<div class="hsx"><div class="hchips"><button data-sh="records"><i>RECORD</i><span><b>${st.best}</b> day${st.best===1?'':'s'}</span></button><button data-sh="time"><i>THIS WEEK</i><span><b>${n}</b> of ${plural(G.days,'day')}</span></button><button class="fzc" data-st="freeze">${SNOW}<span><i>FREEZES</i><span><b>${st.freezes}</b> left</span></span></button></div>${hcalHTML(st)}<div class="hdiv"></div>${hrangeHTML(st)}</div>`:'';
    return`<section class="hsk${ui.open?' open':''}" id="hsk"><button class="hskb" data-hs aria-expanded="${ui.open}" aria-label="${plural(st.run,'day')} streak. ${d.done?'Reading done for today':`${d.left} min left today`}. ${ui.open?'Hide':'Show'} your calendar and reading time">
      <span class="hskt">${FLAME(st.today,20)}<b>${plural(st.run,'day')}</b><span class="hleft${d.done?' done':''}">${d.done?'Reading done for today ✓':`${d.left} min left today!`}</span></span><span class="wk">${wk}</span></button>${body}</section>`;
  }
  function hcalHTML(st){
    const t=key(),m=ui.month||t.slice(0,7),[y,mo]=m.split('-').map(Number),first=`${m}-01`,n=new Date(y,mo,0).getDate(),lead=Math.round((day(first)-day(weekStart(first)))/864e5),G=goals().min*60;
    const lv=s=>s<60?0:s<STREAK_SEC?1:s<G?2:s<G*2?3:4,names=week().map(k=>day(k).toLocaleDateString(undefined,{weekday:'narrow'})),run=runDays(st);
    const pk=ui.pick&&ui.pick.startsWith(m)?ui.pick:null;let det;
    if(pk){const dd=days().get(pk);const bs=dd?Object.entries(dd.b).sort((a,b)=>b[1]-a[1]).map(([id])=>book(id)?.title).filter(Boolean):[];
      det=`<b>${day(pk).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}</b> · ${dd&&dd.s>=60?`${minT(dd.s)}, ${dd.p} page${dd.p===1?'':'s'}${bs.length?` · ${esc(bs.slice(0,2).join(', '))}${bs.length>2?` +${bs.length-2}`:''}`:''}`:st.frozen.has(pk)?'No reading, a streak freeze kept your streak going':'No reading'}`;}
    else{const upto=m===t.slice(0,7)?+t.slice(8):n,rd=Array.from({length:upto},(_,i)=>sec(`${m}-${pad(i+1)}`)).filter(s=>s>=STREAK_SEC).length;det=`Read on ${rd} of ${plural(upto,'day')} this month${st.run&&m===t.slice(0,7)?` · ${st.run}-day streak`:''}`;}
    const cells=Array.from({length:n},(_,i)=>{const k=`${m}-${pad(i+1)}`,s=sec(k),col=(lead+i)%7,fz=st.frozen.has(k)&&s<STREAK_SEC,inS=run.has(k);
      const rib=inS?`<span class="rib" style="left:${run.has(add(k,-1))?(col===0?'-8px':'-3px'):'50%'};right:${run.has(add(k,1))?(col===6?'-8px':'-3px'):'50%'}"></span>`:'';
      return`<span class="hcd">${rib}<button data-hday="${k}" ${k>t?'disabled':''} class="l${lv(s)}${fz?' fz':''}${k===t?' now':''}${k===pk?' pk':''}" aria-label="${day(k).toLocaleDateString(undefined,{month:'long',day:'numeric'})}: ${fz?'streak freeze used':minT(s)}${inS?', part of your current streak':''}">${i+1}</button></span>`;}).join('');
    return`<div id="hcal"><div class="hch"><button data-hmo="-1" aria-label="Previous month">‹</button><h3>${day(first).toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h3><button data-hmo="1" aria-label="Next month" ${m>=t.slice(0,7)?'disabled':''}>›</button></div>
      <div class="hcg">${names.map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(lead)}${cells}</div><div class="hcdt" aria-live="polite">${det}</div></div>`;
  }
  function hrangeHTML(st){
    const r=rangeData(),G=goals(),line=ui.range!=='year'?G.min*60:0,mx=Math.max(line*1.15,60,...r.bars.map(b=>b.s)),dd=r.tot.s-r.prev.s;
    const fzN=ui.range!=='year'?r.bars.filter(b=>st.frozen.has(b.ks[0])&&b.s<STREAK_SEC).length:0;
    const cmp=r.prev.s<60?(fzN?`${plural(fzN,'freeze')} used this ${ui.range}`:''):Math.abs(dd)<60?`Same as this point ${r.name}`:`${minT(Math.abs(dd))} ${dd>0?'more':'less'} than this point ${r.name}`;
    return`<div id="hrg"><h4>READING TIME</h4><div class="hsg" role="group">${[['week','Week'],['month','Month'],['year','Year']].map(([k,l])=>`<button data-hrg="${k}" class="${ui.range===k?'on':''}" aria-pressed="${ui.range===k}">${l}</button>`).join('')}</div>
      <div class="htot"><b>${minT(r.tot.s)} · ${plural(r.tot.p,'page')}</b><span id="hTip" aria-live="polite">${cmp}</span></div>
      <div class="hbars${r.bars.length>12?' m':''}">${line?`<span class="gl" style="bottom:${line/mx*100}%"><em>goal</em></span>`:''}${r.bars.map((b,i)=>{const fz=ui.range!=='year'&&st.frozen.has(b.ks[0])&&b.s<STREAK_SEC;return`<button data-hbar="${i}" class="${b.now?'now':''}${fz?' fz':''}" aria-label="${esc(b.t)}: ${fz?'streak freeze used':`${minT(b.s)}, ${b.p} pages`}"><span style="height:${fz?8:b.s?Math.max(3,b.s/mx*100):0}%"></span></button>`;}).join('')}</div>
      <div class="hbl${r.bars.length>12?' m':''}">${r.bars.map(b=>`<i class="${b.now?'now':''}">${b.l}</i>`).join('')}</div></div>`;
  }
  // the books you've finished this year stand on a little shelf, with a blank cover for each one still to go
  function showHTML(){
    const y=new Date().getFullYear(),G=goals().books,f=finishedBetween(+new Date(y,0,1),+new Date(y+1,0,1)),n=f.length,cells=Math.max(Math.min(G,24),n);
    const cv=x=>{const b=x.id&&book(x.id);return b&&coverSrc(b)?`<img src="${coverSrc(b)}" alt="">`:`<span class="ph">${esc((b||x).title||'')}</span>`;};
    return`<section class="hshow"><button class="hshh" data-sh="books"><h2>Finished Books</h2><span>${n} of ${G} finished in ${y}</span></button>
      <div class="hshelf"><div class="hsrow">${Array.from({length:cells},(_,i)=>f[i]?`<button class="hsb got" data-sh="books" aria-label="${esc(f[i].title||'A finished book')}">${cv(f[i])}</button>`:`<button class="hsb" data-sh="books" aria-label="Book ${i+1} of your goal">${i+1}</button>`).join('')}</div><div class="hsledge"></div></div></section>`;
  }
  const btnsHTML=()=>`<div class="hbt"><button data-sh="records">${TROPHY}Records</button><button data-st="goals">${TARGET}Goals</button></div>`;
  function contHTML(cur){
    if(!cur)return BOOKS.length?`<div class="cplaque empty" ><div class="cpm"><div class="cpl">Nothing open right now</div><div class="cpt">Pick a book to start your streak</div></div><button class="cpgo" data-gotab="library" aria-label="Go to the Shelf">${I.lib}</button></div>`
      :`<div class="cplaque empty"><div class="cpm"><div class="cpl">Welcome</div><div class="cpt">Import your first book</div></div><button class="cpgo" data-a="import" aria-label="Import">${I.plus}</button></div>`;
    const pct=Math.max(1,Math.round((cur.progress||0)*100));
    return`<div class="cplaque" data-id="${cur.id}" data-a="resume"><div class="cpc">${coverImg(cur)}</div><div class="cpm"><div class="cpl">Continue reading</div><div class="cpt">${esc(cur.title)}</div><div class="cpbar"><div class="bar"><i style="width:${pct}%"></i></div><span class="cps">p. ${(cur.lastPage||0)+1} of ${cur.pages}</span></div></div><button class="cpgo" data-a="resume" aria-label="Resume reading">${I.play}</button></div><button class="hlock" data-a="lockin" data-id="${cur.id}">${LockIn.icon(25)}Lock In<i>${(SET.lockMin??5)?`${SET.lockMin??5} min`:''}</i></button>`;
  }
  const SHEETS={streak:['Your streak',()=>streakHTML(streak())+calHTML(streak())],time:['Reading time',()=>rangeHTML()+GOALS],books:['Books this year',()=>yearHTML()+GOALS],records:['Records',()=>recordsHTML()],chaos:['Records',()=>recordsHTML()]};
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
  // how long the rest of this book should take, from your own pace in it (once there's enough to go on)
  function timeLeft(b){
    let s=0,p=0;for(const x of S)if(x.bookId===b.id&&x.pages!=null){s+=x.seconds||0;p+=x.pages;}
    if(p<10||!b.pages)return'';const left=(b.tv&&b.tvPages?b.tvPages-(b.tvPage||0)-1:b.pages-(b.lastPage||0)-1)*s/p;return left>60?minT(Math.max(60,left)):'';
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
    const dl=rows=>`<dl class="rec">${rows.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;let read='<p class="sm">Read for a few minutes and your records start here.</p>';
    if(S.length){let long=0,best=['',0],hrs=new Array(24).fill(0),ts=0,tp=0;
      for(const s of S){long=Math.max(long,s.seconds||0);if(s.end)hrs[new Date(s.end-(s.seconds||0)*500).getHours()]+=s.seconds||0;if(s.pages!=null){ts+=s.seconds;tp+=s.pages;}}
      for(const [k,d] of days())if(d.s>best[1])best=[k,d.s];
      const blk=[['Late nights',22,28],['Mornings',5,12],['Afternoons',12,17],['Evenings',17,22]].map(([l,a,b])=>{let s=0;for(let h=a;h<b;h++)s+=hrs[h%24];if(a===22)s+=hrs[4];return[l,s];}).sort((a,b)=>b[1]-a[1])[0];
      const all=[...days().values()].reduce((a,d)=>a+d.s,0);
      read=dl([['Best streak',plural(streak().best,'day')],['Longest sitting',minT(long)],['Best day',best[1]>=60?`${minT(best[1])} on ${day(best[0]).toLocaleDateString(undefined,{month:'short',day:'numeric'})}`:'–'],['You mostly read',blk[1]>=60?blk[0]:'–'],tp>=20&&['Your pace',`${Math.max(1,Math.round(tp/(ts/3600)))} pages an hour`],['All time',`${minT(all)} over ${[...days().values()].filter(d=>d.s>=60).length} days`]].filter(Boolean));}
    return`<section class="rgrp"><h3>Reading</h3>${read}</section><section class="rgrp"><h3>Destruction</h3>${dl(chaosRows())}</section>`;
  }
  /* ---------- the chaos record ---------- */
  function chaos(){
    if(!SET.chaos){const c={fire:0,soak:0,eaten:0,bites:0,torn:0,hoops:0,fixed:0};   // start from the damage that's already there
      for(const b of BOOKS){const d=b.damage;if(!d)continue;if(d.burn>.02)c.fire++;if(d.crinkle>.02)c.soak++;if(d.chew>=.999)c.eaten++;c.bites+=(d.bites||[]).length;c.torn+=Object.keys(d.torn||{}).length;}SET.chaos=c;}
    return SET.chaos;
  }
  const NOT_CHAOS=new Set(['hoops','fixed']);
  function wreck(k,n=1,as=k){if(!(n>0))return;const c=chaos();c[k]=(c[k]||0)+n;
    if(!NOT_CHAOS.has(k)){const d=key(),m=SET.chaosDays||(SET.chaosDays={});m[d]=(m[d]||0)+n;for(const x of Object.keys(m))if(x<add(d,-400))delete m[x];}
    saveSettings();Repair.rattle(as,n);}
  function chaosRows(){
    const c=chaos(),t=n=>n===1?'once':`${n} times`,t2=n=>n?t(n):'0',m=SET.chaosDays||{};let worst=['',0];for(const [k,n] of Object.entries(m))if(n>worst[1])worst=[k,n];
    return[['Books burned',c.fire||0],['Soaked in the rain',c.soak||0],['Eaten by the dog',c.eaten||0],['Dog bites',c.bites||0],['Pages torn',c.torn||0],...[['Run over',t2(c.run)],['Windshields hit',c.wind||0],['Car crashes caused',c.crash||0],['Cyclists launched',c.bike||0],['Passers-by bonked',c.person||0],['Hats knocked off',c.hat||0],['Leaf piles wrecked',c.pile||0],['Pumpkins smashed',c.pumpkin||0],['Neighbor bonked',c.neighbor||0],['Blown back at you',t2(c.revenge)],['Pushed out by the cat',t2(c.cat)]].filter(r=>MORE_SCENES||r[1]&&r[1]!=='0'),['Bookcase toppled',(c.topple||0)?t(c.topple):'0'],['Window panes broken',c.panes||0],['Hits on Cornelius',c.bonk||0],['Knocked him flat',c.kod||0],['Teeth knocked out',c.teeth||0],
      worst[1]>0&&['Most diabolical day',`${plural(worst[1],'act')} on ${day(worst[0]).toLocaleDateString(undefined,{month:'short',day:'numeric'})}`],['Repaired by Cornelius',c.fixed||0],['Baskets in Hoops',c.hoops||0]].filter(Boolean);
  }
  function render(v){
    const st=streak(),cur=BOOKS.filter(b=>b.lastOpenedAt&&!b.finished&&b.hasFile&&!isAshes(b)&&!isEaten(b)).sort((a,b)=>b.lastOpenedAt-a.lastOpenedAt)[0]||null;
    v.innerHTML=`<div class="hwin">${pillHTML(st)}</div><div class="dashb"><div class="hwel"><h1>Welcome Back</h1></div>${contHTML(cur)}${streakHTML2(st)}${showHTML()}${btnsHTML()}</div>`;
  }
  const swap=(id,html)=>{const o=document.getElementById(id);if(o)o.replaceWith(el(html));};
  // taps on the Home page; true when it was one of ours
  function click(t){
    const hs=t.closest('[data-hs]');if(hs){ui.open=!ui.open;if(ui.open){ui.month=null;ui.pick=null;ui.range='week';}swap('hsk',streakHTML2(streak()));return true;}
    const o=t.closest('[data-sh]');if(o){openDetail(o.dataset.sh);return true;}
    const g=t.closest('[data-st]');if(g){g.dataset.st==='goals'?goalSheet():freezeInfo();return true;}
    const r=t.closest('[data-rg]');if(r){ui.range=r.dataset.rg;swap('stRange',rangeHTML());return true;}
    const b=t.closest('[data-bar]');if(b){const x=rangeData().bars[+b.dataset.bar];document.querySelectorAll('#stRange [data-bar]').forEach(q=>q.classList.toggle('sel',q===b));document.getElementById('stTip').innerHTML=`<b>${esc(x.t)}</b> ${x.s>=60?`${minT(x.s)}, ${x.p} page${x.p===1?'':'s'}`:'No reading'}`;return true;}
    const hm=t.closest('[data-hmo]');if(hm){const [y,mo]=(ui.month||key().slice(0,7)).split('-').map(Number),d=new Date(y,mo-1+ +hm.dataset.hmo,1,12);ui.month=key(d).slice(0,7);ui.pick=null;swap('hcal',hcalHTML(streak()));return true;}
    const hd=t.closest('[data-hday]');if(hd){ui.pick=ui.pick===hd.dataset.hday?null:hd.dataset.hday;swap('hcal',hcalHTML(streak()));return true;}
    const hr=t.closest('[data-hrg]');if(hr){ui.range=hr.dataset.hrg;swap('hrg',hrangeHTML(streak()));return true;}
    const hb=t.closest('[data-hbar]');if(hb){const x=rangeData().bars[+hb.dataset.hbar],fz=ui.range!=='year'&&streak().frozen.has(x.ks[0])&&x.s<STREAK_SEC;document.querySelectorAll('#hrg [data-hbar]').forEach(q=>q.classList.toggle('sel',q===hb));document.getElementById('hTip').innerHTML=`<b>${esc(x.t)}</b> ${fz?'freeze used':x.s>=60?`${minT(x.s)}, ${x.p} page${x.p===1?'':'s'}`:'No reading'}`;return true;}
    const m=t.closest('[data-mo]');if(m){const [y,mo]=(ui.month||key().slice(0,7)).split('-').map(Number),d=new Date(y,mo-1+ +m.dataset.mo,1,12);ui.month=key(d).slice(0,7);ui.pick=null;swap('stCal',calHTML(streak()));return true;}
    const k=t.closest('[data-day]');if(k){ui.pick=ui.pick===k.dataset.day?null:k.dataset.day;swap('stCal',calHTML(streak()));return true;}
    return false;
  }
  function freezeInfo(){const s=streak();ask({title:'Streak freezes',message:`A streak freeze covers a day you miss, all by itself, so your streak survives. You earn one for every 7 days you read and can hold 2. ${s.freezes>=FREEZE_MAX?'You’re fully stocked.':`${s.next} more reading day${s.next===1?'':'s'} to your next one.`}`,buttons:[{label:'Got it',value:true,bold:true}]});}
  // one row per goal with a pencil; the pencil opens a few choices under it, and picking one saves it
  function goalSheet(){
    const sh=openSheet({title:'Goals',half:true,onClose:()=>{if(SET.tab==='home'&&!R.open)window.render();}});sh.el.classList.add('stsh');let edit='';
    const OPT={goalMin:[5,10,15,20,30,45,60,90],goalDays:[1,2,3,4,5,6,7],goalBooks:[4,6,12,18,24,36,52]};
    const draw=()=>{const G=goals(),t=sec(key()),m=Math.floor(t/60),wn=sum(week()).n,y=new Date().getFullYear(),fn=finishedBetween(+new Date(y,0,1),+new Date(y+1,0,1)).length;
      const rows=[['goalMin','Every day',`${G.min} min`,G.min,v=>`${v} min`,`${m} min read today${G.min>m?` · ${G.min-m} to go`:' · done'}`],
        ['goalDays','Every week',plural(G.days,'day'),G.days,v=>plural(v,'day'),`${wn} of ${G.days} days this week`],
        ['goalBooks','This year',plural(G.books,'book'),G.books,v=>plural(v,'book'),`${fn} finished${G.books>fn?` · ${G.books-fn} to go`:' · done'}`]];
      sh.body.innerHTML=`<div class="gl2">${rows.map(([k,l,v,n,f,sub])=>{const o=[...new Set([...OPT[k],n])].sort((a,b)=>a-b);return`<div class="g2${edit===k?' ed':''}"><div class="g2r"><span class="g2l"><span>${l}</span><i>${sub}</i></span><b>${v}</b><button class="g2p" data-ge="${k}" aria-label="Change your ${l.toLowerCase()} goal" aria-expanded="${edit===k}">${PENCIL}</button></div>
        ${edit===k?`<div class="g2o">${o.map(x=>`<button data-gk="${k}" data-gv="${x}" aria-pressed="${x===n}" class="${x===n?'on':''}">${f(x)}</button>`).join('')}</div>`:''}</div>`;}).join('')}
        <div class="g2 soon"><div class="g2r"><span class="g2l"><span>Reminders</span><i>A nudge if you haven’t read yet</i></span><b class="cs">Coming soon</b><span class="sw" aria-hidden="true"></span></div></div></div>
        <p class="sm">Reading for 5 minutes keeps your streak, even on days you don’t reach your daily goal. Only time spent reading counts, not throwing the book around.</p>`;};
    sh.body.onclick=e=>{const p=e.target.closest('[data-ge]');if(p){edit=edit===p.dataset.ge?'':p.dataset.ge;draw();return;}
      const o=e.target.closest('[data-gk]');if(o){SET[o.dataset.gk]=+o.dataset.gv;saveSettings();edit='';draw();}};
    draw();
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
    if(SET.scene&&window.Fireside&&Fireside.active()){const s=Fireside.state();if(s.closed||s.flying||s.tossing||s.burning||s.soaking||s.fetch||s.out||s.pet||s.ashes||s.eaten)return false;}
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
