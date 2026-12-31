import * as G from './g2p.js'; import fs from 'fs'; import zlib from 'zlib';
const t=zlib.gunzipSync(fs.readFileSync('words.gz')).toString(); G.loadWords(t); const ok=new Set(fs.readFileSync('../kitten-nano-en-v0_8-fp32/tokens.txt','utf8').split('\n').map(l=>l.slice(0,l.lastIndexOf(' '))||' ')); const bad={};
for(const l of t.split('\n')) for(const c of l.split('\t')[1]||'') if(!ok.has(c)) bad[c]=(bad[c]||0)+1; console.log(bad); 
const names=fs.readFileSync('g2p.js','utf8').match(/=[^\s`']+/g).join(''); console.log([...new Set(names)].filter(c=>!ok.has(c)&&!/[\x00-\x7f]/.test(c)));
