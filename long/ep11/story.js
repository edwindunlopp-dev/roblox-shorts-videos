// EPISODE 11 - "Nobody Told the Hero It Was the Villain's Day Off". A superhero spoof seen from the villain's side, told as her day-off list. No cape is working today.
// THE DIMMER goes from 10 (day) to 0 (no sun). br = its number: it lights every set. Leaning on its LEFT turns it down, leaning on its RIGHT turns it up. Nobody has ever tried up.
// Fair play: COUN stirs her tea with THE KEY from the first breakfast on. She can never find it. The levers in Stores are all at exactly HUR's height.
// HUR saves Moss from a chair he likes, three times; the fourth time he asks.
// COUNV = the Countess reading her list. HUR = Captain Hurrah.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});const PI=Math.PI;
const CH=(o={})=>at(2.6,.5,-.12,{mode:'sit',y:1.05,mood:'soft',...o}),PW=[[-.6,3.6,14.6,-.2,2.0,0,37],[-.6,3.3,13.0,-.2,1.9,0,37]];
const card=(n,x)=>L('COUNV',x,{off:1,list:n,c:[0,3,10,0,2,0,36],g:.35,d:.4,fx:[['paper',0]]});

// ===== 0. LOWER, PLEASE
scene('pit',{HUR:at(-7.2,1.0,1.3,{mood:'firm'}),MIDGE:at(-8.6,1.4,1.3,{mood:'tired'}),MOSS:CH()},{chair:1,fan:1});
L('HUR',"COUNTESS RUIN! Your reign of terror ends TODAY!",{mu:'hero11',c:[[-3.4,2.8,10.6,-3.6,2.0,0,36],[-3.4,2.6,9.0,-3.6,2.0,0,36]],m:{HUR:{x:-3.6,z:.9,ry:.25,run:1,d:.8},MIDGE:{x:-5.6,z:1.3,ry:.4,run:1,d:1.0}},a:{HUR:'hips'},lk:{HUR:[0,3,8]},g:.55,fx:[['crash',0]]});
B(1.4,{mu:'stop',c:PW,a:{HUR:'hips',MOSS:'nap'},lk:{HUR:[2,3,3],MIDGE:[1,2,4]},fx:[['crickets',.1]]});
L('MIDGE',"I don't think she's in.",{c:'mcu:MIDGE',to:'HUR',g:.1,d:.15});
L('HUR',"She has a HOSTAGE! Over the LAVA!",{c:'mcu:HUR',lk:{HUR:'MOSS'},f:{HUR:'shock'},a:{HUR:'point'},g:.05});
B(1.5,{c:[[2.3,.2,9.0,2.6,1.9,.4,34],[2.3,1.0,8.4,2.6,2.3,.4,34]],a:{MOSS:'nap'},fx:[['bubble',.2],['bubble',.9]]});
L('HUR',"Don't be afraid, citizen! I am going to SAVE you!",{c:'cu:HUR',to:'MOSS',f:{HUR:'firm'},g:.05});
L('MOSS',"No, thank you.",{c:'mcu:MOSS',to:'HUR',g:.5,d:.35});
L('HUR',"She's broken his SPIRIT.",{c:'cu:HUR',to:'MIDGE',f:{HUR:'sad'},g:.1,d:.1});
B(1.5,{mu:'hero11',swing:1,m:{HUR:{x:2.2,z:.9,y:.9,keep:1,slide:1,d:.8}},jump:'HUR',c:[[-.4,3.2,13.4,-.2,2.3,0,38],[-.2,3.2,12.8,.2,2.3,0,38]],a:{HUR:'swing11'},f:{MOSS:'calm'},lk:{MOSS:'HUR',MIDGE:'HUR'},fx:[['whoosh',0],['boing8',.78]]});
L('HUR',"You're SAFE now, citizen!",{mu:'stop',p:{HUR:at(-3.75,.7,.2,{mood:'proud'}),MOSS:at(-.95,1.5,-.1,{mood:'calm'}),MIDGE:at(-5.6,1.3,.4,{mood:'tired'})},c:[[-2.4,2.7,9.0,-2.5,2.0,0,34],[-2.4,2.6,8.4,-2.5,2.0,0,34]],a:{HUR:'hips'},to:'MOSS',g:.15});
L('MOSS',"I was warm.",{c:'mcu:MOSS',lk:{MOSS:[.3,2,7]},g:.6,d:.5});
B(1.9,{p:{MOSS:CH()},c:PW,a:{MOSS:'nap',HUR:'hips'},lk:{HUR:[-1,2.4,6],MIDGE:'MOSS'},fx:[['creak',.15],['sigh',.8]]});
L('MOSS',"Lower, please.",{c:'cu:MOSS',lk:{MOSS:[1.6,2.3,7]},f:{MOSS:'soft'},g:.3,d:.35});
B(3.3,{title:1,mu:'title11',c:[0,3,10,0,2,0,36]});

// ===== 1. LIE IN
card(1,"My day off. One. Lie in.");
const BC=(o={})=>at(1.1,-1.2,-.05,{mode:'sit',y:.95,mood:'tired',...o});
scene('bed',{COUN:BC({mood:'sleep'}),HUR:at(-6.6,1.0,1.2,{mood:'firm'}),MIDGE:at(-8.0,1.2,1.2,{mood:'tired'})},{fan:1,mask:1});
B(1.8,{mu:'lounge11',c:[[1.0,2.8,8.0,1.1,1.9,-1,34],[1.0,2.7,7.2,1.1,1.95,-1,34]],a:{COUN:'nap'},fx:[['snore',.2]]});
L('HUR',"There you are, FIEND!",{mu:'hero11',fan:1,c:[[-.8,3.0,11.2,-.8,2.0,-.5,37],[-.8,2.9,10.4,-.8,2.0,-.5,37]],m:{HUR:{x:-2.9,z:.8,ry:.55,run:1,d:.6},MIDGE:{x:-5.0,z:1.0,ry:.5,run:1,d:.8}},a:{HUR:'point',COUN:'nap'},lk:{HUR:'COUN'},g:.4,fx:[['crash',.02]]});
L('COUN',"It's my day off.",{mu:'stop',mask:2,c:'mcu:COUN',to:'HUR',g:.6,d:.35});
L('HUR',"Your WHAT?",{c:'cu:HUR',to:'COUN',f:{HUR:'shock'},g:.05});
L('COUN',"My day off. I don't do evil today. There's a sign on the front door.",{mask:2,mu:'lounge11',c:'mcu:COUN',to:'HUR',g:.1});
L('HUR',"There was no sign on any door!",{c:'mcu:HUR',to:'COUN',f:{HUR:'proud'},g:.05,d:.05});
scene('door',{},{fell:1});
B(1.9,{c:[[.5,3.6,5.4,.1,.1,1.2,34],[.4,2.9,4.0,.1,.1,1.3,34]],fx:[['windlow',0],['creak',.4]]});
scene('bed',{COUN:BC(),HUR:at(-2.9,.8,.55,{mood:'worry'}),MIDGE:at(-5.0,1.0,.5,{mood:'tired'})},{fan:1,mask:2});
L('MIDGE',"We did come through it quite fast.",{c:'mcu:MIDGE',to:'HUR',g:.1});
L('COUN',"That was OAK.",{c:'cu:COUN',to:'HUR',f:{COUN:'angry'},g:.1,d:.15});
L('HUR',"But I've come to DEFEAT you!",{c:'mcu:HUR',to:'COUN',f:{HUR:'worry'},g:.05});
L('COUN',"You can defeat me tomorrow. I've got you down for ten o'clock.",{c:'mcu:COUN',to:'HUR',f:{COUN:'neutral'},g:.05});
L('MIDGE',"He can't. The parade's today.",{c:'mcu:MIDGE',to:'COUN',g:.1});
L('COUN',"What parade?",{c:'cu:COUN',to:'MIDGE',f:{COUN:'suspicious'},g:.05});
L('HUR',"For defeating you! There's a BAND.",{c:'mcu:HUR',to:'COUN',f:{HUR:'happy'},g:.05});
L('COUN',"You booked the band before you'd won?",{c:'mcu:COUN',to:'HUR',g:.1});
L('HUR',"Well, I ALWAYS win.",{c:'cu:HUR',lk:{HUR:[.5,2.6,7]},f:{HUR:'proud'},a:{HUR:'hips'},g:.1});
L('COUN',"Yes. You do, don't you.",{c:'cu:COUN',to:'HUR',f:{COUN:'suspicious'},g:.4,d:.45});
L('COUN',"And there's a capybara in my lava.",{c:'mcu:COUN',to:'HUR',f:{COUN:'neutral'},g:.05});
L('HUR',"Your poor HOSTAGE!",{c:'cu:HUR',to:'COUN',f:{HUR:'sad'},g:.03});
L('COUN',"He's a CUSTOMER. We do a spa on my days off. He wants the chair lower, and I'd need the key, and I can't find the key.",{c:[[-.4,2.9,9.8,-.4,2.0,-.5,36],[-.3,2.8,9.2,-.3,2.0,-.5,36]],to:'HUR',f:{COUN:'tired'},g:.05,d:.2});
B(1.3,{off:1,list:1.5,c:[0,3,10,0,2,0,36],mu:'stop',fx:[['chalk',.25]]});

// ===== 2. AN EGG, IN PEACE
card(2,"Two. An egg. In peace.");
const KC=(o={})=>at(1.5,-.5,-.25,{mode:'sit',y:.55,mood:'neutral',...o}),KH=(o={})=>at(-1.75,-.2,.5,{mood:'worry',...o}),KM=(o={})=>at(-4.75,1.2,.5,{mood:'tired',...o});
scene('kitch',{COUN:KC(),HUR:KH(),MIDGE:KM()},{fan:1,mug:1,egg:1});
B(2.6,{mu:'lounge11',c:[[-.8,3.1,12.0,-.4,2.0,-.5,36],[-.4,2.9,10.4,-.2,1.9,-.5,36]],a:{COUN:'stir11'},lk:{COUN:[1.6,1.2,1],HUR:'COUN',MIDGE:'COUN'},fx:[['tink',.5],['tink',1.0],['tink',1.5]]});
L('COUN',"Could she turn that off?",{blow:1,c:'mcu:COUN',to:'HUR',f:{COUN:'tired'},a:{COUN:'stir11'},g:.25});
L('MIDGE',"He likes it on.",{c:'mcu:MIDGE',to:'COUN',g:.15,d:.2});
L('HUR',"Perhaps just a SMALL evil?",{c:'mcu:HUR',to:'COUN',f:{HUR:'happy'},g:.2});
L('COUN',"No.",{c:'cu:COUN',lk:{COUN:[1.5,1.3,3]},a:{COUN:'stir11'},g:.25,d:.12,fx:[['tink',0]]});
L('HUR',"One quick laugh?",{c:'cu:HUR',to:'COUN',f:{HUR:'happy'},g:.05});
L('COUN',"No.",{c:'cu:COUN',lk:{COUN:[1.5,1.3,3]},a:{COUN:'stir11'},g:.2,d:.12,fx:[['tink',0]]});
L('HUR',"You could shake your FIST.",{c:'mcu:HUR',to:'COUN',a:{HUR:'fist11'},f:{HUR:'worry'},g:.05});
L('COUN',"I'm having an EGG.",{c:'mcu:COUN',to:'HUR',f:{COUN:'angry'},g:.1,d:.25});
L('HUR',"What do you DO, on a day off?",{c:'mcu:HUR',to:'COUN',f:{HUR:'neutral'},g:.2});
L('COUN',"Nothing.",{c:'cu:COUN',to:'HUR',f:{COUN:'soft'},g:.2,d:.15});
L('HUR',"And then what?",{c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.1,d:.1});
L('COUN',"No, that's the whole thing.",{c:'mcu:COUN',to:'HUR',g:.2,d:.2});
L('HUR',"I've never had one. EVIL doesn't take a day off!",{c:'mcu:HUR',to:'COUN',f:{HUR:'proud'},g:.1});
L('COUN',"It's TRYING to.",{c:'cu:COUN',to:'HUR',f:{COUN:'tired'},g:.1,d:.2});
L('HUR',"And what do I call you? If you're not being the Countess?",{c:'mcu:HUR',to:'COUN',f:{HUR:'neutral'},g:.15});
L('COUN',"It's Maureen.",{c:'cu:COUN',to:'HUR',f:{COUN:'neutral'},g:.3,d:.2});
L('HUR',"MAUREEN?",{c:'cu:HUR',to:'COUN',f:{HUR:'shock'},g:.05,d:.1});
L('COUN',"It's on the mug.",{c:[[1.5,2.5,6.4,1.6,1.95,.2,32],[1.55,2.4,5.6,1.65,1.85,.2,32]],lk:{COUN:[1.6,1.6,3]},a:{COUN:'stir11'},f:{COUN:'tired'},g:.15,d:.3});
L('COUN',"Sit down. Put your feet up. Turn her off.",{c:[[-.2,2.8,10.4,-.2,1.9,-.5,35],[-.2,2.8,10.0,-.2,1.9,-.5,35]],to:'HUR',a:{COUN:'offer'},g:.1});
B(2.3,{mu:'stop',fan:0,p:{HUR:at(-1.75,-.2,.35,{mode:'sit',y:.5,mood:'worry'})},a:{HUR:'jig11',COUN:'stir11'},c:[[-.2,2.7,9.6,-.2,1.75,-.5,34],[-.2,2.7,9.0,-.2,1.75,-.5,34]],lk:{HUR:[-1,2,8],COUN:[1.6,1.2,1],MIDGE:'HUR'},fx:[['creak',.1],['tick',.7],['tick',1.2],['tick',1.7]]});
L('HUR',"Is this IT?",{c:'cu:HUR',lk:{HUR:[-1,2.2,7]},a:{HUR:'jig11'},f:{HUR:'scared'},g:.05});
L('COUN',"You've had two seconds.",{c:'mcu:COUN',to:'HUR',g:.1});
L('MOSSF',"Lower, please.",{off:1,c:'cu:HUR',lk:{HUR:[-3,2.6,4]},f:{HUR:'shock'},g:.25,d:.05});
L('HUR',"A CRY FOR HELP!",{mu:'hero11',c:'cu:HUR',lk:{HUR:[-2,2.6,6]},f:{HUR:'joy'},g:.05});
B(1.0,{p:{HUR:at(-1.75,.6,-1.2)},m:{HUR:{x:-8.4,z:1.4,run:1,lin:1,d:.7}},c:[[-.4,2.9,11.6,-.4,1.9,-.5,37],[-.4,2.9,11.2,-.4,1.9,-.5,37]],a:{COUN:'sip11'},lk:{MIDGE:'HUR'},fx:[['whoosh',0]]});
B(1.8,{mu:'stop',p:{HUR:null},a:{COUN:'stir11'},c:'mcu:COUN',lk:{COUN:[1.6,1.3,1.5]},f:{COUN:'soft'},fx:[['sigh',.2],['crash',1.1]]});
L('HUR',"I saved him AGAIN!",{mu:'stop',fan:1,p:{HUR:at(-2.5,.0,.45,{mood:'joy'}),MOSS:at(-.55,2.9,.05,{mood:'calm'}),MIDGE:at(-4.75,1.2,.5,{mood:'tired'})},stm:1,c:[[-.9,3.0,12.6,-.7,1.9,0,36],[-.9,2.9,12.0,-.7,1.9,0,36]],to:'COUN',lk:{MOSS:[0,2,12]},a:{HUR:'hips'},g:.25});
L('MOSS',"I was nearly done.",{stm:1,c:'mcu:MOSS',lk:{MOSS:[-.4,2.1,12]},g:.45,d:.4});

// ===== 3. DO NOT LEAN
const DC=(o={})=>at(4.3,.9,-.45,{mood:'neutral',...o}),DH=(o={})=>at(-3.0,.1,.25,{mood:'neutral',...o}),DM=(o={})=>at(-5.3,1.0,.45,{mood:'tired',...o}),DS=(o={})=>at(2.05,1.9,-.15,{mode:'sit',y:.35,mood:'calm',...o});
scene('dim',{COUN:DC(),HUR:DH({x:-3.6,z:1.0}),MIDGE:DM({x:-5.6})},{br:10,fan:1,mug:1});
L('HUR',"What is THAT?",{mu:'doom11',c:[[-5,4.4,17,0,4.6,-3,42],[-1.2,3.2,14.4,0,3.0,-2,40]],lk:{HUR:[0,4,-1.6],MIDGE:[0,4,-1.6],COUN:'HUR'},g:1.0,d:.2});
L('COUN',"That's work. We're not looking at it.",{mu:'stop',c:'mcu:COUN',to:'HUR',a:{COUN:'stir11'},g:.1});
L('MIDGE',"The Dimmer. It turns off the sun.",{c:'mcu:MIDGE',to:'HUR',a:{MIDGE:'read11'},g:.15});
L('HUR',"You FIEND!",{mu:'hero11',c:'cu:HUR',to:'COUN',f:{HUR:'joy'},a:{HUR:'point'},g:.05});
L('COUN',"TOMORROW I'm a fiend. There's going to be an unveiling. I've bought a little curtain.",{mu:'lounge11',c:'mcu:COUN',to:'HUR',f:{COUN:'angry'},g:.05});
L('HUR',"Why would ANYBODY turn off the sun?",{c:'mcu:HUR',to:'COUN',f:{HUR:'suspicious'},g:.05});
L('COUN',"It's in my eyes.",{c:'cu:COUN',to:'HUR',f:{COUN:'tired'},a:{COUN:'stir11'},g:.35,d:.3});
L('HUR',"Well, you'll never get AWAY with it!",{mu:'stop',p:{HUR:DH({mood:'proud'})},br:[10,9],brt:[1.5,2.2],c:[[-1.5,2.9,11.4,-1.5,2.4,0,36],[-1.5,2.8,10.8,-1.4,2.4,0,36]],a:{HUR:'lean11'},lk:{HUR:[1,2.6,8],COUN:'HUR'},g:.15,d:.7,fx:[['clunk',1.5],['ding',2.2]]});
B(2.0,{br:9,c:[[.2,3.0,13.0,.2,3.0,-1,40],[.2,3.0,12.6,.2,3.3,-1,40]],a:{HUR:'lean11'},lk:{HUR:[1,9,-6],COUN:[1,9,-6],MIDGE:[1,9,-6]},fx:[['powerdown',.1]]});
L('COUN',"What does that sign say?",{br:9,c:'mcu:COUN',to:'HUR',f:{COUN:'suspicious'},g:.1});
L('MIDGE',"It says 'Do not lean'.",{br:9,c:[[-.8,2.5,8.0,-.8,1.7,.4,32],[-.4,2.1,6.4,-.4,1.45,.4,32]],a:{HUR:'lean11'},off:1,g:.15,d:.15});
L('HUR',"Oh, I'm not leaning. This is how I STAND.",{br:9,c:'mcu:HUR',a:{HUR:'lean11'},to:'COUN',f:{HUR:'smug'},g:.1,d:.15});
L('COUN',"You've STARTED it! It goes all the way down! That's the entire IDEA of it!",{br:[9,8],brt:[1.2,2.2],mu:'work11',c:'mcu:COUN',to:'HUR',a:{COUN:'panic1'},f:{COUN:'shock'},g:.05,fx:[['ding',2.0]]});
L('HUR',"Ha HA! Then STOP it, villain!",{br:8,c:'cu:HUR',to:'COUN',f:{HUR:'joy'},g:.05});
L('COUN',"I can't stop it! YOU stop it! You ALWAYS stop it! You pull the lever!",{br:8,c:'mcu:COUN',to:'HUR',f:{COUN:'angry'},g:.03});
L('HUR',"What lever?",{br:8,c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.1});
L('COUN',"The big red one! With the sign on! There's always a... oh.",{br:8,c:'mcu:COUN',lk:{COUN:[1.6,2.4,.6]},f:{COUN:'shock'},g:.05,d:.2});
L('COUN',"It's not on yet. I was going to put it on in the morning.",{br:8,mu:'stop',c:[[1.6,2.5,8.4,1.3,2.2,0,34],[1.2,2.5,7.0,.8,2.3,-.5,34]],lk:{COUN:[0,2.6,-1],HUR:[0,2.6,-1]},g:.2,d:.3,fx:[['tink',.0]]});
L('HUR',"You were going to put it ON?",{br:8,c:'cu:HUR',to:'COUN',f:{HUR:'suspicious'},g:.2,d:.1});
L('COUN',"Did I say that out loud?",{br:8,c:'cu:COUN',lk:{COUN:[2.4,2.3,7]},f:{COUN:'worry'},g:.25,d:.3});
L('MIDGE',"What happens when it gets to nought?",{br:[8,7.6],mu:'work11',c:'mcu:MIDGE',to:'COUN',f:{MIDGE:'worry'},g:.05});
L('COUN',"It goes off.",{br:7.6,c:'mcu:COUN',to:'MIDGE',f:{COUN:'worry'},g:.15,d:.1});
L('HUR',"And how do we turn it back ON?",{br:7.6,c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.05});
L('COUN',"Nobody's ever ASKED me that.",{br:7.6,c:'cu:COUN',lk:{COUN:[3.8,2.4,7]},f:{COUN:'shock'},g:.3,d:.35});
L('MIDGE',"So where's the lever now?",{br:[7.6,7],c:'mcu:MIDGE',to:'COUN',g:.05,fx:[['ding',1.0]]});
L('COUN',"In a box. In Stores. Stores is locked. And Clive's got the key.",{br:7,c:'mcu:COUN',to:'MIDGE',f:{COUN:'worry'},g:.05});
L('HUR',"Then FETCH your henchman, fiend!",{br:7,c:'mcu:HUR',to:'COUN',f:{HUR:'firm'},g:.03});
L('COUN',"I can't. It's HIS day off as well.",{br:7,c:'cu:COUN',to:'HUR',f:{COUN:'tired'},g:.15,d:.3});

// ===== 4. BEACH
card(3,"Three. The beach. Not like this.");
const BV=(o={})=>at(.9,.5,-.1,{mode:'sit',y:.5,mood:'soft',...o}),BO=(o={})=>at(-2.35,.6,.4,{mood:'worry',...o}),BH=(o={})=>at(-4.95,.3,.55,{mood:'firm',...o}),BM=(o={})=>at(-6.8,1.2,.6,{mood:'neutral',...o});
scene('beach',{CLIVE:BV()},{br:6.5,crab:'sun',fan:1,mug:1,key:1});
L('CLIVE',"Who's turned it DOWN?",{mu:'beach11',c:[[-1,5.2,17,0,1.6,-3,40],[0,3.0,11.4,.4,1.5,-1,37]],lk:{CLIVE:[0,8,-9]},g:1.1,d:.15,fx:[['waves',0]]});
L('COUN',"Clive! I need the key to Stores.",{p:{COUN:BO(),HUR:BH(),MIDGE:BM()},c:[[-1.8,2.8,11.4,-1.8,1.7,0,36],[-1.6,2.7,10.8,-1.6,1.7,0,36]],to:'CLIVE',g:.1});
L('CLIVE',"I'm not here.",{c:'mcu:CLIVE',lk:{CLIVE:[1.4,1.8,7]},g:.3,d:.12});
L('COUN',"I can SEE you, Clive.",{c:'mcu:COUN',to:'CLIVE',f:{COUN:'tired'},g:.1});
L('CLIVE',"You can see a crab on a beach. Could be anybody.",{c:'mcu:CLIVE',to:'COUN',f:{CLIVE:'smug'},g:.1,d:.1});
L('HUR',"Hand over that key, HENCHMAN!",{mu:'hero11',c:'mcu:HUR',to:'CLIVE',a:{HUR:'point'},f:{HUR:'firm'},g:.03});
L('CLIVE',"Ooh! It's Captain HURRAH! Lads, look! He threw me in the sea last month!",{mu:'beach11',crab:'cheer',c:[[-.4,2.9,12.4,-.4,1.7,-1,38],[-.4,2.8,11.8,-.4,1.7,-1,38]],to:'HUR',a:{CLIVE:'cheer'},f:{CLIVE:'joy'},g:.05});
L('HUR',"JUSTICE!",{c:'cu:HUR',lk:{HUR:[-1,2.8,7]},f:{HUR:'proud'},g:.05});
L('CLIVE',"I LIVE in the sea. It was lovely.",{c:'mcu:CLIVE',to:'HUR',f:{CLIVE:'happy'},g:.2,d:.3});
L('COUN',"Clive, the sun is going OUT.",{br:[6.5,6],c:'mcu:COUN',to:'CLIVE',f:{COUN:'worry'},g:.05,fx:[['ding',.6]]});
L('CLIVE',"Then that's weather. Section nine. No henching on a day off.",{br:6,c:'mcu:CLIVE',to:'COUN',f:{CLIVE:'firm'},a:{CLIVE:'fold'},g:.1,d:.1});
L('HUR',"Look out! That one is on FIRE!",{br:6,c:'cu:HUR',lk:{HUR:[-3,1.4,6]},f:{HUR:'shock'},g:.05});
L('CLIVE',"That's Keith. He's just red.",{br:6,keith:1,c:[[3.9,1.5,5.4,3.9,.7,1.4,32],[3.9,1.3,4.8,3.9,.7,1.4,32]],off:1,g:.3,d:.4});
L('HUR',"MAN OVERBOARD!",{br:6,mu:'hero11',c:'cu:HUR',lk:{HUR:[4,2.4,-6]},f:{HUR:'joy'},g:.1});
B(1.4,{br:6,p:{HUR:at(-4.3,-1.0,.6),MOSS:at(4.6,-6.5,-.4,{mode:'soak',y:-.55,mood:'soft'})},m:{HUR:{x:3.4,z:-5.6,run:1,lin:1}},c:[[5.6,2.7,4.4,3.4,1.1,-6,38],[5.6,2.6,3.9,3.5,1.1,-6,38]],lk:{MOSS:[3,2,6],CLIVE:'HUR',COUN:'HUR'},fx:[['bigsplash9',1.1]]});
L('HUR',"That's THREE today!",{br:6,mu:'stop',stm:2,p:{HUR:at(-4.9,.6,.4,{mood:'joy'}),MOSS:at(-2.35,1.9,.15,{mood:'calm'}),COUN:BO({x:-.75,z:-.5,ry:-.2}),MIDGE:BM()},c:[[-2.8,2.8,10.2,-2.8,1.9,0,35],[-2.8,2.7,9.6,-2.8,1.9,0,35]],a:{HUR:'hips'},to:'COUN',g:.15});
L('MOSS',"I was floating.",{br:6,stm:2,c:'mcu:MOSS',lk:{MOSS:[-2.0,2.2,8]},g:.45,d:.45});
L('MIDGE',"Clive. What if nobody GAVE us the key? What if it was just lying there. And you were asleep.",{br:6,fan:0,mu:'work11',p:{MIDGE:at(-1.1,1.9,.35,{mood:'happy'}),COUN:BO({x:-2.9,z:.5}),HUR:BH({x:-5.0}),MOSS:null},c:'two:MIDGE,CLIVE',z:1.05,to:'CLIVE',g:.15});
L('CLIVE',"I do get very sleepy.",{br:6,fan:0,c:'cu:CLIVE',lk:{CLIVE:[.8,1.8,6]},f:{CLIVE:'suspicious'},g:.5,d:.25});
B(2.4,{br:6,fan:0,key:2,c:[[.7,2.3,8.2,.6,1.25,.4,33],[.5,2.0,7.0,.35,1.05,.6,33]],a:{CLIVE:'nap'},lk:{MIDGE:[.2,.4,1.6],COUN:[.2,.4,1.6]},fx:[['snorer',.1],['slidey',.9],['clink',1.7]]});
L('COUN',"Thank you, Clive.",{fan:0,br:[6,5],key:3,c:'mcu:COUN',to:'CLIVE',f:{COUN:'soft'},a:{CLIVE:'nap'},g:.1,fx:[['ding',.6]]});
L('CLIVE',"I'm ASLEEP.",{fan:0,br:5,key:3,c:'cu:CLIVE',a:{CLIVE:'nap11'},lk:{CLIVE:[.5,1.4,7]},f:{CLIVE:'sleep'},g:.1,d:.25});

// ===== 4b. MEANWHILE, A BAND
scene('town',{BERT:at(-1.0,1.5,.25,{mood:'neutral'}),LEEK:at(1.0,1.9,-.25,{mood:'neutral'})},{br:5,crowd:'lookup',banner:1});
L('BERT',"Is it me, or is it getting LATE?",{mu:'parade11s',c:[[0,4.4,17.5,0,2.8,-2,40],[0,2.9,11.4,0,1.9,0,37]],lk:{BERT:[1,9,-6],LEEK:[1,9,-6]},g:1.0});
L('LEEK',"It's half past ten. In the MORNING.",{c:'mcu:LEEK',to:'BERT',f:{LEEK:'worry'},g:.1});
L('BERT',"Oh, that'll be the Countess. Don't you worry. Captain Hurrah will stop her. He always does.",{c:'mcu:BERT',to:'LEEK',f:{BERT:'happy'},g:.1});
L('LEEK',"But when?",{c:'cu:LEEK',to:'BERT',f:{LEEK:'suspicious'},g:.1,d:.1});
L('BERT',"Last second. He likes the last second.",{c:'mcu:BERT',to:'LEEK',f:{BERT:'proud'},g:.1});
L('LEEK',"Couldn't he do it a bit EARLIER?",{c:'cu:LEEK',to:'BERT',f:{LEEK:'worry'},g:.15,d:.4});

// ===== 5. STORES
card(4,"Four. Do not think about work.");
const SC=(o={})=>at(3.0,.9,-.35,{mood:'worry',...o}),SH=(o={})=>at(-.6,.9,.1,{mood:'happy',...o}),SM=(o={})=>at(-3.4,1.3,.35,{mood:'happy',...o});
scene('store',{COUN:SC(),HUR:SH(),MIDGE:SM()},{br:5,fan:1,mug:1});
L('HUR',"The ICE CANNON! I defeated that! The GIANT SHOE! I defeated the shoe!",{mu:'store11',c:[[-6,4.6,17,0,3.4,-4,42],[1.5,3.6,14.4,0,2.8,-3,40]],lk:{HUR:[-4,4,-3],COUN:'HUR',MIDGE:'HUR'},a:{HUR:'cheer'},f:{HUR:'joy'},g:.8});
L('MIDGE',"Mind the bees.",{c:'mcu:MIDGE',to:'HUR',g:.1,d:.2,fx:[['bees11',0]]});
L('HUR',"What WAS the plan, with the bees?",{c:'mcu:HUR',to:'COUN',f:{HUR:'happy'},g:.1});
L('COUN',"Release the bees.",{c:'mcu:COUN',to:'HUR',f:{COUN:'neutral'},g:.15,d:.1});
L('HUR',"And then?",{c:'cu:HUR',to:'COUN',g:.05});
L('COUN',"That's as far as I'd got. It was a Friday.",{c:'cu:COUN',lk:{COUN:[3.4,2.2,6]},f:{COUN:'worry'},g:.25,d:.25});
L('COUN',"This one took me a whole winter. The Big Magnet. It was going to steal every ship in the sea.",{c:[[2.9,2.8,9.4,2.4,2.3,-1,35],[2.7,2.8,8.8,2.2,2.4,-1,35]],lk:{COUN:[1.2,3.2,-4],HUR:[1.2,3.2,-4],MIDGE:[1.2,3.2,-4]},f:{COUN:'proud'},g:.2});
L('HUR',"What did it steal?",{c:'mcu:HUR',to:'COUN',g:.05});
L('COUN',"Only spoons.",{c:'cu:COUN',lk:{COUN:[3.6,2.2,6]},f:{COUN:'sad'},g:.35,d:.35});
L('COUN',"It's a flat box. Aisle nine. Don't touch anything and don't look at anything.",{c:'mcu:COUN',lk:{COUN:[-1,2.2,5]},f:{COUN:'worry'},g:.05});
L('HUR',"They've all got a lever.",{mu:'stop',c:'cu:HUR',lk:{HUR:[-3,2.6,2]},f:{HUR:'neutral'},g:.35,d:.1});
B(3.2,{lin:1,c:[[-6.2,2.5,4.2,-6.2,2.0,-3,34],[6.0,2.5,4.2,6.0,2.0,-3,34]],hide:['COUN','HUR','MIDGE'],fx:[['tink',.4],['tink',1.5],['tink',2.6]]});
L('HUR',"A big red one. With a sign on. At exactly my height.",{c:'mcu:HUR',lk:{HUR:[-2.4,2.6,4]},f:{HUR:'neutral'},g:.15,d:.2});
L('COUN',"Yes. Well.",{c:'cu:COUN',lk:{COUN:[3.9,2.0,6]},f:{COUN:'worry'},g:.3,d:.3});
L('HUR',"That is LUCKY.",{c:'cu:HUR',lk:{HUR:[.2,2.5,7]},f:{HUR:'joy'},g:.35,d:.35});
B(1.3,{c:'mcu:MIDGE',a:{MIDGE:'palm11'},f:{MIDGE:'tired'},fx:[['bonk',.25]]});
L('HUR',"Every single time! For nine years! There just happened to be a...",{c:'mcu:HUR',lk:{HUR:[.6,2.5,7]},f:{HUR:'happy'},g:.1,d:.5});
L('HUR',"You put them there.",{br:[5,4],mu:'low11',c:'cu:HUR',to:'COUN',f:{HUR:'shock'},g:.5,d:.3,fx:[['ding',.2]]});
L('COUN',"Somebody had to. You'd never have found it.",{br:4,c:'mcu:COUN',to:'HUR',f:{COUN:'worry'},g:.2});
L('HUR',"I found it the FIRST time!",{br:4,c:'mcu:HUR',to:'COUN',f:{HUR:'sad'},g:.05});
L('COUN',"The first time took forty minutes.",{br:4,c:'cu:COUN',to:'HUR',f:{COUN:'tired'},g:.25,d:.2});

// ===== 6. NINE YEARS EARLIER, a played scene
scene('pit',{COUN:at(2.0,-1.4,-.15,{y:0,mood:'angry'}),HUR:at(-4.6,.8,.45,{mood:'firm'}),MIDGE:at(-6.6,1.3,.5,{mood:'happy'})},{past:1,duty:1,lev0:1,ledge:1,fan:1});
L('COUN',"You're too LATE, Captain! NOTHING can stop it now! Nothing, except that LEVER!",{mu:'doom11',fadeIn:.2,c:[[-1.6,2.2,12.6,-1.2,2.6,-1,37],[-1.4,2.3,11.4,-1.2,2.5,-1,37]],a:{COUN:'grand11'},to:'HUR',g:.5,fx:[['thunder11',0]]});
L('HUR',"What lever?",{c:'mcu:HUR',to:'COUN',f:{HUR:'neutral'},g:.15,d:.15});
L('COUN',"The big red one. Oh no. I hope he hasn't SEEN it.",{c:'mcu:COUN',lk:{COUN:[0,2.6,8]},f:{COUN:'worry'},g:.1});
L('HUR',"THIS one?",{coat:1,p:{HUR:at(-5.6,-.6,.5,{mood:'proud'})},c:[[-4.6,2.7,8.2,-4.8,2.0,0,34],[-4.6,2.7,7.8,-4.8,2.0,0,34]],a:{HUR:'holdup11'},lk:{HUR:[0,2.4,6]},g:.4,d:.1});
L('COUN',"That's a coat.",{c:'cu:COUN',to:'HUR',f:{COUN:'tired'},g:.25,d:.2});
L('COUN',"BEHIND you.",{p:{HUR:at(-1.35,.3,.2,{mood:'neutral'})},c:[[-1.2,2.6,10.6,-1.2,2.1,-1,35],[-1.2,2.6,10.2,-1.2,2.1,-1,35]],a:{COUN:'point11'},to:'HUR',g:.1});
B(1.7,{c:[[-2.1,2.7,9.0,-2.1,2.1,-1,34],[-2.1,2.7,8.6,-2.1,2.1,-1,34]],a:{HUR:'spin11'},lk:{COUN:'HUR'},f:{HUR:'neutral'},fx:[['whoosh',.3],['whoosh',1.0]]});
L('COUN',"The OTHER behind.",{c:'cu:COUN',to:'HUR',f:{COUN:'tired'},a:{COUN:'palm11'},g:.1,d:.1});
B(1.7,{p:{HUR:at(-1.35,.3,.2,{mood:'neutral'}),MIDGE:at(-.55,.9,-.7,{mood:'tired'})},m:{HUR:{x:-2.0,z:.1,ry:-1.9,slide:1,keep:1,d:1.1},MIDGE:{x:-1.2,z:.7,ry:-1.2,slide:1,keep:1,d:1.1}},c:[[-2.7,2.6,8.4,-2.7,1.8,-1,34],[-2.7,2.6,8.0,-2.7,1.8,-1,34]],a:{MIDGE:'push11'},lk:{MIDGE:'HUR'},fx:[['slidey',.1],['clunk',1.1]]});
L('HUR',"There it IS!",{mu:'hero11',lev0:2,p:{HUR:at(-4.45,-.75,.35,{mood:'joy'}),MIDGE:at(-6.3,.6,.5,{mood:'tired'})},c:[[-3.2,2.7,8.4,-3.4,2.2,-1,34],[-3.2,2.7,8.0,-3.4,2.2,-1,34]],a:{HUR:'pull11'},lk:{HUR:[-1,2.6,8]},g:.1,d:.3,fx:[['clang',.25]]});
L('COUN',"Curses. At LAST.",{c:'mcu:COUN',lk:{COUN:[1.4,2.4,7]},f:{COUN:'soft'},g:.25,d:.35,fadeOut:.25});

// ===== 7. A PLAN WITH NO WAY OUT
scene('store',{COUN:SC({mood:'neutral'}),HUR:at(-.6,.9,.2,{mood:'sad'}),MIDGE:SM({mood:'worry'})},{br:4,mug:1});
L('HUR',"Midge. Did YOU know?",{mu:'low11',c:'mcu:HUR',to:'MIDGE',f:{HUR:'sad'},g:.4,d:.1});
L('MIDGE',"Sir, I've been pointing you at them for nine years.",{c:'mcu:MIDGE',to:'HUR',f:{MIDGE:'sad'},g:.35,d:.2});
L('HUR',"But WHY? You're a VILLAIN!",{c:'mcu:HUR',to:'COUN',f:{HUR:'worry'},g:.1});
L('COUN',"Any fool can end the world. You only get to do it once. And then what do you do on the Tuesday?",{mu:'stop',c:'mcu:COUN',to:'HUR',f:{COUN:'proud'},g:.2});
L('COUN',"A plan with no way out isn't a plan. It's just a MESS. I do it PROPERLY.",{c:'cu:COUN',to:'HUR',f:{COUN:'firm'},g:.2,d:.3});
B(2.2,{mu:'low11',p:{HUR:at(-.6,.5,.1,{mode:'sit',y:.5,mood:'sad'})},box:1,a:{HUR:'slump'},c:[[-.4,2.6,9.4,0,1.6,0,35],[-.4,2.5,8.6,0,1.6,0,35]],lk:{HUR:[-.4,.6,4],COUN:'HUR',MIDGE:'HUR'},fx:[['sigh',.5]]});
L('COUN',"And you're sitting on it.",{box:1,c:[[1.2,2.4,9.0,.4,1.6,.5,34],[1.0,2.2,8.2,.2,1.5,.5,34]],lk:{HUR:'COUN',COUN:'HUR'},f:{HUR:'sad'},a:{HUR:'slump'},g:.3,d:.35});

// ===== 8. JIGSAW
card(5,"Five. Jigsaw.");
const JC_=(o={})=>at(1.75,.75,-.2,{mood:'worry',...o}),JH=(o={})=>at(-1.9,.9,.3,{mood:'firm',...o}),JM=(o={})=>at(-4.0,1.2,.4,{mood:'joy',...o});
scene('dim',{COUN:JC_(),HUR:JH(),MIDGE:JM()},{br:3,parts:1,mug:1,lamp:1});
L('MIDGE',"Good EVENING! I feel MARVELLOUS!",{mu:'work11',c:[[-.8,3.2,13.0,-.6,2.4,-1,38],[-.8,3.0,11.6,-.8,2.1,-1,37]],lk:{MIDGE:[-2,2.6,8],HUR:'MIDGE',COUN:'MIDGE'},a:{MIDGE:'cheer'},g:.6});
L('COUN',"She's a bat. It's morning, to her.",{c:'mcu:COUN',to:'HUR',g:.1});
B(2.6,{page:1,c:[0,3,10,0,2,0,36],fx:[['paper',0]]});
L('HUR',"Who's this little man with the question mark?",{parts:1,c:'mcu:HUR',a:{HUR:'read11'},lk:{HUR:[-1.6,1.6,3]},f:{HUR:'suspicious'},g:.1});
L('COUN',"He's stuck. So he rings the shop.",{parts:1,c:'mcu:COUN',to:'HUR',f:{COUN:'neutral'},g:.1});
L('HUR',"Then ring the SHOP!",{parts:1,c:'cu:HUR',to:'COUN',f:{HUR:'firm'},g:.05});
L('COUN',"I AM the shop.",{parts:1,c:'cu:COUN',to:'HUR',f:{COUN:'tired'},g:.25,d:.3});
L('COUN',"Part A goes into part B.",{parts:1,c:[[.2,3.0,10.0,0,1.8,.4,35],[.2,2.9,9.6,0,1.8,.4,35]],lk:{COUN:[.2,.5,2.2],HUR:[-.6,.5,2.2]},a:{COUN:'read11b'},g:.1});
L('HUR',"Which one's A?",{c:'mcu:HUR',lk:{HUR:[-1.2,1.2,3]},f:{HUR:'worry'},g:.05});
L('COUN',"The one that isn't B.",{c:'mcu:COUN',lk:{COUN:[1.2,1.4,3]},f:{COUN:'suspicious'},g:.15});
L('MIDGE',"They're both C.",{c:'mcu:MIDGE',to:'COUN',f:{MIDGE:'happy'},g:.2,d:.25});
L('HUR',"HEROES don't need INSTRUCTIONS!",{mu:'hero11',c:'cu:HUR',lk:{HUR:[-1.3,2.4,8]},f:{HUR:'proud'},g:.05});
B(1.5,{parts:0,blur:1,a:{HUR:'build11'},c:[[-1.0,2.6,8.6,-1.2,1.5,.6,34],[-1.0,2.6,8.2,-1.2,1.5,.6,34]],lk:{HUR:[-1.0,.7,3],COUN:[-1,.8,2],MIDGE:[-1,.8,2]},sh:.02,fx:[['clatter6',0],['clatter6',.7]]});
L('HUR',"DONE!",{mu:'stop',parts:2,c:[[-.2,2.7,9.0,-.2,1.5,.6,34],[-.2,2.7,8.6,-.2,1.5,.6,34]],lk:{HUR:[0,2.5,8],COUN:[.0,.8,2.3],MIDGE:[0,.8,2.3]},a:{HUR:'hips'},g:.05,d:.2});
L('COUN',"That's a chair.",{parts:2,c:'cu:COUN',lk:{COUN:[.4,1.4,3.4]},f:{COUN:'tired'},g:.3,d:.2});
L('MOSS',"Good.",{parts:2,p:{MOSS:at(0,2.3,0,{mode:'sit',y:.62,mood:'soft'}),COUN:JC_({x:2.5,z:.4}),HUR:JH({x:-2.5,z:.5})},c:[[0,2.8,10.2,0,2.05,1.6,34],[0,2.7,9.8,0,2.05,1.6,34]],lk:{MOSS:[0,2,9],HUR:'MOSS',COUN:'MOSS',MIDGE:'MOSS'},g:.7,d:.55,fx:[['creak',.05]]});
L('MIDGE',"I've done it! In the dark! Page three, upside down!",{br:[3,2],mu:'work11',parts:3,p:{MOSS:at(5.9,.6,-.45,{mode:'sit',y:.35,mood:'calm'}),MIDGE:at(-.1,1.6,.05,{mood:'joy'}),HUR:JH(),COUN:JC_()},c:[[0,2.8,10.0,0,1.6,1,35],[0,2.7,9.4,0,1.6,1,35]],a:{MIDGE:'cheer'},lk:{MIDGE:[0,2.2,9],HUR:'MIDGE',COUN:'MIDGE'},g:.2,fx:[['ding',.2]]});
L('COUN',"There's a screw left over.",{br:2,parts:3,screw:1,p:{MIDGE:JM()},c:'mcu:COUN',lk:{COUN:[1.9,2.1,3]},a:{COUN:'hold1'},f:{COUN:'worry'},g:.15});
L('HUR',"That's a spare!",{br:2,parts:3,c:'mcu:HUR',to:'COUN',f:{HUR:'happy'},g:.05});
L('COUN',"There are NEVER spares. I packed it MYSELF.",{br:2,parts:3,screw:1,c:'cu:COUN',to:'HUR',f:{COUN:'angry'},g:.05});
L('MIDGE',"And we need the key. The little bent one, for the bolts. It's not in the bag.",{br:2,parts:3,c:'mcu:MIDGE',to:'COUN',f:{MIDGE:'worry'},g:.1});
L('COUN',"I HAD it this morning. I had it in my HAND.",{br:2,parts:3,c:'mcu:COUN',a:{COUN:'stir11'},lk:{COUN:[.4,2.3,6]},f:{COUN:'worry'},g:.1,d:.1});
B(2.0,{br:2,parts:3,mu:'stop',mugcu:1,a:{COUN:'stir11'},f:{COUN:'worry'},lk:{COUN:[.4,2.3,6]},c:'mugcu',fx:[['tink',.2],['tink',.7],['tink',1.2],['tink',1.7]]});

// ===== 9. THE LAST SECOND
scene('dim',{COUN:at(3.9,1.2,-.45,{mood:'scared'}),HUR:at(-3.3,1.6,.7,{mood:'firm'}),MIDGE:at(-5.2,1.6,.5,{mood:'worry'}),MOSS:at(7.2,1.4,-.5,{mode:'sit',y:.35,mood:'calm'})},{br:2,lev:1,mug:1,lamp:1,fan:1});
L('HUR',"Then I'll do it without! With my bare HANDS!",{br:[2,1.4],mu:'hero11',c:'mcu:HUR',lk:{HUR:[0,2.6,3]},f:{HUR:'firm'},g:.1});
L('COUN',"Captain! The BOLTS!",{br:1.4,c:'cu:COUN',to:'HUR',f:{COUN:'scared'},g:.03});
L('HUR',"The last second! The big red lever! This is the bit I'm GOOD at!",{br:[1.4,1],p:{HUR:at(-2.6,.5,.3,{mood:'joy'})},c:[[-1.0,2.6,9.0,-.6,2.4,0,34],[-1.0,2.6,8.2,-.6,2.4,0,34]],a:{HUR:'grip11'},lk:{HUR:[1,2.8,8]},g:.1,fx:[['ding',2.4]]});
L('HUR',"HURRAH!",{br:1,c:[[-.6,2.8,10.6,-.4,2.4,0,36],[-.6,2.8,10.2,-.4,2.4,0,36]],a:{HUR:'pull11'},lk:{HUR:[1,2.8,8]},f:{HUR:'joy'},g:.05,d:.05,fx:[['clang',.75]]});
L('HUR',"Oh.",{br:1,mu:'stop',lev:2,a:{HUR:'holdlev11'},c:'mcu:HUR',lk:{HUR:[-1.0,2.3,3]},f:{HUR:'shock'},g:.7,d:.3,fx:[['clink',.1]]});
B(2.6,{br:[1,0],brt:[.6,2.0],lev:2,a:{HUR:'holdlev11'},c:[[.2,3.2,14.0,.2,3.4,-1,40],[.2,3.3,14.6,.2,3.6,-1,40]],lk:{HUR:[1,9,-6],COUN:[1,9,-6],MIDGE:[1,9,-6],MOSS:[1,9,-6]},f:{HUR:'shock',COUN:'shock',MIDGE:'shock'},fx:[['powerdown',.5],['clunk',2.0]]});

// ===== 10. NOTHING
card(6,"Six. Nothing.");
const TH=(o={})=>at(2.75,.0,.1,{mood:'sad',act0:'slumpL11',...o}),TC=(o={})=>at(5.0,.7,-.35,{mood:'neutral',...o});
scene('dim',{HUR:TH(),COUN:TC({x:4.9}),MIDGE:at(-3.9,1.4,.4,{mood:'worry'}),MOSS:at(-1.4,2.1,.15,{mode:'sit',y:.35,mood:'calm'})},{br:0,lamp:2,levf:1});
L('MOSS',"Who got the light?",{c:[[1.0,3.1,14.2,1.0,2.4,-1,39],[1.0,3.0,13.6,1.0,2.4,-1,39]],g:.9,d:.3,fx:[['windlow',0]]});
L('HUR',"I did.",{mu:'talk11',c:'mcu:HUR',lk:{HUR:[2.9,1.4,5]},f:{HUR:'sad'},g:.5,d:.4});
L('HUR',"A hundred times, I saved the world. And it was you. Every time.",{c:'mcu:HUR',lk:{HUR:[3.4,1.6,6]},f:{HUR:'sad'},g:.2,d:.15});
L('COUN',"I only put the lever in.",{c:'mcu:COUN',to:'HUR',f:{COUN:'soft'},g:.25});
L('HUR',"You put the SIGN on. I'm not a hero. I'm a dog who pulls things.",{c:'cu:HUR',to:'COUN',f:{HUR:'sad'},g:.1,d:.35});
L('COUN',"What's your name? Your real one.",{c:'cu:COUN',to:'HUR',f:{COUN:'soft'},g:.35});
L('HUR',"Colin.",{c:'cu:HUR',lk:{HUR:[2.9,1.5,6]},f:{HUR:'sad'},g:.5,d:.3});
L('COUN',"Well, Colin. There were four heroes before you. Did you know that?",{p:{COUN:at(5.1,.35,-.2)},c:[[3.6,2.5,8.2,3.2,2.1,0,34],[3.5,2.5,7.8,3.1,2.1,0,34]],to:'HUR',f:{COUN:'neutral'},g:.4});
L('HUR',"What happened to them?",{c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.1,d:.1});
L('COUN',"They saw the stairs.",{c:'cu:COUN',lk:{COUN:[4.0,2.0,7]},g:.45,d:.35});
L('HUR',"There ARE a lot of stairs.",{br:[0,.5],c:'mcu:HUR',to:'COUN',f:{HUR:'sad'},g:.2});
L('COUN',"Eight hundred and twelve. They wrote to me. 'Dear Countess, is there a lift?'",{br:.5,c:'mcu:COUN',to:'HUR',f:{COUN:'tired'},g:.1,d:.25});
scene('door',{HUR:at(0,13,PI,{y:-5.6})},{storm:1,br:1.5});
L('COUN',"And then there was you. In a thunderstorm.",{off:1,g:.3,m:{HUR:{x:0,z:3.2,y:0,lin:1,run:1}},stairs:'HUR',c:[[1.6,2.7,-5.4,0,.4,6,42],[1.4,2.7,-5.0,0,.8,6,42]],f:{HUR:'firm'},lk:{HUR:[0,3,-6]},fx:[['rain',0],['thunder11',.15]]});
scene('dim',{HUR:TH(),COUN:TC({x:5.1,z:.35,ry:-.2}),MIDGE:at(-3.9,1.4,.4,{mood:'soft'}),MOSS:at(-1.4,2.1,.15,{mode:'sit',y:.35,mood:'calm'})},{br:[.5,1],lamp:2,levf:1});
L('COUN',"You RAN up them. Shouting my name. All the way.",{c:'cu:COUN',to:'HUR',f:{COUN:'soft'},g:.1,d:.15});
L('HUR',"I was a bit out of breath.",{br:1,c:'cu:HUR',lk:{HUR:[3.2,1.8,6]},f:{HUR:'worry'},g:.25});
L('COUN',"I know. I had to put the kettle on, and wait.",{br:[1,1.5],c:'mcu:COUN',to:'HUR',f:{COUN:'happy'},g:.2,d:.3});
L('COUN',"I can build a lever. I can paint a sign. But I can't build somebody who turns up.",{br:[1.5,2.2],c:[[2.3,2.7,10.4,2.0,2.4,-.5,35],[2.1,2.7,9.6,1.8,2.4,-.5,35]],to:'HUR',f:{COUN:'soft'},g:.45,d:.35});
L('HUR',"Every time?",{br:[2.2,2.6],c:'cu:HUR',to:'COUN',f:{HUR:'soft'},g:.25,d:.15});
L('COUN',"Every time. In the snow. In the BEES. You never even rang to say you'd be late.",{br:[2.6,3.4],c:'mcu:COUN',to:'HUR',f:{COUN:'soft'},g:.1,d:.4});
B(2.9,{br:[3.4,4],mu:'stop',c:[[1.4,2.9,12.6,1.2,2.6,-1,38],[1.2,3.0,13.0,1.0,2.8,-1,38]],lk:{HUR:[2.8,1.8,7],COUN:[4.4,2,7],MIDGE:[1,9,-6],MOSS:[1,9,-6]},f:{MIDGE:'shock'},fx:[['chirp',.9],['ding',1.7]]});
L('MOSS',"Morning.",{br:4,c:'mcu:MOSS',lk:{MOSS:[-.6,2.2,8]},f:{MOSS:'soft'},g:.35,d:.4});

// ===== 11. LEAN
L('COUN',"What did you DO?",{br:4,mu:'work11',p:{COUN:TC({mood:'shock'})},c:'mcu:COUN',to:'HUR',f:{COUN:'shock'},g:.05});
L('HUR',"NOTHING! I'm just STANDING here!",{br:4,c:'mcu:HUR',to:'COUN',f:{HUR:'scared'},a:{HUR:'slumpL11b'},g:.03});
L('MIDGE',"He's LEANING! On the other SIDE!",{br:4,c:[[.4,2.8,11.6,.4,2.3,-1,37],[.4,2.8,11.2,.4,2.3,-1,37]],lk:{MIDGE:'HUR',COUN:[0,2.6,-1]},a:{MIDGE:'pointR11',HUR:'slumpL11b'},g:.05});
L('HUR',"It goes UP?",{br:4,c:'cu:HUR',lk:{HUR:[1.0,2.8,3]},f:{HUR:'shock'},a:{HUR:'slumpL11b'},g:.1});
L('COUN',"I never tried. Up isn't really my side of the business.",{br:4,mu:'stop',c:'mcu:COUN',lk:{COUN:[3.6,2.2,7]},f:{COUN:'worry'},g:.25,d:.3});
L('HUR',"What do I DO?",{br:4,c:'cu:HUR',to:'COUN',f:{HUR:'worry'},a:{HUR:'slumpL11b'},g:.05,d:.05});
L('COUN',"Colin. LEAN on it.",{br:4,c:'cu:COUN',to:'HUR',f:{COUN:'firm'},g:.45,d:.35});
B(4.8,{br:[4,8],mu:'rise11',c:[[2.8,2.5,8.6,2.2,2.3,0,35],[1.4,2.9,13.4,.8,3.2,-1,40]],a:{HUR:'heave11',MIDGE:'cheer'},f:{HUR:'firm',COUN:'shock',MIDGE:'joy'},lk:{HUR:[2,3,8],COUN:[1,9,-6],MOSS:[1,9,-6]},fx:[['creak',.1],['ding',.9],['ding',1.7],['ding',2.5],['ding',3.3]]});
scene('beach',{CLIVE:BV({x:.2})},{br:[8,9.4],crab:'cheer',key:0});
B(1.7,{c:[[0,3.4,14,0,2.0,-3,40],[0,3.2,13,0,2.2,-3,40]],a:{CLIVE:'cheer'},f:{CLIVE:'joy'},lk:{CLIVE:[0,8,-9]},fx:[['cheer',.1]]});
L('CLIVE',"That's more LIKE it!",{br:9.4,crab:'cheer',c:'mcu:CLIVE',lk:{CLIVE:[.8,2.4,7]},a:{CLIVE:'cheer'},f:{CLIVE:'joy'},g:.05});
scene('dim',{HUR:TH({mood:'joy'}),COUN:TC({mood:'happy'}),MIDGE:at(-3.9,1.4,.4,{mood:'joy'}),MOSS:at(-1.4,2.1,.15,{mode:'sit',y:.35,mood:'soft'})},{br:10});
L('HUR',"HURRAH!",{br:[9.4,11],mu:'burst11',c:[[1.0,2.8,12.4,.8,3.0,-1,40],[1.0,2.8,13.6,.8,3.6,-1,42]],a:{HUR:'heave11',MIDGE:'cheer',COUN:'clap'},lk:{HUR:[2,4,8]},g:.1,d:.6,fx:[['ding',.3]]});
L('COUN',"That's ELEVEN! Back a bit!",{br:[11,10],brt:[.6,1.6],shades:1,c:'mcu:COUN',lk:{COUN:'HUR'},f:{COUN:'tired'},a:{COUN:'shield11'},g:.1,d:.2,fx:[['ding',1.6]]});
L('COUN',"Ah.",{br:10,mu:'stop',mug:1,c:'mcu:COUN',a:{COUN:'lift11'},lk:{COUN:[4.6,2.3,3]},f:{COUN:'shock'},g:.7,d:.3,fx:[['tink',.3]]});
L('HUR',"Is that the KEY?",{br:10,c:'cu:HUR',to:'COUN',f:{HUR:'suspicious'},a:{HUR:'none9'},g:.1,d:.1});
L('COUN',"It's a spoon.",{br:10,mug:1,c:'cu:COUN',a:{COUN:'lift11'},lk:{COUN:[4.0,2.4,7]},f:{COUN:'proud'},g:.35,d:.45});

// ===== 12. THE BAND
const EC=(o={})=>at(1.5,1.2,-.1,{mood:'worry',...o}),EH=(o={})=>at(-1.4,1.2,.1,{mood:'worry',...o}),EM=(o={})=>at(-3.6,1.6,.25,{mood:'tired',...o});
scene('town',{COUN:EC(),HUR:EH(),MIDGE:EM(),BERT:at(4.5,2.4,-.9,{mood:'angry'}),LEEK:at(5.6,3.0,-.9,{mood:'suspicious'})},{br:10,crowd:'gasp'});
L('BERT',"THERE she is! SHE turned the sun off! It's ALWAYS her!",{mu:'parade11',c:[[-2.4,4.2,17.5,.2,2.2,-1,40],[0,3.2,13.6,.4,1.9,0,38]],a:{BERT:'point'},to:'COUN',lk:{HUR:'BERT',MIDGE:'BERT'},g:1.2,fx:[['argue',.2]]});
L('LEEK',"I had to put a COAT on.",{mu:'stop',c:'mcu:LEEK',to:'COUN',f:{LEEK:'angry'},g:.1,d:.2});
L('COUN',"Go on, then. I shake my fist, you wave. It's what we do.",{c:'two:HUR,COUN',to:'HUR',lk:{HUR:'COUN'},f:{COUN:'tired'},g:.15});
L('COUN',"CURSE you, Captain Hur...",{c:'mcu:COUN',lk:{COUN:[0,2.6,8]},a:{COUN:'fist11'},f:{COUN:'angry'},g:.1,d:.02});
L('HUR',"No.",{c:'cu:HUR',lk:{HUR:[.6,2.2,7]},f:{HUR:'firm'},g:.1,d:.4});
L('HUR',"It wasn't her. It was me. I leaned on it.",{c:'mcu:HUR',to:'BERT',f:{HUR:'worry'},g:.3,d:.3});
L('HUR',"There was a SIGN.",{c:'cu:HUR',lk:{HUR:[.6,2.0,7]},f:{HUR:'sad'},g:.3,d:.3});
L('LEEK',"What did SHE do?",{c:'mcu:LEEK',to:'HUR',f:{LEEK:'neutral'},g:.2});
L('HUR',"She helped me put it back. On her day OFF.",{c:'mcu:HUR',lk:{HUR:'LEEK'},f:{HUR:'soft'},g:.15,d:.3});
B(1.6,{crowd:'mute8',c:[[.4,3.2,15.0,.4,1.9,-2,38],[.4,3.2,14.6,.4,1.9,-2,38]],fx:[['cough10',.6]]});
L('LEEK',"Was it the last second?",{crowd:'mute8',c:'mcu:LEEK',to:'HUR',f:{LEEK:'suspicious'},g:.15});
L('HUR',"It was a bit after that.",{crowd:'mute8',c:'cu:HUR',to:'LEEK',f:{HUR:'sad'},g:.3,d:.3});
L('BERT',"Boo?",{crowd:'stand',c:'cu:BERT',to:'HUR',f:{BERT:'worry'},g:.25,d:.25});
B(1.7,{crowd:'pans0',boo:1,c:[[0,3.0,13.0,.2,2.0,-1,38],[0,3.0,12.4,.2,2.0,-1,38]],a:{HUR:'gasp',BERT:'cheer'},f:{HUR:'shock',BERT:'joy',COUN:'shock'},fx:[['boo11',.05]]});
L('HUR',"They're BOOING me.",{boo:1,c:'cu:HUR',to:'COUN',f:{HUR:'shock'},g:.05});
L('COUN',"Yes. How is it?",{c:'mcu:COUN',to:'HUR',f:{COUN:'soft'},g:.15});
L('HUR',"It's very LOUD.",{c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.1,d:.1});
L('COUN',"Chin up. Narrow the eyes. Now, the fist.",{c:'two:HUR,COUN',lk:{HUR:[-1,3,8],COUN:'HUR'},a:{HUR:'fist11'},f:{HUR:'suspicious',COUN:'proud'},g:.1});
L('HUR',"CURSE you... very nice PEOPLE!",{mu:'doom11',c:'mcu:HUR',lk:{HUR:[0,2.4,8]},a:{HUR:'fist11'},f:{HUR:'angry'},g:.1,d:.15});
L('COUN',"We'll work on it.",{mu:'stop',c:'cu:COUN',to:'HUR',f:{COUN:'happy'},g:.2,d:.2});
L('LEEK',"Thank you for putting the sun back.",{p:{LEEK:at(2.9,2.1,-1.0,{mood:'happy'})},flower:1,c:[[2.2,2.6,9.2,2.1,1.8,1.2,34],[2.2,2.6,8.8,2.1,1.8,1.2,34]],a:{LEEK:'offer'},to:'COUN',lk:{COUN:'LEEK'},f:{COUN:'shock'},g:.15,d:.1});
B(1.6,{mu:'burst11',flower:2,crowd:'cheer',c:[[0,3.0,13.4,.2,2.0,-1,38],[0,3.0,12.8,.2,2.0,-1,38]],a:{HUR:'clap',MIDGE:'cheer'},f:{COUN:'scared',HUR:'joy',MIDGE:'joy',BERT:'joy',LEEK:'joy'},lk:{COUN:[0,2.6,8]},fx:[['cheer',0]]});
L('COUN',"Oh, no. Make it STOP.",{flower:2,crowd:'cheer',c:'cu:COUN',to:'HUR',f:{COUN:'scared'},g:.05});
L('HUR',"You WAVE. And you SMILE.",{flower:2,crowd:'cheer',c:'mcu:HUR',to:'COUN',a:{HUR:'wave'},f:{HUR:'joy'},g:.05});
B(1.5,{mu:'stop',flower:2,crowd:'gasp',grin:1,c:'mcu:COUN',a:{COUN:'wave11'},lk:{COUN:[0,2.6,9]},f:{COUN:'joy'},fx:[['gasp',.45]]});
L('HUR',"Less.",{flower:2,crowd:'gasp',c:'cu:HUR',to:'COUN',f:{HUR:'worry'},g:.2,d:.35});

// ===== 13. A DAY OFF
const CH2=(o={})=>at(5.6,.6,-.3,{mode:'sit',y:1.05,mood:'worry',...o});
scene('pit',{MOSS:CH(),HUR:CH2(),COUN:at(-2.3,.2,.45,{mood:'soft'}),MIDGE:at(-4.5,1.9,.5,{mood:'neutral'})},{chair:2,capeon:1,mug:1});
B(2.8,{mu:'lounge11',c:[[-.6,3.4,15.4,1.2,2.2,0,38],[.4,3.0,13.2,1.6,2.0,0,38]],a:{MOSS:'nap',HUR:'jig11'},lk:{HUR:[5,2.4,8],COUN:'HUR',MIDGE:'HUR'},fx:[['bubble',.4],['bubble',1.7]]});
L('COUN',"How is it?",{c:'mcu:COUN',to:'HUR',f:{COUN:'happy'},g:.1});
L('HUR',"I haven't done ANYTHING for four minutes.",{c:'mcu:HUR',to:'COUN',a:{HUR:'jig11'},f:{HUR:'scared'},g:.15});
L('COUN',"That's it. That's the whole thing.",{c:'cu:COUN',to:'HUR',f:{COUN:'soft'},g:.15,d:.25});
L('MIDGE',"Sir! There's a cat up a tree!",{c:'mcu:MIDGE',to:'HUR',a:{MIDGE:'phone11'},f:{MIDGE:'shock'},g:.1});
B(1.8,{mu:'stop',c:'mcu:HUR',a:{HUR:'twitch11'},lk:{HUR:'MIDGE'},f:{HUR:'shock'},sh:.01,fx:[['creak',.2],['creak',.9]]});
L('HUR',"Midge. You go.",{c:'cu:HUR',to:'MIDGE',f:{HUR:'soft'},g:.35,d:.25});
L('MIDGE',"ME?",{capeon:2,c:'cu:MIDGE',to:'HUR',f:{MIDGE:'shock'},g:.15,d:.15});
L('MIDGE',"HURRAH!",{capeon:2,mu:'hero11',p:{MIDGE:at(-3.6,1.6,1.2,{mood:'joy',act0:'fly11'})},m:{MIDGE:{x:9.5,z:2.6,y:6.4,keep:1,slide:1,lin:1}},c:[[1.0,3.2,14.6,1.2,2.6,0,38],[1.0,3.2,14.4,1.2,2.6,0,38]],lk:{MOSS:'MIDGE',HUR:'MIDGE',COUN:'MIDGE'},f:{HUR:'proud',COUN:'happy'},g:.05,d:.45,fx:[['whoosh',.1]]});
L('COUN',"I found the key.",{mu:'lounge11',capeon:3,p:{MIDGE:null,COUN:at(-1.65,.85,.3,{mood:'happy'})},keyh:1,c:'mcu:COUN',to:'MOSS',a:{COUN:'lift11'},g:.2,d:.1});
L('MOSS',"Lower, please.",{capeon:3,c:'mcu:MOSS',to:'COUN',g:.3,d:.1});
B(2.1,{capeon:3,keyh:2,low:[0,1],c:[[1.6,2.4,10.2,1.8,1.7,.4,35],[1.6,2.2,9.8,1.8,1.5,.4,35]],a:{COUN:'crank11'},lk:{COUN:[-.6,1.2,1.6],HUR:'MOSS'},f:{MOSS:'calm'},fx:[['ratchet11',.3],['clunk',1.5]]});
L('MOSS',"Good.",{capeon:3,low:1,c:'cu:MOSS',lk:{MOSS:[1.8,2.0,8]},f:{MOSS:'soft'},g:.5,d:.5,fx:[['bubble',.1]]});
L('HUR',"Citizen? Would you LIKE to be saved?",{capeon:3,low:1,c:'mcu:HUR',to:'MOSS',f:{HUR:'neutral'},g:.2});
L('MOSS',"No.",{capeon:3,low:1,c:'cu:MOSS',to:'HUR',g:.4,d:.2});
L('HUR',"Right. Just asking.",{capeon:3,low:1,c:'cu:HUR',lk:{HUR:[5.0,2.4,8]},f:{HUR:'happy'},a:{HUR:'none9'},g:.2,d:.3});
L('HUR',"What are you doing tomorrow?",{capeon:3,low:1,c:'mcu:HUR',to:'COUN',f:{HUR:'happy'},g:.25});
L('COUN',"Ten o'clock. I'm stealing the SEA.",{capeon:3,low:1,c:'mcu:COUN',to:'HUR',f:{COUN:'proud'},g:.15,d:.1});
L('HUR',"You FIEND. Will there be a lever?",{capeon:3,low:1,c:'cu:HUR',to:'COUN',f:{HUR:'joy'},g:.1});
L('COUN',"There's ALWAYS a lever.",{capeon:3,low:1,c:'cu:COUN',to:'HUR',f:{COUN:'happy'},g:.2,d:.3});
L('HUR',"I'd better get some sleep. All those STAIRS.",{capeon:3,low:1,c:'mcu:HUR',lk:{HUR:[5.2,2.4,8]},f:{HUR:'soft'},g:.2,d:.15});
L('COUN',"Colin. There's a lift, you know.",{capeon:3,low:1,mu:'stop',c:'cu:COUN',lk:{COUN:[-1.0,2.2,7]},f:{COUN:'smug'},g:.5,d:.5});
L('HUR',"WHAT?",{capeon:3,low:1,c:'cu:HUR',to:'COUN',f:{HUR:'shock'},g:.35,d:.3});
B(9.0,{end:1,mu:'end11',c:[0,3,10,0,2,0,36]});
