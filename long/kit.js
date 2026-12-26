// Long-form kit: smooth animal characters, face rig, camera presets, timeline player. 1920x1080, 24 fps.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};export const W=1920,H=1080,FPS=24,TM=window.TIMING;
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},
 hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*(x-1)**3+c*(x-1)**2},sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI;
export const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
export const sc=new T.Scene();sc.background=new T.Color(0xbfe3f5);sc.fog=new T.Fog(0xbfe3f5,40,160);export const cam=new T.PerspectiveCamera(35,W/H,.1,500);
export const hemi=new T.HemisphereLight(0xe6f0ff,0xc9a27e,1.5),sun=new T.DirectionalLight(0xfff0d6,3),rimL=new T.DirectionalLight(0xbfd8ff,1.1),lamp=new T.PointLight(0xffb060,0,60,1.5);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,rimL,rimL.target,lamp);
const rim=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float rf=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rf*.55;\n#include <opaque_fragment>')};return m};
export const canvasTex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw&&draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.redraw=f=>{x.clearRect(0,0,w,h);f(x,w,h);t.needsUpdate=true};return t};
const furT=canvasTex(512,512,(x,w)=>{x.fillStyle='#f4f4f4';x.fillRect(0,0,w,w);for(let i=0;i<9000;i++){const a=hash(i)*w,b=hash(i+.5)*w,v=hash(i+.7);x.strokeStyle=v>.5?`rgba(255,255,255,${.5*v})`:`rgba(120,110,105,${.22*(1-v)})`;x.lineWidth=1.3;x.beginPath();x.moveTo(a,b);x.lineTo(a+(hash(i+.2)-.5)*5,b+9+hash(i+.9)*9);x.stroke()}});furT.wrapS=furT.wrapT=T.RepeatWrapping;furT.repeat.set(3,2);
const knit=canvasTex(64,64,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,64,64);x.strokeStyle='rgba(0,0,0,.16)';x.lineWidth=4;for(let i=-1;i<5;i++)for(let j=0;j<4;j++){x.beginPath();x.moveTo(j*16,i*16);x.lineTo(j*16+8,i*16+10);x.lineTo(j*16+16,i*16);x.stroke()}});knit.wrapS=knit.wrapT=T.RepeatWrapping;knit.repeat.set(9,6);
const mc={};export const M=(c,e=0)=>mc['m'+c+'_'+e]??=rim(new T.MeshLambertMaterial({color:c,emissive:e?c:0,emissiveIntensity:e})),Fur=c=>mc['f'+c]??=rim(new T.MeshLambertMaterial({color:c,map:furT})),Knit=c=>mc['k'+c]??=rim(new T.MeshLambertMaterial({color:c,map:knit})),Gl=c=>mc['g'+c]??=new T.MeshPhongMaterial({color:c,shininess:120,specular:0x999999});
const mt=m=>typeof m==='number'?M(m):m;export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p&&p.add(g);return g};
const add=(o,x,y,z,p,s=true)=>{o.position.set(x,y,z);o.castShadow=o.receiveShadow=s;p&&p.add(o);return o};
export const box=(w,h,d,m,x=0,y=0,z=0,p,rd=.06)=>add(new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(rd,w/2.1,h/2.1,d/2.1)),mt(m)),x,y,z,p);
export const ball=(s,m,x=0,y=0,z=0,p)=>add(new T.Mesh(new T.SphereGeometry(s,24,16),mt(m)),x,y,z,p);
export const cyl=(a,b,h,m,x=0,y=0,z=0,p,n=24)=>add(new T.Mesh(new T.CylinderGeometry(a,b,h,n),mt(m)),x,y,z,p);
export const cap=(rr,l,m,x=0,y=0,z=0,p)=>add(new T.Mesh(new T.CapsuleGeometry(rr,l,6,14),mt(m)),x,y,z,p);
export const tor=(a,b,m,x=0,y=0,z=0,p,arc=PI*2)=>{const o=add(new T.Mesh(new T.TorusGeometry(a,b,10,32,arc),mt(m)),x,y,z,p);return o};
// blob: superellipsoid; q<1 = boxier. taper narrows the top (>0) or the bottom (<0)
export const blob=(w,h,d,m,x=0,y=0,z=0,p,q=.8,taper=0)=>{const g=new T.SphereGeometry(1,32,24),a=g.attributes.position;for(let i=0;i<a.count;i++){const f=v=>Math.sign(v)*abs(v)**q;let X=f(a.getX(i)),Y=f(a.getY(i)),Z=f(a.getZ(i));const k=1-taper*Y;a.setXYZ(i,X*w/2*k,Y*h/2,Z*d/2*k)}g.computeVertexNormals();
 // weld normals on the seam
 const n=g.attributes.normal;for(let j=0;j<=24;j++){const A=j*33,B=A+32,v=[0,1,2].map(k=>n.array[A*3+k]+n.array[B*3+k]),l=Math.hypot(...v)||1;for(const I of[A,B])n.setXYZ(I,v[0]/l,v[1]/l,v[2]/l)}for(const j of[0,24])for(let i=0;i<=32;i++)n.setXYZ(j*33+i,0,j?-1:1,0);return add(new T.Mesh(g,mt(m)),x,y,z,p)};
export const panel=(w,h,tex,x,y,z,p,lit=0)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),lit?new T.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false}):new T.MeshLambertMaterial({map:tex,transparent:true}));o.position.set(x,y,z);o.receiveShadow=!lit;p&&p.add(o);return o};
export const txt=(s,{w=512,h=128,bg='#fff',fg='#222',size=70,rad=0,f='800'}={})=>canvasTex(w,h,x=>{if(bg){x.fillStyle=bg;x.beginPath();x.roundRect(0,0,w,h,rad);x.fill()}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let z=size;const ls=s.split('\n');do{x.font=`${f} ${z}px Montserrat`;z-=3}while(z>10&&Math.max(...ls.map(l=>x.measureText(l).width))>w*.9);ls.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(ls.length-1)/2)*z*1.2+3))});

// ---------- characters
const INK=0x1c1412;export const CAST={};
export const critter=(name,o)=>{const g=grp(sc),k={name,o,g,H:0};g.visible=false;const C=Fur(o.col),S=o.s||1,L=o.leg||.42,B=o.body||[1.3,1.5,1.1];g.scale.setScalar(S);
 const root=grp(g,0,L,0),bd=grp(root);k.root=root;k.bd=bd;// body pivots at the hips
 k.torso=blob(B[0],B[1],B[2],o.bodyMat||C,0,B[1]*.46,0,bd,.88,o.taper??.12);if(o.belly)blob(B[0]*.72,B[1]*.74,B[2]*.5,Fur(o.belly),0,B[1]*.42,B[2]*.27,bd,.9,.1);
 k.lg=[-1,1].map(s=>{const l=grp(root,s*B[0]*.25,.08,0);cap(B[0]*.13,L*.5,o.legMat||C,0,-L*.4,0,l);blob(B[0]*.32,.2,.5,Fur(o.foot||o.col),0,-L+.02,.1,l,.8);return l});
 const AL=o.arm||.42,ar=o.armR||.13;k.ar=[-1,1].map(s=>{const a=grp(bd,s*B[0]*.43,B[1]*.74,.04),am=o.sleeve||o.bodyMat||C;cap(ar,AL*.8,am,0,-AL*.5,0,a);const e=grp(a,0,-AL,0);ball(ar*1.02,am,0,0,0,e);cap(ar*.95,AL*.6,am,0,-AL*.4,0,e);const h=grp(e,0,-AL*.92,0);blob(ar*2.5,ar*2.3,ar*2.5,Fur(o.hand||o.foot||o.col),0,0,0,h,.9);a.e=e;a.h=h;a.s=s;return a});
 const hd=grp(bd,0,B[1]*.88+(o.neck||0),o.hz||.05);k.hd=hd;const h=o.head;if(o.neck)cyl(B[0]*.2,B[0]*.26,o.neck+.4,C,0,B[1]*.88+o.neck*.4,0,bd);
 const hy=h.h*.42;k.hy=hy;const HB=grp(hd,0,hy,0);k.hb=HB;blob(h.w,h.h,h.d,C,0,0,0,HB,h.q||.82,h.t||0);
 const mz=o.muz;let my=0,mzf=h.d/2;if(mz){blob(mz.w,mz.h,mz.d,Fur(mz.col??o.col),0,mz.y,mz.z,HB,mz.q||.82);mzf=mz.z+mz.d/2;my=mz.y}
 if(o.nose){blob(o.nose.w,o.nose.h,.16,Gl(o.nose.col??INK),0,o.nose.y,mzf-.02+(o.nose.z||0),HB,.9)}if(o.nostrils)for(const s of[-1,1]){const n=ball(.055,INK,s*.17,o.nostrils,mzf-.03,HB);n.scale.set(1,1.3,.5)}
 // eyes with real lids
 const ey=o.eye,ew=ey.r;k.eyes=[-1,1].map(s=>{const e=grp(HB,s*ey.x,ey.y,ey.z);e.rotation.y=s*(ey.a??.18);ball(ew,Gl(ey.w??0xffffff),0,0,0,e).castShadow=false;const p=grp(e);const ir=ball(ew*.5,Gl(ey.iris||0x3a2316),0,0,ew*.58,p);ir.castShadow=false;const pu=ball(ew*.32,INK,0,0,ew*.8,p);pu.castShadow=false;const gl=ball(ew*.13,new T.MeshBasicMaterial({color:0xffffff}),ew*.17,ew*.22,ew*1.1,p);gl.castShadow=false;
  const lm=new T.MeshLambertMaterial({color:new T.Color(ey.lid??o.col).multiplyScalar(.93),side:T.DoubleSide});const up=new T.Mesh(new T.SphereGeometry(ew*1.1,20,10,0,PI*2,0,PI/2),lm),lo=new T.Mesh(new T.SphereGeometry(ew*1.08,20,10,0,PI*2,PI/2,PI/2),lm);e.add(up,lo);
  const br=cap(.045*(ey.bs||1),ew*1.1,o.brow??INK,s*ey.x,ey.y+ew*1.5,ey.z+ew*.55,HB);br.castShadow=false;return{e,p,up,lo,br,s,by:ey.y+ew*1.5}});
 // mouth
 const mg=grp(HB,0,o.mouthY??(my-(mz?mz.h*.22:h.h*.25)),mzf-.03);k.mouths={};if(o.beak){const bk=o.beak,m=Gl(bk.col);const u=blob(bk.w,bk.h,bk.d,m,0,.03,bk.d*.35,mg,.9);const lw=grp(mg,0,-.05,0);blob(bk.w*.86,bk.h*.6,bk.d*.85,m,0,-.03,bk.d*.32,lw,.9);k.jaw=lw}
 else{const mw=o.mw||.2;const arc=(a,b,sx)=>{const q=[];for(let i=0;i<=10;i++){const z=i/10*2-1;q.push(new T.Vector3(z*mw*sx,a*(1-z*z)+b,-z*z*mw*(o.mc??.28)+.03))}const o2=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),14,.022,6),M(INK));mg.add(o2);return o2};k.mouths={smile:arc(-.1,.04,1.15),flat:arc(0,0,.8),frown:arc(.09,-.05,.95),smirk:arc(-.045,.02,.9)};k.open=grp(mg,0,0,0);const q=ball(.16,Gl(0x4a1018),0,0,0,k.open);q.scale.set(mw*5.6,1,.45);const tg=ball(.1,M(0xe0707a),0,-.06,.035,k.open);tg.scale.set(mw*4.6,.6,.45);if(o.teeth)box(.12,.09,.03,0xffffff,0,.09,.07,k.open,.02)}
 k.ears=[];const E=o.ear;if(E)for(const s of[-1,1]){const e=grp(HB,s*E.x,E.y,E.z||0);const c2=Fur(E.in||o.col);if(E.t==='round'){const a=blob(E.r*2,E.r*2.1,E.r*.9,Fur(E.col??o.col),0,E.r*.6,0,e,.95);blob(E.r*1.25,E.r*1.35,E.r*.5,c2,0,E.r*.55,E.r*.26,e,.95)}else if(E.t==='cat'){const a=add(new T.Mesh(new T.ConeGeometry(E.r,E.r*2.1,16),C),0,E.r*.8,0,e);a.scale.z=.5;const b=add(new T.Mesh(new T.ConeGeometry(E.r*.62,E.r*1.4,16),c2),0,E.r*.65,E.r*.24,e);b.scale.z=.4}else if(E.t==='long'){blob(E.r*1.5,E.r*5,E.r*.9,C,0,E.r*2,0,e,.95);blob(E.r*.8,E.r*3.8,E.r*.4,c2,0,E.r*2,E.r*.32,e,.95)}else if(E.t==='flop'){blob(E.r*1.6,E.r*2.4,E.r*.6,C,s*E.r*.3,-E.r*.5,.05,e,.9).rotation.z=s*.5}e.rotation.z=-s*(E.rz??.25);e.s=s;e.rz0=-s*(E.rz??.25);k.ears.push(e)}
 k.tl=grp(bd,0,B[1]*.14,-B[2]*.42);if(o.tail==='ring'){k.ts=[];let p=k.tl;for(let i=0;i<7;i++){const s=grp(p,0,i?.0:0,i?-.2:0);blob(.42-.02*abs(i-3)*1.5,.42-.02*abs(i-3)*1.5,.34,Fur(i%2?0x2e2a33:o.col),0,0,-.1,s,.95);s.rotation.x=.2;k.ts.push(s);p=s}}else if(o.tail==='cat'){k.ts=[];let p=k.tl;for(let i=0;i<9;i++){const s=grp(p,0,0,i?-.2:0);cap(.075,.18,C,0,0,-.1,s).rotation.x=PI/2;s.rotation.x=.2;k.ts.push(s);p=s}}else if(o.tail==='puff')ball(.2,Fur(o.belly||0xffffff),0,.1,-.05,k.tl);
 k.H=(L+B[1]*.88+(o.neck||0)+hy)*S;k.R=h.w*S;o.extra&&o.extra(k,{hd,HB,bd,root,B,L,hy});
 k.mood='calm';CAST[name]=k;return k};
// moods: lid (0 wide .. 1 closed), low lid, brow height, brow angle (+ = worried, - = angry), mouth
export const MOOD={calm:[.5,0,0,0,'flat'],soft:[.45,.18,.1,.1,'smile'],neutral:[.22,0,.1,0,'flat'],happy:[.2,.35,.5,.1,'smile'],joy:[.1,.62,.8,.15,'smile'],worry:[.12,0,.6,.45,'frown'],scared:[-.1,0,1.1,.5,'frown'],shock:[-.2,0,1.5,.15,'flat'],angry:[.3,.2,-.6,-.5,'frown'],smug:[.45,.2,.1,-.15,'smirk'],sad:[.42,0,.4,.6,'frown'],tired:[.55,.15,0,.25,'flat'],sleep:[1,0,-.1,.05,'flat'],suspicious:[.5,.4,-.3,-.2,'flat'],proud:[.35,.3,.6,0,'smile'],firm:[.33,.1,-.35,-.28,'flat']};
const wrap=a=>Math.atan2(sin(a),cos(a));
// pose one character for this frame. st: {x,y,z,ry,mode,mood,look:[x,y,z],talk,act,u,d,t}
export const pose=(k,s)=>{const{g,root,bd,hd,ar,lg}=k,o=k.o,L=o.leg||.42,id=k.name.charCodeAt(0)+k.name.length*7,t=s.t+id*.37,mode=s.mode||'stand';g.visible=true;g.position.set(s.x,s.y||0,s.z);g.rotation.set(0,s.ry||0,0);root.position.set(0,L,0);root.rotation.set(0,0,0);bd.rotation.set(0,0,0);bd.position.set(0,0,0);hd.rotation.set(0,0,0);
 const br=sin(t*1.9);k.torso.scale.set(1+br*.008,1+br*.012,1+br*.012);let blk=((t*.29+hash(Math.floor(t*.29)+id)*.6)%1);let blink=blk<.035?1:0;
 ar.forEach(a=>{a.rotation.set(.04+br*.02,0,a.s*.2);a.e.rotation.set(-.35,0,0)});lg.forEach(l=>l.rotation.set(0,0,0));
 if(mode==='sit'||mode==='loaf'){lg.forEach(l=>l.rotation.set(-1.45,l.position.x>0?.15:-.15,0));root.position.y=.2;ar.forEach(a=>{a.rotation.x=-.35;a.e.rotation.x=-.7;a.rotation.z=a.s*.08})}
 if(mode==='soak'){root.position.y=.05+(o.soakUp||0)+sin(t*1.1)*.03;ar.forEach(a=>{a.rotation.z=a.s*.9;a.e.rotation.x=-.2})}
 if(mode==='lie'){root.rotation.x=-PI/2;root.position.y=.45}
 if(s.mv){const sp=s.mv.run?15:o.gait||8.5,q=sin(s.t*sp),A=s.mv.run?1.05:.62;lg[0].rotation.x=q*A;lg[1].rotation.x=-q*A;ar[0].rotation.x=-q*A*.8;ar[1].rotation.x=q*A*.8;if(s.mv.run)ar.forEach(a=>a.e.rotation.x=-1.3);root.position.y=L+abs(cos(s.t*sp))*(s.mv.run?.14:.06);bd.rotation.z=sin(s.t*sp)*(o.waddle||.05);bd.rotation.x=s.mv.run?.22:.04}
 const T1=s.talk||0;if(s.talking){hd.rotation.x+=sin(s.t*5.3+id)*.045+T1*-.05;hd.rotation.z+=sin(s.t*2.1+id)*.05;if(!s.act&&!o.still&&!s.mv){const w=Math.max(0,sin(s.t*2.6+id));const a=ar[Math.floor((s.t+id)/2.4)%2];a.rotation.x-=.5*w+.15;a.e.rotation.x-=.8*w;a.rotation.z+=a.s*.15*w}}
 if(s.look){const dx=s.look[0]-s.x,dz=s.look[2]-s.z,yaw=wrap(Math.atan2(dx,dz)-(s.ry||0)),dist=Math.hypot(dx,dz)||1;hd.rotation.y+=cl(yaw,-1,1)*(s.close?.48:.75);k.yaw=cl(yaw,-1,1)*(s.close?.48:.75);hd.rotation.x+=cl(-(s.look[1]-k.H)/dist,-.5,.5)*.6;k.lx=cl(yaw,-.6,.6);}else{k.lx=0;k.yaw=0}
 hd.rotation.z+=sin(t*.7)*.015;
 const mood=MOOD[s.mood||'calm'];let[lid,low,bh,ba,mo]=mood;const u=s.u,f=ACT[s.act];let ex={};if(f)ex=f(k,u,s.d,s.t)||{};if(ex.lid!=null)lid=ex.lid;if(ex.mouth)mo=ex.mouth;if(o.lid0&&lid>-.05&&lid<1)lid=Math.max(lid,o.lid0);if(blink&&lid<1)lid=1;
 k.eyes.forEach(e=>{e.up.rotation.x=lid<.5?lerp(-.95,-.02,cl((lid+.25)/.75)):lerp(-.02,1.5,cl((lid-.5)/.5));e.lo.rotation.x=lerp(.85,-.45,cl(low));e.p.rotation.set((ex.ey||0),(k.lx||0)*.55+(ex.ex||0),0);{const z=s.mood==='scared'||s.mood==='shock'?.74:1;e.p.scale.set(z,z,1)};e.br.position.y=e.by+bh*.05;e.br.rotation.z=PI/2-e.s*ba*.9;});
 const op=ex.open??T1;if(k.jaw){k.jaw.rotation.x=op*.6}else{const on=op>.06;for(const q in k.mouths)k.mouths[q].visible=!on&&q===mo;k.open.visible=on;k.open.scale.set(1-op*.15,.25+op*.95,1)}
 k.ears.forEach((e,i)=>{const tw=hash(Math.floor(t*.8)+i*3+id)>.8?sin(t*40)*.12*Math.max(0,1-(t*.8%1)*4):0;e.rotation.z=e.rz0+tw+(s.mood==='sad'||s.mood==='worry'||s.mood==='scared'?-e.s*.35:0)});
 if(k.ts)k.ts.forEach((q,i)=>{q.rotation.x=.24+(o.tail==='cat'?.08:0)+sin(t*1.7-i*.5)*.05;q.rotation.y=sin(t*(s.mood==='scared'?9:1.6)-i*.45)*.13});k.post&&k.post(s,ex)};
const both=(k,x,z,e)=>k.ar.forEach(a=>{a.rotation.x=x;a.rotation.z=a.s*z;a.e.rotation.x=e});
export const ACT={
 panic:(k,u,d,t)=>{k.ar.forEach((a,i)=>{a.rotation.z=a.s*(2.5+sin(t*22+i*2)*.35);a.rotation.x=0;a.e.rotation.x=-.3});k.root.position.y+=abs(sin(t*13))*.1;k.hd.rotation.y+=sin(t*11)*.3},
 fret:(k,u,d,t)=>{both(k,-1.25,-.25,-1.5+sin(t*20)*.1);k.bd.rotation.z=sin(t*9)*.03},
 cheer:(k,u,d,t)=>{both(k,0,2.7+sin(t*14)*.15,-.2);k.root.position.y+=abs(sin(t*7))*.22},
 clap:(k,u,d,t)=>{const q=abs(sin(t*13));k.ar.forEach(a=>{a.rotation.x=-1.25;a.rotation.z=a.s*(-.1+q*.35);a.e.rotation.x=-.5})},
 point:(k,u)=>{const a=k.ar[1],q=back(u/.25);a.rotation.x=-1.5*q;a.rotation.z=.15;a.e.rotation.x=-.05},
 pointL:(k,u)=>{const a=k.ar[0],q=back(u/.25);a.rotation.z=-1.6*q;a.rotation.x=0;a.e.rotation.x=0},pointR:(k,u)=>{const a=k.ar[1],q=back(u/.25);a.rotation.z=1.6*q;a.rotation.x=0;a.e.rotation.x=0},
 up:(k,u)=>{const a=k.ar[1];a.rotation.x=-2.7*back(u/.3);a.e.rotation.x=0;k.hd.rotation.x-=.25},
 shrug:(k,u)=>{const q=ss(0,.25,u);k.ar.forEach(a=>{a.rotation.z=a.s*(.2+.6*q);a.e.rotation.x=-1.7*q;a.rotation.x=-.2});k.hd.rotation.z+=.15*q},
 hips:k=>k.ar.forEach(a=>{a.rotation.z=a.s*.85;a.e.rotation.set(0,0,-a.s*1.5)}),fold:k=>both(k,-.75,-.2,-1.45),
 shiver:(k,u,d,t)=>{k.root.position.x+=sin(t*70)*.012;both(k,-.8,-.25,-1.6);k.hd.rotation.z+=sin(t*60)*.015},
 type:(k,u,d,t)=>{k.ar.forEach((a,i)=>{a.rotation.x=-.9+sin(t*24+i*3)*.09;a.e.rotation.x=-.7;a.rotation.z=a.s*.05});k.hd.rotation.x+=.12},
 hold:k=>both(k,-.8,-.12,-.9),holdUp:k=>both(k,-1.7,-.1,-.7),offer:k=>{const a=k.ar[1];a.rotation.x=-1.25;a.e.rotation.x=-.2},
 sip:(k,u,d,t)=>{const a=k.ar[1],q=ss(0,.5,u);a.rotation.x=-.8-.35*q;a.rotation.z=-.1;a.e.rotation.x=-1.2-.45*q;return{lid:.75}},
 nap:(k,u,d,t)=>{k.hd.rotation.x+=.28+sin(t*1.7)*.05;return{lid:1,open:Math.max(0,sin(t*1.7))*.12}},napTilt:(k,u,d,t)=>{const q=ss(0,Math.min(2.2,d*.7),u);k.hd.rotation.z=1.15*q;k.bd.rotation.z=.16*q;return{lid:1}},
 tilt:(k,u,d)=>{const q=ss(0,Math.min(1.5,d*.7),u);k.hd.rotation.z=1.15*q;k.bd.rotation.z=.2*q},
 nod:(k,u,d,t)=>{k.hd.rotation.x+=Math.max(0,sin(t*7))*.22},slownod:(k,u,d)=>{k.hd.rotation.x+=sin(cl(u/d)*PI)*.3},shake:(k,u,d,t)=>{k.hd.rotation.y+=sin(t*8)*.35},
 gasp:(k,u)=>{const q=back(u/.18);k.bd.rotation.x=-.12*q;k.ar.forEach(a=>{a.rotation.x=-1.3*q;a.rotation.z=a.s*-.1;a.e.rotation.x=-1.9*q});return{open:.8*q}},
 faint:(k,u)=>{const q=ss(.15,.75,u);k.root.rotation.x=-PI/2*q;k.root.position.y=lerp(k.o.leg||.42,.4,q);return{lid:1}},
 slump:(k,u)=>{const q=ss(0,.8,u);k.hd.rotation.x+=.42*q;k.bd.rotation.x=.14*q;both(k,.1,.06,-.1)},pull:(k,u,d,t)=>{both(k,-1.5,-.05,-.15);k.bd.rotation.x=-.35+sin(t*9)*.1},
 write:(k,u,d,t)=>{const a=k.ar[1],b=k.ar[0];b.rotation.x=-.9;b.e.rotation.x=-1;b.rotation.z=.15;a.rotation.x=-1+sin(t*18)*.06;a.e.rotation.x=-1;a.rotation.z=-.15+sin(t*11)*.06;k.hd.rotation.x+=.3},
 lap:(k,u,d,t)=>{k.ar[0].rotation.x=-.5},wave:(k,u,d,t)=>{const a=k.ar[1];a.rotation.z=2.5+sin(t*12)*.3;a.e.rotation.x=0},cry:(k,u,d,t)=>{k.hd.rotation.x+=.3;k.bd.rotation.x=.1+sin(t*10)*.02;both(k,-1.35,-.2,-1.75);return{lid:1}},
 laugh:(k,u,d,t)=>{k.hd.rotation.x-=.15+sin(t*18)*.05;k.root.position.y+=abs(sin(t*18))*.03;return{open:.5+.3*sin(t*18),lid:.9}},stamp:(k,u,d)=>{const q=cl(u/d),a=k.ar[1];a.rotation.x=lerp(-2.4,-.75,q);a.e.rotation.x=-.3},flail:(k,u,d,t)=>{k.ar.forEach((a,i)=>{a.rotation.x=t*14+i*PI;a.e.rotation.x=0});k.lg.forEach((l,i)=>l.rotation.x=sin(t*18+i*PI)*.9);return{open:.9}}};

// ---------- soft sprites (steam, dust), confetti, water
const softT=canvasTex(128,128,(x)=>{const q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.5,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128)});
const SP=[];let sn=0;export const puff=(x,y,z,s,a=.4,c=0xffffff)=>{if(a<=.01)return;let o=SP[sn];if(!o){o=new T.Sprite(new T.SpriteMaterial({map:softT,transparent:true,depthWrite:false,fog:false}));sc.add(o);SP.push(o)}sn++;o.visible=true;o.position.set(x,y,z);o.scale.set(s,s,1);o.material.opacity=a;o.material.color.set(c)};
export const steam=(t,x,y,z,rx,rz,n=10,s=1.6,a=.28,h=3)=>{for(let i=0;i<n;i++){const q=(t*.22+hash(i+x))%1;puff(x+(hash(i*3)-.5)*rx+sin(t*.7+i)*.3,y+q*h,z+(hash(i*5)-.5)*rz,s*(.6+q),a*sin(q*PI))}};
const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),700);im.frustumCulled=false;im.castShadow=true;sc.add(im);const O=new T.Object3D(),Cc=new T.Color();let pc=0;
export const bit=(x,y,z,sx,sy,sz,c,a=0,b=0)=>{if(pc>=700)return;O.position.set(x,y,z);O.scale.set(sx,sy,sz);O.rotation.set(a,b,a*.7);O.updateMatrix();im.setMatrixAt(pc,O.matrix);im.setColorAt(pc,Cc.set(c));pc++};
const dm=new T.InstancedMesh(new T.SphereGeometry(.62,8,6),new T.MeshPhongMaterial({color:0xffffff,emissive:0x2f7f98,emissiveIntensity:.45,shininess:90,transparent:true,opacity:.86}),900);dm.frustumCulled=false;sc.add(dm);let dc=0;export const drop=(x,y,z,s,c=0x9fe6f6,st=1)=>{if(dc>=900||s<=0)return;O.position.set(x,y,z);O.scale.set(s,s*st,s);O.rotation.set(0,0,0);O.updateMatrix();dm.setMatrixAt(dc,O.matrix);dm.setColorAt(dc,Cc.set(c));dc++};
export const water=(w,d,c1=0x2f9fb8,c2=0x9ff0ec)=>{const m=new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},a:{value:new T.Color(c1)},b:{value:new T.Color(c2)},o:{value:.86}},vertexShader:'varying vec2 u;varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;u=q.xz;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:`varying vec2 u;varying vec3 w;uniform float t,o;uniform vec3 a,b;float f(vec2 p){float v=0.;for(int i=0;i<3;i++){float k=float(i);p+=vec2(sin(p.y*1.3+t*(.5+k*.2)+k),cos(p.x*1.2-t*(.4+k*.25)))*.6;v+=abs(sin(p.x*1.1+p.y*.6));}return v/3.;}void main(){float v=f(u*1.4);float l=smoothstep(.17,.05,v)*.8+smoothstep(.55,.2,v)*.25;vec3 c=mix(a,b,cl(l));float fr=pow(1.-abs(normalize(cameraPosition-w).y),3.);c=mix(c,vec3(.85,.95,1.),fr*.35);gl_FragColor=vec4(c,o);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`.replace('cl(l)','clamp(l,0.,1.)')});const o=new T.Mesh(new T.PlaneGeometry(w,d,1,1),m);o.rotation.x=-PI/2;WATERS.push(m);return o};const WATERS=[];

// ---------- player
export const SETS={};export const P={};// P: props by name, hidden each frame unless a hook shows them
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');document.body.append(cv);const sm=document.createElement('canvas');sm.width=240;sm.height=135;const sx=sm.getContext('2d');
export const light=(o={})=>{hemi.intensity=o.h??1.5;hemi.color.set(o.hc??0xe6f0ff);hemi.groundColor.set(o.hg??0xc9a27e);sun.intensity=o.s??3;sun.color.set(o.sc??0xfff0d6);const c=o.c||[0,0,0],d=o.d||[9,17,13];sun.target.position.set(...c);sun.position.set(c[0]+d[0],c[1]+d[1],c[2]+d[2]);sun.target.updateMatrixWorld();rimL.position.set(c[0]-9,c[1]+9,c[2]-14);rimL.target.position.set(...c);rimL.target.updateMatrixWorld();rimL.intensity=o.r??1.1;rimL.color.set(o.rc??0xbfd8ff);sc.background.set(o.bg??0xbfe3f5);sc.fog.color.set(o.bg??0xbfe3f5);sc.fog.near=o.f?.[0]??40;sc.fog.far=o.f?.[1]??160;lamp.intensity=o.l??0;lamp.color.set(o.lc??0xffb060);o.lp&&lamp.position.set(...o.lp)};
const headOf=(s,k)=>[s.x,(s.y||0)+k.H+(s.mode==='sit'?-(k.o.leg||.42)*.6*(k.o.s||1):s.mode==='soak'?-(.35-(k.o.soakUp||0))*(k.o.s||1):0),s.z];
export const run=(items)=>{// items carry persistent state resolved at compile time (it.S) + timing
 window.shot=t=>{let i=items.length-1;while(i>0&&items[i].t0>t)i--;const it=items[i],u=t-it.t0,d=it.t1-it.t0;sn=0;pc=0;dc=0;SP.forEach(s=>s.visible=false);for(const n in SETS)SETS[n].g.visible=n===it.set;for(const n in CAST)CAST[n].g.visible=false;for(const n in P)P[n].visible=false;WATERS.forEach(m=>m.uniforms.t.value=t);
  const set=SETS[it.set];light({...set.light,...it.light});set.tick&&set.tick(t,u,it);
  const line=it.vs!=null&&t>=it.vs-.02&&t<=it.ve+.02,env=line?TM.env[Math.round((t-it.vs)*FPS)+it.eo]||0:0;const now={};
  for(const n in it.S){const s={...it.S[n]};const mv=it.m?.[n];if(mv){const q=mv.lin?cl(u/(mv.d||d)):ss(0,1,cl((u-(mv.w||0))/((mv.d||d)-(mv.w||0))));const a=mv.from;const mvg=u>=(mv.w||0)&&u<(mv.d||d);s.x=lerp(a.x,mv.x,q);s.z=lerp(a.z,mv.z,q);s.y=lerp(a.y||0,mv.y??a.y??0,q);if(mvg){if(!mv.keep)s.ry=Math.atan2(mv.x-a.x,mv.z-a.z);if(!mv.slide)s.mv={run:mv.run}}else if(u<(mv.w||0))s.ry=a.ry;else s.ry=mv.ry??s.ry}now[n]=s}
  const spk=it.w&&now[it.w]?it.w:null;for(const n in now){const s=now[n],k=CAST[n];if(!k)throw new Error('no cast '+n);let lk=it.lk?.[n]??s.look;if(lk===undefined)lk=spk&&spk!==n?spk:(spk===n?it.to:null);if(typeof lk==='string')lk=now[lk]?headOf(now[lk],CAST[lk]):null;s.look=/^(nap|napTilt|tilted|snooze)$/.test(it.a?.[n]??s.act0)?null:lk||null;s.t=t;s.u=u;s.d=d;s.act=it.a?.[n]??s.act0;s.close=typeof(it.c||'mcu:'+spk)==='string'&&(it.c||'mcu:'+spk).match(/^(cu|mcu|ms):/)&&(it.c||'mcu:'+spk).endsWith(':'+n);s.talking=line&&(n===it.w||it.all?.includes(n));s.talk=s.talking?env:0;if(it.f?.[n])s.mood=it.f[n];pose(k,s)}
  // camera
  const c=it.c||(spk?'mcu:'+spk:'wide');let A,B=null;if(typeof c==='string'){const[ty,ar]=c.split(':'),ns=ar?ar.split(','):[];if(ty==='wide'){A=set.wide}else if(ty==='two'){const a=headOf(now[ns[0]],CAST[ns[0]]),b=headOf(now[ns[1]],CAST[ns[1]]),mx=(a[0]+b[0])/2,mz=(a[2]+b[2])/2,gap=Math.hypot(a[0]-b[0],a[2]-b[2]),ds=Math.max(5.2,gap*1.35+3.2)*(it.z||1),my=(Math.min(a[1],b[1])*.6+Math.max(a[1],b[1])*.4)-.3;A=[mx+(it.dx||0)*ds,my+.35+(it.dy||0),Math.max(a[2],b[2])+ds,mx,my,mz,32]}
   else{const n=ns[0],k=CAST[n],s=now[n],h=headOf(s,k),D={cu:2.7,mcu:3.7,ms:5,fs:7.6}[ty]*(k.o.s||1)*(k.o.fr||1)*Math.max(.95,k.o.head.w/1.15)*(it.z||1)+.6,an=cl(wrap(s.ry||0),-.9,.9)*.7+(it.an??(Math.abs(k.yaw)>.12?k.yaw*.75:(it.i%2?1:-1)*.2)),drop={cu:-.05,mcu:.12,ms:.5,fs:1}[ty]*(k.o.s||1);A=[h[0]+sin(an)*D,h[1]+.12+(it.dy||0)+(k.o.up||0),h[2]+cos(an)*D,h[0],h[1]-drop+(k.o.up||0)+(it.dy||0),h[2],30]}}
  else{A=c[0].length?c[0]:c;B=c[0].length?c[1]:null}
  let q=A.slice();if(B){const e=it.lin?cl(u/d):ss(0,1,u/d);q=A.map((v,j)=>lerp(v,B[j]??v,e))}else if(!it.hold){const e=cl(u/Math.max(d,3))*.055;for(let j=0;j<3;j++)q[j]=lerp(A[j],A[j+3],e)}
  q[0]+=sin(t*.9)*.012;q[1]+=sin(t*1.2+1)*.01;const sh=typeof it.sh==='function'?it.sh(u):it.sh||0;if(sh){q[0]+=sin(t*67)*sh;q[1]+=sin(t*79+1)*sh}
  cam.position.set(q[0],q[1],q[2]);cam.fov=q[6]||32;cam.up.set(sin(it.roll||0),cos(it.roll||0),0);cam.lookAt(q[3],q[4],q[5]);cam.updateProjectionMatrix();
  it.fn&&it.fn({t,u,d,now,it,CAST,q});dm.count=dc;dm.instanceMatrix.needsUpdate=true;if(dm.instanceColor)dm.instanceColor.needsUpdate=true;im.count=pc;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;r.render(sc,cam);
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(r.domElement,0,0);sx.filter='brightness(.9) contrast(1.5)';sx.drawImage(cv,0,0,240,135);x.globalCompositeOperation='screen';x.globalAlpha=.16;x.imageSmoothingQuality='high';x.filter='blur(14px)';x.drawImage(sm,0,0,W,H);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='multiply';x.fillStyle=VG;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  it.over&&it.over(x,u,d,t);const fi=it.fadeIn?1-cl(u/it.fadeIn):0,fo=it.fadeOut?cl((u-(d-it.fadeOut))/it.fadeOut):0,f=Math.max(fi,fo);if(f>0){x.fillStyle=`rgba(0,0,0,${f})`;x.fillRect(0,0,W,H)}return cv.toDataURL('image/jpeg',.92)};
 const VG=x.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.12);VG.addColorStop(0,'#fff');VG.addColorStop(1,'#b0a8bd');
 window.ITEMS=items.map(i=>[i.t0,i.t1,i.set,i.w,i.x]);window.ready=Promise.all(['900 80px Montserrat','800 80px Montserrat'].map(f=>document.fonts.load(f)))};
