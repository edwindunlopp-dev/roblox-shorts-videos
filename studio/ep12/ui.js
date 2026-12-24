const V3=new T.Vector3();
const nm=t=>{let i=CUE.cut.length-1;while(CUE.cut[i]>t)i--;return CUE.names[i]};
function under(t){const n=nm(t),fb=FLB.includes(n);
 if(fb){x.fillStyle='rgba(120,90,50,.13)';x.fillRect(0,0,W,H)}
 const g=x.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.45,H*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,fb?'rgba(60,38,16,.6)':'rgba(3,1,8,.7)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 const proj=(k,h)=>{V3.set(0,h,0).applyMatrix4(k.g.matrixWorld).project(cam);return[(V3.x*.5+.5)*W,(.5-V3.y*.5)*H]};
 for(const g of tags){const[X,Y]=proj(g.k,g.h);x.font='800 44px Montserrat';const w=x.measureText(g.n).width,cx=cl(X,w/2+24,W-w/2-24);x.lineWidth=9;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(g.n,cx,Math.max(330,Y));x.fillStyle=g.c;x.fillText(g.n,cx,Math.max(330,Y))}
 if(fb){x.font='800 74px Montserrat';x.lineWidth=12;x.strokeStyle='rgba(40,24,8,.75)';x.strokeText('JUNE 14, 2015',W/2,215);x.fillStyle='#fff3dc';x.fillText('JUNE 14, 2015',W/2,215)}
 if(n==='typing'&&t<CUE.poof){const d=t-(s0('del')-.05),s=d<0?['','.','..','...'][Math.floor(t*3.2)%4]:'hey. it'.slice(0,Math.max(0,8-Math.floor(d/.13)))+(Math.floor(t*4)%2?'|':'');
  x.fillStyle='rgba(20,16,14,.86)';x.beginPath();x.roundRect(90,415,900,150,40);x.fill();x.textAlign='left';x.fillStyle='#fff';x.font='800 58px Montserrat';x.fillText(d<0?'guest_4471 is typing'+s:s,135,492);x.textAlign='center'}
 if(t<CUE.cut[1]){x.save();x.translate(W/2,200);x.strokeStyle='rgba(10,5,16,.9)';x.lineWidth=13;x.font='800 46px Montserrat';x.strokeText('PART 7',0,-34);x.fillStyle='#ff8a90';x.fillText('PART 7',0,-34);x.fillStyle='#fff';x.font='800 58px Montserrat';x.strokeText('THE LAST PLAYER',0,32);x.fillText('THE LAST PLAYER',0,32);x.restore()}}
function over(t){const fl=(a,d,c='255,255,255',m=.6)=>{const q=t-a;if(q>=0&&q<d){x.fillStyle=`rgba(${c},${m*(1-q/d)})`;x.fillRect(0,0,W,H)}};const at=n=>CUE.cut[CUE.names.indexOf(n)];
 fl(at('fall'),.3,'0,0,0',.9);fl(CUE.brk,.1,'255,60,70',.3);fl(at('flash'),.35,'255,240,214',1);fl(at('me'),.22,'255,240,214',.8);fl(CUE.press,.25,'255,255,255',.5);fl(CUE.dz,.25,'80,130,255',.4);
 if(t>=CUE.card){const u=t-CUE.card;x.textAlign='center';x.textBaseline='middle';x.save();x.shadowColor='rgba(0,0,0,.95)';x.shadowBlur=26;x.globalAlpha=ss(.05,.3,u);x.fillStyle='#8fb0ff';x.font='800 84px Montserrat';x.fillText('zap_2009',W/2,1360);x.fillStyle='#fff';x.font='800 100px Montserrat';x.fillText('4,380 UNSENT',W/2,1475);x.restore()}
 const e=ss(TM.T-.25,TM.T,t);if(e>0){x.fillStyle=`rgba(0,0,0,${e})`;x.fillRect(0,0,W,H)}}
