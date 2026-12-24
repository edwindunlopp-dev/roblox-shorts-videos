const V3=new T.Vector3();const rr=(X,Y,w,h,q)=>{x.beginPath();x.roundRect(X,Y,w,h,q)};
const nm=t=>{let i=CUE.cut.length-1;while(CUE.cut[i]>t)i--;return CUE.names[i]};
function hud(t){if(t<CUE.cut[1]||t>=CUE.blk+.35)return;const n=left(t),hot=n<=10;x.save();x.translate(W/2,165);x.font='800 62px Montserrat';x.textBaseline='middle';x.textAlign='center';const b=hot?1+.12*Math.max(0,1-((CUE.blk+.9-t)*40/(CUE.blk+.9-1.9)%1<.5?0:1)):1;x.scale(b,b);rr(-125,-50,250,100,28);x.fillStyle='rgba(5,10,9,.78)';x.fill();x.fillStyle=hot?'#ff4a58':'#7dffb0';x.fillText('0:'+String(n).padStart(2,'0'),0,4);x.restore()}
function under(t){
 const g=x.createRadialGradient(W/2,H*.45,H*.3,W/2,H*.45,H*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,4,3,.66)');x.fillStyle=g;x.fillRect(0,0,W,H);hud(t);
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
 for(const g of tags){V3.set(0,g.h,0).applyMatrix4(g.k.g.matrixWorld).project(cam);if(V3.z>1)continue;const X=(V3.x*.5+.5)*W,Y=Math.max(270,(.5-V3.y*.5)*H);if(X<-40||X>W+40)continue;x.font='800 42px Montserrat';const w=x.measureText(g.n).width,cx=cl(X,w/2+20,W-w/2-20);x.lineWidth=9;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(g.n,cx,Y);x.fillStyle=g.c||'#fff';x.fillText(g.n,cx,Y)}
 if(t<CUE.cut[1]){x.save();x.translate(W/2,200);x.strokeStyle='rgba(3,10,8,.9)';x.lineWidth=13;x.font='800 46px Montserrat';x.strokeText('PART 5',0,-34);x.fillStyle='#7dffb0';x.fillText('PART 5',0,-34);x.fillStyle='#fff';x.font='800 58px Montserrat';x.strokeText('THE LAST PLAYER',0,32);x.fillText('THE LAST PLAYER',0,32);x.restore()}}
function over(t){const fl=(a,d,c='255,255,255',m=.6)=>{const q=t-a;if(q>=0&&q<d){x.fillStyle=`rgba(${c},${m*(1-q/d)})`;x.fillRect(0,0,W,H)}};
 fl(CUE.grab,.08,'255,240,210',.4);const u=t-CUE.blk;
 if(u>=0&&t<CUE.desk+.25){const on=(a,b)=>u>=a&&u<b?1-ss(b-.1,b,u):0;const v=t>=CUE.desk?ss(0,.25,t-CUE.desk):Math.max(on(.38,.68),on(.95,1.25),on(1.55,2.1));x.fillStyle=`rgba(0,0,0,${1-v})`;x.fillRect(0,0,W,H)}
 if(t>=CUE.card){const u=t-CUE.card;x.textAlign='center';x.textBaseline='middle';x.save();x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=20;x.globalAlpha=ss(.1,.4,u);x.fillStyle='#7df3ff';x.font='800 104px Montserrat';x.fillText('WHO GOT OUT?',W/2,1450);x.restore()}
 const e=ss(TM.T-.25,TM.T,t);if(e>0){x.fillStyle=`rgba(0,0,0,${e})`;x.fillRect(0,0,W,H)}}
