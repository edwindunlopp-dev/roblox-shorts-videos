// EPISODE 9 - "400 Backup Plans Couldn't Save This Wedding". A farce told in plan numbers, led by PIM.
// The bride (PRIM, hippo) and the groom (NED, penguin) can't bear to wait, so every plan that moves one of them makes them swap places.
// Fair play: the lake goes round. Moss says so all day and BERT floats past to prove it. Every wrecked plan is still out there, on its way back: the swan, the cake, the balloon with the bell,
// the band under the ground, and the longest fuse in the world. Plan 400 is Moss's: "Sit down." Everybody sits, and it all comes round as Plan One.
// DAWN is a mayfly, born at five this morning, and the only registrar. DAWNA young, DAWNB teenage and noon, DAWNC afternoon, DAWND evening; DAWNE is tomorrow's. A name ending in R = on the radio.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const VO={DAWNA:'DAWN',DAWNB:'DAWN',DAWNC:'DAWN',DAWND:'DAWN',DAWNE:'DAWN',PIMR:'PIM',PRIMR:'PRIM',NEDR:'NED',PRIMF:'PRIM',NEDF:'NED',BERTS:'BERT'};
const L=(w,x,o={})=>push({w,x,...(VO[w]&&!o.off?{as:VO[w]}:{}),...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const PI=Math.PI;
// ---- places. lake: we stand on the lawn and look at the water. bank: we float on the water and look at the lawn.
const MB=(o={})=>at(-1.3,-.1,.1,{mode:'sit',y:.5,mood:'soft',...o});
const W1=[[0,4.4,17,0,2.0,-3,38],[0,3.9,15.2,0,2.0,-3,38]],W2=[[-1,3.0,12.4,0,1.8,-2,38],[-.4,2.9,11.6,0,1.8,-2,38]];
const BK=[[0,2.3,11.4,0,1.75,0,34],[0,2.25,10.8,0,1.75,0,34]],BKw=[[0,3.0,14.5,0,1.9,0,36],[0,2.9,13.6,0,1.9,0,36]];
const boat=(o={})=>at(-.35,0,.25,{y:-.1,...o});

// ===== 1. FOUR HUNDRED PLANS
scene('hq',{PIM:at(-1.35,.6,.35,{mood:'proud'}),GWEN:at(1.45,.6,-.35,{mood:'suspicious'})},{tod:'morn',list:1,bk:1});
L('GWEN',"What if it rains?",{mu:'hq9',fadeIn:.25,c:'mcu:GWEN',to:'PIM',a:{GWEN:'hold'},g:.45});
L('PIM',"Plan twelve.",{c:'mcu:PIM',to:'GWEN',f:{PIM:'smug'},g:.12,d:.1});
L('GWEN',"What if the cake falls over?",{c:'mcu:GWEN',to:'PIM',a:{GWEN:'hold'},g:.1});
L('PIM',"Plan twenty-three.",{c:'mcu:PIM',to:'GWEN',f:{PIM:'smug'},g:.08,d:.1});
L('GWEN',"What if a whale swallows the groom?",{c:'cu:GWEN',to:'PIM',g:.1});
L('PIM',"Plan two hundred and eighty-eight.",{c:'cu:PIM',to:'GWEN',f:{PIM:'smug'},g:.1,d:.15});
L('GWEN',"We're forty miles from the sea.",{c:'mcu:GWEN',to:'PIM',f:{GWEN:'neutral'},g:.2});
L('PIM',"I know. I don't like to be caught out.",{c:'mcu:PIM',to:'GWEN',f:{PIM:'worry'},g:.15,d:.2});
L('PIM',"Four hundred plans, Gwen. Nothing can go wrong today that I haven't already worried about.",{c:[[0,2.7,7.4,0,2.3,-1,36],[0,3.2,10.6,0,2.9,-2,38]],lk:{PIM:[-1,4,-3],GWEN:[1,4,-3]},a:{PIM:'pointL'},f:{PIM:'proud'},g:.1,d:.3});
L('PIM',"Plan One. The bride comes in on the swan. The groom waits under the arch. Music. Petals. The bell. And everybody cries.",{page:1,mu:'plan9',c:[0,3,10,0,2,0,36],g:.3,d:.35});
L('GWEN',"And what if nothing goes wrong?",{mu:'stop',c:'mcu:GWEN',to:'PIM',f:{GWEN:'neutral'},g:.25});
B(1.5,{c:'mcu:PIM',lk:{PIM:'GWEN'},f:{PIM:'neutral'},fx:[['tick',.2],['tick',.9]]});
L('PIM',"What?",{c:'cu:PIM',to:'GWEN',f:{PIM:'worry'},g:.05,d:.15});
L('GWEN',"What if it all just goes nicely?",{c:'cu:GWEN',to:'PIM',f:{GWEN:'soft'},g:.1,d:.3});
L('PIM',"I haven't got a plan for that.",{c:'cu:PIM',lk:{PIM:[0,2,8]},f:{PIM:'scared'},g:.6,d:.5});
B(1.3,{c:[[0,2.7,8.4,0,2.0,0,36],[0,2.7,8.2,0,2.0,0,36]],lk:{PIM:[6,2.5,5],GWEN:[6,2.5,5]},f:{PIM:'shock',GWEN:'shock'},sh:u=>u>.1&&u<.4?.03:0,fx:[['chain9',.05],['splash',.6]]});
L('PIM',"Something's gone wrong! Oh, thank goodness.",{c:'mcu:PIM',lk:{PIM:[3,2.2,8]},f:{PIM:'joy'},g:.1,d:.1});
B(3.3,{title:1,mu:'title9',c:[0,3,10,0,2,0,36]});

// ===== 2. PLAN ONE
scene('mid',{PRIM:boat({mood:'joy'})},{tod:'morn',sw:[0,0],far:1,pl:1,sun:.2});
B(2.6,{mu:'float9',c:[[5.5,2.6,15,1.4,1.7,-3,36],[2.4,2.2,12.2,.7,1.5,-2,36]],a:{PRIM:'wave'},lk:{PRIM:[2,2,9]},fx:[['birds',.1],['stream',0]]});
L('PRIM',"Hello! It's stopped!",{c:'mcu:PRIM',lk:{PRIM:[.6,2,9]},a:{PRIM:'wave'},g:.1});
scene('lake',{PIM:at(-2.7,3.0,.5,{mood:'worry'}),GWEN:at(2.6,2.7,-.45,{mood:'neutral'}),NED:at(0,-.7,.0,{mood:'worry'})},{tod:'morn',cr:'stand',sw:[-1.4,-17],bell:1,pl:1,sun:.2,wk:'PIM',list:1});
B(2.8,{c:W1,lk:{PIM:'NED',GWEN:'PIM',NED:[2,1.6,6]},cr:'wave8',fx:[['argue',.2]]});
L('NED',"She looks beautiful. Is she meant to be that far away?",{c:'mcu:NED',lk:{NED:[-.6,1.7,6]},f:{NED:'soft'},g:.2});
L('PIM',"The chain's snapped. That's fine! That's Plan Two! What about the petals?",{c:'mcu:PIM',to:'GWEN',f:{PIM:'worry'}});
L('GWEN',"In the cannon. I light the fuse when the bride arrives.",{cann:1,c:[[4.4,2.6,8.4,4.5,1.9,0,34],[4.6,2.6,7.8,4.9,1.9,0,34]],p:{GWEN:at(3.0,1.0,.25,{mood:'proud'})},a:{GWEN:'pointR'},lk:{GWEN:[2,2,8]},g:.15});
L('PIM',"And it's a long fuse?",{c:'cu:PIM',to:'GWEN',f:{PIM:'worry'},g:.1});
L('GWEN',"You said to be careful. So it's VERY long.",{c:'cu:GWEN',to:'PIM',f:{GWEN:'smug'},g:.15,d:.25});
scene('bank',{MOSS:MB(),PIM:at(3.3,.5,-.8,{mood:'worry'})},{tod:'morn',seat:1,rg:1,sun:.22,pl:1,cr:'stand'});
L('PIM',"Moss! Have you got the rings?",{mu:'moss9',c:BK,to:'MOSS',g:.2});
L('MOSS',"Yes.",{c:'mcu:MOSS',to:'PIM',g:.4,d:.3});
L('PIM',"Good. Stay there! Is anybody sitting here?",{c:'mcu:PIM',to:'MOSS',f:{PIM:'neutral'},a:{PIM:'pointL'},g:.1});
L('MOSS',"Yes.",{c:[[.6,2.1,8.2,.5,1.5,0,32],[.9,2.0,7.6,.8,1.45,0,32]],to:'PIM',g:.45,d:.5});
B(1.0,{c:'cu:PIM',lk:{PIM:[1.0,1.0,.4]},f:{PIM:'suspicious'}});
L('DAWNA',"Hello! Hello! Are you the wedding?",{mu:'dawn9',age:0,p:{DAWN:at(7,1.4,-1.2,{y:1.1,mood:'joy'}),PIM:at(3.0,.4,.35,{mood:'shock'})},m:{DAWN:{x:4.75,z:.9,y:.75,ry:-.5,slide:1,d:.9}},c:[[3.4,2.5,8.6,3.4,1.9,.2,34],[3.6,2.4,7.8,3.7,1.9,.2,34]],to:'PIM',g:.3});
scene('bank',{MOSS:MB(),PIM:at(3.0,.4,.35,{mood:'neutral'}),DAWN:at(4.75,.9,-.5,{y:.7,mood:'joy'})},{tod:'morn',seat:1,rg:1,sun:.22,pl:1,age:0,cr:'stand'});
L('DAWNA',"I'm Dawn! I'm the registrar! I was born at five o'clock this morning!",{c:'mcu:DAWN',to:'PIM',g:.05});
L('PIM',"This MORNING?",{c:'mcu:PIM',to:'DAWN',f:{PIM:'shock'},g:.1});
L('DAWNA',"I'm a mayfly! We only get the one day!",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'joy'}});
L('PIM',"One DAY?",{c:'cu:PIM',to:'DAWN',f:{PIM:'worry'},g:.1,d:.1});
L('DAWNA',"I know! A WHOLE one!",{c:'cu:DAWN',to:'PIM',f:{DAWN:'joy'},g:.15,d:.5});
L('PIM',"Is there another registrar? In case we're late?",{c:'mcu:PIM',to:'DAWN',f:{PIM:'worry'},g:.1});
L('DAWNA',"Not till tomorrow. She hasn't been born yet.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'happy'}});
L('PIM',"It's just, the bride's got stuck. It might take a minute.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'worry'}});
L('DAWNA',"Take your time! I've got all day!",{c:'cu:DAWN',to:'PIM',f:{DAWN:'joy'},g:.1,d:.3});
B(1.6,{mu:'stop',sunbig:1,c:[[4.1,1.95,5.2,4.0,1.95,.4,32],[4.1,1.95,4.9,4.0,1.95,.4,32]],p:{DAWN:null},lk:{PIM:[6,6,5]},f:{PIM:'scared'},fx:[['tick',.2],['tick',.9]]});

// ===== 3. SWAPPING PLACES
scene('lake',{PIM:at(-1.5,2.2,.5,{mood:'firm'}),GWEN:at(1.7,1.7,-.5,{mood:'neutral'})},{tod:'morn',cr:'stand',sw:[-1.4,-13],bell:1,pl:2,sun:.24,rope:1});
L('PIM',"Plan Two! Gwen! Throw her the rope!",{mu:'farce9',c:W2,to:'GWEN',a:{PIM:'pointR'},g:.1,fx:[['paper',0]]});
L('GWEN',"The whole rope?",{c:'mcu:GWEN',to:'PIM',a:{GWEN:'hold'},g:.1});
L('PIM',"YES, the whole rope!",{c:'cu:PIM',to:'GWEN',f:{PIM:'angry'},g:.05});
B(1.5,{rope:2,c:[[.4,3.3,9.4,.2,2.1,-3,38],[.4,3.3,9.0,.0,2.1,-5,38]],p:{GWEN:at(.8,-.7,PI*.95)},a:{GWEN:'up'},lk:{PIM:[-1,2,-12],GWEN:null},fx:[['whoosh',.1],['plop',1.0]]});
scene('mid',{PRIM:boat({mood:'joy'})},{tod:'morn',sw:[0,0],far:1,pl:2,sun:.24,ropeP:1});
L('PRIMF',"Got it! What's the other end tied to?",{c:'mcu:PRIM',lk:{PRIM:[.6,2,9]},a:{PRIM:'hold'},g:.2});
scene('lake',{PIM:at(-1.5,2.2,.5,{mood:'shock'}),GWEN:at(1.2,1.6,-.4,{mood:'proud'}),NED:at(3.0,1.7,-.5,{mood:'worry'})},{tod:'morn',cr:'stand',sw:[-1.4,-13],bell:1,pl:2,sun:.25});
B(1.3,{mu:'stop',c:'two:PIM,GWEN',lk:{PIM:'GWEN',GWEN:'PIM'},f:{PIM:'tired'},fx:[['crickets',0]]});
L('PIM',"Plan Three. Ned. You're a penguin.",{mu:'farce9',pl:3,c:'mcu:PIM',to:'NED',f:{PIM:'firm'},fx:[['paper',0]]});
L('NED',"Yes. Since I was very small.",{pl:3,c:'mcu:NED',to:'PIM',f:{NED:'worry'},g:.12});
L('PIM',"Can you swim in that suit?",{pl:3,c:'mcu:PIM',to:'NED',g:.08});
L('NED',"What suit?",{pl:3,c:'cu:NED',to:'PIM',f:{NED:'neutral'},g:.35,d:.4});
B(1.5,{pl:3,c:[[4.0,2.7,9.0,3.6,1.5,-3,36],[4.0,2.7,8.6,3.4,1.4,-4,36]],p:{NED:at(3.4,1.2,PI)},m:{NED:{x:3.2,z:-5.0,y:-1.7,run:1,d:.95}},lk:{PIM:[3,1,-5],GWEN:[3,1,-5]},spl:[3.2,-4.6,.85],fx:[['steps2',0],['splash',.85]]});
scene('mid',{PRIM:boat({mood:'joy'})},{tod:'morn',sw:[0,0],far:1,pl:3,sun:.26});
L('PRIM',"He's coming to get me! In the WATER! For ME!",{c:'mcu:PRIM',lk:{PRIM:[3,1.4,8]},a:{PRIM:'clap'},f:{PRIM:'joy'},g:.05});
L('PRIM',"I can't just SIT here! NED!",{c:'cu:PRIM',lk:{PRIM:[2,1.6,8]},f:{PRIM:'firm'},g:.2});
B(1.4,{c:[[2.0,2.3,11,1.0,1.4,0,36],[2.0,2.3,10.7,1.0,1.4,0,36]],m:{PRIM:{x:3.4,z:1.6,y:-3.4,keep:1,slide:1,d:.75}},jump:'PRIM',spl:[3.2,1.6,.55],big:1,sh:u=>u>.55&&u<.9?.04:0,fx:[['bigsplash9',.5]]});
B(2.3,{mu:'stop',p:{PRIM:null},wake:1,c:[[0,5.6,10.5,0,-.2,-2,38],[0,5.6,10.1,0,-.2,-2,38]],fx:[['bubble',.3],['bubble',1.2]]});
scene('mid',{NED:boat({mood:'joy'})},{tod:'morn',sw:[0,0],far:1,pl:3,sun:.27});
L('NED',"Primrose, I've come to...",{c:'mcu:NED',lk:{NED:[-1,1.8,7]},f:{NED:'joy'},wet:1,g:.25,d:.45});
scene('lake',{PIM:at(-2.5,2.6,.5,{mood:'shock'}),GWEN:at(3.7,2.2,-.7,{mood:'proud'}),PRIM:at(.6,.6,.1,{mood:'joy'})},{tod:'morn',cr:'gasp',sw:[-1.4,-13],on:['NED'],bell:1,pl:3,sun:.27,weed:1});
L('PRIM',"NED! I came to get YOU!",{mu:'farce9',wet:1,c:[[.4,2.8,9.2,.4,1.8,0,36],[.4,2.8,8.6,.4,1.8,0,36]],lk:{PRIM:[-.6,2,8],PIM:'PRIM',GWEN:'PRIM'},p:{NED:at(-1.4,-13,.2,{mood:'shock'})},g:.1,fx:[['drip',.1],['drip',.5]]});
L('NEDF',"I came to get YOU!",{off:1,c:[[-1.2,2.4,3.0,-1.4,1.3,-10,24],[-1.2,2.4,2.4,-1.4,1.3,-10,24]],a:{NED:'wave'},g:.1});
L('GWEN',"The bride's arrived.",{cann:1,fz:.001,c:'mcu:GWEN',lk:{GWEN:[4.6,1.4,3]},f:{GWEN:'proud'},g:.15});
B(1.7,{fuse:[.02,.06],c:[[6.4,1.6,6.6,6.3,.5,3,30],[6.0,1.4,6.2,5.7,.35,3,30]],fx:[['fuse9',0]]});
L('PIM',"Good! She's here! Nobody MOVE!",{c:'mcu:PIM',to:'PRIM',f:{PIM:'firm'},g:.05});
L('PRIM',"But he's out there all on his OWN!",{c:'cu:PRIM',to:'PIM',f:{PRIM:'sad'},g:.05});
L('PIM',"Primrose. Don't. PRIMROSE!",{c:'cu:PIM',to:'PRIM',f:{PIM:'scared'},g:.08});
const T4=(n,o)=>({pl:n,c:[[0,3.2,11.6,0,1.7,-2,40],[0,3.2,11.3,0,1.7,-2,40]],...o});
B(.95,T4(4,{m:{PRIM:{x:1.2,z:-5.6,y:-2.6,run:1,d:.75}},lk:{PIM:'PRIM',GWEN:'PRIM'},spl:[1.2,-5,.6],big:1,fx:[['bigsplash9',.55]]}));
B(.95,T4(5,{jump:'NED',p:{PRIM:at(-1.4,-13,.2,{mood:'joy'}),NED:at(1.0,-4.8,.2,{y:-1.6,mood:'shock'})},on:['PRIM'],m:{NED:{x:1.0,z:.6,y:0,keep:1,slide:1,d:.5}},lk:{PIM:'NED',GWEN:'NED',NED:[0,2,8]},spl:[1,-4.4,.05],fx:[['splash',.05]]}));
B(.95,T4(6,{p:{NED:at(1,.6,PI)},on:['PRIM'],m:{NED:{x:1.2,z:-5.6,y:-2,run:1,d:.7}},lk:{PIM:'NED',GWEN:'NED'},spl:[1.2,-5,.6],fx:[['splash',.55]]}));
B(.95,T4(7,{jump:'PRIM',p:{NED:at(-1.4,-13,.2,{mood:'joy'}),PRIM:at(1.0,-4.8,.2,{y:-2.6,mood:'shock'})},on:['NED'],m:{PRIM:{x:1.0,z:.6,y:0,keep:1,slide:1,d:.5}},lk:{PIM:'PRIM',GWEN:'PRIM',PRIM:[0,2,8]},spl:[1,-4.4,.05],big:1,fx:[['bigsplash9',.03]]}));
B(.95,T4(8,{p:{PRIM:at(1,.6,PI)},on:['NED'],m:{PRIM:{x:1.2,z:-5.6,y:-2.6,run:1,d:.75}},lk:{PIM:'PRIM',GWEN:'PRIM'},spl:[1.2,-5,.6],big:1,fx:[['bigsplash9',.55]]}));
scene('bank',{MOSS:MB(),PIM:at(3.3,.5,-.8,{mood:'angry'}),BERT:at(-7.5,3.4,.25,{y:-.5,mode:'sit',mood:'sleep',act0:'float9'})},{tod:'morn',seat:1,rg:1,sun:.3,pl:9,cr:'stand',ring:1});
L('PIM',"Why can't anybody just stay PUT?",{mu:'moss9',c:BK,m:{PIM:{x:3.0,z:.6,ry:-.6,run:1,d:.4}},f:{PIM:'angry'},a:{PIM:'panic'},lk:{PIM:[1,2,9]},g:.15});
L('MOSS',"A chair?",{c:'mcu:MOSS',to:'PIM',g:.4,d:.15});
L('PIM',"I haven't got TIME to sit down!",{c:'cu:PIM',to:'MOSS',f:{PIM:'angry'},g:.05});
B(2.4,{p:{PIM:null},m:{BERT:{x:-1.2,z:3.4,keep:1,slide:1,lin:1}},c:BKw,lk:{MOSS:'BERT'},fx:[['stream',0]]});
L('BERTS',"Is it started?",{p:{BERT:at(-1.2,3.4,.25,{y:-.5,mode:'sit',mood:'tired',act0:'float9'})},m:{BERT:{x:.3,z:3.4,keep:1,slide:1,lin:1}},c:[[-.5,2.1,12.2,-.5,1.25,1.6,31],[.1,2.1,11.8,.0,1.25,1.6,31]],lk:{MOSS:'BERT',BERT:[0,1.4,8]},g:.1});
L('MOSS',"Not yet.",{m:{BERT:{x:2.4,z:3.4,keep:1,slide:1,lin:1}},c:'mcu:MOSS',lk:{MOSS:[1.2,.8,4]},g:.35,d:.5});

// ===== 4. IT FLOATS
scene('cake',{ODO:at(-1.9,.5,.4,{mood:'proud'}),PIM:at(2.4,.9,-.5,{mood:'worry'})},{tod:'day',pl:23,sun:.38,wk:'PIM'});
L('ODO',"Five floors. Four hundred eggs. It is the greatest thing I have ever made.",{mu:'cake9',c:[[.6,2.9,9.6,-.2,2.2,0,36],[.2,2.8,8.8,-.4,2.2,0,36]],lk:{ODO:[.4,2.6,-.4]},a:{ODO:'offer'},g:.3});
L('PIM',"Plan Twenty-three. The guests are getting restless. Give them cake.",{c:'mcu:PIM',to:'ODO',g:.1});
L('ODO',"If anybody so much as BREATHES on it...",{c:'cu:ODO',to:'PIM',f:{ODO:'suspicious'},g:.1,d:.1});
L('GWEN',"I've taken the brakes off for you!",{p:{GWEN:at(4.6,.2,-.9,{mood:'proud'})},c:'mcu:GWEN',to:'ODO',g:.15,d:.15});
B(1.2,{mu:'stop',c:[[.6,2.8,9.0,.2,2.1,0,36],[.9,2.8,9.0,.7,2.1,0,36]],cmv:1,lk:{ODO:[1.6,2.4,-.2],PIM:[1.6,2.4,-.2],GWEN:[1.6,2.4,-.2]},f:{ODO:'shock',PIM:'shock'},fx:[['creak',.1]]});
scene('lake',{PIM:at(-3.0,2.6,.6,{mood:'scared'}),ODO:at(-4.6,2.0,.9,{mood:'shock'}),GWEN:at(3.6,2.0,-.6,{mood:'neutral'}),NED:at(3.0,3.4,-.6,{mood:'shock'})},{tod:'day',cr:'gasp',sw:[-3.4,-16],on:['PRIM'],bell:1,pl:23,sun:.39});
B(2.3,{p:{PRIM:at(-3,-16,.2)},mu:'hurry9',cartR:1,c:[[.4,3.6,13.5,.0,2.2,0,40],[.2,3.3,11.6,.2,1.8,-3,40]],lk:{PIM:[.3,2,-1],ODO:[.3,2,-1],GWEN:[.3,2,-1],NED:[.3,2,-1]},a:{PIM:'panic',ODO:'holdUp'},fx:[['cart9',0],['screams',.1]]});
B(1.7,{cartR:2,mu:'stop',c:[[.8,2.6,7.4,.3,1.2,-5,36],[.8,2.6,7.0,.3,1.2,-6,36]],p:{PIM:null,GWEN:null,NED:null,ODO:null},spl:[.3,-5.4,.35],big:1,fx:[['bigsplash9',.3]]});
B(1.8,{ck:[.3,-7.4],c:'cu:ODO',p:{ODO:at(-1.6,1.6,.3,{mood:'shock'}),GWEN:at(1.5,1.6,-.3,{mood:'neutral'})},lk:{ODO:[-.6,1.9,8]},f:{ODO:'shock'},hq0:0,fx:[['deflate',.2]]});
L('GWEN',"It floats.",{ck:[.3,-7.4],hq0:0,c:[[0,3.0,8.8,0,1.9,-3,36],[0,3.0,8.4,0,1.9,-3,36]],lk:{GWEN:[.3,1.6,-7],ODO:[.3,1.6,-7]},p:{ODO:at(-1.9,1.2,.3,{mood:'sad'}),GWEN:at(2.2,1.2,-.3,{mood:'neutral'})},g:.4,d:.5});
L('ODO',"Of COURSE it floats. It's SPONGE.",{ck:[.6,-8],hq0:1,mu:'cake9',c:'mcu:ODO',to:'GWEN',f:{ODO:'proud'},g:.35,d:.4,fx:[['inflate',.3]]});

// ===== 5. NUMBER FOUR HUNDRED
scene('hq',{PIM:at(-1.2,.8,.3,{mood:'worry',}),DAWN:at(1.5,.7,-.4,{y:.25,mood:'tired'})},{tod:'day',bk:2,age:1,sun:.46});
L('PIM',"Are you all right? You look different.",{mu:'quiet9',c:[[0,2.7,8.4,0,1.9,0,36],[0,2.65,7.8,0,1.9,0,36]],to:'DAWN',g:.3});
L('DAWNB',"I'm twelve o'clock. It's a funny age. I've bought sunglasses.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'tired'},g:.25,d:.3});
L('DAWNB',"What's a wedding like, Pim? What's the best bit?",{c:'cu:DAWN',to:'PIM',f:{DAWN:'soft'},g:.15});
L('PIM',"I don't know. I've done eleven. I've never seen one.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'neutral'},g:.35});
L('DAWNB',"Never?",{c:'cu:DAWN',to:'PIM',f:{DAWN:'shock'},g:.15});
L('PIM',"I'm always round the back. With the plans.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'neutral'}});
L('DAWNB',"What can you see from round the back?",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'soft'}});
L('PIM',"The back.",{c:'cu:PIM',to:'DAWN',f:{PIM:'sad'},g:.5,d:.6});
L('DAWNB',"What's this one? It's all taped up.",{n400:1,c:[[1.6,3.0,5.4,1.5,2.7,-2.0,32],[1.6,3.0,4.6,1.5,2.75,-2.0,32]],p:{DAWN:at(2.9,-1.2,-.5,{y:.7,mood:'neutral'}),PIM:null},lk:{DAWN:[1.5,2.8,-2.6]},g:.2});
L('PIM',"That's four hundred. I only had three hundred and ninety-nine. So I asked Moss to do one.",{n400:1,p:{PIM:at(-1.0,.4,.5,{mood:'neutral'})},c:'mcu:PIM',lk:{PIM:'DAWN'},g:.1});
L('DAWNB',"What does it say?",{n400:1,c:'mcu:DAWN',to:'PIM',lk:{DAWN:'PIM'},f:{DAWN:'happy'}});
L('PIM',"I never looked. He writes about four words a year. We won't need it.",{n400:1,mu:'stop',c:'mcu:PIM',lk:{PIM:'DAWN'},f:{PIM:'smug'},g:.15,d:.15});

// ===== 6. SOMETHING HEAVY
scene('lake',{PIM:at(-2.4,2.6,.5,{mood:'firm'}),PRIM:at(4.4,.4,-.3,{mood:'joy',y:.55}),GWEN:at(1.5,1.6,.6,{mood:'neutral'})},{tod:'day',cr:'stand',sw:[2.6,-18],on:['NED'],bell:1,pl:61,sun:.5,ball:[4.4,.3,.4],rope9:1});
L('PIM',"Plan Sixty-one! The balloon! Primrose goes OVER the water and picks him up!",{mu:'farce9',p:{NED:at(2.6,-18,.1)},c:[[-.2,3.6,15.5,1.4,3.1,0,40],[.6,3.5,14.6,1.8,3.1,0,40]],a:{PIM:'pointR'},to:'PRIM',g:.1,fx:[['paper',0],['burner9',.4]]});
L('GWEN',"What shall I tie it to?",{c:'mcu:GWEN',to:'PIM',a:{GWEN:'hold'},g:.05});
L('PIM',"Something HEAVY!",{c:'cu:PIM',to:'GWEN',f:{PIM:'angry'},g:.05,d:.1});
B(2.6,{mu:'up9',bell:2,rise:1,c:[[-1.4,3.2,14.5,-.6,3.0,-1,42],[-.6,4.4,14.5,-.4,5.2,-2,42]],m:{PRIM:{x:3.4,z:-2,y:5.6,keep:1,slide:1,lin:1}},a:{PRIM:'wave'},lk:{PIM:'PRIM',GWEN:'PRIM',PRIM:[0,3,9]},f:{PIM:'shock'},fx:[['burner9',0],['creak',.5],['chain9',1.0],['bong9',1.35]]});
scene('lake',{PIM:at(-1.6,2.4,.4,{mood:'tired'}),GWEN:at(1.6,2.2,-.4,{mood:'proud'})},{tod:'day',cr:'lookup',bell:0,pl:61,sun:.51,sw:[2.6,-18],on:['NED']});
L('PIM',"Gwen. What did you tie it to?",{mu:'stop',p:{NED:at(2.6,-18,.1)},c:'mcu:PIM',to:'GWEN',f:{PIM:'tired'},g:.15});
L('GWEN',"The bell. It's very heavy. Listen.",{c:'mcu:GWEN',to:'PIM',f:{GWEN:'proud'},a:{GWEN:'up'},g:.15,d:.9,fx:[['bong9',2.0]]});
scene('air',{PRIM:at(0,0,.1,{mood:'joy'})},{tod:'day',pl:61,sun:.52,bellA:1});
L('PRIM',"NED! Look UP! I'm coming to GET you!",{mu:'float9',c:[[2.4,1.0,13.5,.3,1.9,0,38],[1.4,1.6,11.6,.2,1.9,0,38]],a:{PRIM:'wave'},lk:{PRIM:[1.5,-2,8]},g:.4,fx:[['wind',0],['bong9',.3]]});
scene('mid',{NED:boat({mood:'joy'})},{tod:'day',sw:[0,0],far:1,pl:61,sun:.52});
L('NED',"She's coming to get me! In the SKY! For ME!",{c:'mcu:NED',lk:{NED:[2,6,5]},f:{NED:'joy'},a:{NED:'clap'},g:.05});
L('NED',"I can't just SIT here!",{c:'cu:NED',lk:{NED:[1,4,6]},f:{NED:'firm'},g:.15});
B(1.0,{c:[[1.6,2.2,10.4,.8,1.2,0,36],[1.6,2.2,10.2,.8,1.2,0,36]],m:{NED:{x:2.6,z:1.8,y:-2.4,keep:1,slide:1,d:.7}},jump:'NED',spl:[2.5,1.8,.55],fx:[['splash',.5]]});
scene('lake',{PIM:at(-2.0,2.4,.5,{mood:'tired'}),GWEN:at(2.4,2.3,-.5,{mood:'neutral'}),NED:at(.3,1.0,.1,{mood:'joy'}),DAWN:at(-3.7,2.0,.6,{mood:'suspicious',y:.2})},{tod:'day',cr:'stand',bell:0,pl:61,sun:.53,sw:[2.6,-18],age:1});
L('NED',"Here I am! Where's Primrose?",{mu:'stop',wet:1,c:'two:PIM,GWEN',lk:{NED:[0,1.8,8],PIM:'NED',GWEN:'NED',DAWN:'NED'},g:.15,fx:[['drip',.1]]});
B(1.5,{wet:1,cr:'lookup',c:[[0,3.0,10.6,-.3,2.0,0,38],[0,3.0,10.4,-.3,2.0,0,38]],a:{PIM:'up',GWEN:'up',DAWN:'up'},lk:{PIM:'NED',GWEN:'NED',DAWN:'NED',NED:[1,7,4]},f:{NED:'sad'},fx:[['slidedown',.1]]});
L('DAWNB',"Is it always like this?",{wet:1,c:'mcu:DAWN',to:'PIM',f:{DAWN:'tired'},g:.1});
L('PIM',"I don't KNOW! I'm usually round the BACK!",{wet:1,c:'cu:PIM',to:'DAWN',f:{PIM:'scared'},g:.08,d:.15});
scene('bank',{MOSS:MB(),PIM:at(3.3,.6,-.8,{mood:'worry'}),BERT:at(-6.0,3.4,.25,{y:-.5,mode:'sit',mood:'tired',act0:'float9'})},{tod:'day',seat:1,rg:1,sun:.55,pl:62,cr:'stand',ring:1,balB:1,ckB:[-9.6,4.6,0]});
L('BERTS',"Is it started?",{mu:'moss9',m:{BERT:{x:-1.0,z:3.4,keep:1,slide:1,lin:1}},c:BKw,lk:{MOSS:'BERT',PIM:[-2,1,5],BERT:[0,1.6,8]},g:.9,fx:[['stream',0]]});
L('MOSS',"Not yet.",{m:{BERT:{x:.6,z:3.4,keep:1,slide:1,lin:1}},c:'mcu:MOSS',lk:{MOSS:[-.6,.8,4]},g:.3,d:.3});
L('MOSS',"It goes round.",{p:{BERT:null},c:'two:MOSS,PIM',to:'PIM',lk:{PIM:'MOSS'},f:{PIM:'worry'},g:.3,d:.2});
L('PIM',"Not NOW, Moss!",{c:'cu:PIM',to:'MOSS',f:{PIM:'angry'},g:.05,d:.1});

// ===== 7. UNDER THE WATER
scene('lake',{PIM:at(-2.2,2.4,.5,{mood:'firm'}),TILDA:at(.1,1.2,-.1,{mood:'proud'}),NED:at(1.9,1.0,-.3,{mood:'worry'}),JUNE:at(3.7,.6,-.4,{mood:'soft'}),THISTLE:at(5.3,1.0,-.5,{mood:'worry'})},{tod:'day',cr:'stand',bell:0,pl:117,sun:.6,sw:[4,-18],hole:[.1,2.4],band:1});
L('PIM',"Plan One Hundred and Seventeen! Tilda digs UNDER the lake. Ned comes up where the balloon lands!",{mu:'farce9',c:[[1.0,3.2,11.8,1.2,1.7,0,38],[1.2,3.1,11.0,1.4,1.7,0,38]],to:'NED',a:{PIM:'pointR'},g:.05,fx:[['paper',0]]});
L('TILDA',"Five minutes. I know exactly where I'm going.",{c:'mcu:TILDA',lk:{TILDA:[-1.6,1.4,6]},f:{TILDA:'proud'},g:.1,d:.2});
L('PIM',"And take the band! Keep his spirits up!",{c:'mcu:PIM',to:'JUNE',g:.05});
scene('under',{TILDA:at(-2.6,.6,.6,{mood:'firm',act0:'dig9'}),NED:at(-.5,.5,-.1,{mood:'scared'}),JUNE:at(1.5,.4,-.5,{mood:'happy',act0:'drum9'}),THISTLE:at(3.3,.5,-.6,{mood:'happy',act0:'horn9'})},{pl:117,sun:.61,band:1});
L('NED',"How do you know which way is up?",{mu:'under9',c:[[1.6,2.4,11.4,.2,1.6,0,36],[.4,2.3,10.0,-.1,1.6,0,36]],to:'TILDA',g:1.3,fx:[['dig9',0]]});
L('TILDA',"I don't hold with up.",{c:'mcu:TILDA',to:'NED',lk:{TILDA:'NED'},a:{TILDA:'none9'},f:{TILDA:'proud'},g:.2,d:.3});
scene('hq',{PIM:at(-1.8,.6,.4,{mood:'worry'}),TILDA:at(1.2,1.4,-.2,{y:-1.6,mood:'happy'})},{tod:'day',bk:1,holeH:1,pl:117,sun:.62});
L('TILDA',"Is this it?",{mu:'stop',m:{TILDA:{x:1.2,z:1.4,y:-.62,keep:1,slide:1,d:.35}},c:[[0,2.5,8.4,0,1.6,0,36],[0,2.5,8.0,0,1.6,0,36]],to:'PIM',g:.45,fx:[['pop',.15],['muff9',.3]]});
L('PIM',"NO!",{p:{TILDA:at(1.2,1.4,-.4,{y:-.62,mood:'neutral'})},c:'cu:PIM',to:'TILDA',f:{PIM:'angry'},g:.05});
scene('cake',{ODO:at(-1.6,.3,.3,{mood:'proud',act0:'offer'}),TILDA:at(.6,1.9,-.2,{y:-1.6,mood:'happy'})},{tod:'day',ck2:1,holeH:1,pl:117,sun:.62});
L('TILDA',"Is this it?",{m:{TILDA:{x:.6,z:1.9,y:-.62,keep:1,slide:1,d:.35}},c:[[0,2.6,8.4,-.2,1.6,0,36],[0,2.6,8.0,-.2,1.6,0,36]],to:'ODO',g:.45,fx:[['pop',.15],['muff9',.3],['clatter6',.3]]});
L('ODO',"NO!",{p:{TILDA:at(.6,1.9,-.4,{y:-.62,mood:'neutral'})},ck2:2,c:'cu:ODO',to:'TILDA',a:{ODO:'none9'},f:{ODO:'angry'},hq0:0,g:.05});
scene('bank',{MOSS:MB(),TILDA:at(1.2,.7,-.3,{y:-1.6,mood:'happy'})},{tod:'day',seat:1,rg:1,sun:.63,pl:117,cr:'stand',holeB:1});
L('TILDA',"Is this it?",{m:{TILDA:{x:1.2,z:.7,y:-.62,keep:1,slide:1,d:.35}},c:BK,to:'MOSS',g:.45,fx:[['pop',.15],['muff9',.3]]});
L('MOSS',"No.",{p:{TILDA:at(1.2,.7,-.5,{y:-.62,mood:'neutral'})},c:'mcu:MOSS',to:'TILDA',g:.4,d:.1});
L('TILDA',"Sorry.",{c:'mcu:TILDA',to:'MOSS',f:{TILDA:'worry'},g:.1,d:.15});
scene('under',{TILDA:at(-1.3,.7,.3,{mood:'suspicious'}),NED:at(1.0,.6,-.3,{mood:'worry'}),JUNE:at(3.2,.2,-.5,{mood:'neutral'}),THISTLE:at(4.8,.2,-.6,{mood:'worry'})},{pl:117,sun:.64,drips:1,band:1});
L('NED',"Tilda? What's above us?",{c:'mcu:NED',lk:{NED:[0,4,3]},g:.3,fx:[['drip',0],['drip',.5],['drip',.8]]});
L('TILDA',"The lake.",{c:'mcu:TILDA',to:'NED',f:{TILDA:'happy'},g:.2});
L('NED',"And what's holding it up?",{c:'cu:NED',to:'TILDA',f:{NED:'scared'},g:.2});
L('TILDA',"I THINK it was this bit.",{pebble:1,c:'mcu:TILDA',lk:{TILDA:[-1.1,1.1,3]},f:{TILDA:'neutral'},a:{TILDA:'hold'},g:.45,d:.35});
B(1.3,{flood:1,c:[[1.0,2.5,10.4,.6,1.7,0,38],[1.0,2.5,10.0,.6,1.7,0,38]],a:{TILDA:'panic',NED:'panic',JUNE:'panic',THISTLE:'panic'},f:{TILDA:'shock',NED:'scared',JUNE:'shock',THISTLE:'scared'},sh:.05,fx:[['rush',0],['screams',.1]]});
scene('lake',{PIM:at(-1.7,2.4,.4,{mood:'worry'}),GWEN:at(1.7,2.2,-.4,{mood:'neutral'})},{tod:'aft',cr:'gasp',bell:0,pl:117,sun:.65,sw:[1.4,-13]});
B(1.8,{geyser:[1.4,-13],p:{NED:at(1.4,-13,.2,{y:6,mood:'scared',act0:'panic'})},c:[[0,3.4,11.0,.6,2.8,-4,42],[0,3.4,10.6,.6,2.8,-4,42]],lk:{PIM:'NED',GWEN:'NED'},f:{PIM:'shock',GWEN:'shock'},fx:[['bigsplash9',.05],['slidedown',.4]]});
scene('mid',{NED:boat({mood:'sad'})},{tod:'aft',sw:[0,0],far:1,pl:117,sun:.65});
L('NED',"I'm back on the swan!",{wet:1,mu:'stop',c:'mcu:NED',lk:{NED:[.5,1.8,8]},f:{NED:'sad'},g:.3,d:.2});
scene('lake',{PIM:at(-1.7,2.4,.4,{mood:'worry'}),GWEN:at(1.7,2.2,-.4,{mood:'neutral'}),TILDA:at(.1,1.0,0,{y:-.62,mood:'worry'})},{tod:'aft',cr:'stand',bell:0,pl:117,sun:.65,sw:[1.4,-13],hole:[.1,1.0]});
L('PIM',"Where's the band?",{c:[[0,2.9,9.4,0,1.5,0,36],[0,2.9,9.0,0,1.5,0,36]],to:'TILDA',lk:{TILDA:'PIM'},g:.1,d:.2});
B(2.6,{mu:'muffled9',c:[[0,1.6,7.4,0,.6,1,34],[0,1.6,7.0,0,.6,1,34]],lk:{PIM:[0,0,2],GWEN:[0,0,2],TILDA:[0,-1,3]},f:{PIM:'suspicious',TILDA:'shock',GWEN:'neutral'}});
L('GWEN',"They're very good.",{mu:'muffled9',c:'mcu:GWEN',lk:{GWEN:[0,0,3]},f:{GWEN:'soft'},g:.2,d:.25});

scene('bank',{MOSS:MB(),DAWN:at(3.6,.5,-.5,{y:.3,mood:'neutral'})},{tod:'aft',seat:1,rg:1,sun:.67,pl:138,age:1,cr:'stand',ckB:[-3.6,3.9,.75]});
L('DAWNB',"Is anybody sitting here?",{mu:'moss9',c:BK,to:'MOSS',lk:{MOSS:'DAWN'},g:.4,fx:[['stream',0]]});
L('MOSS',"Yes.",{ckB:[-1.9,3.9,.75],c:'mcu:MOSS',to:'DAWN',g:.35,d:.15});
L('DAWNB',"Who?",{ckB:[-1.4,3.9,.75],c:'cu:DAWN',to:'MOSS',f:{DAWN:'suspicious'},g:.1,d:.1});
L('MOSS',"Not here yet.",{ckB:[-.9,3.9,.75],c:'cu:MOSS',to:'DAWN',g:.4,d:.3});
L('ODO',"Come BACK! Come back to me, my darling!",{ckB:[-.4,3.9,1.5],p:{ODO:at(-7.6,.5,1.4,{mood:'sad'})},m:{ODO:{x:.6,z:1.2,ry:.6,run:1,d:2.0}},hq0:.3,c:BKw,lk:{MOSS:'ODO',DAWN:'ODO',ODO:[3,1,5]},f:{DAWN:'shock'},g:.2,fx:[['steps2',0]]});
L('MOSS',"It will.",{ckB:[4.2,3.9,.75],p:{ODO:null},c:'mcu:MOSS',lk:{MOSS:[2,1.2,6]},g:.45,d:.4});
L('DAWNB',"What are you looking at?",{ckB:[5.2,3.9,.75],c:'mcu:DAWN',to:'MOSS',f:{DAWN:'soft'},g:.15});
L('MOSS',"All of it.",{ckB:[6.4,3.9,.75],c:'cu:MOSS',lk:{MOSS:[.6,1.9,8]},f:{MOSS:'happy'},g:.5,d:.3});
B(2.0,{ckB:[7.2,3.9,.75],c:[[.9,2.2,9.6,.9,1.7,0,34],[1.0,2.15,8.9,1.0,1.7,0,34]],lk:{DAWN:[1,2,8],MOSS:[.6,1.9,8]},f:{DAWN:'happy',MOSS:'happy'},fx:[['birds',.2]]});

// ===== 8. DO YOU TAKE WHAT?
scene('lake',{PIM:at(-3.6,2.7,.6,{mood:'firm'}),DAWN:at(-.6,1.5,.15,{mood:'soft'}),GWEN:at(2.4,2.0,-.45,{mood:'neutral'})},{tod:'aft',cr:'stand',bell:0,pl:151,sun:.7,sw:[-4.5,-15],on:['NED'],age:2,mega:1,ballF:[6.2,6.6,-14]});
L('PIM',"Plan One Hundred and Fifty-one! We'll do it from HERE! We'll SHOUT it! Dawn, are you ready?",{p:{NED:at(-4.5,-15,.3)},mu:'farce9',c:W2,to:'DAWN',a:{PIM:'panic'},g:.05,fx:[['paper',0]]});
L('DAWNC',"I'm three in the afternoon, dear. I've got four thousand children. I'm ready for ANYTHING.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'firm'},g:.15,d:.15});
L('DAWNC',"DO YOU, NED, TAKE PRIMROSE?",{mu:'stop',shout:1,c:'cu:DAWN',an:.05,lk:{DAWN:[-5,2,4]},f:{DAWN:'neutral'},g:.15});
const NM=(o)=>({set:'mid',reset:{NED:boat({mood:'neutral'})},sc0:{tod:'aft',sw:[0,0],far:1,pl:151,sun:.7},...o}),PA=(o)=>({set:'air',reset:{PRIM:at(0,0,.1,{mood:'joy'})},sc0:{tod:'aft',pl:151,sun:.7},...o});
L('NEDF',"TAKE HER WHERE?",NM({c:'mcu:NED',lk:{NED:[.4,1.8,8]},f:{NED:'worry'},g:.15,d:.1}));
const LK=(o)=>({set:'lake',reset:{PIM:at(-3.6,2.7,.6,{mood:'worry'}),DAWN:at(-.6,1.5,.15,{mood:'soft'}),GWEN:at(2.4,2.0,-.45,{mood:'neutral'}),NED:at(-4.5,-15,.3)},sc0:{tod:'aft',cr:'stand',bell:0,pl:151,sun:.7,sw:[-4.5,-15],on:['NED'],age:2,ballF:[6.2,6.6,-14]},...o});
L('DAWNC',"NO, dear! DO YOU TAKE HER?",LK({shout:1,c:'mcu:DAWN',an:.05,lk:{DAWN:[-5,2,4]},g:.05}));
L('PRIMF',"WHO'S HE TAKEN?",PA({c:'mcu:PRIM',lk:{PRIM:[1,.6,7]},f:{PRIM:'shock'},g:.08,d:.05}));
L('NEDF',"I HAVEN'T TAKEN ANYTHING!",NM({c:'cu:NED',lk:{NED:[.4,1.8,8]},f:{NED:'scared'},g:.05,d:.05}));
L('PIM',"Just say I DO!",LK({shout:1,c:'cu:PIM',an:-.1,lk:{PIM:[3,2.2,5]},f:{PIM:'angry'},g:.05}));
L('GWEN',"Pim does.",{c:'mcu:GWEN',lk:{GWEN:[2,1,3.4]},a:{GWEN:'write'},f:{GWEN:'neutral'},g:.35,d:.15});
L('DAWNC',"Then I now pronounce you, Pim, and you, Ned...",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'happy'},g:.05});
L('PIM',"NO! No, no, no! Not ME! STOP!",{c:'cu:PIM',to:'DAWN',a:{PIM:'panic'},f:{PIM:'scared'},g:.02,d:.1});
L('DAWNC',"Pity. He's a lovely swimmer.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'smug'},g:.4,d:.35});

// ===== 9. ONE HUNDRED AND FIFTY-TWO TO TWO HUNDRED AND EIGHTY-SEVEN
const PG=(n,o={})=>({page:n,pl:0,c:[0,3,10,0,2,0,36],...o});
scene('lake',{NED:at(0,1.0,.0,{y:2.7,mood:'scared'})},{tod:'aft',cr:'gasp',bell:0,pl:174,sun:.74,sw:[-6,-16],age:2});
L('PIM',"A hundred and seventy-four! Stilts!",PG(174,{off:1,mu:'hurry9',g:.05,d:.02}));
B(1.3,{stilts:1,c:[[0,3.4,12,0,2.6,-2,40],[0,3.4,11.8,0,2.6,-2,40]],a:{NED:'wobble9'},lk:{NED:[1,2,8]},fx:[['creak',0],['creak',.5],['bigsplash9',1.15]]});
L('PIM',"Two hundred and nine! A very big spoon!",PG(209,{off:1,g:.02,d:.02}));
B(1.4,{pl:209,p:{NED:at(-3.0,1.35,1.1,{y:.42,mood:'worry'}),GWEN:at(3.0,1.8,-.7,{mood:'firm'})},spoon:1,cr:'stand',m:{NED:{x:3,z:-9,y:8,keep:1,slide:1,w:.55,d:1.15}},c:[[0,3.2,11.6,0,2.4,-2,42],[0,3.2,11.4,0,2.4,-2,42]],lk:{GWEN:'NED',NED:[0,2,9]},a:{GWEN:'stamp'},fx:[['boing8',.5],['zoom8',.6]]});
L('PIM',"Two hundred and forty! Everybody BLOW!",PG(240,{off:1,g:.02,d:.02}));
B(1.8,{pl:240,p:{NED:null,GWEN:at(1.9,1.6,-.6,{mood:'firm'}),PIM:at(-1.9,1.8,.6,{mood:'firm'})},blow9:1,cr:'blow9',sw:[[-1,-11],[2,-26]],c:[[0,3.0,11,0,2.0,-3,40],[0,3.0,10.8,0,2.0,-3,40]],a:{PIM:'puff9',GWEN:'puff9'},lk:{PIM:[1,1.8,-8],GWEN:[-1,1.8,-8]},fx:[['wind',0],['whoosh',.3]]});
L('PIM',"The OTHER way!",{pl:240,mu:'stop',c:'cu:PIM',lk:{PIM:[0,2,8]},p:{GWEN:null},f:{PIM:'angry'},g:.15,d:.15});

// ===== 10. PLAN TWO HUNDRED AND EIGHTY-EIGHT
scene('mid',{NED:boat({mood:'sad'})},{tod:'gold',sw:[0,0],far:1,pl:287,sun:.8});
L('NED',"It's gone very quiet. And a bit dark.",{mu:'whale9a',c:[[3.0,2.3,12.6,.6,1.8,-1,36],[2.0,2.2,11.0,.4,1.9,-1,36]],lk:{NED:[-1,2.6,7]},whB:[-4.2,1.2],g:.6,d:.3});
B(1.7,{gulp:1,p:{NED:boat({mood:'scared'})},c:[[.6,2.6,13.6,.3,2.0,0,38],[.6,2.6,13.2,.3,2.0,0,38]],lk:{NED:[-.5,4,3]},a:{NED:'gasp'},fx:[['slowwhoosh',0],['gulp9',1.0],['bubble',1.3]]});
scene('lake',{PIM:at(-1.6,2.4,.35,{mood:'shock'}),GWEN:at(1.6,2.2,-.35,{mood:'neutral'})},{tod:'gold',cr:'gasp',bell:0,pl:287,sun:.81,whl:[.8,-15,0]});
L('GWEN',"A whale's swallowed the groom.",{mu:'stop',c:[[0,3.0,11.4,0,2.2,-3,38],[0,3.0,11.0,0,2.2,-3,38]],lk:{GWEN:[.6,2,-9],PIM:[.6,2,-9]},g:.5,d:.2});
B(2.0,{c:'cu:PIM',lk:{PIM:[0,2,8]},f:{PIM:'neutral'},slowsm:1,fx:[['tick',.3],['tick',1.0]]});
L('PIM',"I KNEW it! TWO HUNDRED AND EIGHTY-EIGHT! Forty miles from the SEA, she said! I KNEW IT!",{pl:288,mu:'win9',conf:1,c:[[-1.0,2.7,8.4,-1.0,2.0,0,36],[-1.3,2.6,6.4,-1.4,2.0,0,36]],a:{PIM:'cheer'},f:{PIM:'joy'},lk:{PIM:[-1,2.4,8],GWEN:'PIM'},sh:.012,g:.05,fx:[['cheer',.3],['fanfare',.2]]});
L('TILDA',"Thirty-nine and a bit. I may have dug a bit far.",{pl:288,mu:'stop',p:{TILDA:at(.1,3.2,0,{y:-.62,mood:'worry'})},hole:[.1,3.2],c:'mcu:TILDA',to:'PIM',g:.2,d:.25});
L('GWEN',"What does it say to do?",{pl:288,p:{TILDA:null},hole:0,c:'mcu:GWEN',to:'PIM',g:.05});
L('PIM',"It says: ask for him back.",{pl:288,c:'mcu:PIM',a:{PIM:'hold'},bk:3,lk:{PIM:[-1.5,1.4,5]},f:{PIM:'neutral'},g:.3,d:.15});
scene('mid',{WINNIE:at(0,-2.0,.05,{y:-4.55,mood:'neutral'})},{tod:'gold',far:1,pl:288,sun:.82});
L('PIM',"EXCUSE ME! COULD WE HAVE HIM BACK, PLEASE?",{mu:'whale9',shout:1,c:[[0,3.0,17,0,2.4,-1,38],[0,3.0,15,0,2.5,-1,38]],lk:{WINNIE:[0,2.4,12]},g:.3,d:.1});
L('WINNIE',"Mmmf?",{c:'cu:WINNIE',lk:{WINNIE:[0,2.4,12]},g:.2,d:.1});
B(2.1,{jawo:1,p:{NED:at(0,1.95,0,{y:.0,sz:.72,mood:'neutral'})},c:[[0,2.5,11.6,0,1.9,-1,36],[0,2.4,10.2,0,1.8,-1,36]],a:{WINNIE:'open9'},lk:{NED:[0,2.6,9],WINNIE:[0,2.4,12]},fx:[['creak',.1],['drip',.8]]});
L('NED',"Hello. It's very clean.",{jawo:1,c:[[0,1.7,7.6,0,1.35,1,30],[0,1.7,7.0,0,1.35,1,30]],a:{WINNIE:'open9'},lk:{NED:[0,2.6,9],WINNIE:[0,2.4,12]},f:{NED:'happy'},g:.2,d:.3});
L('WINNIE',"Oh, I AM sorry. I was yawning. Is this the wedding? I'm Cousin Winnie.",{p:{NED:null},c:'mcu:WINNIE',lk:{WINNIE:[-1,2.4,12]},f:{WINNIE:'happy'},g:.15});
scene('lake',{PIM:at(-1.7,2.4,.35,{mood:'shock'}),GWEN:at(1.6,2.2,-.35,{mood:'suspicious'})},{tod:'gold',cr:'stand',bell:0,pl:288,sun:.83,whl:[.2,-13,0],list:1,sw:[7,-12],on:['NED'],p:0});
L('GWEN',"Bride's side or groom's?",{p:{NED:at(7,-12,-.1)},c:'mcu:GWEN',a:{GWEN:'hold'},lk:{GWEN:[-.6,3,6]},g:.1});
scene('mid',{WINNIE:at(0,-2.0,.05,{y:-4.55,mood:'happy'})},{tod:'gold',far:1,pl:288,sun:.83});
L('WINNIE',"Bride's, dear. Hippos and whales. Closest family there is. You can look it up.",{c:'mcu:WINNIE',lk:{WINNIE:[1,2.4,12]},f:{WINNIE:'smug'},g:.1,d:.1});
scene('lake',{PIM:at(-1.7,2.4,.35,{mood:'angry'}),GWEN:at(1.6,2.2,-.35,{mood:'proud'})},{tod:'gold',cr:'stand',bell:0,pl:288,sun:.83,whl:[.2,-13,0],list:1,sw:[7,-12],on:['NED']});
L('GWEN',"That's one hundred. Everybody's here.",{p:{NED:at(7,-12,-.1)},c:'mcu:GWEN',to:'PIM',a:{GWEN:'hold'},f:{GWEN:'proud'},g:.1});
L('PIM',"They are NOT here! They're EVERYWHERE!",{c:'cu:PIM',to:'GWEN',f:{PIM:'angry'},a:{PIM:'panic'},g:.05,d:.1});
B(1.5,{fuse:[.6,.64],c:[[-4.6,1.4,6.4,-4.9,.4,3,30],[-5.0,1.4,6.0,-5.4,.3,3,30]],fx:[['fuse9',0]]});

// ===== 11. THE LAST ONE BUT ONE
B(2.6,{flip:1,mu:'hurry9',c:[0,3,10,0,2,0,36],pl:0,fx:[['paper',0],['paper',.4],['paper',.8],['paper',1.2],['paper',1.6],['paperloud8',1.2]]});
scene('lake',{PIM:at(-.4,2.6,.0,{mood:'sad',act0:'slump'})},{tod:'gold',cr:'sleep8',bell:0,pl:399,sun:.9,wr:1,bk:3});
B(3.4,{mu:'stop',c:[[0,4.6,16.5,0,1.8,-2,40],[-.2,3.2,12.0,-.2,1.6,0,38]],lk:{PIM:[0,.4,5]},fx:[['windlow',0],['crickets',1.4]]});
L('PIM',"Three hundred and ninety-nine. Say sorry.",{c:'mcu:PIM',lk:{PIM:[-.5,1.2,5]},a:{PIM:'hold'},f:{PIM:'sad'},g:.2,d:.5});
scene('bank',{MOSS:MB({mood:'calm'}),PIM:at(3.5,.7,.25,{mood:'sad'}),DAWN:at(5.3,.5,-.4,{mood:'soft'})},{tod:'gold',seat:1,rg:1,sun:.91,pl:399,age:3,cr:'sleep8',bk:3,wr:1});
L('PIM',"Dawn. I'm so sorry. It's nearly dark.",{mu:'low9',c:[[4.2,2.4,8.6,4.3,1.6,.3,34],[4.3,2.3,7.8,4.4,1.6,.3,34]],to:'DAWN',lk:{DAWN:'PIM'},f:{PIM:'sad'},g:.4,d:.2});
L('PIM',"You only had one day. And I've wasted it.",{c:'cu:PIM',to:'DAWN',f:{PIM:'sad'},tear:'PIM',g:.2,d:.5});
L('DAWND',"Wasted it?",{c:'cu:DAWN',to:'PIM',f:{DAWN:'neutral'},g:.3,d:.3});
L('DAWND',"I was born at five this morning. By lunchtime I'd seen a cake go to sea.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'happy'},g:.2});
L('DAWND',"I've seen a hippo fly. I very nearly married you to a penguin. I met a WHALE, Pim.",{c:'cu:DAWN',lk:{DAWN:[4.6,2,8]},f:{DAWN:'joy'},g:.15,d:.2});
L('PIM',"But you never saw a wedding.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'sad'},g:.2});
L('DAWND',"How many have you had, dear?",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'soft'},g:.2});
L('PIM',"Eleven.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'neutral'},g:.25});
L('DAWND',"And how many have you seen?",{c:'cu:DAWN',to:'PIM',f:{DAWN:'soft'},g:.25,d:.2});
B(1.7,{c:'cu:PIM',lk:{PIM:[3.8,.9,4]},f:{PIM:'sad'}});
L('DAWND',"You've had eleven, and missed every one. I've had one day, and I haven't missed a minute.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'soft'},g:.2,d:.4});
L('PIM',"How? What was your plan?",{c:'cu:PIM',to:'DAWN',f:{PIM:'worry'},g:.2});
L('DAWND',"I didn't have time for a plan, dear. So I looked.",{c:'cu:DAWN',to:'PIM',f:{DAWN:'happy'},g:.4,d:.9});

// ===== 12. PLAN FOUR HUNDRED
L('PIM',"There's one left.",{n4:1,c:'mcu:PIM',a:{PIM:'read9'},lk:{PIM:[3.4,1.4,3.4]},f:{PIM:'neutral'},g:.5,d:.2});
B(1.0,{n4:1,c:'mcu:PIM',a:{PIM:'read9'},lk:{PIM:[3.4,1.2,3.4]},fx:[['paperloud8',0]]});
B(2.8,{page:400,pl:0,mu:'stop',c:[0,3,10,0,2,0,36],fx:[['tink',.5]]});
L('PIM',"It just says, sit down.",{pl:400,c:'mcu:PIM',to:'MOSS',f:{PIM:'neutral'},g:.2,d:.3});
B(1.6,{pl:400,c:[[.2,2.2,8.6,.2,1.45,0,32],[.4,2.1,7.8,.4,1.4,0,32]],a:{MOSS:'pat9'},lk:{MOSS:'PIM',PIM:'MOSS',DAWN:'MOSS'},fx:[['towel',.4],['towel',.9]]});
L('PIM',"You said somebody was sitting there.",{pl:400,c:'cu:PIM',to:'MOSS',f:{PIM:'worry'},g:.15});
L('MOSS',"You.",{pl:400,mu:'sit9',c:'cu:MOSS',to:'PIM',f:{MOSS:'happy'},g:.6,d:.9});
scene('bank',{MOSS:MB(),PIM:at(1.3,-.1,-.05,{mode:'sit',y:.62,mood:'worry'}),DAWN:at(3.7,.3,-.35,{mood:'soft'})},{tod:'gold',seat:1,rg:1,sun:.93,pl:400,age:3,cr:'stand',wk:'PIM',wr:1});
B(1.6,{c:BK,lk:{PIM:[1,2,9],MOSS:'PIM',DAWN:'PIM'},fx:[['creak',.2],['sigh',.7]]});
L('PIM',"Everybody? This is Plan Four Hundred. It's the last one. Sit down.",{c:'mcu:PIM',a:{PIM:'radio9'},lk:{PIM:[1,1.8,8]},f:{PIM:'soft'},g:.2,fx:[['radio',.1]]});
scene('air',{PRIM:at(0,0,.1,{mood:'worry'})},{tod:'gold',pl:400,sun:.94,bellA:1});
L('PRIM',"But Ned's all on his own!",{c:'mcu:PRIM',lk:{PRIM:[.5,1.6,8]},f:{PRIM:'worry'},g:.1});
L('PIMR',"I know. Sit down, Primrose.",{off:1,c:'cu:PRIM',lk:{PRIM:[.5,1.6,8]},f:{PRIM:'neutral'},g:.15,d:.2});
scene('mid',{NED:boat({mood:'worry'})},{tod:'gold',sw:[0,0],far:1,pl:400,sun:.94});
L('NED',"But she's all alone up there!",{c:'mcu:NED',lk:{NED:[1,4,6]},f:{NED:'worry'},g:.05});
L('PIMR',"Ned. Just sit.",{off:1,c:'cu:NED',lk:{NED:[.5,1.7,8]},f:{NED:'neutral'},g:.15,d:.15});
B(1.3,{p:{NED:boat({mode:'sit',y:.35,mood:'soft'})},c:'ms:NED',lk:{NED:[.5,1.7,8]},fx:[['creak',.1]]});
B(1.3,{set:'air',reset:{PRIM:at(0,0,.1,{y:-.35,mood:'soft'})},sc0:{tod:'gold',pl:400,sun:.95,bellA:1},c:[[1.4,1.8,12.0,.2,2.0,0,38],[1.3,1.8,11.7,.2,2.0,0,38]],lk:{PRIM:[.5,1.6,8]},fx:[['wind',0]]});
B(1.5,{set:'under',reset:{JUNE:at(-1.0,.4,.2,{mode:'sit',y:0,mood:'tired'}),THISTLE:at(1.0,.4,-.2,{mode:'sit',y:0,mood:'tired'})},sc0:{pl:400,sun:.95,band:2},c:[[0,2.3,9.0,0,1.4,0,36],[0,2.3,8.6,0,1.4,0,36]],lk:{JUNE:'THISTLE',THISTLE:'JUNE'},fx:[['thud',.1]]});
scene('bank',{MOSS:MB(),PIM:at(1.3,-.1,-.05,{mode:'sit',y:.62,mood:'worry'}),DAWN:at(3.7,.3,-.35,{mood:'soft'}),BERT:at(-8.5,3.4,.25,{y:-.5,mode:'sit',mood:'tired',act0:'float9'})},{tod:'gold',seat:1,rg:1,sun:.95,pl:400,age:3,cr:'sleep8',ring:1,wr:1});
B(2.4,{mu:'stop',c:BKw,lk:{MOSS:[-1,1.6,9],PIM:[1,1.2,9],DAWN:[3,1.6,9]},fx:[['stream',0],['crickets',.5]]});
L('PIM',"How long do we sit?",{c:'mcu:PIM',to:'MOSS',f:{PIM:'worry'},g:.3});
L('MOSS',"Till it comes round.",{c:'mcu:MOSS',to:'PIM',g:.45,d:.2});
L('PIM',"Till WHAT comes round?",{c:'cu:PIM',to:'MOSS',f:{PIM:'suspicious'},g:.1,d:.2});
L('BERTS',"Is it started?",{mu:'come9',p:{BERT:at(-4.4,3.4,.25,{y:-.5,mode:'sit',mood:'tired',act0:'float9'})},m:{BERT:{x:-.4,z:3.4,keep:1,slide:1,lin:1}},c:BKw,lk:{MOSS:'BERT',PIM:'BERT',DAWN:'BERT',BERT:[0,1.4,8]},g:.8});
L('MOSS',"Yes.",{m:{BERT:{x:1.4,z:3.4,keep:1,slide:1,lin:1}},c:'cu:MOSS',lk:{MOSS:[-.6,1.4,7]},f:{MOSS:'happy'},g:.5,d:.4});

// ===== 13. IT GOES ROUND
B(3.0,{p:{BERT:null},ckB:[-6.4,4.0,2.0],swB:[-13,3.9,2.4],on:['NED'],c:BKw,lk:{MOSS:[-3,1.6,5],PIM:[-5,1.6,5],DAWN:[-5,1.6,5]},f:{PIM:'shock',DAWN:'happy'},fx:[['stream',0]],pp:1});
L('PIM',"That's the cake.",{c:'mcu:PIM',lk:{PIM:[-2,1.4,6]},f:{PIM:'shock'},g:.1});
B(2.6,{p:{NED:at(0,0,.25,{mode:'sit',mood:'soft'})},swB:[-6.6,3.7,2.0],on:['NED'],ckB:[4.5,4.2,1.4],balB:2,c:[[0,3.4,15.2,0,2.6,0,40],[0,3.4,14.8,0,2.8,0,40]],lk:{MOSS:'NED',PIM:'NED',DAWN:[1,6,2],NED:[1,1.6,9]},f:{PIM:'shock'},fx:[['stream',0],['bong9',1.3]]});
L('PIM',"It goes ROUND. The whole lake goes ROUND! It's been bringing them BACK! All DAY!",{p:{NED:null},c:'cu:PIM',lk:{PIM:[.6,2.2,8]},f:{PIM:'shock'},g:.1});
L('MOSS',"I did say.",{c:'mcu:MOSS',to:'PIM',f:{MOSS:'soft'},g:.45,d:.3});
B(1.4,{c:'two:MOSS,PIM',a:{PIM:'rise9',MOSS:'pat9'},lk:{PIM:[0,2,8],MOSS:'PIM'},f:{PIM:'worry'},fx:[['creak',.1]]});
scene('lake',{NED:at(0,-6,.1,{mode:'sit',mood:'soft'})},{tod:'gold',cr:'stand',bell:0,pl:400,sun:.96,sw:[[-7,-8],[-.2,-4.6]],on:['NED'],ck:[5.8,-7],whl:[9.5,-16,0]});
B(2.8,{mu:'come9b',cr:'aww8',c:[[0,3.0,12.4,-.4,1.8,-3,38],[0,2.8,11.2,0,1.8,-3,38]],lk:{NED:[0,1.8,8]},f:{NED:'shock'},fx:[['stream',0]]});
B(1.9,{sw:[-.2,-4.6],on:[],p:{NED:at(-.1,-1.0,.05,{mood:'soft'})},cr:'aww8',c:'ms:NED',lk:{NED:[0,1.9,8]},f:{NED:'shock'},fx:[['knock1',.05],['tink',.7]]});
B(3.0,{sw:[-.2,-4.6],on:[],cr:'lookup',land:1,p:{PRIM:at(3.6,3.0,-.3,{y:5.4,mood:'soft'})},m:{PRIM:{x:3.6,z:3.0,y:.3,keep:1,slide:1,d:2.3}},c:[[-.4,4.6,16.5,.8,3.4,0,42],[-.2,3.4,14.6,1.0,2.6,0,42]],lk:{NED:'PRIM',PRIM:'NED'},f:{NED:'joy'},fx:[['bong9',.9],['wind',0],['thud',2.3]]});
scene('lake',{NED:at(-.1,-1.0,.15,{mood:'soft'}),PRIM:at(2.6,1.3,-.6,{mood:'joy'}),GWEN:at(6.0,2.6,-.5,{mood:'proud'})},{tod:'gold',cr:'gasp',bell:0,pl:400,sun:.97,sw:[-.2,-4.6],ck:[5.8,-7],landed:1,cann:1});
L('GWEN',"The bride's arrived.",{c:'mcu:GWEN',to:'PRIM',g:.2,d:.1,fz:.985});
B(1.3,{mu:'stop',c:[[5.6,2.0,8.4,5.6,1.0,1,32],[5.8,1.8,7.6,5.8,1.0,1,32]],p:{GWEN:null},fuse:[.94,1.0],fx:[['fuse9',0]]});
B(2.6,{boom:1,mu:'stop',cr:'cheer',petal:1,p:{GWEN:at(4.3,2.8,-.4,{mood:'joy'})},c:[[0,3.4,14.0,0,2.6,-1,42],[0,3.8,14.4,0,3.0,-1,42]],lk:{NED:'PRIM',PRIM:'NED',GWEN:[1,6,3]},sh:u=>u<.5?.05*(1-u*2):0,fx:[['boom',.05],['cheer',.9]]});
B(1.5,{petal:2,cr:'stand',quake:1,holeR:1,c:[[0,2.4,9.6,0,1.0,1.6,36],[0,2.3,9.0,0,.9,1.6,36]],lk:{PRIM:[0,.2,2],NED:[0,.2,2],GWEN:[0,.2,2]},f:{PRIM:'shock',NED:'shock'},sh:.02,fx:[['rumble',0],['muff9',0]]});
L('TILDA',"Is this it?",{petal:2,p:{TILDA:at(-1.6,2.6,.2,{y:-1.6,mood:'worry'}),PRIM:null,GWEN:null,NED:at(.6,-1.0,.0)},hole:[-1.6,2.6],m:{TILDA:{x:-1.6,z:2.6,y:-.55,keep:1,slide:1,d:.3}},c:'mcu:TILDA',lk:{TILDA:[-1.2,1.8,8]},g:.4,d:.15,fx:[['pop',.1]]});
L('PIM',"YES! YES, TILDA! THAT'S IT!",{set:'bank',reset:{MOSS:MB(),PIM:at(1.3,-.1,-.05,{mode:'sit',y:.62,mood:'joy'}),DAWN:at(3.7,.3,-.35,{mood:'joy'})},sc0:{tod:'gold',seat:1,rg:1,sun:.97,pl:400,age:3,cr:'cheer',petal:1},c:'mcu:PIM',lk:{PIM:[.4,2,8]},a:{PIM:'cheer'},f:{PIM:'joy'},g:.05,d:.1});
scene('lake',{NED:at(-1.0,-.4,.45,{mood:'soft'}),PRIM:at(1.25,-.3,-.5,{mood:'joy'}),JUNE:at(-5.0,1.6,.6,{mood:'joy',act0:'drum9'}),THISTLE:at(-6.6,2.1,.7,{mood:'joy',act0:'horn9'}),TILDA:at(-3.5,2.4,.6,{mood:'proud',act0:'clap'}),GWEN:at(5.0,2.4,-.6,{mood:'joy',act0:'clap'}),ODO:at(4.2,.6,-.5,{mood:'proud'})},{tod:'gold',cr:'cheer',bell:0,pl:400,sun:.97,sw:[-.2,-4.8],ck:[4.0,-4.8],landed:1,band:1,petal:2,whl:[-6.6,-12,.2],spout:1,cannS:1});
B(3.8,{mu:'wed9',hq0:1,c:[[0,5.0,18,0,3.0,-2,42],[0,3.7,13.2,0,2.5,-2,40]],lk:{NED:'PRIM',PRIM:'NED',ODO:[2,2,9],GWEN:'PRIM',TILDA:'PRIM'},fx:[['cheerbed',0]]});
B(3.0,{same:1,hq0:1,c:[[0,3.7,13.2,0,2.5,-2,40],[0,3.7,13.0,0,2.5,-2,40]],lk:{NED:'PRIM',PRIM:'NED',ODO:[2,2,9],GWEN:'PRIM',TILDA:'PRIM'},fx:[['tink',.4]]});
scene('bank',{MOSS:MB({mood:'happy'}),PIM:at(1.3,-.1,-.05,{mode:'sit',y:.62,mood:'shock'}),DAWN:at(3.7,.3,-.35,{mood:'happy'})},{tod:'gold',seat:1,rg:1,sun:.97,pl:400,age:3,cr:'cheer',petal:2});
L('PIM',"The swan. The arch. The music. The petals. What number IS this?",{c:'mcu:PIM',lk:{PIM:[.8,2,8]},f:{PIM:'shock'},g:.15,d:.2});
L('MOSS',"One.",{pl:1,c:'cu:MOSS',to:'PIM',f:{MOSS:'happy'},g:.6,d:1.0,fx:[['ding',1.0]]});

// ===== 14. SO THAT'S WHAT IT LOOKS LIKE
const WD=(o={})=>({NED:at(-2.0,-.75,.7,{mood:'soft'}),PRIM:at(2.35,-.85,-.7,{mood:'soft'}),DAWN:at(0,-.45,0,{mood:'soft',y:.35}),...o}),WO={tod:'gold',cr:'aww8',bell:0,pl:1,sun:.98,sw:[-2.6,-5.6],ck:[4.0,-5.4],landed:2,petal:3,age:3,whl:[6.6,-13,-.2]};
scene('lake',WD(),WO);
L('DAWND',"Dearly beloved. I've known you all my life.",{mu:'vow9',c:[[0,2.9,11.4,0,1.9,-1,34],[0,2.7,9.4,0,1.9,-1,34]],lk:{DAWN:[0,2,9],NED:'PRIM',PRIM:'NED'},g:.6,d:.5});
L('DAWND',"Ned. Do you?",{c:'mcu:DAWN',to:'NED',f:{DAWN:'soft'},g:.1});
L('NED',"I do. I did. I kept trying to.",{c:'mcu:NED',to:'PRIM',lk:{NED:'PRIM'},f:{NED:'soft'},g:.3,d:.2});
L('DAWND',"Primrose. Do you?",{c:'mcu:DAWN',to:'PRIM',f:{DAWN:'happy'},g:.1});
L('PRIM',"I DID! At half past TEN!",{c:'mcu:PRIM',to:'DAWN',f:{PRIM:'joy'},g:.08,d:.3});
L('GWEN',"Where are the RINGS? Who's got the RINGS?",{p:{GWEN:at(3.7,1.9,-.6,{mood:'shock'})},c:'mcu:GWEN',lk:{GWEN:[-1,2,8]},a:{GWEN:'panic'},g:.05});
B(2.6,{p:{GWEN:null,MOSS:at(-3.5,1.3,.85,{mood:'soft',act0:'bow9'})},rg:1,c:[[.9,2.6,9.4,-1.4,1.9,.3,34],[.7,2.6,8.4,-1.6,1.95,.4,34]],lk:{NED:'MOSS',PRIM:'MOSS',DAWN:'MOSS'},fx:[['tinyjingle',.8]]});
L('DAWND',"Then, by the power given to me at about a quarter to six this morning... you're married.",{p:{MOSS:null},c:'mcu:DAWN',lk:{DAWN:[0,2,9]},f:{DAWN:'happy'},g:.2,d:.35});
B(3.2,{kiss:1,mu:'wed9b',cr:'cheer',petal:2,bellS:1,p:{NED:at(-.62,.4,1.1,{mood:'joy',act0:'hug9',y:.35}),PRIM:at(.75,.35,-1.1,{mood:'joy',act0:'hug9b'})},c:[[0,2.7,10.4,0,2.0,-.6,36],[0,2.6,8.4,0,1.9,-.4,36]],lk:{NED:'PRIM',PRIM:'NED',DAWN:[0,2,8]},f:{DAWN:'joy'},fx:[['bong9',.3],['bong9',1.4],['cheer',.5]]});
scene('bank',{MOSS:MB({mood:'happy'}),PIM:at(1.3,-.1,-.05,{mode:'sit',y:.62,mood:'soft'})},{tod:'gold',seat:1,rg:0,sun:.985,pl:1,cr:'cheer',petal:3});
B(2.0,{c:'mcu:PIM',lk:{PIM:[.5,2,9]},f:{PIM:'soft'},tear:'PIM'});
L('PIM',"Oh. So THAT'S what it looks like.",{c:'cu:PIM',lk:{PIM:[.5,2,9]},f:{PIM:'joy'},tear:'PIM',g:.3,d:1.1});

// ===== 15. A WHOLE ONE
scene('lake',{NED:at(-.7,1.6,.9,{mood:'joy',act0:'dance9'}),PRIM:at(.9,1.6,-.9,{mood:'joy',act0:'dance9'}),GWEN:at(3.6,2.2,-.4,{mood:'joy',act0:'dance9'}),ODO:at(5.4,1.2,-.5,{mood:'joy',act0:'dance9'}),TILDA:at(-3.0,2.4,.4,{mood:'joy',act0:'dance9'}),JUNE:at(-5.2,1.4,.6,{mood:'joy',act0:'drum9'}),THISTLE:at(-6.8,1.8,.7,{mood:'joy',act0:'horn9'})},{tod:'dusk',cr:'wave8',bell:0,pl:0,sun:0,sw:[-2.6,-5.6],ck:[4.0,-5.4],lant:1,band:1,landed:2,whl:[6.8,-13,-.2]});
B(3.6,{mu:'dance9',hq0:1,c:[[-3,4.4,16,0,2.6,-2,40],[1,3.4,14,0,2.4,-2,40]]});
scene('bank',{PIM:at(1.3,-.1,.25,{mode:'sit',y:.62,mood:'soft'}),DAWN:at(3.35,-.05,-.3,{mode:'sit',y:.55,mood:'soft'}),MOSS:MB({mood:'sleep',act0:'nap'})},{tod:'dusk',seat:2,sun:0,pl:0,age:3,cr:'wave8',lant:1,ffl:1});
L('DAWND',"That was a good one.",{mu:'night9',c:[[1.8,2.3,9.4,1.8,1.6,0,34],[2.0,2.2,8.4,2.1,1.6,0,34]],lk:{DAWN:[2.6,1.8,8],PIM:'DAWN'},g:.7,d:.4});
L('PIM',"What do I do tomorrow? I've used them all up.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'worry'},g:.2});
L('DAWND',"You've got a day with nothing written on it?",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'neutral'},g:.3,d:.15});
L('PIM',"Yes.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'worry'},g:.2,d:.15});
L('DAWND',"Oh, you lucky thing.",{c:'cu:DAWN',to:'PIM',f:{DAWN:'happy'},g:.4,d:.9});
B(1.7,{c:'cu:DAWN',lk:{DAWN:[2.2,2.6,8]},f:{DAWN:'soft'}});
L('DAWND',"Well. That's me, then. Goodnight, Pim.",{c:'mcu:DAWN',to:'PIM',f:{DAWN:'soft'},g:.3,d:.6});
L('PIM',"Goodnight, Dawn.",{c:'cu:PIM',to:'DAWN',f:{PIM:'soft'},g:.3,d:.4});
L('DAWND',"It was a WHOLE one.",{p:{DAWN:at(4.4,.6,.35,{mood:'joy',y:.5})},m:{DAWN:{x:6.0,z:.4,y:3.0,ry:-.3,slide:1,w:1.1}},c:[[3.0,2.6,10.2,3.2,2.0,0,36],[3.4,3.0,10.6,3.8,2.7,0,36]],to:'PIM',g:.5,d:.9});
B(4.2,{fly:1,p:{DAWN:at(5.4,-1.5,2.6,{y:3.4,mood:'joy'})},m:{DAWN:{x:1.0,z:-26,y:15,slide:1}},c:[[1.6,2.6,11.6,1.8,2.6,0,38],[1.6,3.0,12.0,1.6,5.6,-4,40]],lk:{PIM:'DAWN'},fadeOut:.9,fx:[['aah8',.5]]});

// ===== 16. ANOTHER DAWN
scene('bank',{PIM:at(1.3,-.1,.05,{mode:'sit',y:.62,mood:'sleep',act0:'nap'}),MOSS:MB({mood:'sleep',act0:'nap'})},{tod:'morn',seat:1,sun:0,pl:0,cr:'none',mess:1,bkP:1});
B(3.0,{mu:'morn9',fadeIn:.9,c:[[0,3.4,15,0,1.9,0,36],[0,2.6,11.8,0,1.7,0,36]],fx:[['birds',.4],['snore',1.4]]});
L('DAWNE',"Excuse me! Is this where the cake went to SEA?",{p:{DAWN:at(5.4,1.2,-1.0,{y:.8,mood:'joy',sz:.62})},m:{DAWN:{x:3.6,z:.9,y:.8,ry:-.5,slide:1,d:.8}},age:4,c:[[1.6,2.3,9.2,1.9,1.6,0,34],[1.8,2.2,8.6,2.1,1.6,0,34]],to:'PIM',lk:{PIM:null},g:.6});
scene('bank',{PIM:at(1.3,-.1,.35,{mode:'sit',y:.62,mood:'shock'}),MOSS:MB({mood:'soft'}),DAWN:at(3.5,.8,-.45,{y:.75,mood:'joy',sz:.62})},{tod:'morn',seat:1,sun:0,pl:0,cr:'none',age:4,mess:1,bkP:1,ring:1});
L('PIM',"Dawn?",{mu:'stop',c:'cu:PIM',to:'DAWN',f:{PIM:'shock'},g:.4,d:.3});
L('DAWNE',"YES! How did you know?",{c:'mcu:DAWN',dy:-.86,z:.66,to:'PIM',f:{DAWN:'joy'},g:.1});
L('PIM',"There was... another Dawn.",{c:'mcu:PIM',to:'DAWN',f:{PIM:'soft'},g:.35,d:.2});
L('DAWNE',"There's ALWAYS another Dawn!",{mu:'dawn9',c:'cu:DAWN',dy:-.86,z:.66,to:'PIM',f:{DAWN:'joy'},g:.15,d:.7});
L('DAWNE',"Great-grandma told us everything! The whale! The cannon! She said she knew the raccoon who planned the whole thing!",{c:'mcu:DAWN',dy:-.86,z:.66,to:'PIM',f:{DAWN:'joy'},g:.1});
L('PIM',"She said that?",{c:'cu:PIM',to:'DAWN',f:{PIM:'worry'},g:.15,d:.1});
L('DAWNE',"She said it went PERFECTLY.",{c:'cu:DAWN',dy:-.86,z:.66,to:'PIM',f:{DAWN:'happy'},g:.2,d:.5});
B(1.7,{c:'cu:PIM',lk:{PIM:'DAWN'},f:{PIM:'soft'},tear:'PIM'});
L('PIM',"So what are you doing today?",{c:'mcu:PIM',to:'DAWN',f:{PIM:'soft'},g:.1});
L('DAWNE',"I don't KNOW! I've got ALL DAY!",{c:'cu:DAWN',dy:-.86,z:.66,to:'PIM',f:{DAWN:'joy'},g:.15,d:.4});
B(2.0,{bkP:2,c:'mcu:PIM',a:{PIM:'hold'},lk:{PIM:[1.3,1.2,3]},f:{PIM:'neutral'},mu:'morn9b'});
B(1.7,{bkP:3,c:[[.4,2.4,11.0,.5,1.05,1,34],[.4,2.4,10.8,.6,.95,1,34]],a:{PIM:'toss9'},lk:{PIM:[1,.4,5],MOSS:[0,.4,5],DAWN:[1,.4,5]},f:{PIM:'happy'},fx:[['whoosh',.3],['plop',.95]]});
L('PIM',"Me too.",{bkP:4,c:'cu:PIM',lk:{PIM:'DAWN'},f:{PIM:'joy'},g:.3,d:.6});
B(2.5,{bkP:5,p:{BERT:at(-5.2,3.6,.25,{y:-.5,mode:'sit',mood:'tired',act0:'float9'})},ring:1,m:{BERT:{x:-1.6,z:3.6,keep:1,slide:1,lin:1}},c:BKw,lk:{MOSS:'BERT',PIM:[-1,1.6,8],DAWN:'BERT'},f:{PIM:'joy'},fx:[['stream',0]]});
L('BERTS',"Is it over?",{bkP:6,p:{BERT:at(-1.6,3.6,.25,{y:-.5,mode:'sit',mood:'worry',act0:'float9'})},m:{BERT:{x:-.4,z:3.6,keep:1,slide:1,lin:1}},c:[[-.5,2.1,12.2,-.5,1.25,1.6,31],[-.3,2.1,11.8,-.3,1.25,1.6,31]],lk:{MOSS:'BERT',BERT:[-1,1.8,7]},g:.1});
L('MOSS',"Not yet.",{bkP:6,m:{BERT:{x:2,z:3.6,keep:1,slide:1,lin:1}},c:'cu:MOSS',lk:{MOSS:[-.6,1.6,8]},f:{MOSS:'happy'},g:.5,d:1.1,fadeOut:.5});
B(6.0,{end:1,mu:'end9',c:[0,0,0,0,0,0]});
