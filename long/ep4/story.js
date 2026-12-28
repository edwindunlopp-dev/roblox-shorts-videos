// EPISODE 4 - "They Sent the Wrong Capybara to Space". A space rescue by radio, led by newcomer Commander Rusk (the RIGHT capybara, left on the ground).
// Shape: two rooms 200,000 miles apart, one clock. Secret: Rusk was not late, he was hiding; in 10,006 tries he always lets go at second 52.
// Voices: MOSSR/RUSKR/KIPR/MARGOTR/PATIENCER = the same character heard over the radio. PATIENCE = the ship's computer (a face on a panel). SIM = the basement simulator.
// Extra flags: ht = hour label, map:[a,b] = progress on the wall map (0 earth .. 1 moon .. 2 home), scr = live Moss on the wall screen, kl = Kip's light, pf = Patience's face, stick, red, dark, tm:[a,b] = burn counter, shake.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const kip=(o={})=>at(-4.5,-.3,.12,{y:.95,mood:'happy',...o}),mar=(o={})=>at(-1.35,-.1,.05,{y:.25,mood:'proud',...o}),gwen=(o={})=>at(4.55,-.3,-.12,{y:.3,mood:'neutral',...o}),rusk=(o={})=>at(1.65,.1,-.08,{mood:'firm',...o});
const crew=(o={})=>({KIP:kip(o),MARGOT:mar(o),GWEN:gwen(),DUCK:at(-3.1,-3.3,.1,{y:.5,mood:'happy',...o}),SHEEP:at(3.0,-3.3,-.1,{y:.5,mood:'happy',...o})});
const seat=(o={})=>at(0,0,0,{mode:'sit',y:1.0,mood:'calm',...o});
const WIDE=[[-.6,4.0,15,0,2.9,-1,36],[.2,3.8,13.8,0,2.9,-1,36]],SCR=[.2,3.1,7];// SCR = where people look when they look at Moss (monitor in front of them)
const LK={KIP:SCR,MARGOT:SCR,GWEN:SCR,DUCK:SCR,SHEEP:SCR,RUSK:SCR};
const CAP=[[-.3,3.5,8.2,0,2.9,-.4,36],[0,3.4,7.4,0,2.9,-.4,36]];

// ===== 1. THE MIRROR
scene('lock',{RUSK:at(-1.5,.2,.1,{mood:'proud',act0:'pages'})},{pages:1,foam:1});
L('RUSK',"People of the world.",{mu:'hero',fadeIn:.4,g:1.0,d:.5,c:[[.2,3.1,9.8,.3,2.9,-1,36],[-.1,3.1,8.4,.1,2.9,-1,36]],lk:{RUSK:[-.6,3.0,9]}});
L('RUSK',"Today, I leave you. Not because I want to. Because somebody must.",{c:'mcu:RUSK',an:.02,lk:{RUSK:[-1.3,2.9,9]},d:.4});
L('KIPR',"Ten. Nine. Eight.",{c:[[.4,3.1,8.8,.4,2.9,-1,36],[.3,3.1,8.4,.4,2.9,-1,36]],lk:{RUSK:[4,5.4,-2]},f:{RUSK:'suspicious'},g:.1,d:.1});
L('RUSK',"Quiet, please. I'm rehearsing.",{c:'mcu:RUSK',an:.02,lk:{RUSK:[4,5.4,2]},f:{RUSK:'firm'}});
L('KIPR',"Seven. Six. Five.",{c:'cu:RUSK',an:.05,f:{RUSK:'proud'},lk:{RUSK:[-1.3,1.6,6]},g:.05,d:.05});
L('RUSK',"When I look down at our little world, I will find the perfect words. I have already written them. They begin on page nine.",{c:[[.6,3.1,8.2,.6,2.8,-1,36],[.5,3.1,7.6,.5,2.8,-1,36]],lk:{RUSK:[-1.0,1.6,6]},rk:.1,d:0,fx:[['rumble',2.6],['rumble',4.6]]});
L('RUSK',"Page nine. Hold still, page nine.",{c:'mcu:RUSK',an:.02,sh:.03,rk:.2,f:{RUSK:'worry'},lk:{RUSK:[-1.0,1.4,6]},g:.1,fx:[['rocket',0]]});
B(3.8,{mu:'stop',lift:1,sh:.05,c:[.5,3.1,8.4,.6,3.0,-1,38],f:{RUSK:'worry'},lk:{RUSK:[-1.0,1.4,6]},fx:[['rocket',0]]});
B(1.7,{lift:2,sh:.015,c:'cu:RUSK',an:0,f:{RUSK:'shock'},lk:{RUSK:[-1.3,2.9,9]},fx:[['tick',.5],['tick',1.1]]});
L('RUSK',"That's my rocket.",{lift:2,c:[[.5,3.1,8.2,.6,3.0,-1,36],[.6,3.2,7.6,.8,3.1,-1,36]],p:{RUSK:at(-1.5,.2,2.5,{act0:'pagesdown'})},f:{RUSK:'shock'},to:null,lk:{RUSK:[6,6,-12]},g:.7,d:.7});
L('KIPR',"Commander Rusk! You did it! How does it feel?",{lift:2,p:{RUSK:at(-1.5,.2,.1,{act0:'pagesdown'})},c:'cu:RUSK',an:0,f:{RUSK:'shock'},lk:{RUSK:[2,4,8]},g:.1});
L('RUSK',"I'm in the bathroom.",{lift:2,c:'cu:RUSK',an:0,f:{RUSK:'worry'},lk:{RUSK:[-1.3,2.9,9]},g:.6,d:.7});
B(3.0,{title:1,mu:'title4',c:[0,3,10,0,2.6,0,36],fx:[['thud',0]]});

// ===== 2. FIRST WORDS
scene('ctrl',{...crew({mood:'joy'})},{map:[0,.06],scr:0});
B(2.2,{mu:'control',ht:'HOUR 0',c:WIDE,a:{KIP:'cheer',MARGOT:'clap',DUCK:'cheer',SHEEP:'cheer',GWEN:'clap'},fx:[['cheer',0]]});
L('MARGOT',"A perfect launch! Commander, look out of your window. The whole world is waiting for your first words.",{c:'ms:MARGOT',an:.12,f:{MARGOT:'joy'},lk:LK});
scene('cap',{MOSS:seat({mood:'soft'})},{win:'earth'});
B(3.4,{mu:'zero',c:CAP,lk:{MOSS:[-3,3.4,-1]},fx:[['hum',0]]});
B(2.6,{c:[[-1.5,3.3,2.4,-3.2,3.3,-2.2,40],[-2.0,3.3,1.2,-3.4,3.3,-2.4,40]],fx:[['hum',0]]});
L('MOSS',"Round.",{c:'cu:MOSS',an:0,lk:{MOSS:[-2.2,3.2,6]},g:.7,d:.8,fx:[['hum',0]]});
scene('ctrl',{...crew({mood:'shock'})},{map:[.06,.06]});
B(1.9,{c:[[0,3.6,12.4,0,2.9,-1,36],[0,3.6,11.8,0,2.9,-1,36]],lk:LK,fx:[['radio',0],['tick',.9]]});
L('KIP',"Round. That's so simple.",{c:'mcu:KIP',f:{KIP:'sad'},a:{KIP:'clasp'},lk:LK,g:.2});
L('MARGOT',"His speech was forty-one pages. He cut it down.",{c:'mcu:MARGOT',f:{MARGOT:'proud'},to:'KIP',d:.3});
L('KIP',"Is it me, or does his face look bigger?",{c:'two:KIP,MARGOT',f:{KIP:'suspicious',MARGOT:'neutral'},to:'MARGOT'});
L('MARGOT',"Nobody looks good on the way up, Kip.",{c:'mcu:MARGOT',f:{MARGOT:'smug'},to:'KIP'});
L('RUSK',"Who is in my chair?",{mu:'stop',foam:1,p:{RUSK:at(6.6,2.6,-.6,{mood:'angry'})},m:{RUSK:{x:2.1,z:1.7,ry:-.5,run:1,d:1.0}},c:[[.8,3.4,11.8,.9,2.6,-1,36],[.9,3.3,10.8,1.0,2.6,-1,36]],lk:{KIP:'RUSK',MARGOT:'RUSK',GWEN:'RUSK',DUCK:'RUSK',SHEEP:'RUSK'},f:{KIP:'shock',MARGOT:'shock',GWEN:'neutral',DUCK:'shock',SHEEP:'shock'},g:.9,fx:[['door',0]]});
B(1.6,{foam:1,c:[0,3.6,12.2,.3,2.9,-1,36],lk:{...LK,RUSK:'MARGOT'},f:{RUSK:'angry'},fx:[['tick',.2],['tick',.9]]});
L('KIP',"Commander! You got back so fast!",{c:'mcu:KIP',f:{KIP:'joy'},to:'RUSK',g:.1,d:.4});
L('RUSK',"I never left!",{foam:1,c:'mcu:RUSK',an:-.2,a:{RUSK:'fists'},f:{RUSK:'angry'},to:'KIP'});
L('MARGOT',"Then who is that?",{c:'cu:MARGOT',f:{MARGOT:'scared'},lk:LK,g:.4,d:.2});
scene('cap',{MOSS:seat()},{win:'earth'});
L('MOSS',"Hello.",{c:CAP,lk:{MOSS:[0,3.2,9]},g:.6,d:.7,fx:[['hum',0]]});
scene('ctrl',{...crew({mood:'shock'}),RUSK:rusk({mood:'shock'})},{map:[.06,.08]});
L('GWEN',"Oh, that's the capybara.",{foam:1,c:'mcu:GWEN',f:{GWEN:'happy'},lk:LK});
L('MARGOT',"What capybara, Gwen?",{c:'mcu:MARGOT',f:{MARGOT:'worry'},to:'GWEN'});
L('GWEN',"The list said, one capybara. One capybara came. So I ticked it.",{foam:1,c:'ms:GWEN',f:{GWEN:'proud'},a:{GWEN:'hold'},clip:'GWEN',to:'MARGOT',d:.3});

// ===== 3. HOW IT HAPPENED
scene('gate',{GWEN:at(-.2,-1.0,-.35,{mood:'neutral',act0:'hold'}),MOSS:at(-7.6,.5,PI2(),{mood:'calm',act0:'carryT'})},{clip:'GWEN',tow:1});
B(3.2,{mu:'towelman',c:[[-1,4.6,15,-.4,3.2,-1,38],[-.6,4.0,13,-.3,2.8,-1,38]],m:{MOSS:{x:-3.0,z:.5,ry:.5,lin:1}},lk:{GWEN:'MOSS'},fx:[['steps2',0],['windlow',0]]});
L('GWEN',"Capybara?",{c:'mcu:GWEN',an:.18,to:'MOSS'});
L('MOSS',"Yes.",{c:'mcu:MOSS',an:.05,to:'GWEN',g:.5});
L('GWEN',"You're early. Take a seat, please.",{c:'mcu:GWEN',an:.18,a:{GWEN:'write'},to:'MOSS',lk:{GWEN:[-1.2,1.6,4]}});
L('MOSS',"Which seat?",{c:[[-.4,3.4,10.4,.2,2.7,-1,36],[-.2,3.4,9.8,.4,2.7,-1,36]],to:'GWEN',g:.4});
L('GWEN',"There is only one.",{c:'ms:GWEN',an:.2,a:{GWEN:'pointR'},to:'MOSS',d:.4});
scene('cap',{MOSS:seat({mood:'soft'})},{win:'day',g0:1,pf:'smile'});
L('MOSS',"Nice chair.",{c:CAP,lk:{MOSS:[0,2.4,9]},g:.9,d:.4,fx:[['creak',.1]]});
L('PATIENCE',"Hello. I am Patience, your computer. Are you sitting comfortably?",{c:[[.9,3.3,4.4,2.5,3.0,.2,36],[1.1,3.3,3.9,2.5,3.0,.2,36]],lk:{MOSS:[2.6,3,1]},d:.3});
L('MOSS',"Very.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[3,3.1,4]},g:.3,d:.3});
L('PATIENCE',"Then we will begin.",{c:[1.1,3.3,3.9,2.5,3.0,.2,36],g:.2,d:.1});
B(1.7,{shake:1,sh:.09,c:'cu:MOSS',an:0,lk:{MOSS:[0,3.2,9]},fx:[['rocket',0]]});

// ===== 4. KIP'S LIGHT
scene('ctrl',{...crew({mood:'worry'}),RUSK:rusk({mood:'worry'})},{map:[.08,.12]});
L('MARGOT',"We have sent the towel man to the moon.",{mu:'stop',c:[[-.4,3.7,12.6,0,2.9,-1,36],[0,3.6,12.0,0,2.9,-1,36]],lk:LK,g:.4,d:.5});
L('RUSK',"Turn it around!",{c:'mcu:RUSK',f:{RUSK:'angry'},a:{RUSK:'fists'},to:'MARGOT'});
L('MARGOT',"It can't turn around. It goes up, once around the moon, and home. The computer does everything. The pilot only has to sit.",{c:'ms:MARGOT',an:.1,a:{MARGOT:'orbit'},to:'RUSK',mu:'control'});
L('MOSSR',"Okay.",{scr:1,c:[[0,4.4,8.2,0,5.0,-5.8,36],[0,4.5,7.4,0,5.0,-5.8,36]],g:.2,d:.4,lk:{KIP:[0,5,-5],MARGOT:[0,5,-5],GWEN:[0,5,-5]},fx:[['radio',0]]});
L('RUSK',"Only has to sit? I trained for twenty-two years!",{c:'mcu:RUSK',f:{RUSK:'shock'},to:'MARGOT'});
L('GWEN',"To sit?",{c:'mcu:GWEN',f:{GWEN:'neutral'},to:'RUSK',g:.3,d:.3});
L('RUSK',"In case something goes wrong!",{c:'mcu:RUSK',f:{RUSK:'angry'},a:{RUSK:'fists'},to:'GWEN'});
L('MARGOT',"Commander. Nothing is going to go wrong.",{c:'mcu:MARGOT',f:{MARGOT:'proud'},to:'RUSK',g:.2,d:.5});
B(2.0,{kl:1,mu:'stop',c:[[-4.3,2.6,4.6,-4.3,1.85,1.2,32],[-4.3,2.5,4.0,-4.3,1.85,1.2,32]],fx:[['boop',.3],['boop',1.3]]});
L('KIP',"Um. My light is on.",{kl:1,c:'mcu:KIP',dy:-.05,f:{KIP:'scared'},to:'MARGOT',g:.2,d:.4,fx:[['boop',.6]]});
L('MARGOT',"You have a light?",{kl:1,c:'mcu:MARGOT',f:{MARGOT:'shock'},to:'KIP'});
L('KIP',"I've sat next to it for nine years. It has never been on. I thought it was decorative.",{kl:1,c:'ms:KIP',f:{KIP:'worry'},a:{KIP:'fret'},to:'MARGOT'});
L('MARGOT',"What does it mean?",{kl:1,c:'mcu:MARGOT',f:{MARGOT:'scared'},to:'KIP'});
L('KIP',"When people ask me that, I say, it's complicated.",{kl:1,c:'cu:KIP',f:{KIP:'scared'},lk:{KIP:[-3,3,8]},g:.4,d:.4});
L('RUSK',"Page three hundred and six.",{kl:1,mu:'worry',c:[[1.5,3.0,6.6,1.6,2.9,0,30],[1.6,3.0,5.2,1.65,2.95,0,30]],f:{RUSK:'worry'},lk:{RUSK:[-.6,2.4,6]},g:.7,d:.3});
L('RUSK',"It means the ship is too heavy. She was built around me. My height. My weight. To the gram.",{kl:1,c:'mcu:RUSK',f:{RUSK:'worry'},to:'MARGOT'});
L('MARGOT',"Sir? How much do you weigh?",{kl:1,c:'mcu:MARGOT',f:{MARGOT:'worry'},lk:LK});
scene('cap',{MOSS:seat()},{win:'earth',pf:'smile'});
L('MOSS',"Right now? Nothing.",{c:CAP,lk:{MOSS:[0,3.2,9]},g:.7,d:.6,fx:[['hum',0]]});
scene('ctrl',{...crew({mood:'worry'}),RUSK:rusk({mood:'worry'})},{map:[.12,.12],kl:1});
L('RUSK',"He's four kilos over. Plus forty towels.",{c:'mcu:RUSK',f:{RUSK:'firm'},lk:LK});
L('GWEN',"Thirty-nine. I kept one.",{c:'ms:GWEN',a:{GWEN:'hold'},f:{GWEN:'soft'},to:'RUSK',towG:1,g:.3,d:.4});
L('RUSK',"Down here, four kilos is nothing. Out there, it grows. He'll go around the moon, and on the way home, he will miss us.",{miss:1,c:[[1.3,4.4,5.4,.4,5.2,-5.8,40],[1.0,4.5,4.4,.3,5.2,-5.8,40]],lk:{RUSK:[0,5,-5]},g:.2});
L('KIP',"Miss us by how much?",{c:'mcu:KIP',f:{KIP:'scared'},to:'RUSK'});
L('RUSK',"By everything.",{c:'cu:RUSK',f:{RUSK:'worry'},to:'KIP',g:.5,d:.8});
L('MARGOT',"Can it be fixed?",{c:'mcu:MARGOT',f:{MARGOT:'worry'},to:'RUSK'});
L('RUSK',"Behind the moon. One long push. By hand. It's the hardest thing in the whole book.",{c:'mcu:RUSK',f:{RUSK:'worry'},to:'MARGOT',d:.2});
L('MARGOT',"And how is he looking?",{c:'mcu:MARGOT',f:{MARGOT:'worry'},to:'KIP',g:.2,d:.1});
B(2.8,{scr:1,nap:1,c:[[0,4.4,8.6,0,4.7,-5.8,38],[0,4.5,7.6,0,4.9,-5.8,38]],lk:{KIP:[0,5,-5],MARGOT:[0,5,-5],GWEN:[0,5,-5],RUSK:[0,5,-5],DUCK:[0,5,-5],SHEEP:[0,5,-5]},fx:[['snore',.2]]});

// ===== 5. FOUR HUNDRED BUTTONS
scene('space',{},{view:'out'});
B(3.6,{mu:'zero',ht:'HOUR 9',c:[[-5,2.4,12,1,1.6,0,38],[-3,2.0,11,.6,1.6,0,38]],lin:1,fx:[['deepspace',0]]});
scene('cap',{MOSS:seat({mood:'calm'})},{win:'far',pf:'smile'});
L('RUSKR',"This is Commander Rusk. You are sitting in my chair.",{c:'mcu:MOSS',an:.05,lk:{MOSS:[1.4,4.2,6]},g:.2,d:.1,fx:[['radio',0]]});
L('MOSS',"It's good.",{c:'mcu:MOSS',an:.05,f:{MOSS:'soft'},lk:{MOSS:[1.4,4.2,6]},g:.2});
L('RUSK',"I know it's good! I chose the fabric!",{set:'ctrl',reset:{...crew({mood:'worry'}),RUSK:rusk({mood:'angry'})},map:[.3,.3],kl:1,mic:1,c:'mcu:RUSK',a:{RUSK:'micr'},f:{RUSK:'angry'},lk:LK,d:.2});
L('RUSK',"There are four hundred and twelve buttons in front of you.",{map:[.3,.3],kl:1,mic:1,c:'mcu:RUSK',a:{RUSK:'micr'},f:{RUSK:'firm'},lk:LK});
scene('cap',{MOSS:seat({mood:'calm'})},{win:'far',pf:'smile'});
L('MOSS',"Yes.",{c:[[0,4.4,9.4,0,2.9,-.6,40],[0,4.2,8.8,0,2.9,-.6,40]],lk:{MOSS:[0,2.2,5]},g:.3,d:.2,fx:[['hum',0]]});
L('RUSKR',"Do not touch any of them.",{c:'mcu:MOSS',an:0,lk:{MOSS:[0,2.6,8]},g:.1,d:.2});
L('MOSS',"Easy.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,3.0,9]},g:.3,d:.4});
L('RUSKR',"Patience, give him the stick.",{pf:'smile',c:[[.6,3.3,5.4,2.0,3.0,0,38],[.8,3.3,5.0,2.1,3.0,0,38]],g:.1,d:.1,fx:[['radio',0]]});
L('PATIENCE',"I would be happy to help you with that. Please say your full name.",{c:[1.1,3.3,3.9,2.5,3.0,.2,36]});
L('RUSKR',"Commander Augustus Rusk.",{c:'mcu:MOSS',an:.1,lk:{MOSS:[3,3.1,2]},g:.1,d:.1});
L('PATIENCE',"I heard, commander a ghost is dust. Is that right?",{pf:'think',c:[1.1,3.3,3.9,2.5,3.0,.2,36]});
L('RUSK',"No!",{set:'ctrl',reset:{...crew({mood:'worry'}),RUSK:rusk({mood:'angry'})},map:[.3,.3],kl:1,mic:1,c:'cu:RUSK',a:{RUSK:'micr'},f:{RUSK:'angry'},lk:LK,g:.05,d:.1});
scene('cap',{MOSS:seat({mood:'calm'})},{win:'far',pf:'smile'});
L('PATIENCE',"You seem upset. Would you like some rain sounds?",{c:[1.1,3.3,3.9,2.5,3.0,.2,36],pf:'rain',g:.3,d:.1,fx:[['rain',1.2]]});
L('MOSS',"Yes, please.",{pf:'rain',c:'cu:MOSS',an:.1,f:{MOSS:'soft'},lk:{MOSS:[3,3.1,3]},g:.4,d:.5,fx:[['rain',0]]});
L('PATIENCE',"Oh. Nobody ever says please.",{pf:'shy',c:[[1.1,3.3,3.9,2.5,3.0,.2,36],[1.3,3.3,3.4,2.5,3.0,.2,36]],g:.5,d:.3});
L('PATIENCE',"The stick is yours, Moss.",{pf:'smile',stick:1,c:[[-.5,3.5,6.6,.4,2.5,0,36],[-.4,3.4,6.2,.4,2.5,0,36]],lk:{MOSS:[.6,1.8,3]},d:.6,fx:[['slidey',.4],['ding',1.3]]});

// ===== 6. LESSONS
scene('ctrl',{...crew({mood:'happy'}),RUSK:rusk({mood:'tired'})},{map:[.4,.4],kl:1});
L('KIP',"Commander, round is on the front page. In sixty countries. People are crying in the street.",{mu:'control',ht:'HOUR 19',c:[[-3.2,3.3,8.4,-3.4,2.7,0,34],[-3.0,3.3,7.6,-3.3,2.7,0,34]],news:1,a:{KIP:'hold'},f:{KIP:'joy'},to:'RUSK',g:.5});
L('RUSK',"Forty-one pages. With footnotes.",{c:'mcu:RUSK',f:{RUSK:'sad'},lk:{RUSK:[1.4,2.4,6]},g:.2,d:.3});
L('GWEN',"I got the mug.",{mug:1,c:'ms:GWEN',a:{GWEN:'hold'},f:{GWEN:'proud'},to:'RUSK',g:.2,d:.7});
scene('ctrl',{KIP:kip({mood:'neutral'}),MARGOT:at(-1.9,-.6,.2,{y:.25,mood:'neutral'}),GWEN:gwen(),RUSK:at(1.1,1.7,-.05,{mode:'sit',y:.62,mood:'firm',act0:'broom'})},{map:[.45,.5],kl:1,broom:1,scr:1});
B(2.4,{mu:'lesson',ht:'HOUR 20',c:[[1.8,3.4,11.5,.2,2.8,-1,38],[1.4,3.3,10.6,.2,2.8,-1,38]],lk:{MARGOT:'RUSK',KIP:'RUSK',GWEN:'RUSK',RUSK:[.4,2.6,9]}});
L('RUSK',"Small moves! Like you are petting a cat, and the cat does not like you.",{c:'mcu:RUSK',dy:-.1,lk:{RUSK:[.4,2.9,9]},f:{RUSK:'firm'}});
scene('cap',{MOSS:seat({mood:'calm',act0:'stick'})},{win:'far',pf:'smile',stick:2});
L('MOSS',"I know him.",{c:'mcu:MOSS',an:.05,lk:{MOSS:[.6,2.2,5]},g:.4,d:.3});
L('RUSKR',"Then, when I say so, you push, and you hold it. Sixty seconds. Perfectly still.",{c:[[-.5,3.5,6.6,.2,2.6,0,36],[-.3,3.4,6.0,.2,2.6,0,36]],lk:{MOSS:[.6,2.4,6]},g:.1,d:.2,fx:[['radio',0]]});
L('MOSS',"I'm good at still.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,3,9]},g:.6,d:.7});
scene('ctrl',{KIP:kip({mood:'happy'}),MARGOT:at(-1.9,-.6,.2,{y:.25,mood:'neutral'}),GWEN:gwen(),RUSK:at(1.1,1.7,-.05,{mode:'sit',y:.62,mood:'firm',act0:'broom'})},{map:[.5,.5],kl:1,broom:1});
L('KIP',"That's it? He just has to hold still?",{c:'mcu:KIP',to:'RUSK',f:{KIP:'happy'}});
L('RUSK',"It's harder than it sounds.",{mu:'stop',c:'mcu:RUSK',dy:-.1,f:{RUSK:'worry'},lk:{RUSK:[1.6,1.4,6]},g:.6,d:.3});
L('MARGOT',"But you've done it, Commander. In the simulator. Ten thousand times.",{c:'mcu:MARGOT',f:{MARGOT:'proud'},to:'RUSK'});
L('RUSK',"Ten thousand and six.",{c:'cu:RUSK',dy:-.1,f:{RUSK:'worry'},lk:{RUSK:[1.6,1.8,6]},g:.6,d:.5});
L('RUSK',"Excuse me.",{c:[[.6,3.2,10.4,1.2,2.4,0,34],[.8,3.2,10.0,1.6,2.4,0,34]],p:{RUSK:{mode:'stand',y:0,act0:null}},broom:2,m:{RUSK:{x:6.6,z:3.6,w:.9}},lk:{KIP:'RUSK',MARGOT:'RUSK',GWEN:'RUSK'},f:{RUSK:'sad'},g:.1,d:1.0});

scene('cap',{MOSS:seat({mood:'soft'})},{win:'far',pf:'smile',dim:1,stick:1});
L('PATIENCE',"Four hundred and twelve buttons, and you haven't pressed one. The commander pressed them all, every day. Twice.",{mu:'zero',ht:'HOUR 29',c:[[-1.4,3.7,9.0,.3,2.9,-.6,38],[-.8,3.5,8.0,.4,2.9,-.6,38]],lk:{MOSS:[2.6,3,1]},g:.8,fx:[['hum',0]]});
L('MOSS',"He worries.",{c:'cu:MOSS',an:.1,lk:{MOSS:[2.6,3.1,2]},g:.4,d:.3});
L('PATIENCE',"He used to ask me, every night, if I thought he was ready.",{pf:'think',c:[[1.1,3.3,3.9,2.5,3.0,.2,36],[1.2,3.3,3.5,2.5,3.0,.2,36]],g:.2,d:.2});
L('MOSS',"What did you say?",{pf:'think',c:'mcu:MOSS',an:.15,lk:{MOSS:[2.6,3.1,1]},g:.3,d:.2});
L('PATIENCE',"I said, I'm sorry. I didn't catch that.",{pf:'sad',c:[[1.2,3.3,3.5,2.5,3.0,.2,36],[1.3,3.3,3.2,2.5,3.0,.2,36]],g:.5,d:1.1});

// ===== 7. THE BASEMENT
scene('sim',{RUSK:seat({mood:'firm',act0:'stick'})},{});
B(3.6,{mu:'basement',ht:'HOUR 31',c:[[-3,4.4,12.6,0,2.8,-1,38],[-1.6,3.8,10.6,0,2.8,-1,38]],lk:{RUSK:[.4,2.4,7]},fx:[['fluoro',0]]});
L('SIM',"Attempt ten thousand and seven. Forty nine. Fifty. Fifty one.",{tm:[46,51.6],c:[[-.4,3.3,6.4,0,2.9,0,34],[-.2,3.3,4.8,0,3.0,0,34]],a:{RUSK:'sweatstick'},f:{RUSK:'scared'},lk:{RUSK:[.3,2.6,7]},g:.1,d:.1,sh:.012,fx:[['fluoro',0]]});
B(1.2,{bang:1,tm:[52,52],c:'cu:RUSK',an:0,a:{RUSK:'letgo'},f:{RUSK:'shock'},lk:{RUSK:[0,3,8]},sh:u=>.16*Math.max(0,1-u/.5),fx:[['bang',.05]]});
L('SIM',"You have missed the Earth. Better luck next time.",{fail:1,mu:'stop',c:[[1.4,3.3,8.4,.6,3.2,-1,38],[1.2,3.3,8.0,.5,3.2,-1,38]],p:{RUSK:{act0:'glum',mood:'sad'}},lk:{RUSK:[.4,1.2,5]},g:.4,d:.6,fx:[['buzz',0]]});
L('MOSSR',"What was that?",{fail:1,rad:1,c:[[2.0,2.6,5.2,2.7,1.95,.6,34],[2.2,2.5,4.6,2.7,1.95,.6,34]],g:.5,d:.3,fx:[['radio',0]]});
L('RUSK',"You should be asleep.",{fail:1,rad:1,c:'mcu:RUSK',an:.1,f:{RUSK:'worry'},lk:{RUSK:[2.7,2.2,2]}});
L('MOSSR',"I was. What was that?",{fail:1,rad:1,c:[2.2,2.5,4.6,2.7,1.95,.6,34],g:.3,d:.3});
L('RUSK',"A bang. At fifty-two seconds, the empty tank lets go. It's perfectly normal. I know it's coming.",{rad:1,mu:'secret',c:'mcu:RUSK',an:.1,f:{RUSK:'worry'},lk:{RUSK:[2.0,1.8,4]},g:.8,d:.7});
L('RUSK',"And every time, I let go.",{rad:1,c:'cu:RUSK',an:.05,f:{RUSK:'sad'},lk:{RUSK:[.8,1.6,5]},g:.3,d:.6});
scene('cap',{MOSS:seat({mood:'calm'})},{win:'far',pf:'sleep',dim:1,stick:1});
L('MOSS',"Every time?",{c:'mcu:MOSS',an:0,lk:{MOSS:[1.4,4,6]},g:.4,d:.4,fx:[['hum',0]]});
scene('sim',{RUSK:seat({mood:'sad',act0:'glum'})},{rad:1});
L('RUSK',"Ten thousand and seven times. I never told anybody. They put my face on a stamp.",{c:[[-1.2,3.4,8.0,-.2,2.9,-1,36],[-.9,3.3,7.4,-.2,2.9,-1,36]],lk:{RUSK:[-.6,1.6,5]},g:.4,d:.8});
L('RUSK',"This morning, I wasn't late. I was hiding.",{c:'cu:RUSK',an:0,f:{RUSK:'sad'},lk:{RUSK:[1.4,1.8,5]},g:.6,d:.7});
L('RUSK',"I heard the count. I heard every number. And I just read louder.",{c:'cu:RUSK',an:0,f:{RUSK:'worry'},lk:{RUSK:[-.6,1.6,5]},g:.3,d:.7});
L('RUSK',"And when I saw it go without me, I was happy. For one second. What kind of astronaut is happy about that?",{c:[[.5,3.2,5.8,.05,2.9,0,32],[.35,3.2,5.0,.05,2.95,0,32]],f:{RUSK:'sad'},lk:{RUSK:[1.8,2.4,5]},g:.4,d:.5,tear:'RUSK'});
scene('cap',{MOSS:seat({mood:'soft'})},{win:'far',pf:'sleep',dim:1,stick:1});
L('MOSS',"A scared one.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[1.4,3.6,7]},g:.8,d:1.0,fx:[['hum',0]]});
scene('sim',{RUSK:seat({mood:'sad',act0:'glum'})},{rad:1});
L('RUSK',"Aren't you scared?",{c:'mcu:RUSK',an:.1,f:{RUSK:'worry'},lk:{RUSK:[2.7,2.2,2]},g:.4});
L('MOSSR',"No.",{c:[2.2,2.5,4.6,2.7,1.95,.6,34],g:.6,d:.3,fx:[['radio',0]]});
L('RUSK',"How do you do that?",{c:'mcu:RUSK',an:.1,f:{RUSK:'sad'},lk:{RUSK:[2.7,2.2,2]},g:.2});
L('MOSSR',"I didn't read the book.",{c:[[2.2,2.5,4.6,2.7,1.95,.6,34],[2.3,2.5,4.2,2.7,1.95,.6,34]],g:.6,d:.8});
B(1.5,{c:'cu:RUSK',an:0,f:{RUSK:'soft'},a:{RUSK:'snort'},lk:{RUSK:[1.4,2.4,5]},fx:[['snort',.3]]});
L('MOSSR',"So. What do I do?",{c:[2.3,2.5,4.2,2.7,1.95,.6,34],g:.3,d:.3});
L('RUSK',"When it bangs? Nothing. You do absolutely nothing.",{c:'mcu:RUSK',an:.1,f:{RUSK:'soft'},lk:{RUSK:[2.7,2.2,2]},g:.3,d:.3});
scene('cap',{MOSS:seat({mood:'soft'})},{win:'far',pf:'sleep',dim:1,stick:1});
L('MOSS',"I can do nothing.",{c:'mcu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,3,9]},g:.5,d:.8,fx:[['hum',0]]});
scene('sim',{RUSK:seat({mood:'soft',act0:null}),GWEN:at(-5.2,-1.6,.5,{y:1.5,mood:'neutral'})},{rad:1,stairs:1});
L('GWEN',"Commander? When that radio has a red light on, everybody can hear you.",{mu:'stop',c:[[-3.4,3.9,6.2,-4.6,3.4,-1.4,38],[-3.6,3.9,5.6,-4.8,3.4,-1.4,38]],f:{GWEN:'neutral'},to:'RUSK',g:.4});
L('RUSK',"How long has it been red?",{c:'cu:RUSK',an:-.35,f:{RUSK:'shock'},lk:{RUSK:'GWEN'},g:.9,d:.2});
L('GWEN',"Always. It's the only color it has.",{c:'mcu:GWEN',an:-.1,f:{GWEN:'neutral'},to:'RUSK',g:.3,d:.8});

// ===== 8. EVERYBODY
scene('ctrl',{...crew({mood:'soft'}),RUSK:at(6.4,3.2,-1.0,{mood:'sad'})},{map:[.9,.9],kl:1});
B(3.4,{ht:'HOUR 66',c:[[-.4,3.8,13.8,.4,2.7,-1,36],[.2,3.6,12.6,.4,2.7,-1,36]],m:{RUSK:{x:1.65,z:.9,ry:-.35,lin:1,d:2.6}},lk:{KIP:'RUSK',MARGOT:'RUSK',GWEN:'RUSK',DUCK:'RUSK',SHEEP:'RUSK',RUSK:[0,1.4,4]},fx:[['slowsteps',0]]});
L('RUSK',"So now you know. I'm not the right capybara. I never was.",{c:'mcu:RUSK',an:-.35,f:{RUSK:'sad'},to:'MARGOT',g:.3,d:.9});
L('KIP',"I don't know what any of my buttons do.",{mu:'everybody',c:'mcu:KIP',f:{KIP:'worry'},to:'RUSK',g:.3,d:.4});
L('DUCK',"I just copy whatever Sheep does.",{c:'mcu:DUCK',f:{DUCK:'worry'},to:'RUSK',an:0,d:.2});
L('SHEEP',"I copy Duck!",{c:'mcu:SHEEP',f:{SHEEP:'shock'},to:'DUCK',an:0,g:.15,d:.4});
L('MARGOT',"I have stood on one leg for nineteen years. Everybody thinks it's confidence.",{c:[[-1.0,2.4,8.6,-1.3,1.95,0,32],[-1.1,2.5,7.4,-1.3,2.2,0,32]],f:{MARGOT:'soft'},to:'RUSK',lk:{MARGOT:[0,3,6]}});
L('RUSK',"What is it?",{c:'mcu:RUSK',an:-.35,f:{RUSK:'neutral'},to:'MARGOT',g:.3});
L('MARGOT',"If I put the other one down, I'm afraid I'll run.",{c:'cu:MARGOT',f:{MARGOT:'worry'},lk:{MARGOT:[-.6,2.8,6]},g:.4,d:.8});
L('GWEN',"I'm fine.",{c:'mcu:GWEN',f:{GWEN:'neutral'},to:null,lk:{GWEN:[3,3,8]},g:.4,d:.6});
L('MARGOT',"One of you knows every page of that book. The other one can sit through anything. I don't need the right capybara. I need both.",{c:'mcu:MARGOT',f:{MARGOT:'firm'},to:'RUSK',d:.5});
L('KIP',"Moon! Moon! We have moon!",{mu:'worry',c:'mcu:KIP',f:{KIP:'shock'},a:{KIP:'panic'},lk:LK,g:.1,fx:[['alarmlow',0]]});

// ===== 9. BEHIND THE MOON
scene('space',{},{view:'moon'});
B(3.8,{mu:'worry',ht:'HOUR 68',c:[[-4,2.2,13,2,1.8,-2,40],[-2.4,2.0,12,2,1.8,-2,40]],lin:1,fx:[['deepspace',0]]});
scene('cap',{MOSS:seat({mood:'soft'})},{win:'moon',pf:'smile',stick:1});
L('MOSS',"Also round.",{c:[[.9,3.4,6.6,-.8,3.0,-1,40],[.7,3.4,6.0,-.8,3.0,-1,40]],lk:{MOSS:[-3,3.4,-1]},g:.8,d:.4,fx:[['hum',0]]});
L('RUSKR',"Moss, listen. Behind the moon, there is no radio. For eleven minutes, nobody can hear you. That is where you push.",{c:'mcu:MOSS',an:0,lk:{MOSS:[1.4,4.2,6]},g:.1,d:.2,fx:[['radio',0]]});
L('PATIENCE',"The engine needs all of my power. So I have to switch off. I have never been off.",{pf:'sad',c:[[1.0,3.3,4.2,2.5,3.0,.2,36],[1.2,3.3,3.6,2.5,3.0,.2,36]],lk:{MOSS:[2.6,3,1]},g:.4,d:.4});
L('PATIENCE',"What is it like?",{pf:'sad',c:'mcu:MOSS',an:.15,lk:{MOSS:[2.6,3.1,1]},g:.1,d:.2});
L('MOSS',"Like a nap.",{pf:'sad',c:'cu:MOSS',an:.1,f:{MOSS:'soft'},lk:{MOSS:[2.6,3.1,2]},g:.5,d:.5});
L('PATIENCE',"What if nobody turns me back on?",{pf:'sad',c:[1.2,3.3,3.6,2.5,3.0,.2,36],g:.2,d:.3});
L('MOSS',"I will.",{pf:'sad',c:'cu:MOSS',an:.1,f:{MOSS:'soft'},lk:{MOSS:[2.6,3.1,2]},g:.4,d:.8});
L('PATIENCE',"Good night, Moss.",{pf:'smile',c:[[1.2,3.3,3.6,2.5,3.0,.2,36],[1.3,3.3,3.3,2.5,3.0,.2,36]],g:.2,d:.3});
B(2.2,{pf:'off',dark:1,mu:'stop',c:[[.7,3.4,7.0,.9,2.9,-.4,38],[.6,3.4,6.6,.9,2.9,-.4,38]],lk:{MOSS:[2.6,3.1,1]},fx:[['powerdown',.2]]});
scene('ctrl',{...crew({mood:'worry'}),RUSK:rusk({mood:'worry'})},{map:[.97,.99],kl:1});
L('KIP',"We're losing Patience!",{c:'mcu:KIP',f:{KIP:'scared'},a:{KIP:'panic'},to:'MARGOT'});
L('MARGOT',"I know, Kip. We all are.",{c:'mcu:MARGOT',f:{MARGOT:'worry'},lk:LK,g:.3,d:.3});
L('KIP',"Going behind in five. Four. Three.",{c:[[0,3.7,12.6,0,2.9,-1,36],[0,3.6,11.8,0,2.9,-1,36]],lk:LK,mu:'worry'});
L('RUSK',"Moss! Sit well.",{mic:1,c:'cu:RUSK',a:{RUSK:'micr'},f:{RUSK:'worry'},lk:LK,g:.05,d:.1});
scene('cap',{MOSS:seat({mood:'calm',act0:'stick'})},{win:'moon',pf:'off',dark:1,stick:2});
L('MOSS',"Always.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,3.1,9]},g:.3,d:.1});
B(2.4,{mu:'stop',set:'ctrl',reset:{...crew({mood:'scared'}),RUSK:rusk({mood:'worry'})},map:[1,1],kl:1,dead:1,c:[[0,3.7,11.8,0,2.9,-1,36],[0,3.7,11.4,0,2.9,-1,36]],lk:LK,fx:[['static',0]]});
B(2.6,{map:[1,1],kl:1,dead:1,c:[0,3.7,11.4,0,2.9,-1,36],lk:LK,fx:[['tick',.4],['tick',1.4],['tick',2.4]]});
L('MARGOT',"Commander? Where are you going?",{map:[1,1],kl:1,dead:1,c:[[.4,3.5,11.4,1.0,2.6,0,36],[.6,3.5,11.0,1.4,2.6,0,36]],m:{RUSK:{x:6.6,z:3.4,w:.1}},f:{RUSK:'firm'},lk:{MARGOT:'RUSK',KIP:'RUSK',GWEN:'RUSK'},g:.5,d:.2});
L('RUSK',"He shouldn't have to do it alone.",{map:[1,1],kl:1,dead:1,p:{RUSK:at(5.4,2.4,-.6,{mood:'firm'})},c:'mcu:RUSK',an:-.2,f:{RUSK:'firm'},to:'MARGOT',d:.4});

// ===== 10. SIXTY SECONDS
scene('sim',{RUSK:seat({mood:'worry',act0:'stick'})},{});
B(2.2,{c:[[0,3.5,8.6,0,2.9,-1,36],[0,3.4,7.8,0,2.9,-1,36]],lk:{RUSK:[.3,2.6,7]},fx:[['fluoro',0],['creak',.2]]});
scene('cap',{MOSS:seat({mood:'calm',act0:'stick'})},{win:'moon',pf:'off',dark:1,stick:2});
B(2.0,{c:[[0,3.5,8.6,0,2.9,-1,36],[0,3.4,7.8,0,2.9,-1,36]],lk:{MOSS:[.3,2.6,7]},fx:[['hum',0]]});
L('RUSK',"Now.",{set:'sim',reset:{RUSK:seat({mood:'worry',act0:'stick'})},c:'cu:RUSK',an:0,lk:{RUSK:[0,2.9,8]},f:{RUSK:'firm'},g:.8,d:.1});
scene('cap',{MOSS:seat({mood:'calm',act0:'stick'})},{win:'moon',pf:'off',dark:1,red:1,stick:3});
B(3.2,{mu:'burn',tm:[0,4],sh:.035,c:[[-.5,2.5,4.2,.55,1.9,1.2,34],[0,3.4,6.4,.1,2.8,0,36]],lk:{MOSS:[.3,2.6,7]},fx:[['rocket',0],['clang',0]]});
B(3.0,{set:'space',reset:{},view:'burn',tm:[4,8],c:[[-7,2.4,9,1,1.8,-1,40],[-6,2.2,8,1,1.8,-1,40]],lin:1,fx:[['rocket',0]]});
scene('sim',{RUSK:seat({mood:'worry',act0:'stick'})},{red:1});
B(3.4,{tm:[14,18],sh:.012,c:[[1.6,3.3,6.6,.1,2.8,0,34],[1.3,3.3,6.0,.1,2.8,0,34]],lk:{RUSK:[.3,2.6,7]},f:{RUSK:'worry'},fx:[['fluoro',0]]});
scene('cap',{MOSS:seat({mood:'calm',act0:'stick'})},{win:'moon',pf:'off',dark:1,red:1,stick:3});
B(3.0,{tm:[24,28],sh:.03,c:'mcu:MOSS',an:0,lk:{MOSS:[0,2.9,8]},fx:[['rocket',0]]});
scene('ctrl',{...crew({mood:'scared'})},{map:[1,1],kl:1,dead:1});
B(2.6,{tm:[32,35],c:[[-3.4,3.4,9.6,-2.6,2.8,-1,34],[-3.0,3.4,9.0,-2.4,2.8,-1,34]],lk:LK,a:{KIP:'clasp'},fx:[['tick',.2],['tick',1.2],['tick',2.2]]});
scene('sim',{RUSK:seat({mood:'scared',act0:'sweatstick'})},{red:1});
B(3.0,{tm:[42,45],sh:.015,c:[[.1,2.55,4.6,.62,2.0,1.1,28],[.2,2.55,4.2,.64,2.0,1.1,28]],fx:[['fluoro',0],['heart',.2],['heart',1.2],['heart',2.2]]});
B(3.0,{tm:[47,50],sh:.015,c:'cu:RUSK',an:0,lk:{RUSK:[0,2.9,8]},f:{RUSK:'scared'},fx:[['heart',.2],['heart',1.1],['heart',2.0]]});
L('RUSK',"Nothing. Do nothing.",{tm:[50,51.9],sh:.015,c:'cu:RUSK',an:0,lk:{RUSK:[0,2.9,8]},f:{RUSK:'scared'},g:.1,d:.1});
B(1.3,{set:'cap',reset:{MOSS:seat({mood:'calm',act0:'stick'})},win:'moon',pf:'off',dark:1,red:1,stick:3,mu:'stop',bang:1,tm:[52,53],c:'cu:MOSS',an:0,lk:{MOSS:[0,2.9,9]},sh:u=>.2*Math.max(0,1-u/.6)+.02,fx:[['bang',0]]});
L('MOSS',"Loud.",{win:'moon',pf:'off',dark:1,red:1,stick:3,tm:[53,55],c:'cu:MOSS',an:0,lk:{MOSS:[0,2.9,9]},sh:.02,g:.4,d:.5});
B(1.2,{set:'sim',reset:{RUSK:seat({mood:'shock',act0:'sweatstick'})},red:1,bang:1,tm:[52,53],c:'cu:RUSK',an:0,a:{RUSK:'eyesshut'},lk:{RUSK:[0,2.9,8]},sh:u=>.2*Math.max(0,1-u/.6)+.01,fx:[['bang',0]]});
B(2.6,{red:1,tm:[53,56],mu:'held',c:[[.2,2.55,4.2,.64,2.0,1.1,28],[.3,2.55,3.7,.66,2.0,1.1,28]],a:{RUSK:'eyesshut'},sh:.01,fx:[['heart',.2],['heart',1.2],['heart',2.2]]});
B(3.0,{red:1,tm:[57,60],c:[[0,3.3,5.4,0,2.95,0,32],[0,3.3,4.6,0,3.0,0,32]],a:{RUSK:'eyesshut'},lk:{RUSK:[0,2.9,8]}});
L('SIM',"Welcome home.",{win2:1,c:[[1.2,3.4,8.4,.5,3.2,-1,38],[1.0,3.3,7.8,.4,3.2,-1,38]],p:{RUSK:{mood:'shock'}},a:{RUSK:'stick'},lk:{RUSK:[2.2,4.4,-1]},g:.7,d:.6,fx:[['ding',.2]]});
L('RUSK',"Oh.",{win2:1,c:'cu:RUSK',an:0,a:{RUSK:'stick'},f:{RUSK:'worry'},lk:{RUSK:[.3,2.2,6]},tear:'RUSK',g:.5,d:1.0});

// ===== 11. ELEVEN MINUTES
scene('ctrl',{...crew({mood:'scared'}),RUSK:rusk({mood:'worry'})},{map:[1.03,1.03],kl:1,dead:1});
L('KIP',"He should be out by now. It's been eleven minutes.",{mu:'dread',c:[[-.4,3.7,12.8,0,2.9,-1,36],[0,3.6,12.2,0,2.9,-1,36]],lk:LK,g:.5,d:.4,fx:[['static',0]]});
L('RUSK',"Moss? This is Rusk. Say something.",{mic:1,c:'mcu:RUSK',a:{RUSK:'micr'},f:{RUSK:'worry'},lk:LK,d:.2});
B(1.8,{c:'mcu:MARGOT',f:{MARGOT:'scared'},lk:LK,fx:[['static',0],['tick',.9]]});
L('RUSK',"One word. You're good at one word.",{mic:1,c:'cu:RUSK',a:{RUSK:'micr'},f:{RUSK:'sad'},lk:LK,g:.3,d:.6});
L('KIP',"Twelve minutes.",{c:'cu:KIP',f:{KIP:'sad'},to:null,lk:LK,g:.4,d:.4});
B(3.4,{foot:1,mu:'stop',c:[[-1.2,1.3,4.2,-1.35,1.0,0,34],[-1.2,1.2,3.9,-1.35,.9,0,34]],fx:[['stepone',2.0]]});
L('KIP',"She put her foot down.",{foot:2,c:'two:KIP,MARGOT',z:1.15,f:{KIP:'shock',MARGOT:'firm'},to:null,lk:{KIP:[-1.4,1,1.5],MARGOT:SCR},g:.2,d:.3});
L('MARGOT',"I'm not running.",{foot:2,c:'cu:MARGOT',f:{MARGOT:'firm'},lk:LK,g:.5,d:.9});
B(2.8,{foot:2,c:[[0,3.7,12.2,0,2.9,-1,36],[0,3.6,11.4,0,2.9,-1,36]],lk:LK,fx:[['static',0],['snorer',1.2]]});
L('KIP',"What's that noise? Is it the engine?",{foot:2,c:'mcu:KIP',f:{KIP:'scared'},lk:LK,g:.1,d:.1,fx:[['snorer',.8]]});
L('RUSK',"No. That's him.",{foot:2,mic:1,c:'cu:RUSK',a:{RUSK:'micr'},f:{RUSK:'shock'},lk:LK,g:.5,d:.2,fx:[['snorer',0]]});
B(1.8,{foot:2,c:'cu:RUSK',a:{RUSK:'micr'},f:{RUSK:'joy'},lk:LK,mu:'relief'});
L('KIP',"He's alive! He's...",{foot:2,klo:1,dead:0,c:'mcu:KIP',a:{KIP:'cheer'},f:{KIP:'joy'},lk:LK,g:.05,d:0});
L('PATIENCER',"Good morning, mission control. Please keep your voices down. He is resting.",{foot:2,klo:1,dead:0,scr:1,nap:1,c:[[0,4.4,7.4,0,5.0,-5.8,38],[0,4.5,6.6,0,5.1,-5.8,38]],lk:{KIP:[0,5,-5],MARGOT:[0,5,-5],GWEN:[0,5,-5],RUSK:[0,5,-5],DUCK:[0,5,-5],SHEEP:[0,5,-5]},g:.1,d:.2,fx:[['radio',0]]});
B(3.4,{foot:2,klo:1,dead:0,map:[1.03,1.2],c:[[0,3.7,12.8,0,2.8,-1,36],[0,3.6,11.8,0,2.8,-1,36]],a:{KIP:'hushcheer',MARGOT:'hushcheer',GWEN:'hushcheer',DUCK:'hushcheer',SHEEP:'hushcheer',RUSK:'hushcheer'},f:{KIP:'joy',MARGOT:'joy',GWEN:'joy',DUCK:'joy',SHEEP:'joy',RUSK:'joy'},lk:LK});
L('GWEN',"Yay.",{foot:2,klo:1,dead:0,map:[1.2,1.2],c:'mcu:GWEN',f:{GWEN:'happy'},a:{GWEN:'hushcheer'},lk:LK,g:.1,d:.5});

// ===== 12. THE CHAIR
scene('sea',{RUSK:at(-3.3,1.3,.6,{y:.45,mood:'worry'}),KIP:at(-5.3,1.2,.8,{y:.5,mood:'happy'})},{hatch:0});
B(3.6,{mu:'heroSoft',ht:'HOUR 131',c:[[-6,4.4,15,-.8,2.2,-1,38],[-3,3.8,13,-.8,2.2,-1,38]],lk:{RUSK:[2,2.4,-.5],KIP:[2,2.4,-.5]},fx:[['waves',0],['gull',1.6]]});
B(2.4,{hatch:1,p:{MOSS:at(1.7,-.7,-.35,{y:-.7,mood:"calm"})},m:{MOSS:{x:1.7,z:-.7,y:1.35,ry:-.35,slide:1,keep:1,w:.6,d:1.9}},c:[[1.0,3.8,8.6,1.4,3.0,-.6,34],[1.0,3.8,7.8,1.4,3.2,-.6,34]],lk:{MOSS:[-3,2.6,2]},fx:[['creak',.1],['waves',0]]});
L('RUSK',"Moss? I'm Rusk.",{hatch:2,c:'mcu:RUSK',an:.45,f:{RUSK:'worry'},to:'MOSS'});
L('MOSS',"Hello, Rusk.",{hatch:2,c:'mcu:MOSS',an:-.22,to:'RUSK',f:{MOSS:'soft'},g:.4,d:.4});
L('RUSK',"At fifty-two seconds. When it banged. What did you do?",{hatch:2,c:'mcu:RUSK',an:.45,f:{RUSK:'worry'},to:'MOSS',g:.2});
L('MOSS',"Nothing.",{hatch:2,c:'cu:MOSS',an:-.22,to:'RUSK',g:.5,d:.4});
L('RUSK',"Me too.",{hatch:2,c:'cu:RUSK',an:.45,f:{RUSK:'happy'},to:'MOSS',g:.5,d:.9});
L('MOSS',"Your chair.",{hatch:2,c:[[-.8,3.6,11.4,-.8,2.6,-.5,34],[-.8,3.6,10.8,-.8,2.6,-.5,34]],to:'RUSK',g:.4,d:.4,fx:[['waves',0]]});
L('RUSK',"No, no. I would be scared the whole way.",{hatch:2,c:'mcu:RUSK',an:.1,f:{RUSK:'sad'},lk:{RUSK:[-2.6,1.4,5]},g:.3,d:.5});
L('MOSS',"You can sit scared.",{hatch:2,c:'cu:MOSS',an:-.22,f:{MOSS:'soft'},to:'RUSK',g:.7,d:1.2});
L('MOSS',"I warmed it.",{hatch:2,c:'cu:RUSK',an:.45,f:{RUSK:'worry'},to:null,lk:{RUSK:'MOSS'},g:.2,d:1.2});

// ===== 13. ONE CAPYBARA
scene('gate',{GWEN:at(-.2,-1.0,-.35,{mood:'neutral',act0:'hold'}),RUSK:at(-3.2,.4,.6,{mood:'scared'})},{clip:'GWEN'});
L('GWEN',"Capybara?",{mu:'stop',ht:'ONE YEAR LATER',c:[[-1,4.2,13.4,-.6,2.9,-1,38],[-.8,3.9,12.2,-.6,2.8,-1,38]],to:'RUSK',g:1.4,d:.2,fx:[['windlow',0]]});
L('RUSK',"Yes.",{c:'mcu:RUSK',an:.4,to:'GWEN',f:{RUSK:'worry'},g:.3});
L('GWEN',"You're early.",{c:'mcu:GWEN',to:'RUSK'});
L('RUSK',"Six hours. I've been standing behind that pillar.",{c:'mcu:RUSK',an:.4,to:'GWEN',f:{RUSK:'worry'},g:.2,d:.2});
L('GWEN',"Are you scared?",{c:'mcu:GWEN',a:{GWEN:'write'},to:'RUSK',lk:{GWEN:[-1.2,1.6,4]}});
L('RUSK',"Extremely.",{c:'cu:RUSK',an:.4,to:'GWEN',f:{RUSK:'scared'},g:.4,d:.3});
L('GWEN',"One capybara. Scared. Take a seat, please.",{c:'ms:GWEN',a:{GWEN:'pointR'},f:{GWEN:'soft'},to:'RUSK',g:.4,d:.4});
B(3.0,{mu:'heroSoft',c:[[2.4,3.2,10.6,2.6,2.6,-1,36],[3.0,3.2,9.8,3.4,2.6,-1,36]],m:{RUSK:{x:5.2,z:.2,lin:1,ry:1.4}},p:{RUSK:{x:-.0,z:1.0,mood:'firm'}},lk:{GWEN:'RUSK'},fx:[['steps',0]]});
scene('cap',{RUSK:seat({mood:'scared'})},{win:'day',g0:1,pf:'smile'});
L('PATIENCE',"Welcome back, commander a ghost is dust. Are you sitting comfortably?",{c:[[.8,3.3,6.6,1.0,3.0,0,38],[.7,3.3,6.2,1.0,3.0,0,38]],lk:{RUSK:[2.6,3.1,1]},g:.2,d:.2});
L('RUSK',"No.",{c:'cu:RUSK',an:0,f:{RUSK:'scared'},lk:{RUSK:[3,3.1,4]},g:.3,d:.2});
L('PATIENCE',"Then we will begin.",{c:[1.2,3.3,3.8,2.5,3.0,.2,36],g:.1,d:.1});
scene('pad',{},{});
B(4.4,{mu:'heroFull',lin:1,sh:u=>.03+.02*Math.min(1,u),c:[[-5.5,1.5,13.5,-.6,5.2,-6,42],[-4.8,1.4,12.5,-.4,12.5,-6,46]],fx:[['rocket',0],['rumble',0]]});
scene('cap',{RUSK:seat({mood:'scared',act0:'grip'})},{win:'day',g0:1,pf:'smile'});
B(2.0,{shake:1,sh:.08,c:'cu:RUSK',an:0,a:{RUSK:'eyesshut'},fx:[['rocket',0]]});
scene('cap',{RUSK:seat({mood:'worry'})},{win:'earth',pf:'smile',fpages:1});
B(4.0,{mu:'zero2',c:[[-.6,3.7,9.4,0,2.9,-.6,40],[0,3.5,8.2,0,2.9,-.6,40]],a:{RUSK:'eyesopen'},lk:{RUSK:[0,3.2,8]},fx:[['hum',0]]});
scene('ctrl',{KIP:kip({mood:'joy'}),MARGOT:mar({mood:'joy'}),GWEN:gwen({mood:'happy'}),MOSS:at(1.65,.3,-.08,{mode:'sit',y:.62,mood:'soft'}),DUCK:at(-3.1,-3.3,.1,{y:.5,mood:'happy'}),SHEEP:at(3.0,-3.3,-.1,{y:.5,mood:'happy'})},{map:[0,.06],foot:2,mchair:1});
L('MARGOT',"Commander Rusk. Look out of your window. The whole world is waiting for your first words.",{c:[[-.4,3.7,12.6,0,2.8,-1,36],[0,3.6,11.8,0,2.8,-1,36]],lk:{...LK,MOSS:SCR},g:.3,d:.3});
scene('cap',{RUSK:seat({mood:'soft'})},{win:'earth',pf:'smile',fpages:1});
B(3.6,{c:[[.8,3.4,5.6,-1.2,3.1,-.8,40],[.3,3.4,4.6,-1.7,3.2,-1.2,40]],lk:{RUSK:[-3.3,3.4,-2]},f:{RUSK:'shock'},fx:[['hum',0]]});
B(3.0,{c:[[-1.7,3.3,2.0,-3.3,3.3,-2.3,40],[-2.2,3.3,.6,-3.5,3.3,-2.5,40]],fx:[['paper',.6]]});
L('RUSK',"It's...",{c:'cu:RUSK',an:0,f:{RUSK:'worry'},lk:{RUSK:[-1.5,3.3,6]},tear:'RUSK',g:1.0,d:1.6});
L('RUSK',"It's round.",{c:'cu:RUSK',an:0,f:{RUSK:'joy'},lk:{RUSK:[-1.5,3.3,6]},tear:'RUSK',g:.1,d:1.3});
L('MOSS',"Told you.",{set:'ctrl',reset:{KIP:kip({mood:'sad'}),MARGOT:mar({mood:'soft'}),GWEN:gwen({mood:'happy'}),MOSS:at(1.65,.3,-.08,{mode:'sit',y:.62,mood:'soft'})},map:[.06,.06],foot:2,mchair:1,c:'mcu:MOSS',an:0,f:{MOSS:'soft'},to:null,lk:{MOSS:[1.2,3,8]},g:.5,d:1.0});
B(4.6,{set:'space',reset:{},view:'home',mu:'heroFull',c:[[1.2,1.8,5.0,0,1.7,0,38],[-6,4.4,24,2,1.4,-4,42]],fadeOut:.8,fx:[['deepspace',0]]});
B(5.5,{end:1,c:[0,0,0,0,0,0]});
function PI2(){return 1.45}
