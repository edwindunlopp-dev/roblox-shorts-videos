import * as K from '../kit.js';import * as C from '../cast.js';import * as Z from '../ep4/sets.js';
const {T,P,SETS,grp,sc,box,CAST,run,puff,bit,hash,sin,cos,PI,W,H}=K;K.cam.far=1300;K.cam.near=.2;const at=(x,z,ry=0,o={})=>({x,z,ry,look:null,...o});
const rk=P.rk=Z.rocketG(grp(sc));sc.add(rk);
K.ACT.reach=(k,u,d,t)=>{k.ar.forEach(a=>{a.rotation.x=-.5;a.rotation.z=a.s*2.35;a.e.rotation.x=-.3});k.hd.rotation.x-=.1;return{open:1,lid:-.3}};
const port=P.port=grp(sc);{K.tor(1.42,.24,K.Gl(0xe8702a),0,0,0,port);const d=new T.Mesh(new T.CircleGeometry(1.42,48),new T.MeshBasicMaterial({color:0x2a4a66}));d.position.z=-1.9;d.scale.setScalar(1.25);port.add(d);for(let i=0;i<10;i++)K.ball(.075,K.Gl(0xfff4d8),cos(i*PI/5)*1.42,sin(i*PI/5)*1.42,.2,port)}
{const m=new T.Mesh(new T.RingGeometry(1.4,2.75,64),new T.MeshLambertMaterial({color:0xf6f3ec}));m.position.z=-.1;port.add(m);const o=new T.Mesh(new T.RingGeometry(2.55,2.85,64),new T.MeshLambertMaterial({color:0xe8702a}));o.position.z=-.06;port.add(o)}
const et=K.canvasTex(1024,512,(x,w,h)=>{x.fillStyle='#2a8ade';x.fillRect(0,0,w,h);x.fillStyle='#6fcb62';for(let i=0;i<26;i++)for(let j=0;j<5;j++){x.beginPath();x.ellipse(hash(i+.3)*w+(hash(i*9+j)-.5)*90,h*.1+hash(i+.7)*h*.8+(hash(i*5+j)-.5)*60,18+hash(i+j)*34,14+hash(i-j)*20,hash(j)*3,0,7);x.fill()}x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<34;i++){const X=hash(i+.1)*w,Y=h*.15+hash(i+.6)*h*.7;for(let j=0;j<4;j++){x.beginPath();x.ellipse(X+j*18,Y+sin(j+i)*5,20,7,0,0,7);x.fill()}}});
const eb=P.eb=new T.Mesh(new T.SphereGeometry(2.7,60,40),new T.MeshLambertMaterial({map:et}));sc.add(eb);
const its=[
{set:'space',view:'out',S:{RUSK:at(-2.15,1.2,.2,{mood:'shock',y:-.05}),MOSS:at(1.75,1.7,-.1,{mood:'soft',y:.45})},a:{RUSK:'reach'},c:[0,2.55,9.2,0,2.35,0,35],fn:()=>{SETS.space.g.children.forEach(o=>{if(o.type!=='InstancedMesh'&&!o.isInstancedMesh)o.visible=false});K.hemi.intensity=1.7;K.sun.intensity=3;eb.visible=true;eb.position.set(-2.15,-2.55,1.0);eb.rotation.set(.5,2.2,.2);port.visible=true;port.position.set(1.72,2.98,2.95);port.rotation.y=-.06;port.scale.setScalar(1.0);K.hemi.color.set(0xffffff);puff(-2.15,-2.4,-1.6,9.5,.75,0x58b0ff)}},
{set:'cap',win:'earth',pf:'off',S:{MOSS:at(0,0,-.12,{mode:'sit',y:1,mood:'soft'})},c:[.55,3.35,5.0,.75,3.12,-.4,40],fn:()=>{SETS.cap.pp.visible=false}},
{set:'ctrl',map:[.06,.06],S:{RUSK:at(0,2,0,{mood:'shock'})},a:{RUSK:'reach'},c:[0,2.95,6.9,0,2.62,0,32],fn:()=>{}}];
K.MOOD.shock[0]=-.3;its.forEach((q,i)=>{q.t0=i*3+30;q.t1=q.t0+3;q.i=i;q.hold=1});run(its);
