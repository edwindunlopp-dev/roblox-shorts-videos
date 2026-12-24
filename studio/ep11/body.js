// THE LAST PLAYER, PART 6: a desert diner at night (table at the origin, brother at z=-2 facing +z, the copy at z=+2 facing -z, window on -x) and the last slab of the dead server, white void (x=VX, front edge z=0).
const s0=i=>L[i].s,e0=i=>L[i].e;
const CUE=window.CUE=(()=>{const c={slap:.04,grab:e0('call')+.42,turn:s0('on')+.35,hit:e0('nob')+.22,land:s0('seat')-.42,dec:e0('job')+.3,typ:e0('decl')+.12,toss:e0('do')-.15,step:s0('room')-.95};
 const S=[['hat',0],['cold',s0('cold')-.14],['q',s0('q')-.14],['q2',s0('q')+1.55],['brb',s0('brb')-.16],['typed',s0('typed')-.2],['wide',s0('call')-.16],['grab',e0('call')+.16],['long',s0('long')-.3],['tue',s0('tue')-.12],['dish',s0('tue')+1.02],['on',s0('on')-.1],['lap',s0('on')+.95],['void',s0('swap')-.55],['btn',s0('swap')+1.15],['del',s0('del')-.12],['him',s0('him')-.12],['nob',s0('nob')-.45],['hit',c.hit-.2],['seat',c.land-.75],['good',s0('good')-.12],['know',s0('know')-.14],['bye',e0('know')+.2],['job',s0('job')-.55],['back',c.dec+.5],['type',c.typ],['said',s0('said')-.12],['me',s0('me')-.14],['do',s0('do')-.12],['lap3',e0('do')+.5],['three',s0('three')-.05],['calm',e0('three')+.12],['room',s0('room')-.12]];
 c.names=S.map(q=>q[0]);c.cut=S.map(q=>q[1]);c.card=e0('room')+.5;return c})();
const RED=0xff2f3f,CY=0x7df3ff,PK=0xff4f8a,WM=0xffc38a;
sc.fog.color.set(0x0a0a18);sc.fog.near=18;sc.fog.far=90;sc.background=new T.Color(0x0a0a18);
const hemi=sc.children.find(o=>o.isHemisphereLight);
const BM=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o});
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const spr=(c,s,p,x,y,z,o=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.scale.setScalar(s);m.position.set(x,y,z);p.add(m);return m};
const cTex=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;return{c,tx,q:c.getContext('2d'),v:null}};
const nb=o=>{o.castShadow=o.receiveShadow=false;return o};
// ---------- DINER
const DN=grp(sc);
{const f=cTex(512,512);for(let i=0;i<8;i++)for(let j=0;j<8;j++){f.q.fillStyle=(i+j)%2?'#1c1a26':'#4a4652';f.q.fillRect(i*64,j*64,64,64)}f.tx.wrapS=f.tx.wrapT=T.RepeatWrapping;f.tx.repeat.set(2.4,2.6);const m=new T.Mesh(new T.PlaneGeometry(24,26),new T.MeshLambertMaterial({map:f.tx}));m.rotation.x=-Math.PI/2;m.position.set(9.4,0,0);m.receiveShadow=true;DN.add(m)}
box(24,.3,26,0x17151f,9.4,8.2,0,DN,.05).castShadow=false;
for(const[y,h,d]of[[1.05,2.1,.4],[7.3,1.9,.4]])box(d,h,26,y<2?0x3a2230:0x1d1a28,-2.75,y,0,DN,.04);box(.5,.14,26,0x9aa3ad,-2.7,2.15,0,DN,.03);for(let i=-4;i<=4;i++)box(.3,4.4,.22,0x59606b,-2.75,4.3,i*3.05+1.52,DN,.03);
nb(box(.08,.09,26,BM(PK),-2.5,6.25,0,DN,.02));
// end walls (behind each man)
const endW=(s)=>{const g=grp(DN,0,0,s*8.6);box(24,8.4,.4,0x241c2b,9.4,4.1,s*.2,g,.05);box(24,2.4,.2,0x4b2433,9.4,1.2,-s*.1,g,.04);nb(box(24,.08,.1,BM(PK),9.4,2.5,-s*.25,g,.02));nb(box(24,.07,.1,BM(0x6b7dff),9.4,6.6,-s*.25,g,.02));return g};
const W1=endW(-1),W2=endW(1);
const sgn=(p,x,y,z,ry,w,h,W0,H0,f)=>{const c=cTex(W0,H0);f(c.q,W0,H0);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:c.tx,transparent:true}));m.position.set(x,y,z);m.rotation.y=ry;p.add(m);return m};
const neon=(q,s,x,y,c,f)=>{q.font=f;q.textAlign='center';q.textBaseline='middle';q.shadowColor=c;q.shadowBlur=34;q.fillStyle=c;q.fillText(s,x,y);q.fillText(s,x,y);q.shadowBlur=0;q.fillStyle='rgba(255,255,255,.75)';q.fillText(s,x,y)};
box(1.5,1.3,.2,0x0c0b12,.8,5.0,8.25,DN,.08);sgn(DN,.8,5.0,8.13,Math.PI,1.36,1.1,372,300,(q)=>{q.textAlign='center';q.textBaseline='middle';q.fillStyle='#ff7a4a';q.font='800 60px Montserrat';q.fillText('INSIDE',186,62);q.font='800 140px Montserrat';q.fillText('91°F',186,190)});
sgn(DN,.72,5.1,-8.1,0,1.7,1.9,450,500,q=>{['EAT','PAY','LEAVE'].forEach((w,i)=>neon(q,w,225,100+i*145,'#ff4f8a','800 112px Montserrat'))});
// booth, table
const bench=(p,z,s)=>{const g=grp(p,0,0,z);box(3.9,.45,1.7,0x8c1f2e,.2,1.12,0,g,.16);box(3.9,.9,1.5,0x2a2230,.2,.45,0,g,.05);box(3.9,2.0,.5,0x8c1f2e,.2,2.05,s*.9,g,.16);for(let i=0;i<5;i++)box(.07,1.7,.06,0x5e1420,-1.3+i*.75,2.05,s*.62,g,.02);box(4.0,.12,.55,0xaab2bb,.2,3.05,s*.9,g,.03);return g};
const BA=bench(DN,-2.35,-1),BC=bench(DN,2.35,1);
const TB=grp(DN);box(3.6,.18,2.5,0x5d4a48,.05,1.94,0,TB,.06);box(3.7,.12,2.6,0x8d959e,.05,1.9,0,TB,.04);box(.3,1.8,.3,0x8d959e,.05,.95,0,TB,.05);
const mug=(x,z)=>{const g=grp(DN,x,2.04,z);box(.36,.42,.36,0xe8e2d4,0,.21,0,g,.09);box(.27,.02,.27,0x2a1710,0,.42,0,g,.04);box(.1,.24,.08,0xe8e2d4,.23,.21,0,g,.03);return g};const MA=mug(-1.0,-.75),MB=mug(-.95,.8);
box(.35,.5,.35,0x9aa3ad,-1.55,2.28,0,DN,.05);box(.18,.4,.18,0xb3262c,-1.5,2.22,.42,DN,.05);const DISH=grp(DN,1.35,2.04,.85);for(let i=0;i<3;i++)box(.8-i*.04,.05,.8-i*.04,i%2?0x8f8a84:0xa9a49c,i*.02,.03+i*.07,0,DISH,.02);
// pendant
box(.05,2.2,.05,0x111118,0,7.2,0,DN,.01);const PC=new T.Mesh(new T.CylinderGeometry(.22,.95,.7,20,1,true),new T.MeshLambertMaterial({color:0x7d2230,side:T.DoubleSide}));PC.position.set(0,6.15,0);DN.add(PC);const pbM=BM(0xffe0b0);nb(box(.4,.2,.4,pbM,0,5.95,0,DN,.09));const pbG=spr(WM,3.4,DN,0,5.8,0,.7);
const cnM=new T.MeshBasicMaterial({color:WM,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});const CN=new T.Mesh(new T.CylinderGeometry(.7,2.5,3.9,24,1,true),cnM);CN.position.set(0,4,0);DN.add(CN);
// counter side
box(1.6,2.6,22,0x3a2230,9,1.3,0,DN,.06);box(1.9,.16,22,0x5d4a48,9,2.65,0,DN,.05);for(let i=0;i<6;i++){box(.22,1.6,.22,0x8d959e,7.2,.8,-8+i*3.2,DN,.04);box(1,.28,1,0x8c1f2e,7.2,1.7,-8+i*3.2,DN,.12)}box(.4,8,26,0x1c1826,13,4,0,DN,.04);nb(box(.1,.08,24,BM(PK),12.7,5.8,0,DN,.02));
// outside
const OS=grp(DN);{const g=new T.Mesh(new T.PlaneGeometry(160,160),new T.MeshLambertMaterial({color:0x2a2338}));g.rotation.x=-Math.PI/2;g.position.set(-83,-.1,0);OS.add(g)}
for(let i=0;i<14;i++){const h=5+hash(i)*9;nb(box(9+hash(i+3)*12,h,8,[0x17132a,0x1d1733,0x120f22][i%3],-46-hash(i+7)*22,h/2-1,-52+i*8,OS,.4))}
for(let i=0;i<90;i++){const q=nb(box(.2,.2,.2,BM(0xcfd6ff),-86,7+hash(i)*44,-80+hash(i+9)*160,OS,.02));q.material.fog=false}
box(.5,11,.5,0x4a4456,-15,5.5,-6,OS,.05);box(.5,8.4,6.6,0x201426,-15,10,-6,OS,.1);const OSN=sgn(OS,-14.7,10,-6,Math.PI/2,6.4,8,512,640,q=>{neon(q,'OPEN',256,170,'#ff4f8a','800 150px Montserrat');neon(q,'ALL',256,330,'#7f8dff','800 130px Montserrat');neon(q,'NIGHT',256,480,'#ff4f8a','800 140px Montserrat')});spr(PK,22,OS,-14,10,-6,.35);
const HLS=[-1,1].map(s=>spr(0xffe9c0,6,OS,-20,1.6,s,0));
// laptop: screen faces -z at ry 0 (toward the brother)
const LP=grp(DN,.55,2.05,0);box(2.0,.09,1.25,0x23262d,0,.05,0,LP,.04);for(let i=0;i<30;i++)nb(box(.13,.03,.13,0x3d424c,-.78+(i%10)*.173,.1,-.12-Math.floor(i/10)*.17,LP,.01));const LD=grp(LP,0,.08,.6);LD.rotation.x=.22;box(2.0,1.36,.08,0x23262d,0,.68,0,LD,.04);const LT=cTex(1000,660);const lpM=new T.MeshBasicMaterial({map:LT.tx,fog:false});const LF=new T.Mesh(new T.PlaneGeometry(1.88,1.24),lpM);LF.rotation.y=Math.PI;LF.position.set(0,.68,-.045);LD.add(LF);
const lap=(mode,n)=>{const v=mode+n;if(LT.v===v)return;LT.v=v;const q=LT.q;q.fillStyle='#0a141c';q.fillRect(0,0,1000,660);q.textBaseline='middle';q.textAlign='left';q.font='800 46px Montserrat';q.fillStyle='#7dffb0';q.fillText('SERVER ONLINE',50,60);q.textAlign='right';q.fillStyle='#fff';q.fillText('PLAYERS: 3',950,60);
 q.fillStyle='#dfe4e6';q.fillRect(50,110,900,mode==='three'?500:300);const b=mode==='three'?120:0;q.fillStyle='#a9b3b6';q.beginPath();q.moveTo(200,400+b);q.lineTo(800,400+b);q.lineTo(700,320+b*.8);q.lineTo(300,320+b*.8);q.fill();
 const man=(X,Y,s,c1,c2,bd)=>{q.fillStyle=c1;q.fillRect(X-12*s,Y-34*s,24*s,34*s);q.fillStyle='#d99e6e';q.fillRect(X-13*s,Y-60*s,26*s,26*s);q.fillStyle='#1c1b2e';q.fillRect(X-14*s,Y-66*s,28*s,12*s);if(bd){q.fillStyle=bd;q.fillRect(X-15*s,Y-54*s,30*s,5*s)}};
 man(450,392+b,1.15,'#2c3270','','#2fd0e6');man(540,392+b,1.15,'#6d7480','',0);if(mode==='three'){q.save();q.globalAlpha=n;q.fillStyle='rgba(255,47,63,.25)';q.beginPath();q.arc(700,330+b*.8,80,0,7);q.fill();man(700,385+b*.8,1.25,'#17131f','','#ff2f3f');q.restore()}
 if(mode==='idle'||mode==='press'||mode==='count'){const pr_=mode!=='idle';q.fillStyle=pr_?'#ff2f3f':'#8c1f2e';q.beginPath();q.roundRect(50,450,900,170,28);q.fill();q.textAlign='center';q.fillStyle='#fff';q.font='800 100px Montserrat';q.fillText(mode==='count'?'SWAP IN  0:0'+n:'SWAP',500,540)}
 if(mode==='chat'){q.textAlign='left';q.font='800 44px Montserrat';q.fillStyle='#ffe9c4';q.fillText('zip_x:',56,462);q.fillStyle='#fff';q.font='800 112px Montserrat';q.fillText("don't wait up".slice(0,n)+(n<13?'|':''),52,556)}LT.tx.needsUpdate=true};
// ---------- VOID
const VX=400,VD=grp(sc,VX,0,0);const TLN=8,tl=[];const tM=[new T.MeshLambertMaterial({color:0x98a4a9}),new T.MeshLambertMaterial({color:0x8995a0})];
for(let i=0;i<TLN;i++)for(let j=0;j<TLN;j++){const g=grp(VD,(i-3.5)*2.5,0,-1.25-j*2.5);box(2.46,.9,2.46,tM[(i+j)%2],0,-.45,0,g,.05);for(const a of[-.6,.6])for(const b of[-.6,.6]){const s=box(.62,.1,.62,tM[(i+j)%2],a,.04,b,g,.05);s.castShadow=false}tl.push({g,i,j,d:Math.max(Math.abs(i-3.5)-.5,j-0)+hash(i*9+j)*.9})}
const VS=bench(VD,0,-1);const PN=grp(VD);const PTx=cTex(900,640);const PF=new T.Mesh(new T.PlaneGeometry(3.3,2.35),new T.MeshBasicMaterial({map:PTx.tx,transparent:true,side:T.DoubleSide,fog:false}));PN.add(PF);
const pan=(v)=>{if(PTx.v===v)return;PTx.v=v;const q=PTx.q;q.clearRect(0,0,900,640);q.fillStyle='rgba(12,16,22,.94)';q.beginPath();q.roundRect(6,6,888,628,40);q.fill();q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';q.font='800 92px Montserrat';q.fillText('LOG OUT?',450,110);[['ACCEPT',v?'#23383c':'#1f9bb0',210],['DECLINE',v?'#ff2f3f':'#8c1f2e',425]].forEach(([s,c,y])=>{q.fillStyle=c;q.beginPath();q.roundRect(70,y,760,175,30);q.fill();q.fillStyle=v&&s==='ACCEPT'?'#5a6a6e':'#fff';q.font='800 100px Montserrat';q.fillText(s,450,y+92)});PTx.tx.needsUpdate=true};
// ---------- CAST
const scarf=(k,c1=0xb3262c,c2=0x8c1a22)=>{box(1.0,.3,.85,c1,0,1.15,0,k.up,.12);const a=grp(k.up,.25,1.15,-.42);box(.4,.16,.9,c1,0,0,-.42,a,.06);const b=grp(a,0,0,-.85);box(.36,.14,.8,c2,0,0,-.36,b,.06);k.sc=[a,b]};
const flap=(k,t,v=.15)=>{k.sc[0].rotation.set(-.95+v*1.6+Math.sin(t*(2+v*8))*.07,Math.sin(t*2.2)*.12,0);k.sc[1].rotation.set(-.25+Math.sin(t*(2+v*8)-1)*.16,0,0)};
const mkZip=(o,c)=>{const k=kid(o);scarf(k,o.sc1,o.sc2);k.bm=new T.MeshLambertMaterial({color:c||CY,emissive:c||CY,emissiveIntensity:.9});k.bd=nb(box(1.26,.17,1.16,k.bm,0,.95,0,k.ex,.05));k.bd.visible=!!c;return k};
const BR=mkZip({shirt:0x2c3270,pants:0x1b1e3f,shoe:0xb9c4cc,skin:0xd99e6e,hair:0x1c1b2e},CY);
const stub=k=>{for(const s of[-1,1])box(.26,.05,.03,0xa9764f,s*.27,.36,.535,k.hd,.01);box(.98,.24,.06,0x8f6749,0,.12,.51,k.hd,.03);k.mo.position.z=.56};
const RE=mkZip({shirt:0x6d7480,pants:0x2b2f38,shoe:0x3a2c22,skin:0xd99e6e,hair:0x23212c,sc1:0x8a4a48,sc2:0x743c3c},0);
{const u=RE.up;box(.09,.7,.05,0x2f6fb0,-.17,.78,.36,u,.02).rotation.z=.2;box(.09,.7,.05,0x2f6fb0,.17,.78,.36,u,.02).rotation.z=-.2;box(.34,.44,.05,0xe8edf2,0,.32,.4,u,.03);stub(RE)}
const DK=mkZip({shirt:0x17131f,pants:0x0e0c14,shoe:0x3a3a48,skin:0x9c6f50,hair:0x1c1b2e,sc1:0x2c2838,sc2:0x211e2c},RED);DK.ey.forEach(e=>{e.p.material=M(RED,1)});
// the copy, in a hoodie and a beanie
const CO=mkZip({shirt:0x2b303c,pants:0x1c1f27,shoe:0x3a2c22,skin:0xd99e6e,hair:0x23212c,sc1:0x8a4a48,sc2:0x743c3c},CY);stub(CO);box(.6,.5,.12,0x232731,0,.35,.36,CO.up,.06);box(1.0,.5,.4,0x232731,0,1.1,-.42,CO.up,.14);for(const s of[-1,1])box(.05,.4,.05,0xd8dbe0,s*.16,.8,.38,CO.up,.01);
const mkHat=()=>{const g=new T.Group();box(1.36,.62,1.3,0x4a2226,0,.38,-.02,g,.24);box(1.42,.28,1.36,0x5c2b30,0,.1,-.02,g,.09);for(let i=0;i<9;i++)box(.04,.26,.03,0x3c1a1e,-.56+i*.14,.1,.67,g,.01);return g};
const H1=mkHat();H1.position.set(0,.98,0);CO.ex.add(H1);const LK=nb(box(1.24,.045,1.14,BM(CY),0,.845,0,CO.ex,.01));const HT=mkHat();DN.add(HT);HT.scale.setScalar(1.08);
// the real big brother
const BG=kid({shirt:0x3d4757,pants:0x23262e,shoe:0x3a2c22,skin:0xd1966a,hair:0x3a3230});{const u=BG.up,h=BG.hd;box(.5,1.05,.06,0xc9c2b4,0,.6,.33,u,.03);for(const s of[-1,1]){box(.36,1.12,.12,0x344051,s*.4,.58,.33,u,.05);box(.3,.3,.14,0x4b586b,s*.33,1.08,.3,u,.05).rotation.z=s*.4;box(.1,.5,.7,0x8a8580,s*.59,.72,-.05,h,.03);box(.1,.5,.5,0x3a3230,s*.585,.24,.25,h,.04);
 box(.42,.05,.04,0x15151a,s*.27,.8,.575,h,.01);box(.42,.05,.04,0x15151a,s*.27,.41,.575,h,.01);for(const e of[-1,1])box(.05,.42,.04,0x15151a,s*.27+e*.2,.6,.575,h,.01)}box(.14,.05,.04,0x15151a,0,.64,.575,h,.01);
 box(1.18,.34,.2,0x3a3230,0,.06,.47,h,.07);box(.5,.1,.1,0x3a3230,0,.4,.52,h,.03);box(.36,.1,.06,0x8a8580,0,-.04,.58,h,.02);BG.mo.position.z=.585}
const ALL=[BR,RE,DK,CO,BG];
const PL=[0,1,2,3].map(()=>{const p=new T.PointLight(0xffffff,0,26,1.4);sc.add(p);return p});const pl=(i,c,I,X,Y,Z)=>{PL[i].color.set(c);PL[i].intensity=I;PL[i].position.set(X,Y,Z)};
const GL=[0,1].map(()=>spr(CY,4,sc,0,0,0,0));const HV=new T.Vector3();let tags=[];
const mad=k=>brow(k,.38,-.05),worry=k=>brow(k,-.3,.05);const armr=(k,i,a,z=0,y=0)=>k.ar[i].rotation.set(a,y,z);
const calm=(k,t)=>{k.up.rotation.x=Math.sin(t*1.6+k.g.position.z)*.012;k.ey.forEach(e=>e.scale.y=.82*((t+k.g.position.z*.37)%3.7<.11?.1:1))};
const sit=(k,h=1.42)=>{k.lg.forEach(l=>l.rotation.x=-1.5);k.b.position.y=h};
const T0=n=>CUE.cut[CUE.names.indexOf(n)];
function pose(t){pc=0;ALL.forEach(k=>{k.g.visible=false});tags=[];
 let sh=CUE.cut.length-1;while(CUE.cut[sh]>t)sh--;const n=CUE.names[sh],u=t-CUE.cut[sh];const vo=['void','seat','good','know','job','calm','room'].includes(n);
 DN.visible=!vo;VD.visible=vo;const bgc=vo?0xcfd6da:0x0a0a18;sc.background.set(bgc);sc.fog.color.set(bgc);sc.fog.near=vo?26:18;sc.fog.far=vo?70:95;PL.forEach(p=>p.intensity=0);GL.forEach(g=>g.material.opacity=0);
 const glow=(i,k,o,s=4)=>{k.g.updateMatrixWorld(true);HV.set(0,.95,0);k.hd.localToWorld(HV);GL[i].position.copy(HV);GL[i].material.opacity=o;GL[i].scale.setScalar(s)};
 let lx=0,lz=0,sx=-4,sy=18,sz=9;
 if(!vo){
  hemi.color.set(0x8d8fc4);hemi.groundColor.set(0x2a1a26);hemi.intensity=.5;sun.color.set(0xffc8a0);sun.intensity=.22;
  const off=t>CUE.grab;const fk=(t>CUE.grab&&t<CUE.grab+.5)||(t>CUE.hit&&t<CUE.hit+.6)||(t>CUE.dec+.5&&t<CUE.dec+.95&&n==='back')?(hash(Math.floor(t*20))>.5?1:.25):1;const lt=fk*(n==='bye'?.55:1);
  pbM.color.set(0xffe0b0).multiplyScalar(lt);pbG.material.opacity=.7*lt;cnM.opacity=.06*lt;
  pl(0,0xffc9a0,17*lt,.2,5.3,0);pl(1,PK,30,-2.2,4.4,.2);
  // car passing outside
  const ca=pr(T0('wide')-.1,T0('wide')+1.7,t);HLS.forEach((s,i)=>{s.position.z=lerp(38,-40,ca)+(i?1.3:-1.3);s.material.opacity=ca>0&&ca<1?.9:0});
  // brother
  const bs=()=>{rk(BG,{x:-.05,z:-2.1,s:1.12});sit(BG,1.3);calm(BG,t);armr(BG,0,-1.15,.12);armr(BG,1,-1.15,-.12);brow(BG,.05,-.04)};
  const cs=()=>{rk(CO,{x:.05,z:2.1,ry:Math.PI,s:1.08});sit(CO,1.35);calm(CO,t);armr(CO,0,-1.15,.12);armr(CO,1,-1.15,-.12);flap(CO,t,-.15);H1.visible=LK.visible=!off;CO.bd.visible=off;CO.bm.emissiveIntensity=.55;CO.br.forEach(b=>b.position.y=.8)};bs();cs();
  LK.material.color.set(CY).multiplyScalar(.75+.25*Math.sin(t*5));
  BA.visible=BC.visible=true;W1.visible=W2.visible=true;HT.visible=off;HT.position.set(-1.0,2.05,-.05);HT.rotation.set(0,.4,0);DISH.visible=true;MA.position.y=MB.position.y=2.04;
  // laptop state
  LP.visible=t>T0('tue');const tr=ss(CUE.turn,CUE.turn+.42,t);LP.rotation.y=tr*Math.PI;LP.position.set(.62,2.05,0);
  if(t<CUE.hit)lap('idle',0);else if(t<CUE.dec+.4){lap('count',n==='hit'?Math.max(4,5-Math.floor((t-CUE.hit)/.5)):Math.max(1,3-Math.floor((t-T0('bye'))/(((T0('job')-T0('bye'))/3)))))}else if(t<T0('do'))lap('chat',Math.floor(cl((t-CUE.typ-.12)/.55,0,1)*13));else lap('three',+ss(T0('lap3')+.05,T0('lap3')+.7,t).toFixed(2));
  // over-the-shoulder and single framings
  const onB=(d,f=42,ox=1.25,hd=1)=>{LP.visible=n==='on';CO.g.visible=!!hd;BC.visible=!!hd;W2.visible=false;look(ox,off?2.75:3.25,d,-.12,2.82,-2.1,f);if(!hd)CO.g.visible=false;pl(2,0xffe2cc,8.5,2.2,4,1.8);pl(3,0x6f7dff,16,2.4,4.6,-4.2)};
  const onC=(d,f=42,ox=1.25,hd=0)=>{LP.visible=false;BG.g.visible=!!hd;BA.visible=!!hd;W1.visible=false;look(ox,off?3.75:3.2,-d,.02,2.74,2.1,f);pl(2,off?0xbfeeff:0xffe2cc,off?9:8,2.2,4,-1.8);if(n!=='three')pl(3,0x6f7dff,16,2.4,4.6,4.2);if(off)glow(0,CO,.5+.08*Math.sin(t*5),4.4)};
  if(n==='hat'){onB(5.2,45,1.75,1);BC.visible=false;CO.g.position.x=.1;look(3.0-u*.12,3.7,5.2-u*.6,.0,2.72,-1.5,43);BG.ey.forEach(e=>e.scale.y=.8);const q=ss(.0,.09,u);armr(BG,0,lerp(-2.3,-1.12,q),.12);brow(BG,.2,-.05);const j=Math.max(0,1-u/.35);MA.position.y+=Math.abs(Math.sin(u*22))*.16*j;MB.position.y+=Math.abs(Math.sin(u*20+1))*.13*j;shake(.13*j,t);glow(1,CO,.28,2.6);GL[1].position.y-=.25}
  else if(n==='cold'){onC(4.0-u*.2,42);CO.hd.rotation.y=.12;brow(CO,-.1,-.05);CO.ey.forEach(e=>{e.p.position.x=-.05*ss(.3,.5,u)*(1-ss(1,1.2,u))});CO.br.forEach(b=>b.position.y=.79);glow(1,CO,.22,2.6);GL[1].position.y-=.2}
  else if(n==='q'){onB(4.4-u*.35,40,1.1,0);BG.hd.rotation.x=.05;brow(BG,.12,-.04)}
  else if(n==='q2'){onC(3.7-u*.3,38,.9);worry(CO);CO.br.forEach(b=>b.position.y=.79);CO.mo.scale.set(.7,.15,1);const s=ss(.35,.7,u);CO.hd.rotation.x=.06*s;CO.ey.forEach(e=>{e.p.position.x=.05*Math.sin(u*4)});glow(1,CO,.25+.2*s,2.8);GL[1].position.y-=.2;LK.material.color.set(CY)}
  else if(n==='brb'){onC(3.9-u*.2,40,1.2);brow(CO,-.12,-.05);CO.br.forEach(b=>b.position.y=.8);if(t>e0('brb'))CO.mo.scale.set(1.15,.2,1)}
  else if(n==='typed'){onB(4.0-u*.3,38,1.0,0);BG.hd.rotation.y=-.12*ss(.8,1.4,u);brow(BG,-.1,0)}
  else if(n==='wide'){BC.visible=BA.visible=true;look(5.3-u*.25,3.7,5.3-u*.25,-.35,2.55,-.1,50);BG.hd.rotation.y=.0;pl(2,0xffd9b0,12,3,4,1);if(ca>0&&ca<1)pl(3,0xffe9c0,60*Math.sin(ca*3.14),-6,3.4,lerp(12,-12,ca));glow(1,CO,.25,2.4)}
  else if(n==='grab'){const g=CUE.grab-T0('grab'),k=ss(g-.24,g,u),k2=ss(g+.05,g+.55,u);BG.g.position.z=-2.1+.75*k-.55*k2;BG.up.rotation.x=.62*k-.4*k2;BG.b.position.y=1.3+.75*k-.5*k2;armr(BG,0,-1.15-1.05*k+.5*k2,.05);mad(BG);
   shock(CO);CO.br.forEach(b=>b.position.y=.8);CO.up.rotation.x=-.18*k;CO.hd.rotation.x=-.15*k;armr(CO,0,-1.15-.9*k2*(1-ss(g+.5,g+.9,u)),.3);
   if(off){const d=t-CUE.grab;HT.position.set(lerp(.05,-1.0,ss(0,.6,d)),lerp(4.35,2.05,ss(.25,.75,d))+Math.sin(cl(d/.5)*3.14)*.7,lerp(1.7,-.05,ss(0,.6,d)));HT.rotation.set(d<.7?d*5:3.5,d*3,d<.7?d*2:1.4);if(d>.6)HT.rotation.set(0,.4,0);glow(0,CO,.9,6+2*Math.exp(-d*4));pl(3,CY,46*Math.min(1,d*8),.2,4.6,1.2)}look(3.9-u*.2,3.6,-3.6+u*.2,.15,2.95,.75,50);W1.visible=false;BA.visible=false;if(off)shake(.12*Math.max(0,1-(t-CUE.grab)/.3),t);burst(t,CUE.grab,0,4.3,1.8,16,[CY,0xffffff],3,6,.12,.6);pl(2,0xffd9b0,14,3,4,-2)}
  else if(n==='long'){onC(3.8-u*.2,40,1.1);worry(CO);CO.br.forEach(b=>b.position.y=.8);CO.hd.rotation.x=.12*(1-ss(.1,.5,u))}
  else if(n==='tue'){onB(4.3-u*.2,40,1.15,0);BG.hd.rotation.y=.1}
  else if(n==='dish'){onB(3.4-u*.15,36,.85,0);brow(BG,-.2,.02);if(t>e0('tue')-.5)BG.hd.rotation.x=.1*ss(0,.4,t-e0('tue')+.5)}
  else if(n==='on'){onB(4.7-u*.2,44,1.5,1);look(1.9,4.7,4.3-u*.25,.15,2.7,-1.2,44);LP.position.x=.9;CO.g.visible=false;BC.visible=false;armr(BG,1,-1.3,-.25-.3*tr)}
  else if(n==='lap'){CO.g.visible=false;BC.visible=false;const k=ss(0,1.2,u);look(lerp(.2,.6,k),lerp(3.9,3.2,k),lerp(4.6,3.7,k),lerp(.3,.62,k),lerp(2.7,2.55,k),-.4,54);armr(BG,1,-1.3,-.4);pl(2,0xffd9b0,8,1,4.2,2)}
  else if(n==='btn'){CO.g.visible=false;BC.visible=false;look(.62,3.1,3.55-u*.12,.62,2.5,-.5,54);armr(BG,1,lerp(-1.5,-1.75,ss(0,.6,u)),-.2);pl(2,0xffd9b0,6,1,4.2,2)}
  else if(n==='del'){onC(3.8-u*.2,40,1.15);worry(CO);CO.br.forEach(b=>b.position.y=.8);CO.hd.rotation.y=-.05}
  else if(n==='him'){onB(3.8-u*.2,38,1.05,0);brow(BG,-.22,.0);BG.hd.rotation.x=.08}
  else if(n==='nob'){onC(3.5-u*.18,38,1.0);brow(CO,lerp(-.3,.12,ss(.2,.8,u)),-.07);CO.hd.rotation.x=.16*(1-ss(.2,.7,u))}
  else if(n==='hit'){const k=ss(.0,.2,u);W1.visible=false;BG.g.visible=true;CO.up.rotation.x=.3*k;armr(CO,0,lerp(-2.4,-1.12,k),-.2);armr(CO,1,-1.1,-.1);mad(CO);CO.br.forEach(b=>b.position.y=.8);shock(BG);glow(0,CO,.6,4.6);look(3.9-u*.3,4.4,3.9,.25,2.6,-.1,42);BC.visible=true;pl(2,0xbfeeff,16,2.5,4.5,.5);if(t>CUE.hit){shake(.14*Math.max(0,1-(t-CUE.hit)/.3),t);pl(3,RED,26,.6,3.6,-.6)}}
  else if(n==='bye'){LP.visible=W1.visible=false;BA.visible=false;const d=cl(u/(T0('job')-T0('bye')));BG.b.position.y=1.5;BG.g.position.z=-1.6;BG.up.rotation.x=.42;armr(BG,0,-1.55,-.1);armr(BG,1,-1.5,.15);worry(BG);CO.hd.rotation.x=.12;CO.ey.forEach(e=>e.scale.y=d>.25?.1:.7);worry(CO);CO.br.forEach(b=>b.position.y=.8);CO.g.visible=!(hash(Math.floor(t*24))<.10+.32*d);armr(CO,0,-1.3,.05);armr(CO,1,-1.3,-.05);
   for(let i=0;i<120;i++){const k=(t*.75+hash(i))%1;if(hash(i+60)>d*1.1+.15)continue;P(.05+(hash(i+20)-.5)*1.7,2.3+hash(i+5)*1.7+k*2.2,2.1-.55+(hash(i+40)-.5)*1.1,.17*(1-k),[CY,0x2b303c,0xd99e6e,0x8a4a48][i%4],0)}
   glow(0,CO,.75+.2*Math.sin(t*14),5);look(4.3-u*.2,3.8,-3.3+u*.25,.0,2.75,.75,48);pl(2,0xbfeeff,18,1.8,4,-1.8);pl(3,RED,20*(.5+.5*Math.sin(t*12)),.6,3.5,-.4);shake(.03,t)}
  else if(n==='back'){onC(3.8-u*.15,41,1.15);const q=ss(.35,.6,u);shock(CO);CO.ey.forEach(e=>e.scale.y=lerp(.1,1.2,q));CO.br.forEach(b=>b.position.y=.8);CO.hd.rotation.x=.14*(1-q);for(let i=0;i<70;i++){const k=1-pr(0,.45,u);if(k<=0)break;const a=hash(i)*6.28;P(.05+Math.cos(a)*k*2,3+(hash(i+5)-.5)*2+k*1.2,1.5+Math.sin(a)*k,.14*k,[CY,0x2b303c,0xd99e6e][i%3])}if(u>.7){armr(CO,0,-1.75,-.1);CO.hd.rotation.x=.16*ss(.7,1,u)}}
  else if(n==='type'){CO.g.visible=false;BC.visible=false;look(.62,3.05,3.5-u*.12,.62,2.5,-.5,54);BG.g.position.z=-2.1;pl(2,0xffd9b0,6,1,4.2,2);shock(BG)}
  else if(n==='said'){onB(3.7-u*.2,37,1.0,0);worry(BG);BG.hd.rotation.x=.12*(1-ss(.3,.8,u));BG.ey.forEach(e=>{e.scale.y=.75});P(.33,3.35-pr(.9,1.9,u)*.5,-1.45,u>.9&&u<2?.05:0,0xcfeaff);if(t>e0('said')-.3)BG.mo.scale.set(1.1,.2,1)}
  else if(n==='me'){onC(3.7-u*.2,40,1.1);worry(CO);CO.br.forEach(b=>b.position.y=.8);CO.hd.rotation.x=.06}
  else if(n==='do'){const d=t-CUE.toss,k=pr(0,.45,d);LP.visible=false;W1.visible=false;look(4.6-u*.15,3.9,4.7-u*.1,-.1,2.6,-.1,47);pl(2,0xffd9b0,13,3,4.2,1);armr(BG,0,lerp(-1.15,-2.0,ss(-.25,.05,d))+.8*ss(.05,.35,d),.1);brow(BG,-.12,.0);BG.mo.scale.set(1.15,.24,1);if(d>-.25){HT.position.set(lerp(-.7,.05,k),lerp(3.0,3.72,k)+Math.sin(k*3.14)*1.1,lerp(-1.3,2.1,k));HT.rotation.set(-k*6.28,0,0)}if(d>.45){HT.visible=false;H1.visible=true;H1.position.y=.92;H1.rotation.set(.16,0,.1);CO.bd.visible=true;CO.hd.rotation.x=.12*Math.exp(-(d-.45)*8);shock(CO)}else H1.visible=false;glow(0,CO,.35,3.6)}
  else if(n==='lap3'){CO.g.visible=false;BC.visible=false;BG.g.visible=true;HT.visible=false;look(.62,3.0,3.5-u*.3,.62,2.5,-.5,54);pl(2,0xffd9b0,5,1,4.2,2)}
  else if(n==='three'){HT.visible=false;H1.visible=true;H1.position.y=.92;H1.rotation.set(.12,0,.08);onC(3.5-u*.25,38,.95);shock(CO);CO.br.forEach(b=>b.position.y=.8);CO.ey.forEach(e=>e.p.position.y=-.05);pl(3,RED,10*ss(.2,1.2,u),.6,3,0.4)}
  if(n!=='do'&&n!=='three'){H1.position.y=.98;H1.rotation.set(0,0,0)}if(!['three'].includes(n))CO.ey.forEach(e=>e.p.position.y=0);
  lz=0}
 else{
  hemi.color.set(0xf4f8fa);hemi.groundColor.set(0x8d979c);hemi.intensity=1.75;sun.color.set(0xfff6e8);sun.intensity=1.5;lx=VX;lz=-3;sx=VX-7;sy=16;sz=6;
  const cx=VX;const late=t>T0('calm')-.5;const lim=late?2.2:t>T0('seat')-.2?4.4-1.2*pr(T0('seat'),T0('job')+2,t):5.6;
  tl.forEach(q=>{const e=q.d-lim;let f=0;if(!late&&e>0)f=e*1.6;q.g.visible=late?q.d<lim+1.2:f<3;q.g.position.y=f>0?-f*f*3-.1*Math.sin(t*30+q.i):0;q.g.rotation.set(f*.3*(hash(q.i+q.j*7)-.5),0,f*.4*(hash(q.i*3+q.j)-.5))});
  for(let i=0;i<70;i++){const k=(t*.16+hash(i))%1;P(cx+(hash(i+20)-.5)*24,-3+k*11,-22+hash(i+40)*17,.22*(1-k),0x8f9ba1,t+i)}
  VS.visible=PN.visible=false;const land=t-CUE.land;
  const seatAt=(X,Z,ry,s=.95)=>{VS.visible=true;VS.scale.setScalar(s);VS.position.set(X,land<0?26*Math.pow(-land/.75,1.6):0,Z);VS.rotation.y=ry};
  const edge=(k,X,ry=0)=>{rk(k,{x:cx+X,z:-.35,ry,s:k===RE?1.08:1});sit(k,.22);k.lg.forEach((l,i)=>l.rotation.x=-1.05+Math.sin(t*1.7+i*2+X)*.12);calm(k,t);armr(k,0,-.3,-.25);armr(k,1,-.3,.25);if(k.sc)flap(k,t,.0)};
  const tg=()=>{tags.push({k:BR,n:'zap_2009',h:3.1,c:'#8fb4ff'},{k:RE,n:'zip_x',h:3.4,c:'#ffe9c4'})};
  if(n==='void'){edge(BR,-.95,.1);edge(RE,.95,-.1);BR.hd.rotation.x=RE.hd.rotation.x=.12;look(cx+3.2-u*.6,4.4+u*.3,15.5-u*1.2,cx,.7,-3,46);tg()}
  else if(n==='seat'){edge(BR,-1.15,.1);edge(RE,1.25,-.1);seatAt(cx-VX+.1,-5.2,0,1.05);const a=ss(-.05,.3,land);BR.hd.rotation.y=1.0*a;RE.hd.rotation.y=-1.0*a;BR.up.rotation.y=.35*a;RE.up.rotation.y=-.35*a;if(land>0){[BR,RE].forEach(k=>{shock(k);k.g.position.y=Math.abs(Math.sin(land*14))*.18*Math.exp(-land*7)});shake(.22*Math.max(0,1-land/.4),t);PN.visible=land>.3;pan(0);PN.position.set(.1,4.9,-5.2);PN.scale.setScalar(back(pr(.3,.55,land)));PN.rotation.y=0}burst(t,CUE.land,cx,.4,-4.4,34,[0xffffff,0x98a4a9,0x8c1f2e],7,10,.3,.8);look(cx+.3,4.6,10.6-u*.35,cx+.05,2.1,-2,47)}
  else if(n==='good'||n==='know'){const g=n==='good';rk(BR,{x:cx-.95,z:-2.0,ry:g?.35:1.2});rk(RE,{x:cx+.95,z:-2.0,ry:g?-1.2:-.35,s:1.1});calm(BR,t);calm(RE,t);flap(BR,t,.05);flap(RE,t,.05);if(g){brow(BR,-.2,.03);if(t>e0('good')-.4)BR.mo.scale.set(1.15,.2,1);BR.hd.rotation.y=.25;RE.g.visible=false;look(cx+.9,2.95,3.9-u*.25,cx-.85,2.6,-2,42);tags.push({k:BR,n:'zap_2009',h:4,c:'#8fb4ff'})}else{BR.g.visible=false;brow(RE,-.2,.03);RE.hd.rotation.y=-.25;RE.hd.rotation.x=.12*(1-ss(.4,.8,u));look(cx-.7,3.05,4.2-u*.3,cx+.9,2.75,-2,42);tags.push({k:RE,n:'zip_x',h:4.15,c:'#ffe9c4'})}}
  else if(n==='job'){const d=t-CUE.dec;seatAt(-.3,-6.6,0,1);PN.visible=true;pan(d>-.02?1:0);PN.position.set(1.05,3.25,-3.7);PN.rotation.y=-.2;PN.scale.setScalar(.68);rk(RE,{x:cx-1.0,z:-2.9,ry:.35,s:1.1});calm(RE,t);flap(RE,t,.05);brow(RE,-.1,.03);const k=ss(-.3,0,d);armr(RE,1,lerp(-.1,-1.55,k),0,0);RE.g.rotation.y=lerp(.25,1.9,k);RE.hd.rotation.y=-.55*k;rk(BR,{x:cx-2.9,z:-4.6,ry:.5});calm(BR,t);flap(BR,t,.05);d>0?shock(BR):worry(BR);if(d>0){VS.position.y=-d*d*16-.05;VS.rotation.z=d*.7;shake(.1*Math.max(0,1-d/.25),t)}burst(t,CUE.dec,cx+.9,2.4,-3.6,14,[RED,0xffffff],4,6,.14,.5);look(cx+.3-u*.1,3.2,5.6-u*.25,cx+.05,2.6,-3.2,45)}
  else if(n==='calm'){edge(BR,-.95,.12);edge(RE,.95,-.12);BR.hd.rotation.z=-.06;const d=t-CUE.step;look(cx+.25,3.5,-12.2+u*.3,cx,1.6,0,46);rk(DK,{x:cx+lerp(4.2,.0,ss(0,1.0,d)),z:-5.2,ry:0,s:1.1});run(DK,t,7,.32);flap(DK,t,.15);DK.up.rotation.x=.03;DK.g.visible=d>-.1;sz=4}
  else if(n==='room'){edge(BR,-1.3,.12);edge(RE,1.3,-.12);const q=ss(.35,.65,u);[BR,RE].forEach((k,i)=>{if(u>.35)shock(k);k.ey.forEach(e=>e.p.position.x=(i?-.06:.06)*q);k.hd.rotation.y=(i?-.25:.25)*q});rk(DK,{x:cx,z:-1.75,ry:0,s:1.22});calm(DK,t);DK.hd.rotation.x=.16;DK.hd.rotation.z=.09*ss(.2,1,u);mad(DK);DK.ey.forEach(e=>e.scale.y=.7);flap(DK,t,.15);if(t>e0('room'))DK.mo.scale.set(1.5,.2,1);glow(1,DK,0);look(cx,2.3,9.4-u*.5,cx,2.0,-1,43);const k=ss(.2,2.6,u);hemi.intensity=lerp(1.6,.75,k);sun.intensity=lerp(1.3,.5,k);sc.background.lerp(C.set(0x5a1f2a),k*.75);sc.fog.color.copy(sc.background);pl(0,RED,60*k,cx,4.6,-.9);pl(1,0xffffff,14,cx,3,6)}
 }
 ALL.forEach(k=>{if(k.bd&&k.bd.visible&&k!==CO)k.br.forEach(b=>b.position.y=Math.min(b.position.y,.8))});
 for(const[k,i]of[[BR,'ZAP'],[RE,'REAL'],[DK,'DARK'],[CO,'COPY'],[BG,'BIG']]){const m=talk(t,i);if(m&&k.g.visible)k.mo.scale.set(.75+m*.2,.25+m*(k===BG?.75:.95),1);const q=k.mo.scale.y;k.mo.position.y=(k===BG?.0:0)+(q>1?.39-.15*q:.24)}
 im.count=pc;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;sun.target.position.set(lx,0,lz);sun.position.set(vo?sx:3,vo?sy:18,vo?sz:4);sun.target.updateMatrixWorld()}
