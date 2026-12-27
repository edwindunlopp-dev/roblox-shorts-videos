import * as K from '../kit.js';import * as C from '../cast.js';import * as Z from '../ep3/sets.js';
const {T,P,SETS,grp,sc,box,CAST,run,puff,hash,sin,cos,PI,W,H}=K;const at=(x,z,ry=0,o={})=>({x,z,ry,look:null,...o});const v=new T.Vector3();
const bowl=P.bowl=Z.bowlG(grp(sc));sc.add(bowl);
const star=(x,X,Y,R,on)=>{x.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?R*.47:R;x[i?'lineTo':'moveTo'](X+cos(a)*q,Y+sin(a)*q)}x.closePath();x.lineJoin='round';x.lineWidth=R*.42;x.strokeStyle='#2a1218';x.stroke();x.lineWidth=R*.14;x.fillStyle=x.strokeStyle=on?'#ffc21f':'#b9aeb0';x.fill();x.stroke()};
const stars=(x,X,Y,R,g)=>{for(let i=0;i<5;i++)star(x,X+i*g,Y,R*(i?1:1.18),i<1)};
const its=[
// 1: rage against calm, one star
{set:'sea',potstand:0,S:{ODO:at(2.05,1.35,-.35,{mood:'angry'}),MOSS:at(-1.75,1.5,.12,{mood:'calm',mode:'stand',y:-.1})},a:{ODO:'rage',MOSS:'hold'},c:[.1,2.9,7.4,.1,3.12,0,37],fn:()=>{SETS.sea.bn.visible=SETS.sea.sg.visible=SETS.sea.rk.visible=false;K.hemi.intensity=1.65;hold('MOSS')},over:x=>stars(x,215,140,84,212)},
// 2: the tiny car and the huge monster
{set:'road',bio:'snow',sp:0,S:{BRENDA:at(-.3,-3.2,0,{mood:'shock',act0:'loom'}),TILDA:at(-.88,.05,0,{mode:'sit',y:1.12,mood:'shock'}),ODO:at(.92,-.05,0,{mode:'sit',y:.72,mood:'shock'})},a:{ODO:'gaspy',TILDA:'gaspy'},c:[0,3.0,8.0,0,3.1,-1,38],fn:()=>{K.hemi.intensity=1.9},over:x=>stars(x,1130,110,70,165)},
// 3: nose to nose over the bowl
{set:'dine',S:{ODO:at(1.75,2.2,-.75,{mood:'angry'}),MOSS:at(-1.35,2.2,.55,{mood:'calm'})},a:{ODO:'rage',MOSS:'hold'},c:[.15,2.9,8.6,.15,2.6,1,34],fn:()=>{hold('MOSS')},over:x=>stars(x,180,140,80,200)}];
const hold=n=>{const k=CAST[n];const a=new T.Vector3();for(const i of[0,1]){k.ar[i].h.updateWorldMatrix(true,false);k.ar[i].h.getWorldPosition(v);a.add(v)}a.multiplyScalar(.5);bowl.visible=true;bowl.scale.setScalar(1.35);bowl.position.set(a.x,a.y-.05,a.z+.3);for(let i=0;i<4;i++)puff(a.x+sin(i*2)*.1,a.y+.6+i*.18,a.z+.3,.5+i*.12,.4-i*.07)};
K.ACT.rage=(k,u,d,t)=>{const a=k.ar[0],b=k.ar[1];a.rotation.x=-1.35;a.rotation.z=-.25;a.e.rotation.x=-.15;b.rotation.z=2.3;b.rotation.x=-.2;b.e.rotation.x=-.8;k.hd.rotation.x-=.05;return{open:1,lid:.12}};
its.forEach((q,i)=>{q.t0=i*3+30;q.t1=q.t0+3;q.i=i;q.hold=1});run(its);const sh=window.shot;window.shot=t=>{C.odo.hatq=1;const o=sh(t);return o};
