import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TM=window.TIMING,L=Object.fromEntries(TM.lines.map(l=>[l.id,l]));
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,
 ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},pr=(a,b,x)=>cl((x-a)/(b-a));
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NoToneMapping;
const sc=new T.Scene();sc.fog=new T.Fog(0xffb98a,55,150);
const cam=new T.PerspectiveCamera(50,W/H,.1,400);
sc.add(new T.HemisphereLight(0xdff1ff,0xff9a5c,1.9));
const sun=new T.DirectionalLight(0xfff0d8,2.6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
const mats={};const M=(c,e=0)=>mats[c+'_'+e]??=new T.MeshLambertMaterial({color:c,emissive:e?c:0,emissiveIntensity:e});
const box=(w,h,d,m,x=0,y=0,z=0,p,rd=.09)=>{const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(rd,w/2.1,h/2.1,d/2.1)),typeof m==='number'?M(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p&&p.add(g);return g};
// sky + lava
sc.add(new T.Mesh(new T.SphereGeometry(300,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;void main(){float h=p.y;vec3 c=mix(vec3(1.,.70,.50),vec3(.98,.56,.62),smoothstep(-.02,.18,h));c=mix(c,vec3(.36,.38,.86),smoothstep(.12,.6,h));gl_FragColor=vec4(c,1.);}'})));
const lavaM=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:`varying vec3 w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){vec2 p=floor(w.xz*1.6)/1.6;float v=n(p*.32+vec2(t*.35,t*.2))*.65+n(p*.9-vec2(t*.3,-t*.25))*.35;
 vec3 c=mix(vec3(.86,.16,.05),vec3(1.,.42,.06),smoothstep(.3,.52,v));c=mix(c,vec3(1.,.80,.22),smoothstep(.6,.72,v));
 float d=distance(w,cameraPosition);gl_FragColor=vec4(mix(c,vec3(1.,.70,.50),smoothstep(50.,150.,d)),1.);}`});
const lava=new T.Mesh(new T.PlaneGeometry(500,500),lavaM);lava.rotation.x=-Math.PI/2;lava.position.y=-4;sc.add(lava);
for(let i=0;i<26;i++){const g=grp(sc,(hash(i)-.5)*150,10+hash(i+50)*36,-20-hash(i+9)*110);const s=2+hash(i+3)*3;
 for(let j=0;j<3;j++){const b=box(s*(2-j*.4),s*.7,s,M(0xffe6dc,.25),(j-1)*s*.9,(j%2)*s*.4,0,g,.4);b.castShadow=b.receiveShadow=false}}
// platforms
const plat=(x,y,z,w,d,top,side=0x8a5a3c,h=1.2)=>{const g=grp(sc,x,y,z);box(w,.45,d,top,0,-.22,0,g,.1);box(w-.25,h,d-.25,side,0,-.45-h/2,0,g,.12);return g};
plat(0,0,0,11,9,0x5fd068);box(8,2,6,0x6b4630,0,-2.4,0,sc,.3);
[[-4.4,.5,2],[4.6,.4,-2.5]].forEach(([x,y,z])=>{box(.5,1.6,.5,0x8a5a3c,x,.8,z,sc);box(1.8,1.3,1.8,0x3fb257,x,2.1,z,sc,.25);box(1.1,.9,1.1,0x55c96a,x,3,z,sc,.2)});
// sign
const signs=[];const mkSign=(p,x,y,z,s)=>{const c=document.createElement('canvas');c.width=640;c.height=400;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;
 const g=grp(p,x,y,z);g.scale.setScalar(s);box(.35,3,.35,0x6b4630,-1.6,1.2,0,g);box(.35,3,.35,0x6b4630,1.6,1.2,0,g);box(4.8,3.1,.35,0xffc93c,0,3.4,0,g,.15);
 const f=new T.Mesh(new T.PlaneGeometry(4.4,2.75),new T.MeshBasicMaterial({map:tx}));f.position.set(0,3.4,.19);g.add(f);signs.push([c,tx,g]);return g};
const sign1=mkSign(sc,-2.4,0,-3.4,1.05);
let sv=-1;const setSign=v=>{if(v===sv)return;sv=v;for(const[c,tx]of signs){const x=c.getContext('2d');x.fillStyle=v?'#157a4a':'#2b2350';x.fillRect(0,0,640,400);x.textAlign='center';x.fillStyle='#fff';x.font='82px LG';x.fillText('WINNERS',320,112);x.fillStyle=v?'#ffe14d':'#ff5a5a';x.font='250px LG';x.fillText(v,320,338);tx.needsUpdate=true}};
// steps, spinner
plat(0,0,-6.3,2.4,1.6,0xffc93c,0xd98a1e,.5);
const SZ=-12.5;plat(0,0,SZ,10,9,0x7d6bff,0x4a3cb8);
const spin=grp(sc,0,0,SZ);box(1.3,2.5,1.3,0x2b2350,0,1.25,0,spin,.2);box(1.7,.5,1.7,0xffc93c,0,2.6,0,spin,.15);const bar=grp(spin,0,1.95,0);
box(9.6,.6,.6,0xff4d5e,0,0,0,bar,.25);for(const s of[-1,1])for(let k=0;k<2;k++)box(.62,.63,.63,0xffffff,s*(2+k*1.8),0,0,bar,.25);
plat(0,0,-18.2,2.6,1.5,0xffc93c,0xd98a1e,.5);
// tiles
const tiles=[];for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){const g=grp(sc,j*2.5,0,-21-i*2.5);const m=new T.MeshLambertMaterial({color:(i+j)%2?0x37d5e6:0xf4fbff});box(2.3,.5,2.3,m,0,-.25,0,g,.12);tiles.push({g,i,j,m,base:m.color.clone()})}
const ledge=[plat(0,0,-35.8,9,5.5,0x5a4b66,0x3a3046)];ledge.push(box(.5,2,.5,0x3a3046,-3.8,1,-34.2,sc),box(.8,.8,.8,M(0xff9a2e,.9),-3.8,2.3,-34.2,sc));
// finish
const FY=5,FZ=-60;plat(0,FY,FZ,12,9,0xffd84d,0xe0962a,1.5);box(7,16,5,0xc9793a,0,FY-9.5,FZ,sc,.4);
const signF=mkSign(sc,-2.7,FY,FZ-3,1.05);
const arch=grp(sc);box(.7,5,.7,0xffffff,1.2,FY+2.5,FZ-3,arch);box(.7,5,.7,0xffffff,4.6,FY+2.5,FZ-3,arch);box(4.6,1,.9,0xff4d5e,2.9,FY+5.2,FZ-3,arch,.2);
// distant filler pillars
for(let i=0;i<22;i++){const s=i%2?1:-1,h=4+hash(i)*14;box(3+hash(i+4)*3,h,3+hash(i+7)*3,[0x7a4a6a,0x8d5570,0x6a4468][i%3],s*(16+hash(i+1)*26),-4+h/2,6-i*4.6,sc,.3)}
// KID
function kid(o){const g=grp(sc),b=grp(g,0,1.05,0);const lg=[-1,1].map(s=>{const l=grp(b,s*.29,0,0);box(.52,.85,.56,o.pants,0,-.42,0,l);box(.56,.28,.72,o.shoe,0,-.91,.07,l);return l});
 const up=grp(b,0,0,0);box(1.18,1.15,.68,o.shirt,0,.57,0,up,.14);box(.5,.32,.06,o.pants,0,.32,.35,up);if(o.pack)box(.9,.9,.4,o.pack,0,.62,-.5,up,.15);
 const ar=[-1,1].map(s=>{const a=grp(up,s*.82,1.02,0);box(.42,.72,.48,o.shirt,0,-.3,0,a);box(.38,.4,.42,o.skin,0,-.78,0,a);return a});
 const hd=grp(up,0,1.18,0);box(1.16,1.05,1.05,o.skin,0,.55,0,hd,.2);
 box(1.28,.42,1.18,o.hair,0,1.08,-.03,hd,.16);box(1.26,.75,.35,o.hair,0,.75,-.47,hd,.14);for(let i=0;i<4;i++){const h=box(.36,.5,.4,o.hair,-.45+i*.3,1.28+(i%2)*.1,.25-(i%2)*.15,hd,.12);h.rotation.z=.25-i*.17;h.rotation.x=.3}
 const ey=[-1,1].map(s=>{const e=grp(hd,s*.27,.6,.52);box(.3,.38,.06,0xffffff,0,0,0,e,.03);e.p=box(.15,.21,.05,0x2a1b3d,0,0,.03,e,.02);return e});
 const br=[-1,1].map(s=>box(.32,.09,.08,o.hair,s*.27,.88,.54,hd,.03));const mo=box(.36,.3,.06,0x6b1f33,0,.24,.52,hd,.02);
 const soot=grp(hd);if(o.hero){[[-.32,.3],[.4,.42],[.1,.85],[-.05,.1]].forEach(([x,y])=>box(.24,.17,.05,0x4a3f45,x,y,.53,soot,.02));}
 return{g,b,up,lg,ar,hd,ey,br,mo,soot}}
const MAX=kid({shirt:0xff7a1a,pants:0x2d4a8f,shoe:0xffffff,skin:0xf6c08f,hair:0x3b2a5c,pack:0x17b6a4,hero:1});
const EX=[0x44c767,0xe94f8a,0x4aa3ff,0xffd23f].map((c,i)=>kid({shirt:c,pants:0x333a55,shoe:0xffffff,skin:[0xb97a50,0xf6c08f,0x8a5636,0xf0b080][i],hair:[0x222,0x7a3b1a,0x111122,0xd8a53a][i]}));
const rk=(k,{x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1}={})=>{k.g.visible=true;k.g.position.set(x,y,z);k.g.rotation.set(rx,ry,rz);k.g.scale.setScalar(s);k.b.position.y=1.05;k.up.rotation.set(0,0,0);k.hd.rotation.set(0,0,0);k.lg.forEach(l=>l.rotation.set(0,0,0));k.ar.forEach((a,i)=>a.rotation.set(0,0,i?.12:-.12));k.ey.forEach(e=>{e.scale.set(1,1,1);e.p.position.x=0;e.p.scale.setScalar(1)});k.br.forEach((b,i)=>{b.position.y=.88;b.rotation.z=0});k.soot.visible=false};
const run=(k,t,sp=15,a=1)=>{const s=Math.sin(t*sp);k.lg[0].rotation.x=s*a;k.lg[1].rotation.x=-s*a;k.ar[0].rotation.x=-s*a*1.1;k.ar[1].rotation.x=s*a*1.1;k.b.position.y=1.05+Math.abs(Math.cos(t*sp))*.13*a;k.up.rotation.x=.16*a};
const flail=(k,t)=>{k.ar[0].rotation.z=-2.4+Math.sin(t*31)*.6;k.ar[1].rotation.z=2.4-Math.cos(t*29)*.6;k.lg[0].rotation.x=Math.sin(t*24);k.lg[1].rotation.x=-Math.sin(t*24);shock(k);k.mo.scale.set(1.2,1.7,1)};
const shock=k=>{k.ey.forEach(e=>{e.scale.set(1.2,1.25,1);e.p.scale.setScalar(.65)});k.br.forEach(b=>b.position.y=1.0)};
const brow=(k,a,y=0)=>{k.br[0].rotation.z=-a;k.br[1].rotation.z=a;k.br.forEach(b=>b.position.y=.88+y)};
// CAPY
const CP=(()=>{const F=0xa9713f,D=0x7d4f2b,g=grp(sc),b=grp(g,0,.42,0);const lg=[[-.36,.5],[.36,.5],[-.36,-.5],[.36,-.5]].map(([x,z])=>{const l=grp(b,x,0,z);box(.32,.45,.36,D,0,-.2,0,l);return l});
 box(1.16,.95,1.65,F,0,.42,-.05,b,.26);box(1.0,.2,1.3,0xbd8550,0,.0,-.05,b,.1);
 const hd=grp(b,0,.8,.72);box(1.0,1.0,.75,F,0,.3,.05,hd,.2);box(.74,.5,.6,0xc08a55,0,.02,.5,hd,.17);box(.4,.16,.12,0x4a2d1a,0,.19,.79,hd,.05);
 const ear=[-1,1].map(s=>box(.22,.24,.14,D,s*.38,.86,-.12,hd,.06));
 const ey=[-1,1].map(s=>{const e=grp(hd,s*.29,.52,.43);box(.32,.3,.08,0xffffff,0,0,0,e,.04);e.p=box(.17,.21,.06,0x24160f,s*-.01,-.02,.03,e,.03);e.lid=box(.38,.13,.13,0x8a5a2c,0,.12,.02,e,.04);e.cl=box(.36,.32,.11,0x94612f,0,0,.03,e,.05);e.ln=box(.27,.05,.04,0x4a2d1a,0,-.05,.1,e,.01);return e});
 const mo=box(.3,.12,.06,0x4a2017,0,-.1,.81,hd,.02);const or=grp(hd,0,.8,.02);box(.42,.38,.42,0xff9a1f,0,.2,0,or,.15);box(.2,.06,.12,0x3fb257,.08,.42,0,or,.02);
 return{g,b,lg,hd,ear,ey,mo,or}})();
const rc=({x=0,y=0,z=0,ry=0,s=1.15}={},t=0,o={})=>{CP.g.visible=true;CP.g.position.set(x,y,z);CP.g.rotation.set(0,ry,0);CP.g.scale.setScalar(s);const w=o.walk||0,q=Math.sin(t*9);
 CP.lg.forEach((l,i)=>l.rotation.x=(i===0||i===3?1:-1)*q*.55*w);CP.b.position.y=.42+Math.abs(q)*.04*w+Math.sin(t*2.4)*.012;CP.b.rotation.z=q*.035*w;CP.hd.rotation.set(o.hx||0,o.hy||0,o.hz||0);
 const bl=o.close||((t%2.9)<.12);CP.ey.forEach(e=>{e.cl.visible=e.ln.visible=!!bl;e.p.position.x=(o.look||0)*.05;e.p.position.y=-.02+(o.lookY||0)*.04});
 CP.ear.forEach((e,i)=>e.rotation.z=((t+i*.4)%1.9)<.16?.5*Math.sin(t*40):0);CP.or.visible=false};
// BOSS
const BS=(()=>{const R=0x4b2f3f,R2=0x35212f,G=M(0xff7a1a,.95),g=grp(sc),b=grp(g);box(9,8,6,R,0,0,0,b,.9);box(10,2.4,6.6,R2,0,-3.6,0,b,.6);
 [[-3.2,-1.6,1.4,.3],[3,-1.2,.3,1.6],[-1,-2.6,2.6,.28],[2.2,-2.4,.3,1.1],[-3.7,1,.28,1.5],[3.8,1.9,.9,.28]].forEach(([x,y,w,h])=>box(w,h,.2,G,x,y,2.96,b,.08));
 for(const s of[-1,1]){const h=box(1.1,2.4,1.1,0xffe0b0,s*3.5,4.7,0,b,.35);h.rotation.z=-s*.35;box(1.6,.9,1.6,R2,s*3.2,3.8,0,b,.3)}
 const ey=[-1,1].map(s=>{const e=grp(b,s*1.9,1.3,3);box(1.9,1.9,.25,M(0xffe14d,.75),0,0,0,e,.3);e.p=box(.75,1.1,.2,0x2a1020,0,0,.12,e,.12);e.h=box(.25,.3,.1,M(0xffffff,.9),.15,.28,.25,e,.05);return e});
 const br=[-1,1].map(s=>box(2.4,.6,.7,R2,s*1.9,2.7,3.1,b,.2));const mo=box(3,1.1,.3,0x1f0c18,0,-1,3,b,.2);const te=grp(b,0,-1,3.1);for(const s of[-1,1])box(.5,.6,.3,0xffe0b0,s*.95,.3,0,te,.1);
 const ar=[-1,1].map(s=>{const a=grp(sc);box(3.4,1,3,R,0,-.5,0,a,.35);for(let i=0;i<3;i++)box(.85,.8,1.3,R2,-1.05+i*1.05,-.4,1.9,a,.25);const f=box(1.7,14,1.7,R,0,-7.4,-.6,a,.4);return a});return{g,b,ey,br,mo,te,ar}})();
const rb=(x,y,z,o={},t=0)=>{BS.g.visible=true;BS.g.position.set(x,y+Math.sin(t*2)*.12,z);BS.g.rotation.set(o.rx||0,0,o.rz||0);const a=o.ang??.35;BS.br[0].rotation.z=-a;BS.br[1].rotation.z=a;BS.br.forEach(b=>b.position.y=2.7+(o.by||0));
 const bl=(t%3.3)<.13?.1:1;BS.ey.forEach(e=>{e.scale.set(1,(o.ey||1)*bl,1);e.p.position.set((o.lx||0)*.4,(o.ly||0)*.35,.12);e.h.position.set((o.lx||0)*.4+.17,(o.ly||0)*.35+.3,.25);e.p.scale.setScalar(o.pu||1)});
 BS.ar.forEach((h,i)=>{const p=(o.h||[])[i];h.visible=!!p;if(p)h.position.set(...p)})};
// particles
const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial(),260);im.frustumCulled=false;sc.add(im);const O=new T.Object3D(),C=new T.Color();let pc=0;
const P=(x,y,z,s,c,a=0)=>{if(pc>=260||s<=0)return;O.position.set(x,y,z);O.scale.setScalar(s);O.rotation.set(a,a*1.3,a*.7);O.updateMatrix();im.setMatrixAt(pc,O.matrix);im.setColorAt(pc,C.set(c));pc++};
const burst=(t,t0,x,y,z,n,cols,v=7,g=14,sz=.3,life=1.1)=>{const d=t-t0;if(d<0||d>life)return;for(let i=0;i<n;i++){const a=hash(i+t0)*6.28,u=.3+hash(i*3+t0)*.7;P(x+Math.cos(a)*v*u*d,y+v*(.5+hash(i*7))*d-g*d*d/2,z+Math.sin(a)*v*u*d,sz*(1-d/life)*(.5+hash(i*5)),cols[i%cols.length],d*6+i)}};
const smoke=(t,x,y,z,n=7)=>{for(let i=0;i<n;i++){const k=(t*.8+i/n)%1;P(x+Math.sin(i*9+t*2)*.25,y+k*1.6,z,.28*(1-k)+.05,0x6b6068,k*3)}};
const embers=(t,cx,cz)=>{for(let i=0;i<34;i++){const k=(t*.22+hash(i))%1;P(cx+(hash(i+20)-.5)*26,-4+k*13,cz+(hash(i+40)-.5)*22,.16*(1-k)+.04,i%2?0xffd23f:0xff7a1a,t*3+i)}};
const look=(px,py,pz,tx,ty,tz,f=50,roll=0)=>{cam.position.set(px,py,pz);cam.fov=f;cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(tx,ty,tz);cam.updateProjectionMatrix()};
const shake=(a,t)=>{cam.position.x+=Math.sin(t*61)*a;cam.position.y+=Math.sin(t*73+1)*a};
const talk=(t,who)=>{const l=TM.lines.find(l=>l.who===who&&t>=l.s-.03&&t<=l.e);return l?TM.env[Math.min(TM.frames-1,Math.round(t*30))]:0};
const CUE=window.CUE={cut:[0,1.45,3.5,4.65,6.62,8.62,10.2,14.0,16.85,19.3,22.05,23.95,25.6,27.0,29.05,31.75,33.75,35.65,37.35],bonk:7.42,drop:13.32,sink:14,rise:19.45,splash:22.75,lift:29.15,win:31.0,pop:38.62};
let bg=0;
function pose(t){pc=0;MAX.g.visible=CP.g.visible=BS.g.visible=false;BS.ar.forEach(a=>a.visible=false);EX.forEach(k=>k.g.visible=false);
 let sh=CUE.cut.length-1;while(CUE.cut[sh]>t)sh--;const u=t-CUE.cut[sh],m=talk(t,'MAX'),c=talk(t,'CAPY'),b=talk(t,'BOSS');bg=sh;
 lavaM.uniforms.t.value=t;setSign(t>=CUE.win?1:0);tiles.forEach(q=>{q.g.position.y=0;q.g.rotation.set(0,0,0);q.g.visible=true;q.m.color.copy(q.base)});
 bar.rotation.y=-(t-CUE.bonk)*4.4+.0;let lx=0,ly=0,lz=0;MAX.g.scale.setScalar(1);
 const fling=(k,t0,dir,i)=>{const d=t-t0;if(d<0||d>1.7)return;rk(k,{x:dir*(1+d*6),y:1+d*11-d*d*8,z:SZ+3+d*2,rx:d*6,rz:d*5*dir});flail(k,t+i)};
 if(sh===0){rk(MAX,{x:1.25,z:1.6,ry:-.1});const p=back(pr(.0,.3,t));MAX.ar[1].rotation.z=lerp(.1,2.75,p);MAX.ar[0].rotation.z=-.7;MAX.hd.rotation.y=Math.sin(t*5)*.12;MAX.up.rotation.z=-.05;shock(MAX);MAX.g.position.y=Math.abs(Math.sin(t*9))*.12;
  rc({x:-1.5,z:2,ry:.15},t,{look:.6});fling(EX[0],-.35,1,0);fling(EX[1],.15,-1,2);fling(EX[2],.6,1,4);look(0,1.6-u*.1,11.6-u*.6,0,2.5,-4,56);ly=0;lz=-4}
 else if(sh===1){rk(MAX,{x:1.25,z:-2.2,ry:-.3});MAX.ar[0].rotation.z=-1.75-Math.sin(t*12)*.12;MAX.ar[0].rotation.x=-.3;brow(MAX,.25,.06);MAX.hd.rotation.y=-.2;look(-1.3+u*.1,3.0,9.4-u*1.0,-1.45,2.5,-3,54);lz=-2}
 else if(sh===2){rc({x:-1.5,z:2,ry:.1},t,{look:0});if(!c)CP.mo.scale.x=1+Math.sin(t*16)*.35;look(-1.45,1.9,10.2-u*.5,-1.45,1.15,2,30);lz=2}
 else if(sh===3){rk(MAX,{x:0,z:-7.9+0,ry:0});MAX.g.position.set(0,0,-9);const f=ss(0,.3,u)*(1-ss(1.2,1.5,u));MAX.ar.forEach((a,i)=>{const s=i?1:-1;a.rotation.z=s*lerp(.15,2.3+Math.sin(t*10)*.1,f)});const th=ss(1.15,1.4,u);MAX.ar[1].rotation.z=lerp(MAX.ar[1].rotation.z,.3,th);MAX.ar[1].rotation.x=-1.9*th;brow(MAX,-.3,.03);MAX.hd.rotation.z=.08*Math.sin(t*6);
  bar.rotation.y=-(t)*4.4;spin.position.z=SZ-1.2;look(.8-u*.3,1.6,-3.4,0,1.95,-10,50);lz=-10}
 else if(sh===4){spin.position.z=SZ;const B=CUE.bonk;const d=t-B;bar.rotation.y=-d*4.4-Math.PI/2+.35;if(d<0){rk(MAX,{x:2.4,z:lerp(-6.5,SZ+1.4,pr(6.55,B,t)),ry:Math.PI});run(MAX,t,19);MAX.ar[0].rotation.x=-2.6}else{rk(MAX,{x:2.4+d*3.2,y:d*13-d*d*6,z:SZ+1.4+d*9,rx:-d*9,rz:d*5});flail(MAX,t);MAX.soot.visible=false}
  burst(t,B,2.6,2,SZ+2.2,26,[0xffe14d,0xffffff,0xff4d5e],9,12,.4,.7);look(3.4,4.2,1.8,1.4+Math.max(0,Math.min(d,.6))*2,1.8+Math.max(0,Math.min(d,.6))*5,SZ,54);if(d>0&&d<.35)shake(.18*(1-d/.35),t);lz=SZ+2}
 else if(sh===5){spin.position.z=SZ;bar.rotation.y=-t*4.4;rc({x:2.3,z:SZ+3.1-1+u*1.0-.2,ry:.0},t,{walk:t<L.short.s-.1||t>L.short.e?1:.0,look:0,lookY:.2});CP.g.position.z=SZ+.6+Math.min(u,.4)*1.5+Math.max(0,u-1.25)*1.5;look(2.5,1.25,SZ+7.4,2.1,1.5,SZ,46);lz=SZ}
 else if(sh===6){spin.position.z=SZ;const st=11.15,D=CUE.drop;const row=cl((t-st)/(D-.42-st))*3.55-1.05;const z=-21-row*2.5;const stop=D-.42;
  tiles.forEach(q=>{if(q.j)return;const hit=st+((q.i+1.05-.35)/3.55)*(D-.42-st);if(row<q.i-.4&&t<stop+.05)return;if(q.i>2.6)return;const d=t-hit-.18;if(t>hit)q.m.color.set(0xff4d5e);if(d>0){q.g.position.y=-d*d*13;q.g.rotation.x=d*1.5}});
  if(t<st){rk(MAX,{z:-18.2,ry:.0});MAX.ar[1].rotation.x=-1.4;MAX.ar[1].rotation.z=.4;brow(MAX,-.35);MAX.hd.rotation.y=.1;MAX.b.position.y=1.05-Math.abs(Math.sin(t*13))*.06;MAX.g.rotation.y=.0}
  else if(t<stop){rk(MAX,{z,ry:Math.PI});run(MAX,t,21,1.2)}
  else{const d=Math.max(0,t-D);rk(MAX,{z:-21-2.5*2.5,y:-d*d*22,ry:Math.PI*(1-ss(stop,stop+.18,t))});if(t<D){shock(MAX);MAX.hd.rotation.x=.45*ss(stop+.1,stop+.25,t);MAX.ar.forEach((a,i)=>a.rotation.z=(i?1:-1)*.9)}else flail(MAX,t);const q=tiles.find(q=>q.i===2&&!q.j);}
  const k=ss(st,st+.5,t);look(lerp(.6,3.2,k),lerp(1.9,4.4,k),lerp(-12.4,-15.2,k),0,lerp(1.9,.5,k),lerp(-19,-25,k),50);lz=-23;burst(t,D+.42,0,-3.8,-27.2,26,[0xffd23f,0xff7a1a,0xff4d1a],9,16,.6,.9)}
 else if(sh===7){const z=-24.2-u*1.15;rc({x:0,z,ry:Math.PI*0},t,{walk:.8,look:.0});CP.g.rotation.y=Math.PI;const f=ss(.25,.5,u);/* walk toward cam */CP.g.rotation.y=0;CP.g.position.z=-29.5+u*1.0;tiles.forEach(q=>{if(!q.j&&Math.abs(q.g.position.z-CP.g.position.z)<1.2){q.m.color.set(0x7dffa0);q.g.position.y=-.05}});CP.g.position.y=-.03;look(1.1-u*.25,1.9,-22.6+u*.8,0,1.15,-29,40);lz=-28}
 else if(sh===8){rk(MAX,{x:1.0,z:-35,ry:-.15});MAX.soot.visible=true;shock(MAX);const tr=Math.sin(t*50)*.03;MAX.g.position.x+=tr;MAX.ar.forEach((a,i)=>{a.rotation.z=(i?-1:1)*.35;a.rotation.x=-1.5});MAX.hd.rotation.y=Math.sin(t*4)*.25;brow(MAX,.35,.1);rc({x:-1.15,z:-34.7,ry:.1},t,{look:.7});if(!c)CP.mo.scale.x=1+Math.sin(t*16)*.3;smoke(t,1,3.4,-35);look(0,2.3,-24.9-u*.3,0,1.6,-35,46);lz=-35;if(u>1.7)shake(.05,t)}
 else if(sh===9){const y=lerp(-13,1.2,back(pr(CUE.rise,CUE.rise+.8,t)));const ro=t>L.dares.s&&t<L.dares.e?1:0;rb(0,y,-47,{ang:.42,ly:-.9,pu:.8,h:[[-7,y-1+ss(20,20.5,t)*2,-43.5],[7,y-1+ss(20,20.5,t)*2,-43.5]],rx:.1},t);rc({x:1.7,z:-36.2,ry:Math.PI},t,{hx:-.35});look(.6,2.6,-24.6,0,1.2,-46,54);shake(u<1?.13:ro*.09,t);burst(t,CUE.rise+.05,0,-3,-44,60,[0xffd23f,0xff7a1a,0xff4d1a],15,16,1.1,1.4);lz=-40}
 else if(sh===10){const j=pr(22.4,CUE.splash,t);rb(0,1.2,-49,{ang:.2,ly:-1,lx:-.1,by:.25},t);const fl=t>CUE.splash;rc({x:0,z:lerp(-37.5,-41,j),y:fl?-4.55+Math.sin(t*3)*.06:lerp(0,-4.4,j*j)+Math.sin(j*3.14)*2,ry:fl?.0:0},t,{close:t>22.95,hx:fl?-.18:0});CP.b.rotation.x=fl?-.12:-.3*Math.sin(j*3.14);burst(t,CUE.splash,0,-3.9,-41,34,[0xffd23f,0xff7a1a,0xff4d1a],6,15,.4,.8);if(fl)for(let i=0;i<8;i++){const k=(t*.9+i/8)%1;P(Math.cos(i*2.4)*1.5,-3.95+k*.35,-41+Math.sin(i*2.4)*1.3,.3*(1-k),0xffd98a,i)}
  look(.5,-1.9,-34.9-u*.2,0,-2.7,-41,44);sc.getObjectByName;lz=-41;ly=-4}
 else if(sh===11){rb(0,-.6,-47,{ang:-.12,by:.55,ly:-.75,rz:.09*ss(0,.5,u),pu:.7,ey:1.08,h:[null,[5.2,-1.2,-42]]},t);look(0,1.6,-24.5,0,-2.0,-46,46);lz=-44}
 else if(sh===12){rc({x:0,z:-41,y:-4.5+Math.sin(t*3)*.06,ry:.1},t,{hx:-.12,look:.3,lookY:.8,hz:.12*ss(0,.4,u)});for(let i=0;i<8;i++){const k=(t*.9+i/8)%1;P(Math.cos(i*2.4)*1.5,-3.95+k*.35,-41+Math.sin(i*2.4)*1.3,.3*(1-k),0xffd98a,i)}look(-.5,-2.0,-32.8-u*.2,0,-3.2,-41,32);lz=-41;ly=-4}
 else if(sh===13){rb(0,-1.4,-47,{ang:-.42,by:.35,ly:-.85,lx:.15,pu:1.25,rx:.12,h:[[-3.6,-2.1,-41.8],[3.6,-2.1,-41.8]]},t);look(0,1.2,-24.3-u*.9,0,-2.9,-46,44);lz=-44}
 else if(sh===14){const k=ss(CUE.lift+.1,30.55,t),hx=lerp(0,0,k),hy=lerp(-4,FY+.6,k)+Math.sin(k*3.14)*1.6,hz=lerp(-42,FZ+4.2,k);const land=t>30.7;rb(-7*k,lerp(-1,1.5,k),lerp(-49,-52,k),{ang:-.35,by:.5,ly:.4*k,lx:.8*k,pu:1.2,h:[null,[hx,hy-(land?(t-30.7)*3:0),hz-.0]]},t);
  const o=ss(30.6,30.95,t);rc({x:lerp(hx,1.2,o),y:lerp(hy,FY,o)+Math.sin(o*3.14)*1.1,z:lerp(hz,FZ+1.2,o),ry:0},t,{close:t<30.4});CP.ear.forEach((e,i)=>e.rotation.z=(i?-.35:.35)*Math.sin(k*3.14));
  look(lerp(5,1.2,k),lerp(1,FY+4.4,k),lerp(-27,FZ+13,k),lerp(0,0,k),lerp(-2,FY+2.4,k),lerp(-43,FZ,k),52);lz=lerp(-42,FZ,k);ly=FY*k}
 else if(sh===15){rk(MAX,{x:1.6,y:FY+Math.abs(Math.sin(t*9))*.28,z:FZ+1,ry:-.1});MAX.soot.visible=true;shock(MAX);MAX.ar.forEach((a,i)=>{a.rotation.z=(i?1:-1)*(2.5+Math.sin(t*22)*.25)});brow(MAX,.3,.14);MAX.hd.rotation.z=Math.sin(t*14)*.06;rc({x:-1.0,y:FY,z:FZ+1.6,ry:.2},t,{look:.9,hy:.25});smoke(t,1.6,FY+3.5,FZ+1);look(.2,FY+2.3,FZ+11.6-u*.4,.25,FY+1.75,FZ,48);lz=FZ;ly=FY}
 else if(sh===16){rc({x:-1,y:FY,z:FZ+1.6,ry:.12},t,{look:.3,hz:.07*Math.sin(t*2)});look(-.8,FY+1.9,FZ+9.8-u*.4,-.98,FY+1.15,FZ+1.6,30);lz=FZ;ly=FY}
 else if(sh===17){const y=lerp(-6,2.2,back(pr(35.6,36,t)));rb(0,y+FY-.6,FZ-13,{ang:-.3,by:.6,ly:-.5,pu:1.35,rz:Math.sin(t*5)*.04,h:[[-5.6,FY+.75,FZ-6.4],[5.6,FY+.75,FZ-6.4]]},t);signF.visible=false;look(0,FY+4.4,FZ+9.5,0,FY-.6,FZ-13,50);lz=FZ-8;ly=FY}
 else{rb(3.2,FY-.5,FZ-13,{ang:-.3,by:.6,ly:-.7,lx:-.5,pu:1.35},t);rk(MAX,{x:1.55,y:FY,z:FZ-.2,ry:-.4});MAX.soot.visible=true;const q=t>CUE.pop;shock(MAX);MAX.hd.rotation.y=-.3;MAX.hd.rotation.z=.12;MAX.mo.scale.set(.6,.35,1);smoke(t,1.55,FY+3.5,FZ+.2,5);rc({x:-.55,y:FY,z:FZ+2.2,ry:.05},t,{close:t>39.0,look:0});CP.or.visible=true;const d=pr(CUE.pop-.35,CUE.pop,t);CP.or.position.y=lerp(4,.8,d*d);const s=t-CUE.pop;if(s>0&&s<.3){CP.b.scale.set(1+.12*(1-s/.3),1-.14*(1-s/.3),1)}else CP.b.scale.set(1,1,1);burst(t,CUE.pop,-.55,FY+2.4,FZ+3,14,[0xff9a1f,0x3fb257,0xffe14d],4,9,.2,.6);
  const z=ss(0,2.4,u);look(.2,FY+2.4,FZ+lerp(12.8,10.6,z),lerp(.3,-.2,z),FY+1.7,FZ+1,lerp(48,42,z));lz=FZ;ly=FY}
 signF.visible=arch.visible=sh!==17;{const v=![11,12,13].includes(sh);ledge.forEach(o=>o.visible=v);if(!v)tiles.forEach(q=>q.g.visible=false);if(sh===11||sh===13)rc({x:0,z:-40,y:-4.5+Math.sin(t*3)*.06,ry:Math.PI},t)}CP.or.visible=sh===18&&t>CUE.pop-.33;sign1.visible=sh<3;
 if(t>=CUE.win&&sh>=14){const d=t-CUE.win;for(let i=0;i<120;i++){const k=(hash(i)*2+d*.55);if(k>2.6&&0)continue;const y=FY+9-((hash(i+3)*9+d*4)%11);if(d<1&&y<FY+9-d*9)continue;P((hash(i+7)-.5)*13+Math.sin(t*3+i)*.4,y,FZ-3+hash(i+9)*6,.17,[0xff4d5e,0xffe14d,0x37d5e6,0x7dffa0,0xffffff][i%5],t*5+i)}}
 embers(t,lx,lz);
 MAX.g.visible&&m&&MAX.mo.scale.set(.85+m*.4,.35+m*1.5,1);if(MAX.g.visible&&!m&&![4,6].includes(sh)&&sh<18)MAX.mo.scale.set(.8,.3,1);if(sh===6&&!m&&t<CUE.drop)MAX.mo.scale.set(.6,.9,1);if(sh===4&&t<CUE.bonk)MAX.mo.scale.set(1.2,.9,1);
 if(c||![2,8].includes(sh))CP.mo.scale.x=1;CP.mo.scale.y=.4+c*1.9;if(sh<17)CP.b.scale.set(1,1,1);if(sh!==10)CP.b.rotation.x=0;
 BS.mo.scale.set(b?.9+b*.3:(sh>=14?1.05:.8),.3+b*1.9,1);BS.te.position.y=-1+b*.2;
 im.count=pc;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;
 sun.target.position.set(lx,ly,lz);sun.position.set(lx+9,ly+22,lz+13);sun.target.updateMatrixWorld()}
// captions
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');document.body.append(cv);
const COL={MAX:'#ffd23f',CAPY:'#8dffb0',BOSS:'#ff9b6b'};
const caps=[];for(const l of TM.lines){const ws=l.text.split(' ');const len=ws.map(w=>w.replace(/[^\w]/g,'').length+1.6+(/[.!?,]$/.test(w)?2.2:0));const tot=len.reduce((a,b)=>a+b);let a=l.s;const w=ws.map((q,i)=>{const s=a;a+=len[i]/tot*(l.e-l.s);return{q:q.toUpperCase(),s,e:a}});let g=[];const fl=()=>{if(g.length)caps.push({who:l.who,w:g,s:g[0].s,e:g.at(-1).e});g=[]};w.forEach((q,i)=>{g.push(q);const n=w.length-i-1;if((g.length>=3&&n!==1)||/[.!?]$/.test(q.q)&&n)fl()});fl();caps.at(-1).e+=.28}
function draw(t){pose(t);r.render(sc,cam);x.drawImage(r.domElement,0,0);
 const g=caps.findLast(g=>t>=g.s-.02&&t<g.e);if(g){let sz=122;x.font=sz+'px LG';const lines=[];let ln=[];for(const w of g.w){if(ln.length&&x.measureText([...ln,w].map(q=>q.q).join(' ')).width>860){lines.push(ln);ln=[]}ln.push(w)}lines.push(ln);
  const p=.82+.18*back(pr(g.s-.02,g.s+.13,t));x.save();x.translate(W/2,1395);x.scale(p,p);x.lineJoin='round';x.textBaseline='middle';x.textAlign='left';const sp=x.measureText(' ').width;
  lines.forEach((ln,i)=>{const tw=x.measureText(ln.map(q=>q.q).join(' ')).width;let X=-tw/2;const Y=(i-(lines.length-1)/2)*134;for(const w of ln){const on=t>=w.s-.02&&t<w.e+(w===g.w.at(-1)?.4:0);const ww=x.measureText(w.q).width;x.lineWidth=30;x.strokeStyle='#1b1030';x.strokeText(w.q,X,Y+5);x.fillStyle=on?COL[g.who]:'#fff';x.fillText(w.q,X,Y);X+=ww+sp}});x.restore()}
 const f=t-(CUE.bonk);if(f>=0&&f<.07){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,0,W,H)}}
window.shot=t=>{draw(t);return cv.toDataURL('image/jpeg',.93)};window.ready=document.fonts.load('80px LG').then(()=>{sv=-1;return 1});
