import {chromium} from 'playwright-core';import esbuild from 'esbuild';import fs from 'fs';import {spawn} from 'child_process';
const [,,ep,mode,...a]=process.argv;const tm=fs.readFileSync(ep+'/timing.json','utf8');
const js=(await esbuild.build({entryPoints:[fs.existsSync(ep+'/town.js')?ep+'/town.js':ep+'/scene.js'],bundle:true,write:false,format:'iife',minify:true})).outputFiles[0].text;
const fd='node_modules/@fontsource/luckiest-guy/files/';const ff=fs.readFileSync(fd+fs.readdirSync(fd).find(f=>/latin-400.*woff2$/.test(f)&&!/ext/.test(f))).toString('base64');
const br=await chromium.launch({executablePath:process.env.CHROME||fs.readdirSync('/opt/pw-browsers').filter(d=>/^chromium-\d+$/.test(d)).map(d=>'/opt/pw-browsers/'+d+'/chrome-linux64/chrome')[0],args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
await p.setContent(`<style>@font-face{font-family:LG;src:url(data:font/woff2;base64,${ff})}</style><body></body>`);await p.evaluate(`window.TIMING=${tm}`);await p.addScriptTag({content:js});await p.evaluate(()=>window.ready);
const get=async t=>Buffer.from((await p.evaluate(t=>window.shot(t),t)).slice(23),'base64');
if(mode==='stills'){for(const t of a){const s=Date.now();fs.writeFileSync(`${ep}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,await get(+t));console.log(t,Date.now()-s)}}
else{const[f0,f1,out]=[+a[0],+a[1],a[2]];const tmp=out.replace('.mp4','.tmp.mp4');const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-g','60','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',tmp],{stdio:['pipe','inherit','inherit']});
 for(let f=f0;f<f1;f++){if(!ff.stdin.write(await get(f/30)))await new Promise(r=>ff.stdin.once('drain',r));if(f%60===0)console.log(f)}
 ff.stdin.end();const c=await new Promise(r=>ff.on('close',r));if(c===0)fs.renameSync(tmp,out)}
await br.close();
