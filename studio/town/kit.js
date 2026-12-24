// Town kit: everything a "In this town..." episode needs. See TOWN.md.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};export const W=1080,H=1920,TM=window.TIMING,L=Object.fromEntries(TM.lines.map(l=>[l.id,l]));
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},pr=(a,b,x)=>cl((x-a)/(b-a)),
 back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2},hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
export const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
export const sc=new T.Scene();sc.fog=new T.Fog(0xcfe9ff,70,210);export const cam=new T.PerspectiveCamera(40,W/H,.1,600);
export const hemi=new T.HemisphereLight(0xdcecff,0xd9b48a,1.75);sc.add(hemi);export const sun=new T.DirectionalLight(0xfff0d2,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:90});sun.shadow.bias=-.0005;sun.shadow.normalBias=.035;sun.shadow.radius=4;sc.add(sun,sun.target);
export const lamp=new T.PointLight(0xffc27a,0,40,1.6);sc.add(lamp);
const mats={};export const M=(c,e=0)=>mats[c+'_'+e]??=new T.MeshLambertMaterial({color:c,emissive:e?c:0,emissiveIntensity:e});
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p&&p.add(g);return g};
const add=(o,x,y,z,p)=>{o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
export const box=(w,h,d,m,x=0,y=0,z=0,p,rd=.06)=>add(new T.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(rd,w/2.1,h/2.1,d/2.1)),typeof m==='number'?M(m):m),x,y,z,p);
export const ball=(s,m,x=0,y=0,z=0,p)=>add(new T.Mesh(new T.SphereGeometry(s,20,14),typeof m==='number'?M(m):m),x,y,z,p);
export const cyl=(a,b,h,m,x=0,y=0,z=0,p,n=24)=>add(new T.Mesh(new T.CylinderGeometry(a,b,h,n),typeof m==='number'?M(m):m),x,y,z,p);
// canvas textures
export const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw&&draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.redraw=f=>{f(x,w,h);t.needsUpdate=true};return t};
export const panel=(w,h,tex,x,y,z,p,lit=1)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),lit?new T.MeshLambertMaterial({map:tex,transparent:true,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:lit===1?0:lit}):new T.MeshBasicMaterial({map:tex,transparent:true}));o.position.set(x,y,z);o.receiveShadow=!!lit;p&&p.add(o);return o};
export const text=(s,{w=512,h=128,bg='#fff',fg='#222',size=70,font='800 {}px Montserrat',r:rad=0}={})=>canvasTex(w,h,x=>{x.clearRect(0,0,w,h);if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,w,h,rad);x.fill()}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let z=size;do{x.font=font.replace('{}',z);z-=4}while(z>12&&Math.max(...s.split('\n').map(l=>x.measureText(l).width))>w*.92);const ls=s.split('\n');ls.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(ls.length-1)/2)*z*1.25+3))});
// sky, sun position, time of day
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{n:{value:0},d:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p;uniform float n,d;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float y=p.y;vec3 a=mix(vec3(.74,.90,1.),vec3(.13,.47,.88),smoothstep(-.02,.5,y));vec3 k=mix(vec3(1.,.66,.42),vec3(.42,.34,.72),smoothstep(-.02,.42,y));vec3 b=mix(vec3(.16,.19,.42),vec3(.03,.05,.17),smoothstep(-.02,.5,y));float s=h(floor(p*110.));if(s>.9975&&y>.04)b+=.75;vec3 c=mix(mix(a,k,d),b,n);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
sc.add(new T.Mesh(new T.SphereGeometry(400,32,20),skyM));
export const winM=new T.MeshLambertMaterial({color:0xfff0b8,emissive:0xffd873,emissiveIntensity:.35});export const bulbM=new T.MeshLambertMaterial({color:0xfff6d8,emissive:0xffe9a0,emissiveIntensity:.9});
const cA=new T.Color(),cB=new T.Color();
// time({night:0..1,dusk:0..1})
export const time=({night=0,dusk=0}={})=>{skyM.uniforms.n.value=night;skyM.uniforms.d.value=dusk;sc.fog.color.set(0xcfe9ff).lerp(cA.set(0xf2b48c),dusk).lerp(cB.set(0x1c2450),night);hemi.intensity=lerp(lerp(1.75,1.35,dusk),.62,night);hemi.color.set(0xdcecff).lerp(cA.set(0xffd9c0),dusk).lerp(cB.set(0x8fa2ff),night);sun.intensity=lerp(lerp(2.5,2.1,dusk),.55,night);sun.color.set(0xfff0d2).lerp(cA.set(0xffa866),dusk).lerp(cB.set(0x9db4ff),night);winM.emissiveIntensity=lerp(.35,1,Math.max(night,dusk*.6));bulbM.emissiveIntensity=lerp(.9,1.1,night)};
export const clouds=grp(sc);for(let i=0;i<16;i++){const g=grp(clouds,(hash(i+.3)-.5)*230,30+hash(i+50)*44,-70-hash(i+9)*110),s=2.6+hash(i+3)*2.4;for(let j=0;j<4;j++){const b=ball(s*[1,1.35,1.1,.7][j],M(0xffffff,.28),(j-1.5)*s*1.25,(j===1?.35:0)*s,0,g);b.scale.y=.62;b.castShadow=b.receiveShadow=false}box(s*5,s*.7,s*1.6,M(0xffffff,.28),0,-s*.35,0,g,s*.34).castShadow=false}
// ---------- town set
export const town=grp(sc);
const cob=canvasTex(512,512,(x,w)=>{x.fillStyle='#a8906e';x.fillRect(0,0,w,w);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=hash(i*9+j*31);x.fillStyle=`hsl(${34+v*8} ${26+v*10}% ${64+v*12}%)`;x.beginPath();x.roundRect(j*64+4+(i%2)*32,i*64+4,56,56,18);x.fill();if(i%2&&j===7){x.beginPath();x.roundRect(-28,i*64+4,56,56,18);x.fill()}}});cob.wrapS=cob.wrapT=T.RepeatWrapping;cob.repeat.set(16,16);
const flat=(w,d,m,x,y,z,p=town)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o};
flat(420,420,M(0x6cc04f),0,-.04,0);flat(46,44,new T.MeshLambertMaterial({map:cob}),0,0,0);{const q=new T.Mesh(new T.RingGeometry(7.2,8,64),M(0xc8694f));q.rotation.x=-Math.PI/2;q.position.y=.015;q.receiveShadow=true;town.add(q)}
flat(200,9,M(0x545b69),0,.01,26.5);for(let i=0;i<30;i++)flat(3,.28,M(0xffffff),-87+i*6,.02,26.5);box(200,.25,1.6,0xcfd3da,0,.06,21.6,town);
const HC=[0xff9ec4,0x8fd0ff,0xb79cf2,0xffd36e,0x9fe0b0,0xffa98a,0x9ad9e8,0xf4b6d8];
// shop(name, x, z, ry, color, height)
export const shop=(name,x,z,ry=0,c=0xff9ec4,h=9,w=8,sg='#2f6fd0')=>{const g=grp(town,x,0,z);g.rotation.y=ry;box(w,h,6,c,0,h/2,0,g,.12);box(w+.5,.6,6.5,0xffffff,0,h+.2,0,g,.12);
 const up=Math.floor((h-4.6)/2.7);for(let j=0;j<up;j++)for(const s of[-1,0,1]){box(1.5,1.9,.2,0xffffff,s*2.4,5.9+j*2.7,3,g,.05);box(1.15,1.5,.26,winM,s*2.4,5.9+j*2.7,3.02,g,.03);box(1.15,.09,.3,0xffffff,s*2.4,5.9+j*2.7,3.04,g,.02)}
 box(w-.4,3.1,.2,0x3b4a63,0,1.6,3,g,.05);for(const s of[-1,1])box(2.5,2.2,.26,winM,s*2.35,1.75,3.03,g,.04);box(1.5,2.8,.3,0xffffff,0,1.45,3.04,g,.05);box(1.1,1.6,.34,0x9fd8ff,0,1.9,3.06,g,.04);
 panel(w-.6,1.05,text(name,{w:768,h:112,bg:sg,fg:'#fff',size:84}),0,4.35,3.12,g);const n=9;for(let i=0;i<n;i++){const a=box((w-.2)/n,.14,1.7,i%2?0xffffff:sg==='#2f6fd0'?0x2f6fd0:new T.Color(sg).getHex(),-(w-.2)/2+(i+.5)*(w-.2)/n,3.5,3.75,g,.03);a.rotation.x=.42}return g};
export const tree=(x,z,s=1,p=town)=>{const g=grp(p,x,0,z);g.scale.setScalar(s);cyl(.32,.42,3,0x8a5a34,0,1.5,0,g);ball(1.9,0x3f9f45,0,4.3,0,g);ball(1.4,0x4cb552,1.2,3.7,.5,g);ball(1.35,0x379040,-1.2,3.8,-.3,g);ball(1.2,0x58c05c,.2,5.5,.2,g);return g};
export const lampPost=(x,z)=>{const g=grp(town,x,0,z);cyl(.12,.16,5.4,0x2c3140,0,2.7,0,g);cyl(.3,.36,.3,0x2c3140,0,.15,0,g);box(.75,.95,.75,bulbM,0,5.8,0,g,.08);box(1,.18,1,0x2c3140,0,6.35,0,g,.05);return g};
export const bench=(p,x,y,z,ry=0)=>{const g=grp(p,x,y,z);g.rotation.y=ry;for(let i=0;i<3;i++)box(4,.14,.36,0xb06a3a,0,1.02,-.42+i*.42,g,.04);for(let i=0;i<3;i++)box(4,.34,.12,0xb06a3a,0,1.5+i*.42,-.68,g,.04);for(const s of[-1,1]){box(.16,2.6,.16,0x2c3140,s*1.7,1.3,-.78,g);box(.16,1,.16,0x2c3140,s*1.7,.5,.45,g)}return g};
shop('BAKERY',-17,-19,0,HC[5],11);shop('OK TOYS',-8.6,-20.5,0,HC[1],13.5,8,'#d8453a');shop('ICE CREAM',0,-21,0,HC[0],11,8.6,'#e0589a');shop('DENTIST',8.7,-20.5,0,HC[4],13.5,8,'#1f9a8c');shop('HATS',17,-19,0,HC[2],11,8,'#7a4fd0');
shop('BOOKS',-24,-9,Math.PI/2,HC[3],11);shop('FRAME IT',-24,2,Math.PI/2,HC[6],13.5,8,'#d8453a');shop('BANK',24,-9,-Math.PI/2,HC[7],13.5);shop('GRINS',24,2,-Math.PI/2,HC[3],11,8,'#1f9a8c');
for(const[x,z,s]of[[-13,-12,1],[13,-12,1.05],[-17,9,1.1],[17,9,1],[-34,-30,1.8],[34,-30,1.9],[-12,-34,1.6],[12,-36,1.7]])tree(x,z,s);[[-9.5,-8],[9.5,-8],[-14,13],[14,13]].forEach(q=>lampPost(...q));
for(let i=0;i<7;i++){const b=ball(40,i%2?0x7ccb5a:0x6cbf50,-150+i*50,-24,-120-hash(i)*30,town);b.castShadow=false}
// bunting
for(const[a,b,z]of[[-20,-7,-14.5],[7,20,-14.5]])for(let i=0;i<=16;i++){const k=i/16,o=new T.Mesh(new T.ConeGeometry(.34,.7,3),M([0xff5a5a,0xffd23f,0x4aa3ff,0x5fcf7a][i%4]));o.rotation.x=Math.PI;o.scale.z=.12;o.position.set(lerp(a,b,k),6.6-Math.sin(k*Math.PI)*1.1,z);o.castShadow=true;town.add(o)}
// marquee: the big sign in the square. sign.set(x=>draw on 1024x640)
export const sign=(()=>{const g=grp(town,0,0,-9.5);for(const s of[-1,1])for(let i=0;i<8;i++)cyl(.34,.34,.62,i%2?0xffffff:0xe2453c,s*4.6,.31+i*.62,0,g);box(12.4,7.9,.9,0xffc93c,0,8.6,0,g,.3);const tex=canvasTex(1024,640);const f=panel(11.2,7,tex,0,8.6,.47,g,.18);f.receiveShadow=true;const B=[];for(let i=0;i<=17;i++)for(const y of[4.9,12.3])B.push([-5.95+i*.7,y]);for(let i=1;i<=9;i++)for(const x of[-5.95,5.95])B.push([x,4.9+i*.74]);B.forEach(([x,y])=>ball(.17,bulbM,x,y,.5,g).castShadow=false);
 const st=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,q=i%2?.62:1.45;st[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const s=new T.Mesh(new T.ExtrudeGeometry(st,{depth:.35,bevelEnabled:true,bevelSize:.08,bevelThickness:.08}),M(0xffdf3c,.25));s.position.set(0,14,-.15);s.castShadow=true;g.add(s);
 let key='';return{g,set(k,draw){if(k===key)return;key=k;tex.redraw((x,w,h)=>{x.fillStyle='#e2453c';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<24;i+=2){x.beginPath();x.moveTo(0,0);x.arc(0,0,900,i/24*6.283,(i+1)/24*6.283);x.fill()}x.restore();x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';draw(x,w,h)})}}})();
export const stroke=(x,s,X,Y,size,fill='#fff',st='#5a1712',lw=.2)=>{x.font=`900 ${size}px Montserrat`;x.lineWidth=size*lw;x.strokeStyle=st;x.strokeText(s,X,Y+size*.05);x.fillStyle=fill;x.fillText(s,X,Y)};
// ---------- people
const faceTex={};
// face options: eye normal|tired|wide|closed|happy|sad, mouth flat|smile|open|o|frown|grin, m 0..1 talk, lx,ly look
const drawFace=(x,f,o)=>{x.clearRect(0,0,256,256);const ink='#241a18',e=o.eye||'normal',lx=(o.lx||0)*9,ly=(o.ly||0)*8;
 for(const s of[-1,1]){const X=128+s*44,Y=104;x.save();if(e==='closed'||e==='happy'){x.strokeStyle=ink;x.lineWidth=8;x.lineCap='round';x.beginPath();e==='happy'?x.arc(X,Y+10,17,Math.PI*1.12,Math.PI*1.88):x.arc(X,Y-6,17,Math.PI*.14,Math.PI*.86);x.stroke()}else{const rx=e==='wide'?21:17,ry=e==='wide'?27:22;x.fillStyle='#fff';x.beginPath();x.ellipse(X,Y,rx,ry,0,0,7);x.fill();x.save();x.clip();x.fillStyle=f.iris||'#3a2418';x.beginPath();x.ellipse(X+lx,Y+2+ly,e==='wide'?9:12,e==='wide'?11:16,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X+lx+4,Y-4+ly,4,0,7);x.fill();if(e==='tired'||e==='sad'){x.fillStyle=f.lid;x.fillRect(X-30,Y-30,60,e==='tired'?28:20)}x.restore();x.strokeStyle=ink;x.lineWidth=e==='tired'?6:4;x.beginPath();if(e==='tired'){x.moveTo(X-19,Y-2);x.lineTo(X+19,Y-2)}else x.ellipse(X,Y,rx,ry,0,Math.PI*1.08,Math.PI*1.92);x.stroke();if(f.lash){x.lineWidth=5;for(const q of[0,1]){x.beginPath();x.moveTo(X+s*(12+q*5),Y-14+q*7);x.lineTo(X+s*(21+q*6),Y-22+q*9);x.stroke()}}}
  const by=Y-37-(o.brow||0)*9,ang=o.mad?.32:(e==='sad'||o.worry)?-.32:0;x.translate(X,by);x.rotate(s*-ang*-1*(-1));x.fillStyle=f.brow||ink;x.beginPath();x.roundRect(-19,-5,38,f.old?12:9,5);x.fill();x.restore();
  if(f.old){x.strokeStyle='rgba(60,30,20,.35)';x.lineWidth=3;x.beginPath();x.arc(X,Y+20,20,.5,2.4);x.stroke()}if(f.glasses){x.strokeStyle='#8a6a2a';x.lineWidth=6;x.beginPath();x.arc(X,Y+2,31,0,7);x.stroke()}}
 if(f.glasses){x.strokeStyle='#8a6a2a';x.lineWidth=6;x.beginPath();x.moveTo(115,104);x.lineTo(141,104);x.stroke()}if(f.stubble){x.fillStyle='rgba(50,30,20,.28)';for(let i=0;i<120;i++){const a=hash(i)*Math.PI,q=44+hash(i+3)*26;x.fillRect(128+Math.cos(a)*q*1.1,166+Math.sin(a)*q*.7,3,3)}}
 if(f.blush){x.fillStyle='rgba(255,110,110,.28)';for(const s of[-1,1]){x.beginPath();x.arc(128+s*72,142,16,0,7);x.fill()}}
 const m=o.m||0,Y=174;x.strokeStyle=ink;x.lineWidth=7;x.lineCap='round';if(m>0){x.fillStyle='#5a1420';x.beginPath();x.ellipse(128,Y,24-m*4,5+m*22,0,0,7);x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(100,Y-6-m*22,56,8+m*3);x.fillStyle='#e0606a';x.beginPath();x.ellipse(128,Y+8+m*16,15,8,0,0,7);x.fill();x.restore()}
 else{x.beginPath();const k=o.mouth||f.mouth||'flat';if(k==='flat'){x.moveTo(106,Y);x.lineTo(150,Y)}else if(k==='smile')x.arc(128,Y-22,30,.5,Math.PI-.5);else if(k==='frown')x.arc(128,Y+28,30,Math.PI+.6,-.6);else if(k==='o'){x.fillStyle='#5a1420';x.ellipse(128,Y,11,15,0,0,7);x.fill()}else if(k==='grin'){x.fillStyle='#fff';x.moveTo(94,Y-12);x.lineTo(162,Y-12);x.arc(128,Y-12,34,0,Math.PI);x.closePath();x.fill()}x.stroke()}
 if(f.stache){x.fillStyle=f.stache;x.beginPath();x.ellipse(110,150,26,11,-.2,0,7);x.ellipse(146,150,26,11,.2,0,7);x.fill()}};
const hairs={
 short(h,c){box(1.12,.4,1.1,c,0,1.0,-.02,h,.16);box(1.12,.62,.4,c,0,.78,-.38,h,.14);for(let i=0;i<4;i++){const q=box(.32,.24,.24,c,-.42+i*.28,.95,.5,h,.09);q.rotation.z=.2-i*.13}},
 messy(h,c){hairs.short(h,c);for(let i=0;i<5;i++){const q=box(.3,.42,.32,c,-.44+i*.22,1.24+(i%2)*.06,.1-(i%2)*.2,h,.1);q.rotation.z=.5-i*.25}},
 bald(h,c){for(const s of[-1,1])box(.2,.5,.75,c,s*.52,.62,-.12,h,.1);box(1.06,.5,.22,c,0,.62,-.47,h,.1)},
 bun(h,c){box(1.14,.46,1.12,c,0,.98,-.02,h,.2);box(1.14,.7,.45,c,0,.72,-.36,h,.16);ball(.34,c,0,1.42,-.1,h);for(const s of[-1,1])box(.2,.5,.5,c,s*.53,.72,.1,h,.1)},
 long(h,c){box(1.16,.42,1.14,c,0,1.0,-.02,h,.18);box(1.18,1.5,.42,c,0,.42,-.42,h,.16);for(const s of[-1,1])box(.22,1.2,.5,c,s*.55,.5,-.02,h,.1);box(.9,.22,.2,c,.05,.98,.5,h,.09)},
 afro(h,c){for(let i=0;i<26;i++){const a=i*2.4,y=hash(i)*.95;ball(.3,c,Math.cos(a)*.52,.62+y*.75,Math.sin(a)*.44-.16,h)}},
 pig(h,c){hairs.short(h,c);for(const s of[-1,1]){ball(.27,c,s*.72,.86,-.1,h);ball(.22,c,s*.8,.5,-.1,h)}},
 beret(h,c){hairs.bald(h,0xb9bdc4);const b=ball(.72,c,.04,1.06,0,h);b.scale.set(1,.36,1);box(1.08,.18,1.06,c,0,.92,0,h,.09);ball(.08,c,.04,1.33,0,h)},
 cap(h,c){hairs.short(h,0x3a2a20);box(1.16,.4,1.12,c,0,1.08,-.02,h,.16);box(1.0,.12,.6,c,0,.94,.68,h,.06)},
 beanie(h,c){box(1.14,.52,1.12,c,0,1.06,0,h,.24);box(1.18,.24,1.16,c,0,.86,0,h,.1);ball(.17,0xffffff,0,1.42,0,h)},none(){}};
let pid=0;
// person({skin,hair:[style,color],shirt,wear:'tee|jacket|dress|suit|hoodie|uniform',inner,pants,shoes,face:{lash,old,glasses,stubble,stache,brow,mouth}, s})
export const person=o=>{const id=pid++,g=grp(sc),b=grp(g,0,1.2,0),up=grp(b),S=o.skin||0xf3c9a0,C=o.shirt??0x4aa3ff,P0=o.pants??0x34518f;
 const lg=[-1,1].map(s=>{const l=grp(b,s*.3,0,0);box(.57,1.0,.6,o.wear==='dress'?S:P0,0,-.5,0,l,.05);box(.6,.26,.68,o.shoes??0x2b2b33,0,-1.07,.03,l,.06);return l});
 box(1.2,1.24,.64,C,0,.62,0,up,.07);const wear=o.wear||'tee';if(wear==='jacket'||wear==='suit'){box(.4,1.18,.04,o.inner??0xffffff,0,.62,.32,up,.01);if(wear==='suit')box(.13,.7,.05,0xc0392b,0,.82,.34,up,.02);for(const s of[-1,1]){const q=box(.2,.7,.05,C,s*.24,.86,.335,up,.02);q.rotation.z=s*.2}}
 if(wear==='uniform'||wear==='jacket'||wear==='suit'){box(1.22,.14,.67,0x3a2a1c,0,.05,0,up,.03);box(.18,.16,.05,0xe8c04a,0,.05,.34,up,.02)}if(wear==='uniform'){for(let i=0;i<4;i++)ball(.035,0xffffff,0,.3+i*.24,.33,up);box(.34,.3,.04,C,.32,.86,.33,up,.02)}
 if(wear==='hoodie'){box(.72,.34,.05,C,0,.28,.34,up,.06);for(const s of[-1,1])box(.04,.34,.04,0xffffff,s*.12,.98,.34,up,.01);box(.9,.3,.5,C,0,1.24,-.2,up,.12)}if(wear==='dress'){const q=cyl(.62,.98,1.15,C,0,-.42,0,b);q.scale.z=.72;box(1.26,.16,.7,0xffffff,0,1.2,0,up,.07)}
 const ar=[-1,1].map(s=>{const a=grp(up,s*.88,1.12,0);box(.53,.86,.58,C,0,-.33,0,a,.06);box(.49,.42,.54,S,0,-.92,0,a,.08);const h=grp(a,0,-1.1,0);a.hand=h;return a});
 const hd=grp(up,0,1.24,0);box(1.06,1.0,.98,S,0,.52,0,hd,.24);if(o.hair)hairs[o.hair[0]](hd,o.hair[1]);
 const F={...(o.face||{}),lid:'#'+new T.Color(S).multiplyScalar(.93).getHexString()};const fp=new T.Mesh(new T.PlaneGeometry(.98,.98),new T.MeshLambertMaterial({transparent:true}));fp.position.set(0,.5,.5);hd.add(fp);
 const k={g,b,up,lg,ar,hd,s:o.s||1,id};
 k.face=(q={})=>{const m=q.m?Math.max(1,Math.round(cl(q.m)*4))/4:0;const key=id+JSON.stringify([q.eye,q.mouth,m,Math.round((q.lx||0)*3),Math.round((q.ly||0)*3),q.brow,q.mad,q.worry]);fp.material.map=faceTex[key]??=canvasTex(256,256,x=>drawFace(x,F,{...q,m,lx:Math.round((q.lx||0)*3)/3,ly:Math.round((q.ly||0)*3)/3}));};
 // put(x,y,z,ry): resets the pose. Call first, each frame.
 k.put=(x,y,z,ry=0)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,ry,0);g.scale.setScalar(k.s);b.position.set(0,1.2,0);b.rotation.set(0,0,0);up.rotation.set(0,0,0);hd.rotation.set(0,0,0);hd.scale.set(1,1,1);lg.forEach(l=>l.rotation.set(0,0,0));ar.forEach(a=>a.rotation.set(0,0,0));k.face({});return k};
 k.walk=(t,sp=9,a=.75)=>{const q=Math.sin(t*sp);lg[0].rotation.x=q*a;lg[1].rotation.x=-q*a;ar[0].rotation.x=-q*a;ar[1].rotation.x=q*a;b.position.y=1.2+Math.abs(Math.cos(t*sp))*.09;return k};
 k.sit=()=>{lg.forEach(l=>l.rotation.x=-Math.PI/2);b.position.y=1.32;return k};// feet origin stays at floor; seat top at y=1.02
 k.wave=(t,i=1)=>{ar[i].rotation.z=(i?1:-1)*(2.65+Math.sin(t*13)*.3);return k};k.cheer=(t=0)=>{ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.55+Math.sin(t*16+i)*.15));return k};
 k.hold=(i=1,x=-1.35)=>{ar[i].rotation.x=x;return k};k.nod=(t,a=.1)=>{hd.rotation.x=Math.sin(t*8)*a;return k};g.visible=false;PEOPLE.push(k);return k};
export const PEOPLE=[];
export const crowd=n=>Array.from({length:n},(_,i)=>person({skin:[0xf3c9a0,0x8a5636,0xe0a878,0x6b4128,0xffdcc0][i%5],hair:[['short',0x7a3b1a],['afro',0x1d1a1a],['long',0xd8a53a],['cap',0xd8453a],['pig',0x1d1a1a],['messy',0xc8622a],['beanie',0x5a3aa8],['bun',0x5a3a22]][i%8],shirt:[0xd8453a,0x1f9a8c,0x7a4fd0,0xffb52e,0x3b7fd8,0x4caf50,0xffffff][i%7],wear:['tee','jacket','hoodie','tee','jacket'][i%5],pants:[0x34518f,0x3a3a46,0x6a4a30,0xe0589a][i%4],shoes:i%2?0xffffff:0x2b2b33,face:{lash:i%3===2,mouth:'smile'}}));
// ---------- particles, camera, talking
const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),300);im.frustumCulled=false;sc.add(im);const O=new T.Object3D(),C=new T.Color();let pc=0;
export const P=(x,y,z,s,c,a=0)=>{if(pc>=300||s<=0)return;O.position.set(x,y,z);O.scale.setScalar(s);O.rotation.set(a,a*1.3,a*.7);O.updateMatrix();im.setMatrixAt(pc,O.matrix);im.setColorAt(pc,C.set(c));pc++};
export const burst=(t,t0,x,y,z,n,cols,v=7,g=14,sz=.3,life=1.1)=>{const d=t-t0;if(d<0||d>life)return;for(let i=0;i<n;i++){const a=hash(i+t0)*6.28,u=.3+hash(i*3+t0)*.7;P(x+Math.cos(a)*v*u*d,y+v*(.5+hash(i*7))*d-g*d*d/2,z+Math.sin(a)*v*u*d,sz*(1-d/life)*(.5+hash(i*5)),cols[i%cols.length],d*6+i)}};
export const look=(px,py,pz,tx,ty,tz,f=40)=>{cam.position.set(px,py,pz);cam.fov=f;cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix()};export const shake=(a,t)=>{cam.position.x+=Math.sin(t*61)*a;cam.position.y+=Math.sin(t*73+1)*a};
export const talk=(t,who)=>{const l=TM.lines.find(l=>l.who===who&&t>=l.s-.03&&t<=l.e);if(!l)return 0;const v=TM.env[Math.min(TM.frames-1,Math.round(t*30))];return v>.12?v:0};
export const light=(x,y,z)=>{sun.target.position.set(x,y,z);sun.position.set(x+11,y+22,z+17);sun.target.updateMatrixWorld()};
// ---------- shots: list of [startTime, fn(t,u)]. fn places people, camera and light.
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');document.body.append(cv);
const words=[];for(const l of TM.lines){const ws=(l.caption||l.text).split(/\s+/),len=ws.map(w=>w.replace(/[^\w]/g,'').length+1.8+(/[.!?,]$/.test(w)?2.4:0)),tot=len.reduce((a,b)=>a+b);let a=l.s;ws.forEach((w,i)=>{const s=a;a+=len[i]/tot*(l.e-l.s);words.push({w:w.replace(/[.,!?"…]+$/g,'').replace(/^["…]+/,'').toLowerCase(),s,e:a,shout:!!l.shout,last:i===ws.length-1})})}
export const run=(shots,{over,capY=()=>1230}={})=>{window.CUTS=shots.map(s=>s[0]);window.shot=t=>{pc=0;PEOPLE.forEach(k=>k.g.visible=false);lamp.intensity=0;town.visible=clouds.visible=true;time({});let i=shots.length-1;while(shots[i][0]>t)i--;const s=shots[i];light(0,0,0);s[1](t,t-s[0],s);im.count=pc;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;r.render(sc,cam);x.drawImage(r.domElement,0,0);
  const w=words.findLast(w=>t>=w.s-.02&&t<w.e+(w.last?.22:0));if(w&&w.w){const z=w.shout?150:104,k=.84+.16*back(pr(w.s-.02,w.s+.1,t));x.save();x.translate(W/2,capY(t));x.scale(k,k);x.font=`900 ${z}px Montserrat`;const mw=x.measureText(w.w).width;if(mw>940)x.scale(940/mw,940/mw);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=z*.24;x.strokeStyle='#10140a';x.strokeText(w.w,0,z*.05);x.fillStyle='#e4ff1a';x.fillText(w.w,0,0);x.restore()}
  over&&over(x,t);return cv.toDataURL('image/jpeg',.93)};window.ready=Promise.all(['900 80px Montserrat','800 80px Montserrat'].map(f=>document.fonts.load(f)))};
