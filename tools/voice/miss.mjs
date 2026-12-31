import * as G from './g2p.js'; import fs from 'fs'; import zlib from 'zlib';
G.loadWords(zlib.gunzipSync(fs.readFileSync('words.gz')).toString()); const f=JSON.parse(fs.readFileSync('../freq.json')); const E=Array.isArray(f)?f:Object.entries(f); const s=G.watch(); let tot=0,g=0; const o=[];
for(const [w,n] of E){ if(!/[a-z]/.test(w))continue; const b=s.size; const p=G.word(w.replace(/’/g,"'")); tot+=n; if(s.size>b){g+=n;o.push([n,w,p]);} }
console.log(tot,'guessed',(g/tot*100).toFixed(2)+'%'); console.log(o.sort((a,b)=>b[0]-a[0]).slice(0,330).map(x=>x[1]+' '+x[2]).join(' | '));
