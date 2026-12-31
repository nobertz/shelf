import {loadWords,sounds} from './g2p.js'; import fs from 'fs'; import zlib from 'zlib';
loadWords(zlib.gunzipSync(fs.readFileSync('words.gz')).toString());
const T=fs.readFileSync(0,'utf8').split('\n').filter(Boolean); const t0=Date.now(); const o=T.map(t=>sounds(t).ph); if(process.argv[2])fs.writeFileSync(process.argv[2],o.join('\n')); else o.forEach((x,i)=>console.log(T[i],'\n   ',x)); console.error(T.length,'in',Date.now()-t0,'ms');
