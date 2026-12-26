import * as K from '../kit.js';import * as C from '../cast.js';import './sets.js';import I from './story.js';
const {T,TM,SETS,P,grp,sc,box,ball,cyl,blob,M,Gl,CAST,ACT,run,puff,bit,drop,sin,cos,PI,hash,lerp,cl,ss,back,W,H,Fur}=K;
// resolve persistent state + timing
let S={};const items=I.map((it,i)=>{const o={...it,...TM.items[i],i};if(it.reset)S=structuredClone(it.reset);for(const n in it.p||{}){if(it.p[n]===null)delete S[n];else S[n]={...S[n],...structuredClone(it.p[n])}}
 o.S=structuredClone(S);if(it.m){o.m={};for(const n in it.m){const m=it.m[n];o.m[n]={...m,from:{...S[n]}};S[n]={...S[n],x:m.x,z:m.z,y:m.y??S[n].y,ry:m.ry??(m.keep?S[n].ry:Math.atan2(m.x-S[n].x,m.z-S[n].z))}}}
 if(it.as){o.w=it.as}if(o.w&&!S[o.w])o.offscreen=true;o.d0=it.d;return o});
// scene-level options persist within a scene
let cs;items.forEach(o=>{cs=o.set=o.set||cs});let L={};const keep=['light','cold','dusk','night','bath','day','vt'];items.forEach(o=>{if(o.reset)L={};keep.forEach(k=>{if(o.reset&&o[k]!=null)L[k]=o[k];else if(o[k]==null&&L[k]!=null)o[k]=L[k]})});
// props
const v=new T.Vector3(),q4=new T.Quaternion();const hand=(p,n,i=1,dx=0,dy=0,dz=0)=>{const h=CAST[n].ar[i].h;h.updateWorldMatrix(true,false);h.getWorldPosition(v);p.position.set(v.x+dx,v.y+dy,v.z+dz);p.visible=true};
const cup=P.cup=grp(sc);cyl(.17,.12,.28,0xf4f0e6,0,.1,0,cup);cyl(.15,.15,.02,0x9a6a34,0,.235,0,cup);cyl(.26,.2,.04,0xf4f0e6,0,-.06,0,cup);
const tray=P.tray=grp(sc);box(1.5,.07,.8,0x8a5a3a,0,0,0,tray,.03);for(let i=0;i<8;i++){const c=grp(tray,-.55+(i%4)*.37,.17,i<4?-.18:.18);cyl(.13,.1,.28,0xfffaf0,0,0,0,c,14);cyl(.115,.115,.02,0x5a3420,0,.135,0,c,14)}
P.dummy=grp(sc);const pad=P.pad=grp(sc);box(.42,.55,.04,0xf4b92e,0,0,0,pad,.02);box(.36,.47,.03,0xfffdf4,0,-.01,.02,pad,.01);
const sheet=P.sheet=grp(sc);box(.62,.02,.8,0xfffdf4,0,0,0,sheet,.005);
const rep40=P.rep40=grp(sc);{const a=box(.62,.8,.05,0xfffdf4,0,0,0,rep40,.01);K.panel(.56,.72,K.txt('PAGE\n40\nby Pim',{w:220,h:290,bg:'#fffdf4',fg:'#35607a',size:62}),0,0,.03,rep40);K.panel(.56,.72,K.txt('PAGE\n40\nby Pim',{w:220,h:290,bg:'#fffdf4',fg:'#35607a',size:62}),0,0,-.03,rep40).rotation.y=PI}
const lany=P.lany=grp(sc);{const a=K.tor(.28,.025,0xe2574c,0,0,0,lany);a.rotation.x=PI/2;box(.3,.03,.38,0xffffff,.3,0,.2,lany,.02)}
const tw=P.tw=C.towel(sc);const stp=SETS.hr.st;const pframe=SETS.office.pw;
let IT={t0:0,t1:0};for(const k of[C.moss,C.pim])k.post=(s,ex)=>{k.lanyard.visible=!!(s.lan||(IT.lany&&k===C.moss&&(IT.t1-IT.t0>1.75||s.u>.35)))};
C.moss.post2=1;const hat=()=>{const n=IT;C.moss.tw.visible=!(n.nohat||n.vt||n.towel||(n.give&&true)||n.towdown);C.velvetWet.tw.visible=!!n.vt};
const conf=(t,u,y=6)=>{for(let i=0;i<150;i++){const q=u*1.1+hash(i)*.5;bit((hash(i+1)-.5)*13+sin(t*2+i)*.4,y+2-q*3.4+hash(i+3)*2,-2+hash(i+4)*7,.13,.02,.2,[0xd8574a,0xf4b92e,0x4fa65a,0x3f8fd2,0xffffff][i%5],t*4+i,t*3)}};
const tear=(n,u)=>{const k=CAST[n];k.eyes.forEach((e,i)=>{e.e.getWorldPosition(v);const g=.05+.03*ss(0,1.4,u),r=k.o.eye.r*(k.o.s||1);puff(v.x+(i?.05:-.05)*r,v.y-r*.62,v.z+r*1.15,g*3.2,.95)});if(u>1.2){const e=k.eyes[1].e;e.getWorldPosition(v);const q=cl((u-1.2)/1.5);puff(v.x+.02,v.y-.18-q*.42,v.z+.26,.13,.95*(1-q*q))}};
items.forEach(o=>{o.fn=c=>{const{t,u,d,now,it}=c;if(it.cup&&now.MOSS){hand(cup,'MOSS',1,.02,.12,.14);for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;puff(cup.position.x,cup.position.y+.3+q*.5,cup.position.z,.22+q*.25,.35*(1-q))}}
 if(it.coffee){const s=now.PIM;const a=s.ry||0;tray.visible=true;tray.position.set(s.x+sin(a)*.95,1.35+Math.abs(sin(t*15))*(s.mv?.1:.01),s.z+cos(a)*.95);tray.rotation.set(s.mv?sin(t*9)*.12:0,a,s.mv?sin(t*7)*.18:sin(t*22)*.012)}
 if(it.pad)hand(pad,'PIM',0,.1,.1,.12);if(it.paper){const q=cl((u-.8)/.7);if(u<.8)hand(sheet,'PIM',1,.1,.05,.1);else{sheet.visible=true;sheet.position.set(lerp(4.2,5,q),lerp(1.9,7,q*q),lerp(.9,-1,cl(q*3)));sheet.rotation.set(q*8,0,q*3)}}
 if(it.p40){hand(rep40,'PIM',0,.26,.3,.16);const s=now.PIM;rep40.rotation.set(-.3,s.ry,0)}else rep40.rotation.set(0,0,0);
 if(it.stamp){const[a,b]=it.stamp;hand(stp,'DOLORES',1,0,-.28,.05)}else if(it.flood)stp.visible=false;
 if(it.read&&now.MOSS){const r=SETS.corner.rd;r.visible=true;r.position.set(now.MOSS.x+.1,1.5+sin(t*1.3)*.02,now.MOSS.z+1.35);r.rotation.x=-.35;hand(P.dummy,'MOSS')}
 if(it.drop){lany.visible=true;const q=cl(u/.35);lany.position.set(1.2,lerp(1.2,.05,q*q),1.4)}else if(it.belt&&it.S.PIM===undefined){lany.visible=true;lany.position.set(1.2,.05,1.4)}
 if(it.towel){C.moss.hb.updateWorldMatrix(true,true);const p=C.moss.tw.getWorldPosition(v.clone());const s=ss(.9,1.9,u),f=cl((u-1.9)/.95);tw.visible=true;tw.scale.setScalar(1.12);tw.rotation.set(0,0,-.3*s-f*2.4);tw.position.set(p.x+.75*s+.25*f,p.y-.12*s-f*f*(p.y-.35),p.z+.25*s+.45*f);if(f>=1)tw.rotation.z=-.05}
 if(it.nohat&&it.belt){tw.visible=true;tw.scale.setScalar(1.12);tw.rotation.set(0,.4,0);tw.position.set(-.2,.08,1.6)}
 if(it.towdown){const p=C.moss.tw.getWorldPosition(v.clone()),q=cl(u/2.6);tw.visible=true;tw.scale.setScalar(1.12);tw.position.set(p.x+sin(q*9)*(1-q)*1.6,lerp(9,p.y,q),p.z);tw.rotation.set(0,sin(q*7)*(1-q),sin(q*9+1.5)*(1-q)*.6)}
 if(it.give){const a=C.moss.tw.getWorldPosition(v.clone()),b=C.velvetWet.tw.getWorldPosition(new T.Vector3()),q=ss(.7,1.9,u);tw.visible=true;tw.scale.setScalar(lerp(1.12,.95,q));tw.position.lerpVectors(a,b,q);tw.position.y+=sin(q*PI)*.5;tw.rotation.set(0,.9*q,0)}
 if(it.tear&&now.PIM)tear('PIM',u);if(it.drip&&now.VELVETWET){const s=now.VELVETWET;for(let i=0;i<5;i++){const q=(t*.8+hash(i))%1;drop(s.x+(hash(i+2)-.5)*.8,2-q*q*1.9,s.z+.3+(hash(i+4)-.5)*.3,.055,0x9fe6f6,1.5)}}
 if(it.confetti)conf(t,u);if(it.twitch){const e=CAST.VELVET.eyes[1];const q=sin(t*34)>0?.25:0;e.up.rotation.x+=q;e.br.position.y+=q*.12}
 if(it.eotm||it.plantvp){}
 hat()};
 const pre=o.fn;o.fn=pre});
const paper=(x,u)=>{x.fillStyle='#6b3a2a';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.rotate(-.03);const k=1+.02*u;x.scale(k,k);x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=40;x.fillStyle='#fffaf0';x.fillRect(-620,-460,1240,920);x.shadowBlur=0};
const T2=(x,s,X,Y,z,c='#2a1a14',a='left',f=800)=>{x.font=`${f} ${z}px Montserrat`;x.fillStyle=c;x.textAlign=a;x.textBaseline='middle';x.fillText(s,X,Y)};
items.forEach(o=>{if(o.card)o.over=(x,u,d)=>{x.fillStyle='#120d10';x.fillRect(0,0,W,H);x.globalAlpha=cl(u/.15)*cl((d-u)/.4);T2(x,o.card,W/2,H/2-20,104,'#ffe9c0','center',900);T2(x,"(he didn't even work here yet)",W/2,H/2+88,42,'#c9a98a','center',800);x.globalAlpha=1};
 if(o.form)o.over=(x,u)=>{paper(x,u);T2(x,'FORM 9',-560,-370,86,'#4a1f38','left',900);T2(x,'What should we do with this employee?',-560,-285,40,'#7a6a60');x.fillStyle='#c8b8a0';for(let i=0;i<3;i++)x.fillRect(-560,-140+i*100,1120,4);T2(x,'Name:   Moss',-560,-175,50);T2(x,'Job:   sits',-560,-75,50);T2(x,'Requested by:   Mr. Velvet',-560,25,50);const q=u<.1?lerp(1.6,1,u/.1):1;x.save();x.translate(60,255);x.rotate(-.1);x.scale(q,q);x.strokeStyle='#c8302a';x.lineWidth=16;x.strokeRect(-420,-115,840,230);T2(x,'HIGHER',0,12,190,'#c8302a','center',900);x.restore();x.restore()};
 if(o.note1)o.over=(x,u)=>{x.fillStyle='#3a2230';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.rotate(.025);const k=1+.02*u;x.scale(k,k);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=50;x.fillStyle='#fff1a8';x.fillRect(-560,-360,1120,720);x.shadowBlur=0;T2(x,'SUGGESTION NO. 1',-480,-265,46,'#a88a3a','left',900);T2(x,'Where does',0,-90,120,'#35607a','center',900);T2(x,'the pipe go?',0,50,120,'#35607a','center',900);T2(x,'- Pim',480,260,64,'#35607a','right');x.restore()};
 if(o.end)o.over=(x,u,d)=>{const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#16234a');q.addColorStop(1,'#2f8f9a');x.fillStyle=q;x.fillRect(0,0,W,H);x.globalAlpha=cl(u/.3);T2(x,'THE UNBOTHERED CAPY',W/2,190,108,'#fff3cf','center',900);T2(x,'Next time: The Door at the Bottom of the Pool',W/2,300,46,'#bfeee8','center',800);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=6;x.beginPath();x.roundRect(230,430,680,384,26);x.stroke();x.beginPath();x.arc(1420,622,170,0,7);x.stroke();T2(x,'WATCH ANOTHER ONE',570,870,38,'#fff3cf','center',900);T2(x,'SUBSCRIBE',1420,870,38,'#fff3cf','center',900);x.globalAlpha=1}});
// Pim's photo for the employee wall (simple portrait made from the real character, cloned)
{const g=new T.Group();const k=CAST.PIM;K.pose(k,{x:0,y:0,z:0,ry:0,mode:'stand',mood:'joy',t:3,u:1,d:3,look:null,act:null});k.lanyard.visible=false;k.g.updateMatrixWorld(true);const c=k.g.clone(true);c.visible=true;g.add(c);g.scale.setScalar(.62);g.scale.z=.12;g.position.set(0,-.86,.06);SETS.office.pw.add(g);k.g.visible=false}
const w0=()=>{};run(items);const sh=window.shot;window.shot=t=>{let i=items.length-1;while(i>0&&items[i].t0>t)i--;IT=items[i];pad.rotation.x=-.5;return sh(t)};
