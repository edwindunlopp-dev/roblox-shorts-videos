import * as K from '../kit.js';import * as C from '../cast.js';import '../ep1/sets.js';
const {T,SETS,P,grp,sc,box,ball,cyl,cap,tor,blob,panel,txt,canvasTex,M,Fur,Knit,Gl,puff,steam,bit,drop,water,sin,cos,abs,PI,hash,lerp,cl,ss,back,CAST,ACT}=K;
const mk=(n,o)=>{const g=grp(sc);SETS[n]={g,light:{},...o};return g};
const plane=(w,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d),m);o.rotation.x=-PI/2;o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o};
const tex=(n,f,a=1,b=1)=>{const t=canvasTex(n,n,f);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(a,b);return t};
const lam=(t,o={})=>new T.MeshLambertMaterial({map:t,...o});
const inst=(geo,mat,list,p)=>{const m=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D(),c=new T.Color();list.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.scale.set(q[3],q[4],q[5]);o.rotation.set(0,q[7]||0,q[8]||0);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(q[6]))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m};
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide});
export const oldTex=canvasTex(128,64,x=>{x.fillStyle='#f3e8d0';x.fillRect(0,0,128,64);x.fillStyle='#c98a3c';for(const a of[20,52,84])x.fillRect(a,0,16,64)});
export const oldTowel=p=>{const g=grp(p),m=lam(oldTex);for(let i=0;i<3;i++)box(.8-.03*i,.12,.56,m,0,i*.11,0,g,.05);return g};
const arch=(w,h)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h-w/2);s.absarc(0,h-w/2,w/2,PI,0,true);s.lineTo(w/2,0);s.closePath();return s};
// THE door. Same one in every scene: round top, brass ring, small porthole, sign.
export const mkDoor=(p,sign=1)=>{const g=grp(p);const wood=canvasTex(256,512,x=>{x.fillStyle='#2f8f86';x.fillRect(0,0,256,512);for(let i=0;i<5;i++){x.fillStyle=`rgba(0,30,40,${.1+.06*(i%2)})`;x.fillRect(i*52,0,50,512);x.fillStyle='rgba(0,20,30,.4)';x.fillRect(i*52+49,0,4,512)}for(let i=0;i<260;i++){x.fillStyle=`rgba(255,255,255,${.05*hash(i)})`;x.fillRect(hash(i+1)*256,hash(i+2)*512,2,40*hash(i+3))}});
 wood.wrapS=wood.wrapT=T.RepeatWrapping;wood.repeat.set(.5,.27);wood.offset.set(.5,0);
 const fr=new T.Shape(arch(2.7,4.1).getPoints(24));fr.holes.push(new T.Path(arch(2.04,3.7).getPoints(24)));const f=new T.Mesh(new T.ExtrudeGeometry(fr,{depth:.5,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:24}),Fur(0xd9cdb2));f.position.z=-.25;f.castShadow=f.receiveShadow=true;g.add(f);
 const hin=grp(g,-1,0,0),lf=new T.Mesh(new T.ExtrudeGeometry(arch(2,3.66),{depth:.16,bevelEnabled:false,curveSegments:24}),lam(wood));lf.position.set(1,0,-.08);lf.castShadow=true;hin.add(lf);
 for(const s of[-1,1])for(const y of[.6,2.5])box(1.5,.14,.05,Gl(0xc99a3c),.8,y,s*.1,hin,.02);for(const s of[-1,1]){const r=tor(.2,.04,Gl(0xe8c04a),1.62,1.55,s*.16,hin);ball(.07,Gl(0xe8c04a),1.62,1.76,s*.15,hin)}
 const ph=tor(.34,.07,Gl(0xe8c04a),1,2.85,.1,hin),gl=new T.Mesh(new T.CircleGeometry(.33,28),new T.MeshBasicMaterial({color:0xffc870,toneMapped:false}));gl.position.set(1,2.85,.1);hin.add(gl);const gb=gl.clone();gb.rotation.y=PI;gb.position.z=-.1;hin.add(gb);
 if(sign)panel(1.15,.42,txt('PLEASE KNOCK',{w:460,h:168,bg:'#fff6dc',fg:'#2a4a52',size:54,rad:16}),1,2.05,.1,hin);return{g,hin,gl}};

// ---------- THE POOL HALL
{const g=mk('hall',{wide:[0,4.6,12.6,0,1.6,-1,36],light:{}});
 const flT=tex(512,x=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#e9e0cd':'#bfd6d2';x.fillRect(i*64,j*64,64,64);x.strokeStyle='rgba(60,90,90,.25)';x.strokeRect(i*64,j*64,64,64)}},7,6);plane(46,40,lam(flT),0,0,8,g);
 const wT=tex(256,x=>{x.fillStyle='#2f7d84';x.fillRect(0,0,256,256);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=`hsl(${184+hash(i*8+j)*8} 46% ${30+hash(i+j*9)*7}%)`;x.fillRect(i*32+1,j*32+1,30,30)}},7,3);box(30,12,.4,lam(wT),0,6,-9.2,g,.01);for(const s of[-1,1])box(.4,12,30,lam(wT),s*13.4,6,4,g,.01);box(27,.4,.3,0xf4ead6,0,9.6,-8.9,g,.05);
 // deck behind the pool
 box(26,.5,3.7,0xe6d8bd,0,.25,-7.1,g,.04);box(26,.1,.2,0x3f8fa8,0,.47,-5.25,g,.02);
 // pool basin (ellipse ring)
 const el=(a,b)=>{const s=new T.Shape();s.absellipse(0,0,a,b,0,PI*2,false,0);return s};const ring=(a,b,c,d,h,m,y)=>{const s=el(a,b);s.holes.push(new T.Path(el(c,d).getPoints(64)));const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:h,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:64}),m);o.rotation.x=-PI/2;o.position.set(0,y,-.7);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 ring(7.15,4.95,6.6,4.4,.78,M(0x3f8fa8),0);ring(7.35,5.15,6.5,4.3,.14,Fur(0xf6ecd6),.82);
 const btm=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x0c3a52}));btm.rotation.x=-PI/2;btm.scale.set(6.6,4.4,1);btm.position.set(0,.3,-.7);g.add(btm);
 const w=water(13.4,9);w.geometry=new T.CircleGeometry(1,64);w.scale.set(6.56,4.36,1);w.position.set(0,.8,-.7);g.add(w);
 // windows: night and dawn
 const sky=(a,b,moon)=>canvasTex(256,512,x=>{const q=x.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.fillRect(0,0,256,512);if(moon){for(let i=0;i<60;i++){x.fillStyle=`rgba(255,255,255,${.4+.6*hash(i)})`;x.fillRect(hash(i+1)*256,hash(i+2)*400,3,3)}if(moon>1){x.fillStyle='#fff3cf';x.beginPath();x.arc(140,190,46,0,7);x.fill()}x.fillStyle='#1c3a4a'}else{x.fillStyle='#ffe9a0';x.beginPath();x.arc(128,330,60,0,7);x.fill();x.fillStyle='#7fae7a'}for(let i=0;i<9;i++){x.beginPath();x.arc(i*34,520-hash(i)*30,48,0,7);x.fill()}});
 const wn=[[-9.6,1],[-4.8,2],[0,1],[9.4,1]],nite=grp(g),dayg=grp(g);for(const[x,m]of wn){const sg=new T.ShapeGeometry(arch(2.6,5.2),24),uv=sg.attributes.uv,ps=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+1.3)/2.6,ps.getY(i)/5.2);const a=new T.Mesh(sg,new T.MeshBasicMaterial({map:sky('#101c44','#3a6a94',m),toneMapped:false}));a.position.set(x,2.9,-8.96);nite.add(a);const b=new T.Mesh(sg,new T.MeshBasicMaterial({map:sky('#ffb98a','#fff0c4',0),toneMapped:false}));b.position.set(x,2.9,-8.96);dayg.add(b);const fr=new T.Shape(arch(3.0,5.6).getPoints(20));fr.holes.push(new T.Path(arch(2.6,5.2).getPoints(20)));const f=new T.Mesh(new T.ExtrudeGeometry(fr,{depth:.2,bevelEnabled:false}),M(0xf4ead6));f.position.set(x,2.75,-9);g.add(f);box(.1,5.2,.12,0xf4ead6,x,5.5,-8.92,g,.02);box(2.6,.1,.12,0xf4ead6,x,5.4,-8.92,g,.02)}
 for(const x of[-7.2,-2.4,2.4,7.1]){cyl(.36,.4,9.2,0xf4ead6,x,5,-8.6,g);cyl(.6,.6,.3,0xe3b04b,x,.65,-8.6,g);cyl(.6,.4,.5,0xe3b04b,x,9.2,-8.6,g)}
 // lanterns
 const ln=[];for(const[x,z,y]of[[-5.4,-5.4,5.4],[5.6,-5.4,5.6],[-8.6,1.5,5.2],[8.6,1.5,5.3]]){const l=grp(g,x,y,z);cyl(.02,.02,6,0x3a2a30,0,3.4,0,l,6);cyl(.12,.34,.22,0x3a2a30,0,.42,0,l);const b=ball(.34,new T.MeshBasicMaterial({color:0xffd28a,toneMapped:false}),0,.08,0,l);b.castShadow=false;ln.push(l)}
 const s1=panel(5.4,.8,txt('NO RUNNING.  NO WORRYING.',{w:1000,h:150,bg:'#f4ead6',fg:'#2f6f78',size:64,rad:26}),0,8.9,-8.7,g);
 // clock
 const ck=grp(g,4.6,6.3,-8.7);cyl(1.0,1.0,.16,Gl(0xe3b04b),0,0,0,ck,40).rotation.x=PI/2;panel(1.76,1.76,canvasTex(256,256,x=>{x.fillStyle='#fffdf4';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#3a2018';for(let i=0;i<12;i++){x.save();x.translate(128,128);x.rotate(i*PI/6);x.fillRect(-5,-116,10,i%3?16:28);x.restore()}}),0,0,.09,ck);const hh=grp(ck,0,0,.13),mh=grp(ck,0,0,.15);box(.09,.5,.03,0x3a2018,0,.22,0,hh,.02);box(.06,.74,.03,0xd8574a,0,.33,0,mh,.02);
 // things around: plant with a tie (vice president), loungers, towels, bucket
 const pl=grp(g,-10.6,0,.4);{const q=pl;cyl(.52,.4,.9,0xd06a48,0,.45,0,q);for(let i=0;i<11;i++){const a=i*2.4,l=blob(.32,1.7,.1,Fur(i%2?0x4fa65a:0x3a8d4a),cos(a)*.36,1.6+hash(i)*.3,sin(a)*.36,q,.95);l.rotation.set(sin(a)*.55,-a,-cos(a)*.55)}box(.2,.6,.05,0xd8574a,0,.4,.52,q,.03)}
 for(const s of[-1,1]){const l=grp(g,s*10.2,0,4.4);l.rotation.y=-s*.7;box(1.1,.16,2.4,0xc98f5a,0,.5,0,l,.05);box(1.1,.16,1.2,0xc98f5a,0,.95,-1.4,l,.05).rotation.x=.8;box(1.0,.14,2.3,Knit(s>0?0xd8574a:0xf4b92e),0,.62,0,l,.06);for(const a of[-1,1])for(const b of[-1,1])box(.1,.5,.1,0x8a5f3a,a*.45,.25,b*.9,l,.02)}
 const sh=grp(g,10.9,.5,-7.4);box(2.2,2.6,.9,0xb07c4a,0,1.3,0,sh,.05);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const t=C.towel(sh);t.position.set(-.5+j,.35+i*.82,.25);t.scale.setScalar(.85)}
 const bk=grp(g,-4.9,0,6.0);cyl(.42,.32,.62,0x3f8fa8,0,.31,0,bk);SETS.hall.bk=bk;
 const bf=[];for(let i=0;i<9;i++){const x=-11+i*2.75;const c=[0xd8574a,0xf4b92e,0x3f8fa8,0xf4ead6][i%4];box(1.2,.06,.02,c,x,8.1,-8.6,g,.01).visible=false}
 // the rock
 const rk=grp(g);const rb=blob(3.4,2.7,2.8,Fur(0x8a8894),0,0,0,rk,.7);blob(1.4,1.2,1.2,Fur(0x9a98a4),1.1,.7,.5,rk,.7);cyl(.05,.05,12,0xc9a46a,0,7,0,rk,8);const rp=tor(1.45,.06,0xc9a46a,0,0,0,rk);rp.scale.set(1.2,.98,1);panel(1.5,.5,txt('PLAN D',{w:360,h:120,bg:'#f4b92e',fg:'#2a1a14',size:70,rad:12}),0,-.1,1.47,rk);
 // glow + rings
 const glow=new T.Mesh(new T.CircleGeometry(1,48),addM(0xffa838,0));glow.rotation.x=-PI/2;glow.scale.set(6.4,4.2,1);glow.position.set(0,.84,-.7);g.add(glow);const beam=new T.Mesh(new T.CylinderGeometry(5.4,4.6,9,40,1,true),addM(0xffe2a0,0));beam.scale.z=.66;beam.position.set(0,5.2,-.7);g.add(beam);
 const rings=[0,1,2,3].map(()=>{const o=new T.Mesh(new T.RingGeometry(.94,1,48),new T.MeshBasicMaterial({color:0xe8fcff,transparent:true,opacity:.5,depthWrite:false}));o.rotation.x=-PI/2;g.add(o);return o});
 SETS.hall.tick=(t,u,it)=>{const d=it.t1-it.t0,day=!!it.day;nite.visible=!day;dayg.visible=day;const G=Array.isArray(it.glow)?lerp(it.glow[0],it.glow[1],cl(u/d)):it.glow||0,pu=1+.1*sin(t*2.3);
  if(day)K.light({bg:0xffe2c0,h:1.5,hc:0xfff0e0,hg:0xb8a890,s:2.6,sc:0xffdcae,d:[7,14,12],f:[40,120]});else K.light({bg:0x123240,h:1.12+.06*G,hc:G>.3?0xdcd4d8:0xb4c8ee,hg:G>.3?0xc89048:0x4a7a80,s:.95+.05*G,sc:G>.3?0xffe4b8:0xc4d4ff,d:[-6,14,12],f:[30,90],l:30+4*G,lc:0xffc88a,lp:G>.3?[0,5.4,5.2]:it.front?[.6,5.0,9.4]:[.8,5.2,4.6],r:1.2});
  w.material.uniforms.a.value.set(0x0f5a74).lerp(new T.Color(0xe08a28),Math.min(1,G*1.7)*.85*pu);w.material.uniforms.b.value.set(0x7fe0e0).lerp(new T.Color(0xffd88a),G*.9);if(day){w.material.uniforms.a.value.set(0x3fb0c0).lerp(new T.Color(0xffc870),G)}
  glow.material.opacity=G*.2*pu*(day?.5:1);beam.material.opacity=day?0:G*.05*pu;glow.visible=beam.visible=G>.02;
  if(it.pushm)it.S.MOSS.y=-.35-.95*sin(cl((u-.3)/1.25)*PI);const c=it.clock||2;hh.rotation.z=-c/12*PI*2;mh.rotation.z=-(c%1)*PI*2-(it.t0<20?0:u*.02);
  ln.forEach((l,i)=>{l.rotation.z=sin(t*.8+i)*.02+(it.knk?.06*sin(t*16)*Math.exp(-u*1.4):0);if(!day)puff(l.position.x,l.position.y+.08,l.position.z+.4,2.5,.3,0xffb860)});
  bk.visible=!!it.mop||it.t0<70;rk.visible=!!it.rock;if(it.rock){rk.position.set(1.4,5.5+.1*sin(t*1.3),-1.4);rk.rotation.set(0,sin(t*.6)*.12,sin(t*.9)*.05)}
  rings.forEach((o,i)=>{const on=it.knk||it.sinkb;o.visible=!!on;if(!on)return;const q=((t*.55+i/4)%1),k=it.knk===3?.6:1;const s=.3+q*3.4*k;o.scale.set(s,s*.7,1);o.position.set(it.sinkb?-.2:.2,.83+i*.002,it.sinkb?1:-.4);o.material.opacity=.6*(1-q)});
  steam(t,0,.9,-.8,10,5,10,2,day?.14:.13,2.8);
  for(let i=0;i<5;i++){const q=(t*.9+hash(i))%1;if(it.t0<14&&i>1)break;puff((hash(i*3)-.5)*8,.86,(hash(i*7)-.5)*5-.7,.2*q+.05,.35*(1-q))}
  // bathers from below (background heads with lamps)
  if(it.swim)for(let i=0;i<SW.length;i++){const s=SW[i];s.visible=true;const a=i*2.4+.4,r=.62+.3*((i*7)%5)/5;let x=cos(a)*6.0*r,z=-.9+sin(a)*3.4*r-1.0;z=Math.min(z,-1.6-(i%3)*.5);s.position.set(x,.72+sin(t*1.6+i)*.06,z);s.rotation.y=sin(t*.6+i)*.3;puff(s.position.x+.1,s.position.y+1.35*s.scale.y,s.position.z+.4,1.0,.45,0xffd890)}else SW.forEach(s=>s.visible=false);
  if(it.pops)for(let i=0;i<150;i++){const q=(u-.8)-hash(i)*.5;if(q<0||q>1.4)continue;const a=i*2.4,v=1+hash(i+3)*2.6;drop(cos(a)*v*q,.9+(4+hash(i+1)*3)*q-6.5*q*q,.6+sin(a)*v*q*.7,.09+hash(i+6)*.13,0xffe8b0)}
  const sp=(a,x,z,n=60)=>{const q=u-a;if(q<0||q>1.1)return;for(let i=0;i<n;i++){const an=i*2.4,v=1+hash(i+3)*2;drop(x+cos(an)*v*q,.85+(3+hash(i+1)*3)*q-6*q*q,z+sin(an)*v*q*.8,.08+hash(i+6)*.1)}};if(it.dive){sp(.1,2.4,0);sp(1.45,2.4,0)}if(it.pushm){sp(.2,-.9,.3);sp(1.6,-.9,.3)}if(it.sinkb)sp(1.2,-.2,1,90)}}
// background swimmers / queue people: cheap fish with lamps
const fishy=(i)=>{const g=new T.Group();const c=[0x5a7fc0,0xc06a8a,0x4fa08a,0x9a78c8,0xd08a4a,0x5a9ab8,0xb85a5a][i%7],m=Fur(c),t=i%4;if(t===0){blob(1.2,1.5,1.0,m,0,.75,0,g,.92)}else if(t===1){blob(1.5,1.2,1.2,m,0,.65,0,g,.95);blob(.5,.8,.12,m,-.9,.7,-.1,g).rotation.z=.4;blob(.5,.8,.12,m,.9,.7,-.1,g).rotation.z=-.4}else if(t===2){blob(1.4,1.0,1.4,m,0,1.0,0,g,.98);for(let j=0;j<7;j++){const a=j/7*PI*2;cap(.07,.7,m,cos(a)*.45,.35,sin(a)*.45,g)}}else{blob(.9,2.0,.9,m,0,1,0,g,.95)}
 const hy=[1.05,.85,1.1,1.55][t],hz=[.46,.56,.62,.42][t];for(const s of[-1,1]){ball(.19,0xffffff,s*.26,hy,hz,g);ball(.095,0x1c1412,s*.25,hy,hz+.13,g)}const mo=box(.24,.045,.05,0x1c1412,0,hy-.36,hz+.06,g,.02);
 const top=[1.5,1.25,1.5,2.0][t];const hc=[0x3a2b3c,0xf4ead6,0x7d2e4f,0x2f6f78][(i*3)%4];if(i%3!==1){cyl(.5,.5,.05,hc,0,top-.03,0,g);cyl(.3,.32,i%2?.45:.25,hc,0,top+.12,0,g)}else{cyl(.34,.4,.2,0xffffff,0,top,0,g)}
 const st=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0,top-.1,0],[.1,top+.5,.15],[.15,top+.5,.55]].map(p=>new T.Vector3(...p))),10,.03,6),m);g.add(st);const l=ball(.15,C.lampM,.15,top+.38,.58,g);l.castShadow=false;g.traverse(o=>{if(o.isMesh)o.castShadow=false});g.userData.top=top;return g};
const SW=[];for(let i=0;i<9;i++){const f=fishy(i+1);f.scale.setScalar(.72);f.visible=false;SETS.hall.g.add(f);SW.push(f)}

// ---------- PLAN ROOM (linen cupboard with a chalkboard)
{const g=mk('plan',{wide:[0,3,9.4,0,2.1,-2,36],light:{bg:0x3a2a40,h:1.15,hc:0xffe0c8,hg:0x9a7a68,s:1.7,sc:0xffd6a0,d:[4,12,10],l:22,lc:0xffc070,lp:[0,4.6,2.6]}});
 plane(30,24,lam(tex(256,x=>{for(let i=0;i<4;i++){x.fillStyle=['#9a6a48','#a87650','#8f6142','#a06e4c'][i];x.fillRect(i*64,0,63,256)}},6,2)),0,0,4,g);box(18,8,.3,0x8a5470,0,4,-4,g,.01);for(const s of[-1,1])box(.3,8,20,0x8a5470,s*8,4,5,g,.01);
 const c1=[0xd8574a,0xf4ead6,0x3f8fd2,0xf4b92e,0x4fa65a,0xf28aa8];for(const s of[-1,1]){const x=s*5.6;box(3.4,6.4,1.2,0x6a4430,x,3.2,-3.4,g,.04);const li=[];for(let i=0;i<5;i++){box(3.1,.1,1.25,0xb07c4a,x,.4+i*1.2,-3.3,g,.02);for(let j=0;j<3;j++)for(let k=0;k<2+((i+j)%2);k++)li.push([x-1+j*1.0,.6+i*1.2+k*.22,-3.0,.84,.2,.8,c1[(i*2+j+k)%6]])}inst(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),li,g)}
 const bd=grp(g,-.9,3.1,-3.72);box(4.9,3.0,.14,0xb07c4a,0,0,-.03,bd,.05);const ct=canvasTex(1024,600);panel(4.6,2.7,ct,0,0,.06,bd);box(4.6,.08,.22,0xb07c4a,0,-1.46,.1,bd,.02);let last=-1;
 const ch=(x,p,k,c='#f4f4ec',w=9)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();const n=Math.max(1,Math.floor(p.length*k));for(let i=0;i<n;i++)x[i?'lineTo':'moveTo'](p[i][0]+hash(i)*3,p[i][1]+hash(i+9)*3);x.stroke()};const ln=(a,b,n=14)=>Array.from({length:n+1},(_,i)=>[lerp(a[0],b[0],i/n),lerp(a[1],b[1],i/n)]);const ci=(X,Y,r,n=24)=>Array.from({length:n+1},(_,i)=>[X+cos(i/n*6.3)*r,Y+sin(i/n*6.3)*r]);
 const dr=(st,q)=>ct.redraw(x=>{x.fillStyle='#2b4a42';x.fillRect(0,0,1024,600);for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${.03*hash(i)})`;x.beginPath();x.ellipse(hash(i+1)*1024,hash(i+2)*600,140,30,hash(i)*3,0,7);x.fill()}const a=st>1?1:cl(q/.3),b=st>1?1:cl((q-.3)/.3),c=st>1?1:cl((q-.62)/.25),e=st>1?cl(q/.55):0;
  for(let i=0;i<4;i++){const X=250+i*150;ch(x,ci(X,120-(i===3?20:0),30),a);if(a>=1){x.fillStyle='#f4f4ec';x.fillRect(X-12,112-(i===3?20:0),6,8);x.fillRect(X+8,112-(i===3?20:0),6,8);if(st>1&&e>.7)ch(x,[[X-12,138],[X,130],[X+12,138]],1,'#f4f4ec',5);else ch(x,[[X-12,130],[X,136],[X+12,130]],1,'#f4f4ec',5)}ch(x,ln([X,150],[X,200]),a)}
  ch(x,[...ln([140,220],[220,220]),...ln([220,220],[250,480]),...ln([250,480],[770,480]),...ln([770,480],[800,220]),...ln([800,220],[890,220])],b,'#8fd8ea',10);const wy=lerp(245,470,st>1?cl((q-.45)/.5):0);if(b>=1){for(let j=0;j<3;j++){const y=wy+j*(480-wy)/3.2;ch(x,Array.from({length:30},(_,i)=>[265+j*8+i*16.4,y+sin(i*1.2)*7]),1,'#8fd8ea',6)}}
  ch(x,[...ln([480,480],[480,400]),...ln([480,400],[550,400]),...ln([550,400],[550,480])],c,'#ffd070',10);if(c>=1){x.fillStyle='#ffd070';x.font='900 40px Montserrat';x.fillText('DOOR',455,385)}if(e>0){ch(x,ln([515,490],[515,570]),e,'#f28aa8',12);ch(x,[[485,540],[515,574],[545,540]],cl(e*2-1),'#f28aa8',12);if(e>=1&&q>.6){x.fillStyle='#f28aa8';x.font='900 64px Montserrat';x.fillText('ALL OF IT',600,565)}}});
 const tb=grp(g,-.2,0,.6);const lp=grp(g,0,5.6,.8);cyl(.03,.03,4,0x3a2a30,0,2.2,0,lp,6);cyl(.2,.75,.5,0x2f6f78,0,.1,0,lp);const bl=ball(.2,new T.MeshBasicMaterial({color:0xffe6b0,toneMapped:false}),0,-.18,0,lp);bl.castShadow=false;
 const bs=grp(g,-6.6,0,.8);cyl(.75,.55,.9,0xc9a46a,0,.45,0,bs);for(let i=0;i<5;i++)blob(.8,.35,.7,Fur(c1[i]),cos(i*2)*.25,.9+i*.08,sin(i*2)*.2,bs,.8);
 SETS.plan.tick=(t,u,it)=>{const k=it.bd===2?(it.t0<SETS.plan.t2||SETS.plan.t2==null?(SETS.plan.t2=it.t0,cl(u/3.6)):1):cl(u/(it.t1-it.t0));const key=it.bd+Math.round(k*40)/40;if(key!==last){last=key;dr(it.bd||2,k)}lp.rotation.z=sin(t*.9)*.03;puff(0,5.3,1.2,3,.25,0xffc070)}}

// ---------- ARCHIVE
{const g=mk('archive',{wide:[0,3.2,9.4,0,2.3,-1,38],light:{}});
 plane(30,30,lam(tex(256,x=>{x.fillStyle='#6a5a52';x.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=`hsl(22 14% ${32+hash(i*4+j)*8}%)`;x.fillRect(i*64+(j%2)*32+1,j*64+1,62,62)}},6,6)),0,0,4,g);
 const bk=[],bc=[0x8a3a3a,0x3a5a7a,0x4a6a4a,0xa07a3a,0x6a4a7a,0x7a4a2a,0x3a6a6a,0xb89a6a];const shelf=(x,z,ry,w=4)=>{const s=grp(g,x,0,z);s.rotation.y=ry;box(w+.3,11,.2,0x4a3024,0,5.5,-.45,s,.02);for(const e of[-1,1])box(.2,11,1,0x5a3a2a,e*(w/2+.1),5.5,0,s,.02);const li=[];for(let i=0;i<8;i++){box(w,.12,1,0x6a4632,0,.4+i*1.32,0,s,.02);let X=-w/2+.12,j=0;while(X<w/2-.2){const b=.13+hash(i*31+j+x)*.14,h=.72+hash(i*17+j*3+z)*.38;if(hash(i*7+j*5+x)>.1)li.push([X+b/2,.46+i*1.32+h/2,.05+hash(j)*.1,b-.015,h,.68,bc[Math.floor(hash(i*13+j*3+x+z)*8)],0,hash(i+j*9)>.93?.14:0]);X+=b;j++}}inst(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial(),li,s)};
 shelf(-6.4,-1.6,.75);shelf(-2.3,-4.2,.18,3.7);shelf(2.0,-4.2,-.1,3.9);shelf(6.2,-1.9,-.75);box(30,14,.3,0x2a2230,0,7,-6.4,g,.01);
 const sg=grp(g,4.9,0,.2);sg.rotation.set(-.2,-.55,.05);box(3.3,1.3,.12,0x6a4632,0,.72,0,sg,.03);panel(3.1,1.1,txt('COLD SPRING BATHS',{w:720,h:256,bg:'#dce9ea',fg:'#3a6a84',size:70,rad:10}),0,.72,.07,sg);
 const ld=grp(g,-3.9,0,-2.4);ld.rotation.set(-.12,.3,0);for(const s of[-1,1])box(.1,9,.1,0xb07c4a,s*.4,4.5,0,ld,.02);for(let i=0;i<9;i++)box(.8,.08,.08,0xb07c4a,0,.6+i*.95,0,ld,.02);
 for(let i=0;i<5;i++){const s=[[-4.6,1.8],[4.0,2.6],[-3.7,.4],[5.6,2.0],[-5.4,3.0]][i];for(let j=0;j<3+i%3;j++)box(.9,.16,.68,bc[(i*3+j)%8],s[0]+hash(i+j)*.12,.09+j*.17,s[1],g,.02).rotation.y=hash(i*3+j)*.7}
 const ds=grp(g,-.1,0,-1.5);box(2.6,.14,1.2,0x7a4e34,0,1.1,0,ds,.04);for(const s of[-1,1])box(.14,1.1,1,0x5a3a2a,s*1.1,.55,0,ds,.02);const lp=grp(ds,.8,1.17,.1);cyl(.2,.26,.08,0xe3b04b,0,.04,0,lp);cyl(.04,.04,.6,0xe3b04b,0,.35,0,lp);cyl(.18,.38,.36,new T.MeshLambertMaterial({color:0x7fc0a0,emissive:0x5fd09a,emissiveIntensity:.6}),0,.78,0,lp);box(.8,.12,.6,bc[0],-.5,1.24,.1,ds,.02).rotation.y=.3;
 SETS.archive.tick=(t,u,it)=>{const f=.92+.08*sin(t*13)*sin(t*7.7);K.light({bg:0x2a2030,h:1.02,hc:0xe4cfe0,hg:0x8a6a58,s:1.15,sc:0xffdcb0,d:[5,13,11],f:[18,60],l:(it.candle||it.otw2?25:24)*f,lc:0xffb060,lp:it.candle||it.otw2?[2.2,3.2,3.2]:[.4,4,3.4],r:1.1,rc:0x9ab0ff});for(let i=0;i<22;i++){const q=(t*.05+hash(i))%1;puff((hash(i+1)-.5)*10+sin(t*.4+i)*.4,5.4-q*5,hash(i+3)*4-1,.06,.5*sin(q*PI),0xffe6c0)}if(it.dust)for(let i=0;i<40;i++){const q=cl(u*1.1-hash(i)*.4);puff((hash(i+1)-.5)*8,7-q*q*6,hash(i+3)*4-1.5,.3+hash(i)*.4,.5*(1-q),0xd8c8b8)}}}

// ---------- TWO HUNDRED YEARS AGO
{const g=mk('old',{wide:[0,3.6,10.8,0,2.2,-2,38],light:{bg:0xf6dfae,h:1.45,hc:0xfff0d0,hg:0xc89a5a,s:2.6,sc:0xffe0a0,d:[8,14,11],f:[35,110],r:1.3,rc:0xffe2b0}});
 const stn=tex(512,x=>{x.fillStyle='#c9b48a';x.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let j=0;j<4;j++){x.fillStyle=`hsl(40 ${30+hash(i+j)*8}% ${64+hash(i*4+j)*10}%)`;x.fillRect(j*128+(i%2)*64+2,i*64+2,124,60);if(i%2&&j===3)x.fillRect(2,i*64+2,60,60)}},4,2);
 plane(40,30,lam(tex(256,x=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#e6d3a2':'#d8bf88';x.fillRect(i*64,j*64,63,63)}},8,6)),0,0,6,g);box(20,9,.4,lam(stn),0,4.5,-3.4,g,.01);for(const s of[-1,1])box(.4,9,20,lam(stn),s*9.4,4.5,6,g,.01);
 const D=mkDoor(g);D.g.position.set(-1.6,0,-3.0);const drk=new T.Mesh(new T.ShapeGeometry(arch(2.04,3.7),24),new T.MeshBasicMaterial({color:0x123a52}));drk.position.set(-1.6,0,-3.12);g.add(drk);
 // ledge for later, ribbon, sign, desk, pipe
 box(4.2,3.6,2.8,0xdcc692,7.0,1.8,1.0,g,.06);SETS.old.ledge=g.children.at(-1);
 panel(5.4,1.0,txt('COLD SPRING BATHS',{w:1000,h:186,bg:'#7a4a3a',fg:'#ffe9c0',size:92,rad:24}),2.6,6.5,-3.15,g);panel(3.6,.62,txt('GRAND OPENING TODAY',{w:760,h:130,bg:'#d8574a',fg:'#fff6dc',size:58,rad:20}),2.6,5.4,-3.12,g);
 for(let i=0;i<14;i++){const x=-8+i*1.24,y=7.8-sin((i%7)/6*PI)*.6;const f=new T.Mesh(new T.ConeGeometry(.3,.6,3),M([0xd8574a,0xf4b92e,0x3f8fa8][i%3]));f.rotation.z=PI;f.scale.z=.1;f.position.set(x,y,-3.0);g.add(f)}
 const dk=grp(g,3.2,0,-1.6);box(2.2,1.2,.9,0x9a6a40,0,.6,0,dk,.06);box(2.4,.12,1.1,0xe3b04b,0,1.24,0,dk,.04);ball(.15,Gl(0xe8c04a),-.6,1.37,.2,dk);box(.7,.12,.5,0x8a3a3a,.4,1.36,.05,dk,.02).rotation.y=.2;
 const pp=cyl(.6,.6,1.2,Gl(0xc9713a),-7.4,5.2,-2.8,g);pp.rotation.x=PI/2;tor(.62,.12,Gl(0xe08a4a),-7.4,5.2,-2.2,g);
 const w=water(19,24,0x3f9ab0,0xc8f4ea);w.position.set(0,0,6);g.add(w);const dl=D.gl;
 SETS.old.tick=(t,u,it)=>{const d=it.t1-it.t0,f=it.fl?lerp(it.fl[0],it.fl[1],cl(u/d)):0;w.visible=f>0;w.position.y=f*3.75-.02;dk.visible=!it.fl;const o=it.op;D.hin.rotation.y=o===1?-1.9*ss(0,.6,u):o===2?-1.9:o===3?-1.9*(1-ss(.9,1.6,u)):0;
  if(it.fl){for(let i=0;i<130;i++){const q=(t*1.1+hash(i))%1;const h=5.2-q*q*(5.2-f*3.75);drop(-7.4+(hash(i+1)-.5)*1+q*1.4,h,-2.1+q*2.4*hash(i+3)+(hash(i+2)-.5)*.6,.16+hash(i)*.18,0xb8ecf0,1.5)}for(let i=0;i<24;i++)puff(-6.6+(hash(i)-.5)*4,f*3.75+.1,-.6+(hash(i+3)-.5)*4,.9+.3*sin(t*5+i),.45)}
  if(o&&o!==3||o===3&&u<1.2)puff(-1.35,2.6,-1.2,1.6,.3,0xffd890)}}

// ---------- THE DEEP
{const g=mk('deep',{wide:[1.4,2.4,8,-.6,1.9,-.4,34],light:{}});
 const rk=tex(512,x=>{x.fillStyle='#3f6f86';x.fillRect(0,0,512,512);for(let i=0;i<9;i++)for(let j=0;j<5;j++){x.fillStyle=`hsl(${196+hash(i*5+j)*14} ${26+hash(i)*10}% ${32+hash(i+j*7)*12}%)`;x.beginPath();x.roundRect(j*104+(i%2)*52-20,i*57+3,98,51,12);x.fill()}},5,4);box(30,34,.8,lam(rk),0,15,-3.6,g,.01);
 plane(60,40,lam(tex(512,x=>{x.fillStyle='#8fae9c';x.fillRect(0,0,512,512);for(let i=0;i<2200;i++){x.fillStyle=`rgba(${hash(i)>.5?'230,240,210':'40,80,90'},.25)`;x.fillRect(hash(i+.1)*512,hash(i+.2)*512,4,3)}},8,6)),0,0,8,g);for(let i=0;i<16;i++)blob(1.4+hash(i)*2,.7+hash(i+1)*1.2,1+hash(i+2),Fur([0x4f7a8c,0x5a8a94,0x456a80][i%3]),(i%2?-1:1)*(3.8+hash(i+3)*8),.2,-2+hash(i+5)*5,g,.75);
 const D=mkDoor(g);D.g.position.set(-2.4,0,-1.9);D.g.rotation.y=.62;const nb=blob(4.6,5.0,1.6,Fur(0x4a7488),0,2.0,-1.0,D.g,.6);const drk=new T.Mesh(new T.ShapeGeometry(arch(2.04,3.7),24),new T.MeshBasicMaterial({color:0xffc870,toneMapped:false}));drk.position.z=-.18;D.g.add(drk);
 // lost things
 const sock=grp(g,3.2,.12,2.2);blob(.3,.62,.26,Knit(0xd8574a),0,.3,0,sock);blob(.3,.26,.55,Knit(0xf4ead6),0,.08,.14,sock);sock.rotation.set(-.5,.6,.5);const gs=grp(g,1.95,.25,2.9);for(const s of[-1,1])tor(.2,.03,Gl(0xe3b04b),s*.24,0,0,gs);box(.14,.03,.03,Gl(0xe3b04b),0,0,0,gs,.01);gs.rotation.x=-.5;const gf=grp(g,3.4,.32,.7);box(.8,.62,.7,0xf28aa8,0,0,0,gf,.04);box(.84,.64,.14,0xfff3cf,0,0,0,gf,.02);for(const s of[-1,1])tor(.14,.05,0xfff3cf,s*.14,.38,0,gf);gf.rotation.set(.1,.5,.12);
 const um=grp(g,-1.0,.3,3.4);cyl(.03,.03,1.6,0x3a2a30,0,0,0,um).rotation.z=1.3;const uc=new T.Mesh(new T.ConeGeometry(.55,.7,8),M(0xf4b92e));uc.position.set(-.55,.16,0);uc.rotation.z=1.3;um.add(uc);const tc=grp(g,4.6,.2,1.7);cyl(.2,.14,.3,0xfffaf0,0,.1,0,tc);tc.rotation.z=.9;const cl2=grp(g,.4,.12,3.7);cyl(.34,.34,.08,0xfffdf4,0,0,0,cl2).rotation.x=-.3;const key=tor(.12,.03,Gl(0xe8c04a),2.7,.12,3.6,g);key.rotation.x=PI/2;
 const kp=[];for(let i=0;i<14;i++){const k=grp(g,(i%2?-1:1)*(4+hash(i)*6),0,-2.4+hash(i+3)*3.6),q=[];let p=k;for(let j=0;j<8;j++){const s=grp(p,0,j?.62:0,0);blob(.34,.8,.08,Fur(j%2?0x3f9a78:0x358a6a),0,.32,0,s,.95);q.push(s);p=s}kp.push(q)}
 const rays=[];for(let i=0;i<6;i++){const r=new T.Mesh(new T.PlaneGeometry(1.6+hash(i)*2,34),addM(0x9fe6ff,.06));r.position.set(-6+i*2.5,14,-1.4+hash(i)*3);r.rotation.z=.14;g.add(r);rays.push(r)}const top=new T.Mesh(new T.CircleGeometry(9,40),addM(0xbff4ff,.5));top.rotation.x=PI/2;top.position.set(0,27,0);g.add(top);
 SETS.deep.D=D;SETS.deep.tick=(t,u,it)=>{const y=it.S.VELVET?.y||0,dp=it.swarm?.5:cl(1-y/20),op=it.open?1:it.handle?ss(2.0,3.0,u)*.3:0;K.light({bg:new T.Color(0x2f8fb0).lerp(new T.Color(0x0e4562),dp).getHex(),h:1.3-.12*dp,hc:0xb8e8ff,hg:0x3f7f90,s:1.5-.5*dp,sc:0xcdf4ff,d:[3,20,9],c:[0,it.m?.VELVET&&it.m.VELVET.y!=null?lerp(it.m.VELVET.from.y||0,it.m.VELVET.y,cl(u/((it.m.VELVET.d)||(it.t1-it.t0)))):y,0],f:[9,44],l:it.swarm?0:15+10*op,lc:0xffdca8,lp:[-.6,3.4,5.0],r:.9});
  D.hin.rotation.y=-1.75*op;const pk=it.fx?.some(f=>/knock/.test(f[0]));D.gl.material.color.setRGB(1,.72+.08*sin(t*3),.4);puff(-2.05,2.85,-1.0,2.2,.32,0xffc870);if(op>.05)puff(-1.8,1.9,-.6,5*op,.5*op,0xffd890);kp.forEach((q,i)=>q.forEach((s,j)=>s.rotation.z=sin(t*.9+i-j*.4)*.1));rays.forEach((r,i)=>{r.material.opacity=(.05+.03*sin(t*.5+i*2))*(1.3-.6*dp)});
  for(let i=0;i<60;i++){const X=(hash(i)-.5)*16,Z=hash(i+2)*7-1.5,Y=(hash(i+4)*22+t*.12)%22;puff(X+sin(t*.3+i)*.3,Y,Z,.05+hash(i)*.05,.45,0xd8f8ff)}
  if(it.swarm){const Y=lerp(2,16.5,cl(u/(it.t1-it.t0)));K.lamp.intensity=46;K.lamp.position.set(.5,Y+1.2,5);K.lamp.color.set(0xffd090);SWM.forEach((s,i)=>{s.visible=true;const a=i*2.4+t*1.1,r=1.5+(i%4)*.55;s.position.set(cos(a)*r,Y-.9-((i*5)%7)*.75+sin(t*3+i)*.2,1.2+sin(a)*r*.7);s.rotation.set(-.5,-a+PI/2,sin(t*4+i)*.15);puff(s.position.x,s.position.y+1.1,s.position.z+.4,1.5,.55,0xffd890)})}else SWM.forEach(s=>s.visible=false)}}
const SWM=[];for(let i=0;i<16;i++){const f=fishy(i);f.scale.setScalar(.6);f.visible=false;SETS.deep.g.add(f);SWM.push(f)}

// ---------- BELOW: the queue
{const g=mk('below',{wide:[0,2.5,8.6,0,2,0,34],light:{}});
 plane(120,160,lam(tex(512,x=>{x.fillStyle='#4a7a94';x.fillRect(0,0,512,512);for(let i=0;i<1800;i++){x.fillStyle=`rgba(${hash(i)>.5?'160,210,220':'20,50,80'},.22)`;x.fillRect(hash(i+.1)*512,hash(i+.2)*512,5,3)}},18,22)),0,0,-50,g);
 const D=mkDoor(g);D.g.position.set(4.2,0,-.9);D.g.rotation.y=-.6;D.hin.rotation.y=-1.7;blob(5,5.4,1.5,Fur(0x3a607a),.2,2.1,-1.1,D.g,.6);const lt=new T.Mesh(new T.ShapeGeometry(arch(2.04,3.7),24),new T.MeshBasicMaterial({color:0x8fe0ee,toneMapped:false}));lt.position.z=-.2;D.g.add(lt);
 for(let i=0;i<9;i++)blob(2+hash(i)*3,1+hash(i+1)*3,2,Fur([0x35586e,0x3f6a80][i%2]),(i%2?-1:1)*(8+hash(i+3)*9),.3,-3-i*3.4,g,.7);
 // rope posts
 const post=[],Q=[];const path=i=>{const s=i/1.0;const row=Math.floor(s/7),k=s%7,dir=row%2?-1:1;return[dir*(-5.4+k*1.8)+.4,-3.6-row*3.1-(k>6?(k-6)*1.5:0)]};for(let i=0;i<30;i++){const[x,z]=path(i);Q.push([x,z])}for(let r=0;r<5;r++)for(let k=0;k<6;k++)post.push([-5.6+k*2.3,.55,-5.1-r*3.1,.1,1.1,.1,0xe3b04b]);inst(new T.CylinderGeometry(1,1,1,10),new T.MeshLambertMaterial(),post,g);for(let r=0;r<5;r++)for(let k=0;k<5;k++){const c=new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(-5.6+k*2.3,1.05,-5.1-r*3.1),new T.Vector3(-4.45+k*2.3,.65,-5.1-r*3.1),new T.Vector3(-3.3+k*2.3,1.05,-5.1-r*3.1)),8,.05,6),M(0xb8384a));g.add(c)}
 const F=Q.map(([x,z],i)=>{const f=fishy(i+3);f.position.set(x,0,z);f.rotation.y=.1*(hash(i)-.5);g.add(f);return f});
 // thousands of far lamps
 const N=2600,pos=new Float32Array(N*3);for(let i=0;i<N;i++){const row=Math.floor(i/52),k=(i%52)/51;pos[i*3]=(k-.5+(hash(i+11)-.5)*.16)*(40+row*2.6+hash(row)*14)+(hash(i)-.5)*2.6;pos[i*3+1]=1.7+hash(i+1)*.8+(hash(i+7)-.5)*(.4+row*.05)+Math.max(0,row-4)*.5*(.5+.32*sin(k*7+2)+.18*sin(k*17))+sin(k*9+row*.7)*.35;pos[i*3+2]=-19-row*2.0-hash(i+2)*2.4}
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3));const col=new Float32Array(N*3);for(let i=0;i<N;i++){const b=.35+.65*hash(i+21)-Math.floor(i/52)*.006;col.set([b,b*.93,b*.8],i*3)}pg.setAttribute('color',new T.BufferAttribute(col,3));const pm=new T.PointsMaterial({map:canvasTex(64,64,x=>{const q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,250,225,1)');q.addColorStop(.25,'rgba(255,214,130,.95)');q.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}),size:1.0,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,toneMapped:false});const pts=new T.Points(pg,pm);pts.frustumCulled=false;g.add(pts);
 const tm=grp(g,-3.6,0,-.9);box(.9,1.5,.6,0xd8574a,0,.75,0,tm,.1);panel(.74,.6,txt('NOW\nSERVING',{w:220,h:180,bg:'#fff6dc',fg:'#2a4a52',size:42,rad:10}),0,1.1,.32,tm);const nt=panel(.5,.4,txt('1',{w:150,h:120,bg:'#1a1014',fg:'#ff9a3c',size:100,rad:10}),0,.5,.32,tm);tm.rotation.y=.4;
 SETS.below.tick=(t,u,it)=>{const d=it.t1-it.t0,k=Array.isArray(it.lights)?ss(.03,.8,u/d):it.lights||0;K.light({bg:new T.Color(0x0c2c46).lerp(new T.Color(0x2a4456),k).getHex(),h:.95+.3*k,hc:0xbfe0ff,hg:k>.3?0xb08a5a:0x2f5f78,s:.85+.25*k,sc:0xd8f0ff,d:[4,14,12],f:[12,75],l:26+22*k,lc:0xffcf88,lp:[.1,3.6,3.2],r:1.3,rc:k>.3?0xffd090:0x9ad0ff});
  pg.setDrawRange(0,Math.floor(N*cl((k-.25)/.75)));pm.size=1.6+.15*sin(t*2);F.forEach((f,i)=>{const on=cl((k*1.6-.0)*F.length*1.0-i);f.visible=on>.02;f.scale.setScalar(on);f.position.y=.1+abs(sin(t*1.5+i))*.1;f.rotation.z=sin(t*1.2+i*2)*.05;if(on>.5&&i<26)puff(f.position.x+.15,f.position.y+f.userData.top+.38,f.position.z+.7,1.5,.5*on,0xffd48a)});
  for(let i=0;i<30;i++)puff((hash(i)-.5)*12+sin(t*.3+i)*.3,(hash(i+4)*7+t*.1)%7,hash(i+2)*5-1,.05+hash(i)*.05,.4,0xd8f8ff);if(it.airout){K.light({...{bg:0x2a4456,h:1.15,hc:0xffd0c8,hg:0xb08a5a,s:1,d:[4,14,12],f:[12,75],l:44,lc:sin(t*12)>0?0xff6a50:0xffcf88,lp:[.1,3.6,3.2]}})}}}

// ---------- acts
const both=(k,x,z,e)=>k.ar.forEach(a=>{a.rotation.x=x;a.rotation.z=a.s*z;a.e.rotation.x=e});
ACT.mop=(k,u,d,t)=>{both(k,-.95+sin(t*2.6)*.18,-.22,-.75);k.bd.rotation.y=sin(t*2.6)*.16;k.bd.rotation.x=.06};
ACT.lean=(k,u)=>{const q=back(u/.35);k.bd.rotation.x=.34*q;k.ar.forEach(a=>{a.rotation.x=-1.9*q;a.rotation.z=a.s*.35;a.e.rotation.x=-1.2*q})};
ACT.raise=(k,u,d,t)=>{const h=k.hr||0,a=k.ar[1];a.rotation.x=lerp(0,-.5,h);a.rotation.z=lerp(.2,2.75,h);a.e.rotation.x=lerp(-.35,-.05,h)};
ACT.cand=k=>{const a=k.ar[1];a.rotation.x=-.95;a.rotation.z=.1;a.e.rotation.x=-.75};ACT.tow=k=>both(k,-.72,-.16,-.86);
ACT.offer2=(k,u)=>{const q=ss(.5,1.6,u);both(k,lerp(-.72,-1.3,q),-.12,lerp(-.86,-.15,q))};
ACT.poke=(k,u)=>{const q=ss(.5,1.35,u)*(1-ss(1.6,2.1,u)),a=k.ar[1];a.rotation.x=lerp(0,-2.6,q);a.rotation.z=lerp(.2,.28,q);a.e.rotation.x=-.45*q;k.hd.rotation.x-=.06*q};
ACT.sink=(k,u,d,t)=>{k.ar.forEach((a,i)=>{a.rotation.z=a.s*(1.9+sin(t*1.8+i)*.18);a.e.rotation.x=-.3});k.lg.forEach((l,i)=>l.rotation.x=sin(t*2.4+i*PI)*.35);k.bd.rotation.z=sin(t*1.1)*.06};
ACT.knockL=(k,u,d,t)=>{const a=k.ar[0],q=ss(1.2,1.6,u);a.rotation.x=-1.6*q+(u>1.6&&u<2.3?sin(t*30)*.2:0);a.rotation.z=-.3*q;a.e.rotation.x=-.5*q};
ACT.reach=(k,u)=>{const a=k.ar[0],q=ss(.2,1,u);a.rotation.x=-1.35*q;a.rotation.z=-.35*q;a.e.rotation.x=-.1};
ACT.cover=(k,u)=>{both(k,-2.1,-.28,-1.75);k.bd.rotation.x=.18;return{lid:1}};
ACT.pushd=(k,u,d,t)=>{const q=sin(cl(u/1.7)*PI);both(k,-.6-.4*q,-.05,-.1);k.bd.rotation.x=.3+.3*q};

K.MOOD.bright=[-.12,.3,1,.12,'smile'];
