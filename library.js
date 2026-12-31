/* Free books from Cornelius (user, Dec 31): about a hundred classics to check out and keep, two of them already on a new
   shelf, and the guide. The books are files beside the app (library/), made from Standard Ebooks' public domain (CC0)
   editions, because Project Gutenberg doesn't let web apps download from it. Only the one you pick is downloaded. */
const Library=(()=>{
  const DIR='library/',ROWS=[['quick','Quick Reads'],['spooky','Spooky'],['adventure','Adventure'],['mystery','Mystery'],['strange','Strange Worlds'],['funny','Funny'],['kids','For Kids, and You'],['love','Love and Trouble'],['big','Big Ones'],['ideas','Big Ideas']];
  const GUIDE={id:'guide',t:'How to Look After a Book',a:'Cornelius',h:'How everything here works. He wrote it. Somebody else has been scribbling in it.',file:'guide.pdf'},FIRST=['dr-jekyll-and-mr-hyde','alices-adventures-in-wonderland'];
  // all under about three hours
  const QUICK=['dr-jekyll-and-mr-hyde','the-time-machine','the-importance-of-being-earnest','alices-adventures-in-wonderland','the-call-of-the-wild','baron-munchausen','flatland','the-turn-of-the-screw','the-thirty-nine-steps','just-so-stories','ethan-frome','the-wonderful-wizard-of-oz','a-study-in-scarlet','meditations','narrative-of-the-life','tao-te-ching'];
  let C=null;
  const list=async()=>C||(C=await fetch(DIR+'catalog.json').then(r=>{if(!r.ok)throw new Error('catalog '+r.status);return r.json();}));
  const mine=id=>BOOKS.find(b=>b.lib===id&&b.hasFile);
  // at an easy 230 words a minute
  function time(x){if(!x.w)return'';const m=x.w/230;return m<55?`${Math.max(5,Math.round(m/5)*5)} min`:m<600?`${(Math.round(m/30)/2+'').replace('.5','½').replace(/^0½/,'½')} ${m<75?'hour':'hours'}`:`${Math.round(m/60)} hours`;}
  const cover=x=>x.id==='guide'?DIR+'covers/guide.jpg':`${DIR}covers/${x.id}.jpg`;
  // a book as the importer wants it: a file that's only downloaded when it's asked for
  function file(x){const name=x.file||x.id+'.epub';return{name,type:x.file?'application/pdf':'application/epub+zip',size:(x.kb||0)*1024,lib:x.id,arrayBuffer:async()=>{let r;try{r=await fetch(DIR+name,{cache:'no-store'});}catch(e){throw Object.assign(new Error('offline'),{offline:true});}if(!r.ok)throw Object.assign(new Error('missing '+r.status),{offline:true});return r.arrayBuffer();}};}

  /* ---------- his catalogue ---------- */
  function bk(x){const has=mine(x.id);return`<button class="lbk" data-lb="${x.id}"><span class="lc"><img src="${cover(x)}" alt="" loading="lazy">${has?`<i>${I.check}</i>`:''}</span><b>${esc(x.t)}</b><span>${esc(x.a)}</span></button>`;}
  async function open(){
    const sh=openSheet({title:'Free Books'});sh.el.classList.add('stsh','lib');sh.body.innerHTML='<p class="lmsg">Fetching the catalogue…</p>';let all;
    try{all=await list();}catch(e){sh.body.innerHTML='<p class="lmsg">The catalogue needs the internet. Try again when you’re connected.</p>';return;}
    if(!sh.el.isConnected)return;
    const rows=ROWS.map(([k,n])=>[n,k==='quick'?QUICK.map(id=>all.find(x=>x.id===id)).filter(Boolean):all.filter(x=>x.g===k)]);
    sh.body.innerHTML=`<label class="lfind">${I.find}<input type="search" id="lq" placeholder="Search ${all.length} classics" enterkeyhint="search" autocomplete="off" autocapitalize="off"></label><div id="lr"></div>`;
    const box=$('#lr',sh.body),home=()=>{box.innerHTML=`<button class="lguide" data-lb="guide"><img src="${cover(GUIDE)}" alt=""><span><b>${GUIDE.t}</b><i>${GUIDE.h}</i></span></button>`+rows.map(([n,l])=>`<section class="lrow"><h3>${n}</h3><div class="lsh">${l.map(bk).join('')}</div></section>`).join('')+'<p class="lfoot">All out of copyright, from the lovely editions made by the volunteers at Standard Ebooks. Yours to keep, and read offline.</p>';};home();
    const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').toLowerCase();
    $('#lq',sh.body).addEventListener('input',e=>{const q=plain(e.target.value.trim());if(!q)return home();const l=all.filter(x=>q.split(/\s+/).every(w=>plain(x.t+' '+x.a+' '+x.h).includes(w)));box.innerHTML=l.length?`<div class="lgrid">${l.map(bk).join('')}</div>`:'<p class="lmsg">He doesn’t have that one. You can still add your own with New Book.</p>';});
    sh.body.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(b){document.activeElement&&document.activeElement.blur();card(b.dataset.lb==='guide'?GUIDE:all.find(x=>x.id===b.dataset.lb),sh);}});
  }
  // one book, up close
  function card(x,from){
    const has=mine(x.id),sh=openSheet({half:true,right:{label:'Close'}});sh.el.classList.add('stsh','lcard');
    sh.body.innerHTML=`<div class="lbig"><img src="${cover(x)}" alt=""><div><h2>${esc(x.t)}</h2><p class="la">${esc(x.a)}</p>${x.w?`<p class="lt">${I.clock||''}About ${time(x)}</p>`:''}</div></div><p class="lh">${esc(x.h)}</p><button class="lget" data-go>${has?'Read It':'Check Out'}</button>${has?'<p class="lon">It’s already on your shelf</p>':''}`;
    $('[data-go]',sh.body).onclick=()=>{sh.close();from&&from.close();if(has){pickScene(has.id);return;}get(x);};
  }
  function get(x){if(SET.tab!=='repair'){goTab('repair');setTimeout(()=>Repair.bringUp([file(x)]),700);}else Repair.bringUp([file(x)]);}
  // the guide, from the Shelf's ••• menu: straight to it, and back onto the shelf if it isn't there any more
  async function guide(){
    const b=mine('guide');if(b){if(isAshes(b)||isEaten(b)||!b.hasFile)openBook(b.id);else takeOut(b.id);return;}
    const t=toast('Finding the guide…',{sticky:true});const r=await importFiles([file(GUIDE)],{quiet:true});t.close();
    const id=[...r.added,...r.back,...r.dup][0];if(id)toast('The guide is on your shelf',{action:{label:'Read It',on:()=>pickScene(id)}});else toast('The guide needs the internet the first time');
  }

  /* ---------- a brand-new shelf ---------- */
  // two short classics and the guide, once, for somebody who has never had a book here
  let laying=false;
  async function first(){
    if(SET.starter||laying)return;if(BOOKS.length||DB.mem||Stats._sessions().length||(SET.gone&&SET.gone.length)){SET.starter=1;saveSettings();return;}
    laying=true;render();let r=null;
    try{const all=await list();r=await importFiles([...FIRST.map(id=>file(all.find(x=>x.id===id))),file(GUIDE)],{quiet:true});}catch(e){console.warn('first books',e);}
    laying=false;if(r&&r.added.length){for(const id of r.added){const b=book(id);if(b){b.starter=1;await DB.put('books',b);}}SET.starter=1;saveSettings();}   // (no internet: it tries again next time)
    render();
  }
  return{open,guide,first,laying:()=>laying,file,GUIDE,list};
})();
