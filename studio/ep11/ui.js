const V3=new T.Vector3();
const nm=t=>{let i=CUE.cut.length-1;while(CUE.cut[i]>t)i--;return CUE.names[i]};
function under(t){const n=nm(t),v=['void','seat','good','know','job','calm','room'].includes(n);
 const g=x.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.45,H*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,v?'rgba(20,28,36,.5)':'rgba(4,2,12,.68)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 for(const g of tags){V3.set(0,g.h,0).applyMatrix4(g.k.g.matrixWorld).project(cam);if(V3.z>1)continue;const X=(V3.x*.5+.5)*W,Y=Math.max(270,(.5-V3.y*.5)*H);if(X<-40||X>W+40)continue;x.font='800 42px Montserrat';const w=x.measureText(g.n).width,cx=cl(X,w/2+20,W-w/2-20);x.lineWidth=9;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText(g.n,cx,Y);x.fillStyle=g.c||'#fff';x.fillText(g.n,cx,Y)}
 if(t<CUE.cut[1]){x.save();x.translate(W/2,200);x.strokeStyle='rgba(10,5,16,.9)';x.lineWidth=13;x.font='800 46px Montserrat';x.strokeText('PART 6',0,-34);x.fillStyle='#ff7aa6';x.fillText('PART 6',0,-34);x.fillStyle='#fff';x.font='800 58px Montserrat';x.strokeText('THE LAST PLAYER',0,32);x.fillText('THE LAST PLAYER',0,32);x.restore()}}
function over(t){const fl=(a,d,c='255,255,255',m=.6)=>{const q=t-a;if(q>=0&&q<d){x.fillStyle=`rgba(${c},${m*(1-q/d)})`;x.fillRect(0,0,W,H)}};
 fl(CUE.grab,.18,'125,243,255',.45);fl(CUE.cut[CUE.names.indexOf('void')],.3,'255,255,255',.95);fl(CUE.dec,.1,'255,60,70',.3);
 if(t>=CUE.card){const u=t-CUE.card;x.textAlign='center';x.textBaseline='middle';x.save();x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=24;x.globalAlpha=ss(.05,.3,u);x.fillStyle='#fff';x.font='800 92px Montserrat';x.fillText('PLAYERS ONLINE: 3',W/2,1420);x.restore()}
 const e=ss(TM.T-.25,TM.T,t);if(e>0){x.fillStyle=`rgba(0,0,0,${e})`;x.fillRect(0,0,W,H)}}
