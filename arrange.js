// Where every book belongs (v51). All has a layout of its own, gaps included (SET.slots: book id -> shelf spot), and
// Want to Read and each collection you made has an order (SET.ords: collection id -> book ids). Only putting a book
// somewhere on purpose changes these: a book that's thrown, knocked off or left on the floor still has its place.
// Uses index.html's globals.
const Arrange=(()=>{
  const inside=c=>BOOKS.filter(b=>inColl(b,c));
  // you choose the order of these; Reading, Finished and Not Started go by date
  const yours=c=>c==='want'||COLLS.some(x=>x.id===c);
  const editable=c=>c==='all'||yours(c);
  const spot=s=>Number.isInteger(s)&&s>=0;

  // All: every book gets a spot of its own. New ones go after the last book, so the gaps you left stay gaps
  function slots(){
    if(!BOOKS.length)return{};   // (nothing loaded yet: don't take that for an empty library)
    const old=SET.slots||{},out={},taken=new Set(),rest=[];
    for(const b of BOOKS){const s=old[b.id];if(spot(s)&&!taken.has(s)){out[b.id]=s;taken.add(s);}else rest.push(b);}
    if(rest.length){
      if(!SET.arranged){let i=0;for(const b of sortBooks(rest)){while(taken.has(i))i++;out[b.id]=i;taken.add(i);}}   // (up to v50, they filled the gaps)
      else{let i=Math.max(-1,...taken)+1;for(const b of rest.sort((x,y)=>x.addedAt-y.addedAt))out[b.id]=i++;}
    }
    if(!SET.arranged){SET.arranged=1;SET.slots=out;saveSettings();}
    else if(rest.length||Object.keys(old).length!==BOOKS.length){SET.slots=out;saveSettings();}
    return out;
  }
  function list(c){
    if(c==='reading')return inside(c).sort((a,b)=>b.lastOpenedAt-a.lastOpenedAt);
    if(c==='finished')return inside(c).sort((a,b)=>(b.finishedAt||0)-(a.finishedAt||0));
    if(c==='unread')return inside(c).sort((a,b)=>b.addedAt-a.addedAt);
    const s=slots(),l=inside(c).sort((a,b)=>s[a.id]-s[b.id]);if(c==='all')return l;
    // books that never got a place in this collection's order go at the end, the way they stand in All
    const o=(SET.ords||{})[c]||[],at=new Map(o.map((id,i)=>[id,i]));
    return l.map((b,i)=>[at.has(b.id)?at.get(b.id):1e6+i,b]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  }
  // what the bookcase should look like: the chip's books from the top, then all the others from the next empty shelf
  function layout(c,cols){
    const all=slots();if(c==='all')return{key:c,slots:all,group:null,edit:true};
    const g=list(c),ids=new Set(g.map(b=>b.id)),out={};g.forEach((b,i)=>{out[b.id]=i;});
    let i=Math.max(1,Math.ceil(g.length/cols))*cols;const first=i;
    for(const b of BOOKS.filter(b=>!ids.has(b.id)).sort((a,b)=>all[a.id]-all[b.id]))out[b.id]=i++;
    return{key:c,slots:out,group:ids,rest:first,edit:yours(c)};
  }
  // a new order for a chip's books. In All they share out the spots they already have, so gaps stay where they are
  function set(c,ids){
    const now=list(c).map(b=>b.id),has=new Set(now);ids=ids.filter((x,i)=>has.has(x)&&ids.indexOf(x)===i);
    now.forEach((id,i)=>{if(!ids.includes(id))ids.splice(Math.min(i,ids.length),0,id);});   // (one that's missing just now keeps its place)
    if(c==='all'){const s=slots(),free=now.map(id=>s[id]).sort((a,b)=>a-b),out={};ids.forEach((id,i)=>{out[id]=free[i];});SET.slots=out;}
    else if(yours(c))SET.ords={...(SET.ords||{}),[c]:ids};
    saveSettings();
  }
  // something was moved on the bookcase itself
  function moved(c,order,loose,at){
    SET.loose=loose||{};
    if(c==='all'){const used=new Set(Object.values(at)),keep={};for(const [id,s] of Object.entries(SET.slots||{}))if(!(id in at)&&!used.has(s))keep[id]=s;SET.slots={...keep,...at};}
    else if(yours(c)&&order.length){set(c,order);return;}
    saveSettings();
  }
  // books going into a collection go to the end, in the order you picked them; coming out, they give up their place
  function put(c,ids,on){
    if(!yours(c))return;const o=list(c).map(b=>b.id).filter(id=>!ids.includes(id));SET.ords={...(SET.ords||{}),[c]:on?[...o,...ids]:o};saveSettings();
  }
  function drop(c){if(SET.ords&&SET.ords[c]){delete SET.ords[c];saveSettings();}}
  const BY={title:(a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true,sensitivity:'base'}),author:(a,b)=>a.author.localeCompare(b.author,undefined,{sensitivity:'base'})||BY.title(a,b),recent:(a,b)=>Math.max(b.lastOpenedAt||0,b.addedAt)-Math.max(a.lastOpenedAt||0,a.addedAt)};
  // sorting is something you do once: it sets the order, and you can still move books about afterwards
  function sort(c,by){const was={slots:{...(SET.slots||{})},ords:{...(SET.ords||{})}};set(c,list(c).sort(BY[by]).map(b=>b.id));return()=>{SET.slots=was.slots;SET.ords=was.ords;saveSettings();};}
  return{list,layout,set,moved,put,drop,sort,editable,yours};
})();
