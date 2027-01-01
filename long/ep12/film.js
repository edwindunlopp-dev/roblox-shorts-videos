import * as K from '../kit.js';import * as C from '../cast.js';import * as Z from './sets.js';import I from './story.js';
const {T,TM,SETS,P,grp,sc,box,ball,cyl,cap,blob,tor,M,Fur,Gl,CAST,ACT,run,puff,sin,cos,abs,PI,hash,lerp,cl,ss,back,W,H,panel,txt,canvasTex}=K;
Object.entries({soft:.28,neutral:.02,happy:.08,worry:0,calm:.42,sad:.3,firm:.2,suspicious:.4,proud:.18}).forEach(([k,v])=>K.MOOD[k][0]=v);K.MOOD.joy[0]=-.02;K.MOOD.joy[1]=.36;K.MOOD.happy[1]=.2;
let S={};
const items=I.map((it,i)=>{const o={...it,...TM.items[i],i};if(it.reset)S=structuredClone(it.reset);for(const n in it.p||{}){if(it.p[n]===null)delete S[n];else S[n]={...(it.p[n].ry!=null&&it.p[n].x!=null?{}:S[n]),...structuredClone(it.p[n])}}
 o.S=structuredClone(S);if(it.m){o.m={};for(const n in it.m){const m=it.m[n];o.m[n]={...m,from:{...S[n]}};S[n]={...S[n],x:m.x,z:m.z,y:m.y??S[n].y,ry:m.ry??(m.keep?S[n].ry:Math.atan2(m.x-S[n].x,m.z-S[n].z))}}}return o});
let cs;items.forEach(o=>{cs=o.set=o.set||cs;const m=typeof o.c==='string'&&o.c.match(/^(cu|mcu|ms):(\w+)$/);if(m){const n=m[2],tg=o.lk?.[n]??(o.w===n?o.to:null);if(n==='MOSS'){o.dy=(o.dy||0)-.12;o.z=(o.z||1)*1.12}else if(n==='STAN'){o.dy=(o.dy||0)-.3;o.z=(o.z||1)*1.16}else if(o.an!=null&&typeof tg==='string')delete o.an}});
let Lk={};const keep=['ears','crowd','tod','lit','bar','nopost','fbig','word','tower','queue','mats','sgn','hole','snow','empty','dim','ride','plate','hats','nowig','bun','cars','donk','boo','fdown','slide'];items.forEach(o=>{if(o.reset)Lk={...o.sc0};keep.forEach(k=>{if(o[k]==null&&Lk[k]!=null)o[k]=Array.isArray(Lk[k])&&!o.reset?Lk[k][1]:Lk[k]})});
const v=new T.Vector3(),v2=new T.Vector3();
const hp=(n,i=1)=>{const h=CAST[n].ar[i].h;h.updateWorldMatrix(true,false);return h.getWorldPosition(v)};const hand=(p,n,i=1,dx=0,dy=0,dz=0)=>{hp(n,i);p.position.set(v.x+dx,v.y+dy,v.z+dz);p.visible=true};const mid=n=>{hp(n,0);v2.copy(v);hp(n,1);return v2.add(v).multiplyScalar(.5)};
const pr=(n,f)=>{const g=P[n]=grp(sc);f(g);return g};
C.moss.lanyard.visible=false;const BR=CAST.BRAY,JU=CAST.JUDGE,SL=CAST.STILL;
// ---- hats that get you over the line
const th=grp(CAST.BERT.hb,0,.5,-.05);{const a=Gl(0x2a2a44);cyl(.86,.86,.08,a,0,0,0,th,28);cyl(.56,.62,2.35,a,0,1.2,0,th,28);cyl(.63,.635,.3,Fur(0xe2415a),0,.28,0,th,28)}
const gh=grp(CAST.GWEN.hb,0,.5,-.02);for(let i=0;i<3;i++){const q=grp(gh,.03*(i%2?1:-1),.1+.27*i,0);q.rotation.z=(i%2?1:-1)*.05;cyl(.32,.38,.2,0x24406b,0,0,0,q);box(.5,.05,.36,0x16294a,0,-.07,.3,q,.02);ball(.065,0xf4c33e,0,.03,.34,q)}
// ---- props
const pole=pr('pole',g=>{cyl(.065,.065,4.5,0xfff0d8,0,2.25,0,g,12);for(let i=1;i<9;i++)cyl(.07,.07,.05,0x4a423c,0,i*.5,0,g,12);const a=box(1.15,.13,.1,Gl(0xe2303a),.55,Z.LINE,0,g,.03);g.ar=a;ball(.11,GO(),0,4.55,0,g)});function GO(){return Gl(0xf0b93a)}
const sheet=pr('sheet',g=>{panel(.95,1.2,canvasTex(190,240,x=>{x.fillStyle='#fffdf4';x.fillRect(0,0,190,240);x.fillStyle='#8a8aa8';for(let i=0;i<9;i++)x.fillRect(20,26+i*23,150-(i*37)%60,7)}),0,0,0,g).material.side=T.DoubleSide});
const gav=pr('gav',g=>{cyl(.17,.17,.5,0x7a3f22,0,.34,0,g,16).rotation.z=PI/2;for(const e of[-.18,.18]){const r=tor(.175,.02,GO(),e,.34,0,g);r.rotation.y=PI/2}cyl(.05,.05,.7,0xa8683a,0,0,0,g,8)});
const bun=pr('bun',g=>{blob(.66,.46,.64,Fur(0xd8964a),0,0,0,g,.9);blob(.56,.2,.54,Fur(0xfff4f0),0,.18,0,g,.9);ball(.09,Gl(0xe2303a),0,.33,0,g)});
items.forEach(o=>{o.fn=c=>{const{t,u,d,now,it}=c;const act=n=>it.a?.[n]??it.S[n]?.act0;for(const n in now){CAST[n].eyes.forEach(e=>e.p.visible=e.up.rotation.x<1.1);CAST[n].g.scale.setScalar((CAST[n].o.s||1)*(now[n].sz||1))}
 const e=it.ears;BR.earq=e==null?1:typeof e==='number'?e:lerp(e[0],e[1],ss(.25,Math.max(.6,d-.25),u));if(now.BRAY&&BR.post)BR.post({...now.BRAY});
 const fly=it.hats===1?Math.max(0,u-.7):null;const up=q=>7*q-5.5*q*q;
 JU.wigOn(!(it.nowig&&it.hats!==1)&&it.set!=='dodge');JU.wig.position.y=.3+(fly!=null?Math.max(0,fly*9):0);JU.wig.rotation.z=fly!=null?fly*2:0;if(fly!=null)JU.tuft.visible=fly>0;
 SL.helm(it.nowig&&it.hats!==1?1:4);SL.hs.forEach((h,i)=>{h.position.y=.34+.42*i+(fly!=null&&i?fly*(6+i*2):0)});gh.visible=!(it.nowig&&it.hats!==1);gh.position.y=.5+(fly!=null?fly*8:0);th.visible=!it.slide;
 // the constable's pole
 if(now.STILL&&!it.lit&&!it.tower&&it.set!=='dodge'&&it.fbig!=='on'){const s=now.STILL;if(it.meas){const b=now[it.meas];pole.visible=true;pole.position.set(b.x-.72,0,b.z-.15);pole.rotation.set(0,0,0);const a=SL.ar[1];a.rotation.set(-1.15,0,-.1);a.e.rotation.x=-.2}else if(!/scream12|whistle12/.test(act('STILL')||'')&&!s.mv){const sd=s.ry>0?0:1,g=sd?1:-1;const a=SL.ar[sd];a.rotation.set(-.75,0,g*.5);a.e.rotation.x=-.6;hp('STILL',sd);pole.visible=true;pole.position.set(v.x,s.set?0:(s.y||0),v.z+.05);pole.rotation.set(0,g>0?0:PI,0)}else{hp('STILL',1);pole.visible=true;pole.position.set(v.x+.1,.1,v.z);pole.rotation.set(0,0,0)}}
 for(const n of['BRAY','GWEN'])if(act(n)==='read12'&&now[n]){const m=mid(n);sheet.visible=true;sheet.position.set(m.x+sin(now[n].ry)*.25,m.y-.22,m.z+.25);sheet.rotation.set(-.45,now[n].ry,0,'YXZ')}
 if(act('JUDGE')==='gavel12'){hand(gav,'JUDGE',1,0,.05,.05);gav.rotation.set(u>.28?1.1:-.5,0,0)}
 if(it.bun&&now.MOSS){const a=act('MOSS');if(a!=='bun12'&&a!=='munch12'){const r=CAST.MOSS.ar[1];r.rotation.set(-.85,0,-.05);r.e.rotation.x=-1.0}hand(bun,'MOSS',1,-.05,.16,.2);bun.scale.setScalar(a==='munch12'&&u>1.4?.86:1)}
 (it.hide||[]).forEach(n=>{if(CAST[n])CAST[n].g.visible=false;if(n==='STILL')pole.visible=false});if(it.hide?.includes('GWEN')||it.hide?.includes('BRAY'))sheet.visible=false;
}});
// ---- graphics
const T2=(x,s,X,Y,z,c='#2a1a14',a='left',f=800)=>{x.font=`${f} ${z}px Montserrat`;x.fillStyle=c;x.textAlign=a;x.textBaseline='middle';x.fillText(s,X,Y)};
const pop=(x,u,s,X,Y,z,c,t0,r=0,k2='#12303a',sy=1)=>{if(u<t0)return;const k=lerp(1.7,1,back(cl((u-t0)/.2)));x.save();x.translate(X,Y);x.rotate(r);x.scale(k,k*sy);x.lineJoin='round';x.lineWidth=z*.16;x.strokeStyle=k2;x.font=`900 ${z}px Montserrat`;x.textAlign='center';x.textBaseline='middle';x.strokeText(s,0,0);x.fillStyle=c;x.fillText(s,0,0);x.restore()};
const back0=(x,u,a,b)=>{x.fillStyle=a;x.fillRect(0,0,W,H);x.fillStyle=b;for(let i=0;i<13;i+=2)x.fillRect(i*W/12-40,0,W/12,H);const g=x.createRadialGradient(W/2,H/2,200,W/2,H/2,1150);g.addColorStop(0,'rgba(255,250,220,.22)');g.addColorStop(1,'rgba(0,20,40,.5)');x.fillStyle=g;x.fillRect(0,0,W,H)};
const title=(x,u)=>{back0(x,u,'#1f7f86','#248a90');pop(x,u,'THIS CAPYBARA',W/2-60,190,150,'#fffaf0',.05);pop(x,u,'IS ON TRIAL',W/2-60,370,150,'#fffaf0',.35);pop(x,u,'FOR BEING TOO',W/2-60,560,118,'#ffe066',.75);
 // SHORT gets measured
 const q=ss(1.35,1.75,u),h=u<1.1?0:lerp(1.5,.62,back(q));if(u>=1.1)pop(x,u,'SHORT',W/2-60,900-118*h,250,'#ff8a6a',1.1,0,'#12303a',h);const X=1700;x.fillStyle='#fff0d8';x.fillRect(X,90,46,900);x.fillStyle='#4a423c';for(let i=0;i<18;i++)x.fillRect(X,112+i*50,i%2?22:46,5);const Y=u<1.1?330:lerp(560,708,cl(q));x.fillStyle='#e2303a';x.beginPath();x.roundRect(420,Y-15,X-380,30,8);x.fill();x.fillStyle='#f0b93a';x.beginPath();x.roundRect(X-26,Y-38,98,76,14);x.fill();if(u>1.9)T2(x,'THE UNBOTHERED CAPY',W/2-60,1010,40,'rgba(255,255,255,.95)','center',900)};
const end=(x,u,t)=>{back0(x,u,'#8a2450','#9a2c5c');for(let i=0;i<112;i++){const p=i/112*2*(W+H-120);let X,Y;const w=W-60,h=H-60;if(p<w){X=30+p;Y=30}else if(p<w+h){X=W-30;Y=30+p-w}else if(p<2*w+h){X=W-30-(p-w-h);Y=H-30}else{X=30;Y=H-30-(p-2*w-h)}const on=.5+.5*sin(t*7-i*1.1);x.fillStyle=['#ffe28a','#ff8a6a','#8ae0ff','#ffffff'][i%4];x.globalAlpha=.35+.65*on;x.beginPath();x.arc(X,Y,13,0,7);x.fill();x.globalAlpha=.2*on;x.beginPath();x.arc(X,Y,26,0,7);x.fill()}x.globalAlpha=cl(u/.3);T2(x,'THE UNBOTHERED CAPY',W/2,140,92,'#ffe066','center',900);T2(x,'Nobody is tall enough on their own.',W/2,236,52,'#fffaf0','center',800);x.fillStyle='rgba(30,5,30,.4)';x.beginPath();x.roundRect(230,340,680,384,26);x.fill();x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;x.stroke();x.beginPath();x.arc(1420,532,170,0,7);x.fill();x.stroke();T2(x,'WATCH ANOTHER ONE',570,785,38,'#ffe066','center',900);T2(x,'SUBSCRIBE',1420,785,38,'#ffe066','center',900);x.globalAlpha=1};
items.forEach(o=>{o.over=(x,u,d,t)=>{if(o.title)title(x,u);else if(o.end)end(x,u,t);else if(o.snow){x.globalCompositeOperation='soft-light';x.fillStyle='rgba(90,130,230,.25)';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}}});
run(items);
