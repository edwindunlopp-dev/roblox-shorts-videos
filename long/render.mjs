import {chromium} from 'playwright-core';import esbuild from 'esbuild';import fs from 'fs';import {spawn} from 'child_process';
const [,,ep,mode,...a]=process.argv;const tm=fs.readFileSync(ep+'/timing.json','utf8');const FPS=24;
const js=(await esbuild.build({entryPoints:[ep+'/film.js'],bundle:true,write:false,format:'iife',minify:true})).outputFiles[0].text;
const br=await chromium.launch({executablePath:process.env.CHROME||fs.readdirSync('/opt/pw-browsers').filter(d=>/^chromium-\d+$/.test(d)).map(d=>'/opt/pw-browsers/'+d+'/chrome-linux64/chrome')[0],args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.stack));p.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|swiftshader/i.test(m.text())&&console.log(m.text().slice(0,600)));
await p.setContent('<body></body>');await p.evaluate(`window.TIMING=${tm}`);await p.addScriptTag({content:js});await p.evaluate(()=>window.ready);
const get=async t=>Buffer.from((await p.evaluate(t=>window.shot(t),t)).slice(23),'base64');
if(mode==='items')console.log(JSON.stringify(await p.evaluate(()=>window.ITEMS)));
else if(mode==='stills'){fs.mkdirSync(ep+'/st',{recursive:true});for(const t of a){const s=Date.now();fs.writeFileSync(`${ep}/st/${(+t).toFixed(2).padStart(6,'0')}.jpg`,await get(+t));if(process.env.V)console.log(t,Date.now()-s)}}
else{const[f0,f1,out]=[+a[0],+a[1],a[2]];const tmp=out.replace('.mp4','.tmp.mp4');const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','15','-g','48','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',tmp],{stdio:['pipe','inherit','inherit']});
 for(let f=f0;f<f1;f++){if(!ff.stdin.write(await get(f/FPS)))await new Promise(r=>ff.stdin.once('drain',r));if(f%240===0)console.log(f)}
 ff.stdin.end();const c=await new Promise(r=>ff.on('close',r));if(c===0)fs.renameSync(tmp,out)}
await br.close();
