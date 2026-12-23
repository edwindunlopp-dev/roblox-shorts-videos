// dumps the CUE table (built from line timings in body.js) to ep7/cues.json for mix.py
import fs from 'fs';const L=Object.fromEntries(JSON.parse(fs.readFileSync('ep7/timing.json')).lines.map(l=>[l.id,l]));const s0=i=>L[i].s,e0=i=>L[i].e;
const c=eval(fs.readFileSync('ep7/body.js','utf8').match(/window\.CUE=(\(\(\)=>\{[\s\S]*?return c\}\)\(\))/)[1]);fs.writeFileSync('ep7/cues.json',JSON.stringify(c));
console.log(c.names.map((n,i)=>n+' '+c.cut[i].toFixed(2)).join(' | '))
