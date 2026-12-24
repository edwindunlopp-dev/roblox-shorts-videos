// writes ep12/cues.json for mix.py, from the CUE block in body.js; prints shot midpoints
import fs from 'fs';const tm=JSON.parse(fs.readFileSync('ep12/timing.json'));const L=Object.fromEntries(tm.lines.map(l=>[l.id,l]));
let b=fs.readFileSync('ep12/body.js','utf8');b=b.slice(b.indexOf('const s0='),b.indexOf('const RED='));const c=new Function('L','window',b+';return CUE')(L,{});
fs.writeFileSync('ep12/cues.json',JSON.stringify(c));console.error(c.names.map((n,i)=>n+' '+c.cut[i].toFixed(2)).join(' | '));
console.log(c.cut.map((q,i)=>((q+(c.cut[i+1]||tm.T))/2).toFixed(2)).join(' '));
