/* Storage & Backup. Two kinds: a small one (notes, progress and history), and a full one with the book files in it.
   The full one is an ordinary zip: backup.json, and a books folder anyone can open without this app.
   Nothing here holds the whole library in memory at once: book files are read, checked and stored one at a time. */
const Zip={
  table:(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})(),
  async crc(blob){let c=0xFFFFFFFF;const T=this.table,step=16777216;for(let at=0;at<blob.size;at+=step){const a=new Uint8Array(await blob.slice(at,at+step).arrayBuffer());for(let k=0;k<a.length;k++)c=T[(c^a[k])&255]^(c>>>8);}return(c^0xFFFFFFFF)>>>0;},
  head(sig,name,crc,size,at){
    const d=new Date(),n=new TextEncoder().encode(name),local=at==null,v=new DataView(new ArrayBuffer(local?30:46));let o=0;const u2=x=>{v.setUint16(o,x,true);o+=2;},u4=x=>{v.setUint32(o,x>>>0,true);o+=4;};
    u4(sig);if(!local)u2(20);u2(20);u2(0x800);u2(0);u2(d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1);u2(d.getFullYear()-1980<<9|d.getMonth()+1<<5|d.getDate());u4(crc);u4(size);u4(size);u2(n.length);u2(0);
    if(!local){u2(0);u2(0);u2(0);u4(0);u4(at);}return[v.buffer,n];
  },
  // files: [{name, blob}]. The books stay where they are on disk; the zip only points at them
  async make(files,step){
    const parts=[],dir=[];let at=0,dl=0;
    for(let i=0;i<files.length;i++){step&&step(i,files.length);const {name,blob}=files[i],crc=await this.crc(blob),h=this.head(0x04034b50,name,crc,blob.size),c=this.head(0x02014b50,name,crc,blob.size,at);
      parts.push(...h,blob);dir.push(...c);at+=30+h[1].length+blob.size;dl+=46+c[1].length;}
    const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,dl,true);e.setUint32(16,at,true);
    return new Blob([...parts,...dir,e.buffer],{type:'application/zip'});
  },
  async list(f){
    const n=Math.min(f.size,65557),t=new DataView(await f.slice(f.size-n).arrayBuffer());let e=n-22;while(e>=0&&t.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('not a zip');
    const len=t.getUint32(e+12,true),at=t.getUint32(e+16,true),v=new DataView(await f.slice(at,at+len).arrayBuffer()),out=[];
    for(let o=0;o+46<=len&&v.getUint32(o,true)===0x02014b50;){const nl=v.getUint16(o+28,true),name=new TextDecoder().decode(new Uint8Array(v.buffer,o+46,nl));out.push({name,method:v.getUint16(o+10,true),packed:v.getUint32(o+20,true),size:v.getUint32(o+24,true),at:v.getUint32(o+42,true)});o+=46+nl+v.getUint16(o+30,true)+v.getUint16(o+32,true);}
    return out;
  },
  // one file out of the zip, in memory of its own
  async get(f,x){
    const h=new DataView(await f.slice(x.at,x.at+30).arrayBuffer()),s=x.at+30+h.getUint16(26,true)+h.getUint16(28,true),raw=f.slice(s,s+x.packed);
    if(x.method===8)return new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();if(x.method)throw new Error('packed');return raw.arrayBuffer();
  },
};
const MB=n=>n<1048576?`${Math.max(1,Math.round(n/1024))} KB`:n<1073741824?`${(n/1048576).toFixed(n<10485760?1:0)} MB`:`${(n/1073741824).toFixed(1)} GB`;
const Backup={
  async data(){return{app:'shelf',v:2,at:Date.now(),books:BOOKS,collections:COLLS,annots:await DB.all('annots'),sessions:await DB.all('sessions'),settings:SET};},
  save(blob,name,type){const file=new File([blob],name,{type});if(navigator.canShare&&navigator.canShare({files:[file]}))doShare({files:[file]},()=>download(blob,name));else download(blob,name);},
  async quick(){this.save(new Blob([JSON.stringify(await this.data())],{type:'application/json'}),`bad-books-backup-${Stats.key()}.json`,'application/json');},
  async full(step){
    const d=await this.data(),files=[],used=new Set();d.files=[];
    for(const b of BOOKS){if(!b.hasFile)continue;const r=await DB.get('files',b.id);if(!r||!r.blob)continue;
      const ext=Books.FILE_EXT[bookFmt(b)]||'pdf',base=safeName(b.title);let name=`books/${base}.${ext}`;for(let k=2;used.has(name.toLowerCase());k++)name=`books/${base} ${k}.${ext}`;used.add(name.toLowerCase());files.push({name,blob:r.blob});d.files.push({id:b.id,name});}
    if(files.reduce((n,f)=>n+f.blob.size,0)>4e9)throw Object.assign(new Error('too big'),{big:true});
    return Zip.make([{name:'backup.json',blob:new Blob([JSON.stringify(d)],{type:'application/json'})},...files],(i,n)=>step&&i&&step(i,n-1));
  },
  // either kind. Works out which it is from what's inside, not from its name
  async open(f){
    const h=new Uint8Array(await f.slice(0,4).arrayBuffer());let d=null,at=null;
    if(h[0]===0x50&&h[1]===0x4b){const l=(await Zip.list(f)).filter(x=>!/(^|\/)\._|__MACOSX/.test(x.name)),j=l.find(x=>/(^|\/)backup\.json$/.test(x.name));if(!j)return null;
      d=JSON.parse(new TextDecoder().decode(await Zip.get(f,j)));const top=j.name.slice(0,-11);at=n=>l.find(x=>x.name===top+n);}   // (someone may have unpacked it and zipped it up again inside a folder)
    else d=JSON.parse(await f.text());
    return d&&d.app==='shelf'?{d,at}:null;
  },
  async restore(f){
    const busy=toast('Restoring…',{sticky:true});let got=null;try{got=await this.open(f);}catch(e){console.warn(e);}
    if(!got){busy.close();toast('That isn’t a Bad Books backup file');return false;}
    const {d,at}=got,fresh=!BOOKS.some(b=>!b.starter);let back=0,bad=0;
    try{
      const mine=new Set((await DB.all('annots')).map(a=>a.id));await DB.putAll('collections',d.collections||[]);const save=[];
      for(const nb of d.books||[]){const ex=book(nb.id);
        if(ex){ex.lastPage=Math.max(ex.lastPage||0,nb.lastPage||0);ex.progress=Math.max(ex.progress||0,nb.progress||0);if(nb.finished&&!ex.finished){ex.finished=true;ex.finishedAt=nb.finishedAt||0;}ex.colls=[...new Set([...(ex.colls||[]),...(nb.colls||[])])];ex.title=nb.title;ex.author=nb.author;if(nb.damage){ex.damage=nb.damage;ex.coverDmg=nb.coverDmg||'';}ex.lastOpenedAt=Math.max(ex.lastOpenedAt||0,nb.lastOpenedAt||0);ex.readSeconds=Math.max(ex.readSeconds||0,nb.readSeconds||0);save.push(ex);}
        else save.push({...nb,hasFile:false});}
      await DB.putAll('books',save);await DB.putAll('annots',(d.annots||[]).filter(a=>!mine.has(a.id)));   // (one that's already here is newer than the backup's)
      await DB.putAll('sessions',d.sessions||[]);
      if(d.settings){restoreRecords(d.settings,fresh);SET.ords={...(d.settings.ords||{}),...(SET.ords||{})};SET.slots={...(d.settings.slots||{}),...(SET.slots||{})};saveSettings();}   // (the order you put things in)
      // then the books themselves, one at a time, leaving alone any that are here already
      const want=at?(d.files||[]).filter(x=>{const b=save.find(b=>b.id===x.id);return b&&!b.hasFile;}):[];
      if(want.length)try{navigator.storage.persist();}catch(e){}
      for(const x of want){busy.set(`Restoring book ${back+bad+1} of ${want.length}…`);const z=at(x.name);
        try{if(!z)throw new Error('missing');const b=save.find(b=>b.id===x.id),buf=await Zip.get(f,z);if(z.size&&buf.byteLength!==z.size)throw new Error('cut short');await DB.putFile(x.id,new Blob([buf],{type:Books.MIME[bookFmt(b)]||'application/octet-stream'}));b.hasFile=true;await DB.put('books',b);back++;}
        catch(e){if(e&&e.name==='QuotaExceededError')throw e;console.warn(x.name,e);bad++;}}
      await reloadBooks();await Stats.load();busy.close();render();
      toast(bad?`Restored, but ${bad} book${bad>1?'s':''} couldn’t be read from the backup`:back?`Everything’s back, with ${back} book${back>1?'s':''}`:'Backup restored',{ms:3200});return true;
    }catch(err){console.error(err);busy.close();await reloadBooks();render();toast(err&&err.name==='QuotaExceededError'?'There isn’t enough space on your phone to restore everything':'Couldn’t restore all of the backup. Try again');return false;}
  },
};
// goals you haven't changed here, the higher of each record, and books you'd finished and then removed.
// On a new phone, or a fresh copy of the app, how you like everything set up comes back too
function restoreRecords(s,fresh){
  if(fresh)for(const [k,v] of Object.entries(s))if(!['tab','coll','wreck','panes','far','loose','nerves','cross','hurt','racks','slots','ords','chaos','gone','hoopBest'].includes(k))SET[k]=v;
  if(!hasScene(SET.scene||''))SET.scene='';
  for(const k of ['goalMin','goalDays','goalBooks'])if(!SET[k]&&s[k])SET[k]=s[k];
  if((s.hoopBest||0)>(SET.hoopBest||0)){SET.hoopBest=s.hoopBest;if(L3.ok)Lib3D.setHoopBest(SET.hoopBest);}
  if(s.chaos){const c=Stats.chaos();for(const [k,n] of Object.entries(s.chaos))c[k]=Math.max(c[k]||0,n||0);}
  const at=x=>x.title+'|'+x.finishedAt,had=new Set((SET.gone||[]).map(at)),more=(s.gone||[]).filter(x=>!had.has(at(x)));if(more.length)SET.gone=[...(SET.gone||[]),...more];
}
async function storageSheet(){
  const sh=openSheet({title:'Storage & Backup'});
  let est='',persisted=false;
  // both can be slow to answer, so don't leave the sheet empty waiting for them
  const ask=f=>Promise.race([(async()=>f())().catch(()=>null),new Promise(r=>setTimeout(r,320,null))]);
  await Promise.all([ask(()=>navigator.storage.estimate()).then(e=>{if(e)est=`${MB(e.usage)} used`;}),ask(()=>navigator.storage.persisted()).then(v=>{persisted=!!v;})]);
  const size=BOOKS.reduce((n,b)=>n+(b.hasFile&&b.size||0)+(b.cover||'').length+(b.coverDmg||'').length,20000),none=!BOOKS.length;let ready=null,job=false;
  sh.body.innerHTML=`<div class="form bkup">
    <p>${BOOKS.length} book${BOOKS.length===1?'':'s'}${est?` · ${est}`:''}${DB.mem?' · <b style="color:var(--red)">temporary storage (nothing will be saved)</b>':''}</p>
    <p class="s">Your books are stored only on this device, inside this app. ${persisted?'Your phone has agreed to keep them.':'If you don’t open the app for a long time, iOS may clear them, so keep a backup.'}</p>
    ${persisted?'':'<button class="sbtn" data-a="persist">Ask to Keep Storage</button>'}
    <h3>Full Backup</h3><p class="s">Everything, with the books themselves. For a new phone, or adding the app again. About ${MB(size)}.</p>
    <button class="sbtn" data-a="full"${none?' disabled':''}>Make Full Backup</button>
    <h3>Quick Backup</h3><p class="s">Highlights, notes, bookmarks, drawings, progress, collections and goals, but not the books. Small enough to do often.</p>
    <button class="sbtn" data-a="export"${none?' disabled':''}>Save Quick Backup</button>
    <h3>Restore</h3><p class="s">Pick either kind of backup. Nothing you already have is lost. After a quick backup, books show a cloud: tap one and pick its file to reconnect it.</p>
    <button class="sbtn" data-a="import">Restore Backup…</button></div>`;
  sh.body.onclick=async e=>{
    const t=e.target.closest('[data-a]'),a=t?.dataset.a;
    if(a==='persist'){try{const ok=await navigator.storage.persist();toast(ok?'Storage will be kept':'iOS declined. Add the app to your Home Screen');}catch(err){}}
    if(a==='export')Backup.quick();
    if(a==='full'){
      if(ready){Backup.save(ready,`bad-books-full-backup-${Stats.key()}.zip`,'application/zip');return;}
      if(job)return;job=true;t.textContent='Getting your books ready…';
      try{ready=await Backup.full((i,n)=>{t.textContent=`Packing book ${i} of ${n}…`;});t.textContent=`Save Full Backup (${MB(ready.size)})`;t.classList.add('go');}
      catch(err){console.error(err);t.textContent='Make Full Backup';toast(err&&err.big?'Your library is over 4 GB, which is too big for one backup':'Couldn’t make the backup. Try again');}
      job=false;
    }
    if(a==='import'){const [f]=await pickFile('#jsonpick');if(f&&await Backup.restore(f))sh.close();}
  };
}
