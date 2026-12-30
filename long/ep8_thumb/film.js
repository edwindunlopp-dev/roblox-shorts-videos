import * as K from '../kit.js';import * as C from '../cast.js';import * as Z from '../ep8/sets.js';
const {T,P,SETS,grp,sc,box,ball,cyl,blob,CAST,Fur,Gl,run,puff,hash,sin,cos,PI,W,H,ACT,canvasTex,panel,txt}=K;const at=(x,z,ry=0,o={})=>({x,z,ry,look:null,...o});
C.moss.lanyard.visible=false;K.MOOD.shock[0]=-.3;K.MOOD.soft[0]=.2;K.MOOD.firm[0]=.02;K.MOOD.happy[0]=.05;C.walter.o.lid0=.12;C.moss.o.lid0=.36;
const D=CAST.DASH;const dress=g=>{D.gears.forEach((q,i)=>q.forEach(e=>e.visible=i<g));D.bRun.visible=true;D.bStill.visible=false;D.ears.forEach(e=>e.rotation.x=-.75)};
ACT.none=()=>({});ACT.stride=k=>{k._l=[[0,-.35,.35],[.42,.34,-.5]];k.ar.forEach((a,i)=>{a.rotation.x=i?.7:-1.0;a.rotation.z=a.s*.35;a.e.rotation.x=-1.2});k.bd.rotation.x=.12;return{open:.25,lid:.05}};
ACT.dash=k=>{k.lg[0].rotation.x=-1.25;k.lg[1].rotation.x=1.1;k.ar.forEach((a,i)=>{a.rotation.x=i?-1.3:1.0;a.rotation.z=a.s*.45;a.e.rotation.x=-1.3});k.bd.rotation.x=.2;return{open:.95,lid:-.3}};ACT.yell=k=>{k.ar.forEach(a=>{a.rotation.z=a.s*2.4;a.rotation.x=-.2;a.e.rotation.x=-.3});return{open:.95,lid:-.25}};
ACT.eat=k=>{k.ar.forEach(a=>{a.rotation.x=-1.05;a.rotation.z=-a.s*.14;a.e.rotation.x=-1.0});return{}};
const S=P.sand=grp(sc);Z.sandG(S,0,0,0,1.25);const v=new T.Vector3();const sand=()=>{const a=CAST.MOSS.ar.map(q=>{q.h.updateWorldMatrix(true,false);return q.h.getWorldPosition(new T.Vector3())});S.visible=true;S.position.copy(a[0].add(a[1]).multiplyScalar(.5));S.position.y-=.02;S.position.z+=.28;S.rotation.y=CAST.MOSS.g.rotation.y+.55};
const bg=f=>{const g=grp(sc);const m=new T.Mesh(new T.PlaneGeometry(46,26),new T.MeshBasicMaterial({map:canvasTex(1920,1080,f),toneMapped:false,fog:false}));m.position.set(0,4.5,-13);g.add(m);return g};
const streak=(a,b,c)=>x=>{const q=x.createLinearGradient(0,0,0,1080);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.fillRect(0,0,1920,1080);x.fillStyle=c;for(let i=0;i<40;i++)x.fillRect(hash(i)*1920-200,hash(i+.5)*1080,300+hash(i+2)*700,5+hash(i+3)*18)};
const LT={bg:0xffe0a0,h:1.5,s:2.8,hg:0xe0b890,d:[2,12,15]};const track=(g,x0)=>{box(60,.1,30,0xe0693c,0,-.05,0,g,.01);for(const z of[-1.6,3.4])box(60,.02,.14,0xffffff,0,.02,z,g,.005);const p=panel(1.3,12,canvasTex(128,1152,x=>{for(let i=0;i<4;i++)for(let j=0;j<36;j++){x.fillStyle=(i+j)%2?'#14141c':'#fff';x.fillRect(i*32,j*32,32,32)}}),x0,.03,2,g);p.rotation.x=-PI/2};
SETS.a={g:bg(streak('#38c8f0','#0a78c8','rgba(255,255,255,.28)')),light:LT};track(SETS.a.g,1.35);const ca=Z.chairG(SETS.a.g);ca.position.set(3.35,0,.2);ca.rotation.y=-.25;
SETS.b={g:bg(streak('#ffe25a','#ff9a1a','rgba(255,255,255,.4)')),light:LT};track(SETS.b.g,1.0);
SETS.c={g:bg(streak('#48d890','#0a8a58','rgba(255,255,255,.25)')),light:LT};track(SETS.c.g,.6);const cc=Z.chairG(SETS.c.g);cc.position.set(2.6,0,.6);cc.rotation.y=-.2;
const T3=(x,s,X,Y,z,c,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.font=`900 ${z}px Montserrat`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=z*.2;x.strokeStyle='#14203e';x.strokeText(s,0,0);x.fillStyle=c;x.fillText(s,0,0);x.restore()};
const dust=(x,z,n=26)=>{for(let i=0;i<n;i++)puff(x-i*.2,.3+hash(i)*1.1,z+(hash(i+3)-.5),.9+hash(i+5)*1.1,.55,0xfff0dc)};
const its=[
{set:'a',S:{WALTER:at(-.2,2.5,.85,{mood:'firm'}),DASH:at(-3.35,1.5,.7,{y:.2,mood:'shock'}),MOSS:at(3.35,.45,-.3,{mode:'sit',y:.62,mood:'soft'})},a:{WALTER:'stride',DASH:'dash',MOSS:'eat'},c:[.1,2.0,9.6,.0,1.95,0,33],fn:()=>{dress(4);sand();dust(-4.4,1.0)},over:x=>T3(x,'10 FEET LEFT',1010,120,150,'#ffe23a',-.03)},
{set:'b',S:{WALTER:at(1.7,2.4,.35,{mood:'firm'}),DASH:at(-2.3,1.4,.55,{y:.2,mood:'shock'})},a:{WALTER:'stride',DASH:'dash'},c:[0,2.1,8.0,-.1,1.95,0,33],fn:()=>{dress(4);dust(-3.4,.6)},over:x=>T3(x,'1950',1440,140,220,'#e2241a',.03)},
{set:'c',S:{WALTER:at(-2.3,2.4,.6,{mood:'firm'}),MOSS:at(2.6,1.0,-.2,{mode:'sit',y:.62,mood:'soft'}),REX:at(.2,-1.6,0,{y:.5,mood:'shock'})},a:{WALTER:'stride',MOSS:'eat',REX:'yell'},c:[.1,2.1,8.6,.1,2.05,0,33],fn:()=>{sand()},over:x=>{}}];
its.forEach((q,i)=>{q.t0=i*3+30;q.t1=q.t0+3;q.i=i;q.hold=1});run(its);
