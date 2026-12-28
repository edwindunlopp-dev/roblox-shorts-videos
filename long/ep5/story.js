// EPISODE 5 - "We Accidentally Stole a Capybara". A heist told as three police confessions that do not match, then the truth. Led by newcomers: thieves MAGS (magpie), TINY (rhino), NOODLE (ferret) and INSPECTOR DROOP (bloodhound).
// Secret: it was the gang's LAST job, and every one of them (and the inspector) quietly spoiled it so that it would not be over.
// Voices ending in V = voice-over of that person; MAGSB = Mags as Tiny remembers her; NOODLEH = Noodle as Noodle remembers himself. `as` = whose mouth moves.
// Flags: ver 1/2/3 = whose version (frame + label), ver 4 = the truth; sz = remembered size of a character; van/lamp props are read in sets.js and film.js.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
// room
const mags=(o={})=>at(-1.95,-.35,.08,{mode:'sit',y:.55,mood:'smug',...o}),tiny=(o={})=>at(.15,-.6,0,{mode:'sit',y:.3,mood:'worry',...o}),nood=(o={})=>at(2.1,-.35,-.08,{mode:'sit',y:.62,mood:'worry',...o}),droop=(o={})=>at(-4.3,1.2,.72,{mood:'tired',...o}),moss=(o={})=>at(4.7,-.9,-.35,{mode:'sit',y:.95,mood:'calm',...o});
const trio=(o={})=>({MAGS:mags(o),TINY:tiny(o),NOODLE:nood(o),DROOP:droop(),MOSS:moss()});
const solo=(n,o={})=>({[n]:n==='MAGS'?mags({x:0,...o}):n==='TINY'?tiny({x:0,...o}):nood({x:0,...o}),DROOP:droop({x:-3.3}),MOSS:moss()});
const RW=[[-.5,3.7,12.6,0,2.2,-1,38],[0,3.5,11.6,0,2.2,-1,38]];

// ===== 1. COLD OPEN
scene('room',{MAGS:mags({mood:'smug'}),TINY:tiny(),NOODLE:nood({mood:'scared'}),DROOP:droop()},{evs:1});
L('DROOP',"Let me see if I have this right.",{mu:'noir',fadeIn:.5,g:1.5,c:[[-.8,4.0,13.6,0,2.4,-1,38],[-.3,3.6,11.8,0,2.2,-1,38]],to:'MAGS',fx:[['fluoro',0]]});
L('DROOP',"On Tuesday night, you three broke into the best guarded museum in the world.",{c:'mcu:DROOP',to:'MAGS'});
L('MAGS',"Allegedly.",{c:'cu:MAGS',to:'DROOP',f:{MAGS:'smug'},g:.3,d:.2});
L('DROOP',"Past the guard. Past the lasers. And out through the roof, with this.",{c:'two:DROOP,MAGS',dx:.1,to:'MAGS',lk:{MAGS:'DROOP'}});
B(1.7,{evs:2,mu:'stop',c:[[4.2,2.8,5.6,4.7,2.4,-1,34],[4.3,2.8,4.9,4.7,2.5,-1,34]],p:{MOSS:moss()},fx:[['whoosh',.25],['towel',.8]]});
L('MOSS',"Hello.",{evs:3,c:'cu:MOSS',an:.05,lk:{MOSS:[3,3,9]},g:.5,d:.7});
L('DROOP',"That is a capybara.",{evs:3,c:'cu:DROOP',f:{DROOP:'tired'},to:'MOSS',d:.2});
L('TINY',"Yes. We noticed.",{evs:3,c:'mcu:TINY',f:{TINY:'worry'},to:'DROOP',g:.3,d:.3});
L('DROOP',"And on Wednesday night, you broke in again.",{evs:3,mu:'noir',c:'mcu:DROOP',f:{DROOP:'suspicious'},to:'NOODLE'});
L('NOODLE',"Yes.",{evs:3,c:'cu:NOODLE',f:{NOODLE:'scared'},to:'DROOP',g:.2,d:.1});
L('DROOP',"To steal what?",{evs:3,c:'cu:DROOP',f:{DROOP:'suspicious'},to:'MAGS',g:.2});
B(1.7,{evs:3,mu:'stop',c:[[.1,2.9,7.6,.1,2.5,-.5,36],[.1,2.9,7.0,.1,2.5,-.5,36]],lk:{MAGS:'NOODLE',NOODLE:'TINY',TINY:'MAGS'},f:{MAGS:'worry',NOODLE:'scared'},fx:[['tick',.2],['tick',.9]]});
L('TINY',"Nothing. We were putting him back.",{evs:3,c:'cu:TINY',f:{TINY:'sad'},to:'DROOP',g:.2,d:.5});
B(3.0,{title:1,mu:'title5',c:[0,3,10,0,2.6,0,36],fx:[['thud',0]]});

// ===== 2. WHO DID IT
scene('room',trio(),{evs:3});
L('DROOP',"Twenty-two years I have been one step behind you. Two hundred and eleven robberies. And never one mistake.",{mu:'noir',c:[[-6.3,4.7,.2,-6.1,4.7,-4,34],[-6.6,3.2,8.0,-4.3,2.7,0,36]],to:'MAGS'});
L('MAGS',"Thank you, Basil.",{c:'mcu:MAGS',f:{MAGS:'proud'},to:'DROOP'});
L('DROOP',"So what went wrong on Tuesday?",{c:'mcu:DROOP',f:{DROOP:'firm'},to:'MAGS',d:.1});
L('MAGS',"Tiny.",{c:'cu:MAGS',a:{MAGS:'pointL2'},to:'TINY',f:{MAGS:'firm'},g:.05,d:0});
L('TINY',"Noodle.",{c:'cu:TINY',to:'NOODLE',f:{TINY:'worry'},g:.05,d:0});
L('NOODLE',"Mags!",{c:'cu:NOODLE',to:'MAGS',f:{NOODLE:'shock'},g:.05,d:.2});
L('DROOP',"One at a time.",{c:'cu:DROOP',f:{DROOP:'tired'},to:'TINY',g:.4,d:.5,fx:[['sigh',0]]});

// ===== 3. MAGS'S VERSION
scene('room',solo('MAGS'),{evs:3,rec:1});
L('DROOP',"From the beginning, please. And I want the truth.",{c:[[-.9,3.2,10.0,-1.0,2.3,-.5,36],[-.9,3.1,9.4,-1.0,2.3,-.5,36]],to:'MAGS',fx:[['door',0],['clunk',.3]]});
L('MAGS',"Inspector. I have never told a lie in my life.",{c:'cu:MAGS',an:.05,f:{MAGS:'smug'},to:'DROOP',g:.2,d:.4,mu:'stop'});
scene('hide',{MAGS:at(0,-.55,0,{mode:'sit',y:.72,mood:'proud'}),TINY:at(-2.7,1.0,.75,{mood:'happy'}),NOODLE:at(2.6,1.2,-.75,{mood:'joy'})},{ver:1,dark:1});
L('MAGSV',"It was a night like black velvet. I had gathered my team.",{mu:'caper',c:[[-3,5.0,15,0,3.4,-1.5,38],[-.8,3.8,12.2,0,2.8,-1.5,38]],lk:{TINY:'MAGS',NOODLE:'MAGS'},a:{TINY:'clasp',NOODLE:'clasp'}});
L('NOODLE',"Oh, Mags. You are so clever, and we are so lucky.",{c:'mcu:NOODLE',an:.5,to:'MAGS',f:{NOODLE:'joy'},a:{NOODLE:'clasp'}});
L('TINY',"I am very big, and I break things.",{c:'mcu:TINY',an:-.5,to:'MAGS',f:{TINY:'happy'},d:.2});
L('DROOP',"Did he really say that?",{set:'room',reset:solo('MAGS'),evs:3,rec:1,ver:0,dark:0,c:'cu:DROOP',f:{DROOP:'suspicious'},to:'MAGS',mu:'stop'});
L('MAGS',"It was implied.",{evs:3,rec:1,c:'mcu:MAGS',f:{MAGS:'smug'},to:'DROOP',g:.2});
scene('hide',{MAGS:at(0,.9,0,{mood:'proud'}),TINY:at(-2.6,.8,.75,{mood:'happy'}),NOODLE:at(2.5,1.0,-.75,{mood:'happy'})},{ver:1,dark:1,holo:1});
L('MAGS',"The Golden Bear! Solid gold! Tomorrow, the whole city comes to see it. Tonight, it is asleep under a sheet.",{mu:'caper',c:[[-.6,3.6,10.6,.1,2.9,0,36],[-.2,3.4,9.6,.1,2.9,0,36]],a:{MAGS:'present'},lk:{MAGS:[0,3,9],TINY:[.4,4.8,0],NOODLE:[.4,4.8,0]}});
L('MAGS',"It is worth more than everything we have ever taken. After this, we never have to work again.",{holo:0,c:'mcu:MAGS',an:0,f:{MAGS:'proud'},lk:{MAGS:[0,3,9]}});
B(1.9,{holo:0,mu:'stop',c:[[0,3.0,8.8,0,2.6,.5,40],[0,3.0,8.4,0,2.6,.5,40]],f:{TINY:'sad',NOODLE:'worry',MAGS:'neutral'},lk:{TINY:[-1.6,.6,4],NOODLE:[1.4,.6,4],MAGS:[0,3,9]},fx:[['tick',.4],['tick',1.2]]});
L('MAGS',"One last job.",{holo:0,c:'cu:MAGS',an:0,f:{MAGS:'neutral'},lk:{MAGS:[.6,2.8,9]},g:.2,d:.3});
L('TINY',"Hooray.",{holo:0,c:'cu:TINY',an:-.3,f:{TINY:'sad'},lk:{TINY:[0,1.4,6]},g:.3,d:.1});
L('NOODLE',"Hooray.",{holo:0,c:'cu:NOODLE',an:.3,f:{NOODLE:'worry'},lk:{NOODLE:[0,1.4,6]},g:.1,d:.5});
scene('roof',{MAGS:at(-6.4,.3,1.57,{mood:'proud',y:.0})},{ver:1});
L('MAGSV',"I crossed the roof like a whisper.",{mu:'caper',c:[[-2,2.4,12.5,0,3.0,-3,40],[1,2.4,12.0,.6,3.0,-3,40]],lin:1,a:{MAGS:'flip'},m:{MAGS:{x:-1.0,z:.6,lin:1}},p:{TINY:at(2.6,-.4,.2,{mood:'worry'}),NOODLE:null},fx:[['whoosh',.3],['whoosh',1.2]]});
L('MAGSV',"Tiny had one job. One small lock. It took him forty minutes.",{c:[[1.2,2.8,8.0,1.4,1.9,.4,36],[1.3,2.8,7.4,1.5,1.9,.4,36]],p:{MAGS:at(-.7,1.1,.7,{mood:'firm',act0:'hips'}),TINY:at(2.7,1.0,-.35,{mode:'sit',y:0,mood:'worry',act0:'picklock'})},lk:{MAGS:'TINY',TINY:[1.7,.6,1.4]},fx:[['tick',.4],['tick',.8],['clunk',1.7]]});
L('MAGS',"Tiny?",{c:'mcu:MAGS',an:0,f:{MAGS:'firm'},to:'TINY',g:.1});
L('TINY',"Nearly.",{c:'mcu:TINY',an:0,f:{TINY:'worry'},lk:{TINY:[1.4,.6,2.4]},g:.2,d:.3,fx:[['clunk',.1]]});
scene('room',solo('MAGS'),{evs:3,rec:1});
L('DROOP',"Tiny once opened the Bank of Ostrova in four seconds.",{mu:'stop',c:'mcu:DROOP',f:{DROOP:'suspicious'},to:'MAGS',a:{DROOP:'write'},pad:1});
L('MAGS',"I know. I was worried about him, actually.",{c:'mcu:MAGS',f:{MAGS:'worry'},lk:{MAGS:[-1,1.6,5]},g:.3,d:.4});
scene('gal',{MAGS:at(.2,.4,0,{y:7,mood:'smug',act0:'rope'})},{ver:1,night:1,sheets:1,rope:1,lz:0});
L('MAGSV',"I came down like a spider. A beautiful spider.",{mu:'caper',c:[[-1.4,2.8,13.5,0,4.2,-1,40],[-.6,3.0,11.6,.2,2.8,-1,40]],m:{MAGS:{x:.2,z:.4,y:1.0,slide:1,keep:1,lin:1}},fx:[['zip',.2]]});
B(4.6,{lz:1,rope:0,mu:'tango',p:{MAGS:at(-4.6,1.3,.7,{y:0,mood:'smug',act0:'tango'})},m:{MAGS:{x:3.9,z:1.6,slide:1,keep:1,lin:1}},c:[[-1.5,2.4,12.0,-.6,2.2,0,40],[1.5,2.4,11.4,.6,2.2,0,40]],lin:1,fx:[['hum',0]]});
L('MAGSV',"And there it was. I said, take it. They took it. We were gone in ninety seconds.",{lz:0,mu:'caper',c:[[-2.4,3.2,10.6,-2.2,2.0,-1,38],[-1.4,3.1,9.4,-2.4,2.0,-1,38]],p:{MAGS:at(.2,.2,-.9,{y:0,mood:'proud',act0:'offer'}),TINY:at(-4.9,.2,1.1,{mood:'happy',act0:'carryreach'})},lk:{MAGS:[-2.8,1.6,-1.4],TINY:[-2.8,1.6,-1.4]}});
scene('room',solo('MAGS'),{evs:3,rec:1});
L('DROOP',"And you never looked under the sheet?",{mu:'stop',c:'mcu:DROOP',f:{DROOP:'suspicious'},to:'MAGS',g:.3});
B(1.1,{c:'cu:MAGS',an:.05,f:{MAGS:'worry'},lk:{MAGS:[-.4,1.8,6]},fx:[['tick',.4]]});
L('MAGS',"One never looks, Inspector. It's bad manners.",{c:'cu:MAGS',an:.05,f:{MAGS:'smug'},to:'DROOP',g:.1,d:.4});

// ===== 4. TINY'S VERSION
scene('room',solo('TINY',{act0:'knit'}),{evs:3,rec:1,knit:1});
L('DROOP',"What are you making?",{mu:'noir',c:[[-1.0,3.3,10.2,-1.0,2.4,-.5,36],[-.8,3.2,9.6,-1.0,2.4,-.5,36]],to:'TINY',fx:[['door',0]],g:.5});
L('TINY',"A scarf. I get nervous, and then there's a scarf.",{c:'mcu:TINY',an:-.1,f:{TINY:'worry'},to:'DROOP',lk:{TINY:[-1.8,2.2,3]}});
L('DROOP',"Tell me about Tuesday.",{c:'mcu:DROOP',to:'TINY',f:{DROOP:'neutral'}});
L('TINY',"Well. It was very loud.",{c:'cu:TINY',an:-.05,f:{TINY:'worry'},to:'DROOP',g:.4,d:.3,mu:'stop'});
scene('hide',{MAGS:at(-1.6,-.9,.25,{mood:'angry'}),TINY:at(.9,1.6,-.15,{mood:'soft'}),NOODLE:at(3.6,-.7,-.45,{mood:'angry'})},{ver:2,dark:1,sz:{TINY:.38,MAGS:1.55,NOODLE:1.6}});
L('MAGSB',"ONE LAST JOB!",{as:'MAGS',mu:'dainty',c:[[-.6,2.4,13.0,.2,3.2,-1,40],[-.4,2.3,11.8,.2,3.1,-1,40]],a:{MAGS:'up'},sh:.05,lk:{TINY:'MAGS'},fx:[['stomp',0]]});
L('TINYS',"Would anybody like a biscuit?",{as:'TINY',c:'mcu:TINY',an:.1,a:{TINY:'hold'},bisc:1,f:{TINY:'soft'},lk:{TINY:[.6,2.6,5]}});
L('MAGSB',"NO BISCUITS! ONLY GOLD!",{as:'MAGS',c:[.6,.9,6.4,-.9,3.6,-1,46],a:{MAGS:'fists'},f:{MAGS:'angry'},to:'TINY',sh:.05,fx:[['stomp',0]]});
L('TINYV',"And I had made everybody a sweater. So we would match.",{c:[[.9,1.4,8.4,.9,1.6,0,40],[.9,1.6,9.6,.9,2.2,0,40]],lk:{MAGS:[-1.6,1.6,2],NOODLE:[3.4,1.6,2],TINY:[.4,1.4,6]},f:{MAGS:'neutral',NOODLE:'neutral'}});
L('NOODLEB',"WHY DO WE MATCH?",{as:'NOODLE',c:'mcu:NOODLE',an:.2,f:{NOODLE:'suspicious'},to:'TINY',sh:.03});
L('TINYS',"Because we're a team.",{as:'TINY',c:'cu:TINY',an:.1,f:{TINY:'soft'},lk:{TINY:[1.6,3.2,2]},g:.3,d:.9,mu:'stop'});
scene('room',solo('TINY',{act0:'knit'}),{evs:3,rec:1,knit:1});
L('DROOP',"And the lock? Forty minutes?",{c:'two:DROOP,TINY',f:{DROOP:'suspicious'},to:'TINY'});
L('TINY',"It was a very difficult lock.",{c:'mcu:TINY',an:-.1,f:{TINY:'scared'},lk:{TINY:[1.6,1.8,5]},g:.3,d:.1});
B(2.2,{set:'roof',reset:{},ver:0,rec:0,knit:0,evs:0,hook:1,c:[[1.75,1.35,4.0,1.62,.8,1.2,24],[1.7,1.2,3.3,1.6,.72,1.2,24]],fx:[['windlow',0],['tink',1.0]]});
scene('gal',{GUARD:at(-6.6,1.6,1.57,{mood:'tired'}),MAGS:at(1.5,-.4,-.35,{mood:'firm'}),NOODLE:at(3.9,-.4,-.5,{mood:'neutral'}),TINY:at(2.7,.7,-.4,{mood:'soft'})},{ver:2,night:1,sheets:1,torch:1,sz:{TINY:.38,MAGS:1.25,NOODLE:1.3}});
L('TINYV',"Then there was the guard. Mags said, count how many times he goes past.",{mu:'dainty',c:[[-1.2,3.2,13,-.4,2.2,-.5,40],[-.6,3.1,12.2,-.2,2.2,-.5,40]],m:{GUARD:{x:-1.2,z:1.6,lin:1}},lk:{MAGS:'GUARD',NOODLE:'GUARD',TINY:'GUARD'},fx:[['slowsteps',0]]});
L('NOODLE',"One sheep.",{c:[[.2,2.9,10.4,1.0,2.0,0,38],[.4,2.9,10.0,1.2,2.0,0,38]],p:{GUARD:{x:-3.2}},m:{GUARD:{x:0,z:2.0,lin:1}},to:'GUARD',f:{NOODLE:'tired'},g:.2,fx:[['slowsteps',0]]});
L('MAGS',"Two sheep.",{c:'two:MAGS,NOODLE',f:{MAGS:'tired',NOODLE:'tired'},to:null,lk:{MAGS:[-1,1.6,3],NOODLE:[-1,1.6,3]},g:.5,d:.3,a:{NOODLE:'droopy'}});
L('TINYS',"Three...",{as:'TINY',c:'cu:TINY',an:.1,f:{TINY:'tired'},g:.4,d:.5,a:{TINY:'droopy'}});
B(3.2,{mu:'stop',p:{GUARD:at(-1.6,1.5,.9,{mood:'neutral'}),MAGS:{act0:'nap',mood:'sleep'},NOODLE:{act0:'nap',mood:'sleep'},TINY:{act0:'nap',mood:'sleep'}},c:[[.8,3.0,11.4,1.0,2.0,0,38],[1.0,3.0,10.6,1.2,2.0,0,38]],lk:{GUARD:'MAGS'},fx:[['snore',.2],['snore',1.8]]});
L('DROOP',"You fell asleep.",{set:'room',reset:solo('TINY',{act0:'knit'}),evs:3,rec:1,knit:1,ver:0,sz:null,torch:0,c:'cu:DROOP',to:'TINY',f:{DROOP:'tired'},g:.2,d:.2});
L('TINY',"He's a very good guard.",{evs:3,rec:1,knit:1,c:'cu:TINY',an:-.05,f:{TINY:'soft'},to:'DROOP',g:.2,d:.2});
scene('gal',{GUARD:at(-1.0,1.3,.9,{mood:'soft',act0:'hold'}),MAGS:at(1.5,-.4,-.35,{mood:'sleep',act0:'nap'}),NOODLE:at(3.9,-.4,-.5,{mood:'sleep',act0:'nap'}),TINY:at(2.7,.7,-.4,{mood:'sleep',act0:'nap'})},{ver:2,night:1,sheets:1,sz:{TINY:.38,MAGS:1.25,NOODLE:1.3}});
L('TINYV',"If something isn't moving, he puts a sheet on it. For the dust.",{mu:'dainty',onus:1,c:[[.4,3.1,11.6,.9,2.1,0,38],[.8,3.0,10.8,1.2,2.1,0,38]],a:{GUARD:'tuck'},fx:[['towel',1.6]],d:.5});
L('GUARD',"Sleep well, art.",{onus:2,c:'mcu:GUARD',an:.1,f:{GUARD:'soft'},lk:{GUARD:[1.6,2.6,1]},g:.3,d:.4});
scene('room',solo('TINY',{act0:'knit'}),{evs:3,rec:1,knit:1});
L('DROOP',"And you carried the bear out by yourself?",{mu:'stop',c:'mcu:DROOP',to:'TINY',f:{DROOP:'neutral'}});
L('TINY',"It wasn't hard. It was nice and warm.",{c:'mcu:TINY',an:-.1,f:{TINY:'soft'},lk:{TINY:[-1,2.0,5]},g:.2,d:.3});
B(1.5,{c:'cu:DROOP',f:{DROOP:'suspicious'},a:{DROOP:'write'},pad:1,lk:{DROOP:'TINY'},fx:[['tick',.2],['chalk',.5]]});
L('DROOP',"Warm.",{c:'cu:DROOP',f:{DROOP:'suspicious'},to:'TINY',g:.1,d:.5});

// ===== 5. NOODLE'S VERSION
scene('room',solo('NOODLE',{act0:'jitter'}),{evs:3,rec:1});
L('NOODLE',"I didn't do it, I wasn't there, and it was like that when I found it!",{mu:'noir',c:[[-.9,3.2,10.0,-1.0,2.3,-.5,36],[-.9,3.1,9.6,-1.0,2.3,-.5,36]],to:'DROOP',f:{NOODLE:'scared'},fx:[['door',0]],g:.3});
L('DROOP',"I haven't asked you anything yet.",{c:'mcu:DROOP',to:'NOODLE'});
L('NOODLE',"I'm the driver. I like to get there early.",{c:'cu:NOODLE',an:.05,f:{NOODLE:'worry'},to:'DROOP',g:.2,d:.3,mu:'stop'});
scene('street',{},{ver:3,vjump:1,sp:3});
B(3.4,{mu:'action',c:[[-5,1.2,13,0,3.4,-1,44],[4,1.4,12.5,.6,4.6,-1,44]],lin:1,sh:.05,fx:[['engine',0],['boom',.3],['boom',1.5],['skid',2.4]]});
scene('van',{NOODLE:at(1.35,.2,-.05,{mode:'sit',y:.75,mood:'smug',act0:'steer1'}),MAGS:at(-1.4,.1,.1,{mode:'sit',y:.95,mood:'shock'}),TINY:at(-.1,-1.6,0,{y:.2,mood:'shock'})},{ver:3,sp:3,shades:1,sz:{MAGS:.6,TINY:.6,NOODLE:1.15}});
L('NOODLEH',"Hold on to something, babies. I was born in third gear.",{as:'NOODLE',c:'mcu:NOODLE',an:0,f:{NOODLE:'smug'},lk:{NOODLE:[1.2,3,9]},sh:.03,fx:[['engine',0]]});
L('MAGSS',"You are the bravest one of all of us!",{as:'MAGS',c:'two:MAGS,NOODLE',f:{MAGS:'joy'},a:{MAGS:'clasp'},to:'NOODLE',lk:{NOODLE:[1.2,3,9]},sh:.03,fx:[['engine',0]]});
L('DROOP',"Noodle. It's an ice cream van.",{set:'room',reset:solo('NOODLE',{act0:'jitter'}),evs:3,rec:1,ver:0,sz:null,shades:0,mu:'stop',c:'cu:DROOP',f:{DROOP:'tired'},to:'NOODLE',g:.4,d:.2});
L('NOODLE',"It's a disguise.",{evs:3,rec:1,c:'cu:NOODLE',an:.05,f:{NOODLE:'worry'},to:'DROOP',g:.2});
L('DROOP',"It plays a song.",{evs:3,rec:1,c:'two:DROOP,NOODLE',f:{DROOP:'suspicious'},to:'NOODLE'});
L('NOODLE',"That part's broken! It comes on by itself!",{evs:3,rec:1,c:'mcu:NOODLE',f:{NOODLE:'scared'},lk:{NOODLE:[1.4,1.8,5]},d:.1});
scene('street',{},{sp:.55,jing:1});
B(3.8,{mu:'stop',c:[[-3.6,2.6,15,-.2,2.8,-1,38],[-1.6,2.6,13.6,.2,2.8,-1,38]],wins:1,fx:[['jingle',0]]});
scene('van',{NOODLE:at(1.35,.2,-.05,{mode:'sit',y:.75,mood:'worry',act0:'steer1'}),MAGS:at(-1.4,.1,.1,{mode:'sit',y:.75,mood:'angry'}),TINY:at(-.1,-1.7,0,{y:-.35,mood:'worry'})},{sp:.6,lump:1});
L('MAGS',"Turn it off! We are being sneaky!",{c:'mcu:MAGS',f:{MAGS:'angry'},to:'NOODLE',fx:[['jingle',0]]});
L('NOODLE',"It's stuck! It's completely stuck!",{c:'mcu:NOODLE',f:{NOODLE:'worry'},a:{NOODLE:'fakefix'},lk:{NOODLE:[.6,1.6,3]},fx:[['jingle',0]]});
L('TINY',"Mags? There's a queue.",{c:[[0,2.9,8.0,0,2.4,-.5,38],[0,2.9,7.6,0,2.5,-.5,38]],f:{TINY:'happy'},lk:{TINY:[-5,2.4,2],MAGS:'TINY',NOODLE:'TINY'},g:.2,fx:[['jingle',0]]});
scene('street',{BEAR:at(2.6,1.9,-.55,{mood:'happy',look:null}),RAB:at(4.5,2.0,-.6,{mood:'happy'}),DUCK:at(6.2,2.1,-.6,{mood:'happy'}),TINY:at(-1.0,.15,.35,{y:-.42,mood:'happy'})},{sp:0,jing:1,pj:1,hatch:1});
L('BEAR',"Two vanillas, please.",{c:[[.8,3.0,11.4,1.2,2.4,-.5,38],[.9,3.0,10.8,1.2,2.4,-.5,38]],to:'TINY',lk:{TINY:'BEAR'},g:.4,fx:[['jingle',0]]});
L('TINY',"Sprinkles?",{c:'mcu:TINY',an:0,f:{TINY:'joy'},to:'BEAR',a:{TINY:'holdUp'},cone:1,d:.3,fx:[['jingle',0]]});
scene('room',solo('NOODLE',{act0:'jitter'}),{evs:3,rec:1});
L('DROOP',"From the museum to your hideout is four minutes. You took two hours.",{mu:'noir',c:'mcu:DROOP',a:{DROOP:'write'},pad:1,to:'NOODLE',f:{DROOP:'suspicious'}});
L('NOODLE',"There was traffic.",{c:'cu:NOODLE',an:.05,f:{NOODLE:'worry'},to:'DROOP',g:.2});
L('DROOP',"At three in the morning.",{c:'cu:DROOP',f:{DROOP:'suspicious'},to:'NOODLE',g:.1,d:.2,mu:'stop'});
scene('street',{},{sp:.9,loopb:1});
B(5.2,{lin:1,c:[[0,2.6,13.4,.3,2.5,-1,38],[0,2.6,13.0,.3,2.5,-1,38]],fx:[['engine',0],['ding',1.0],['ding',2.7],['ding',4.4]],lapn:1});

// ===== 6. THE SHEET
scene('room',solo('MAGS',{mood:'neutral'}),{evs:3,rec:1});
L('MAGS',"And then we got home.",{mu:'stop',c:'mcu:MAGS',an:.05,to:'DROOP',f:{MAGS:'neutral'},d:.05});
scene('room',solo('TINY',{act0:'knit'}),{evs:3,rec:1,knit:1});
L('TINY',"And we all stood around it.",{c:'mcu:TINY',an:-.05,to:'DROOP',f:{TINY:'worry'},g:.05,d:.05});
scene('room',solo('NOODLE',{act0:'jitter'}),{evs:3,rec:1});
L('NOODLE',"And then we took off the sheet.",{c:'mcu:NOODLE',an:.05,to:'DROOP',f:{NOODLE:'scared'},g:.05,d:.3});
scene('hide',{MAGS:at(-2.2,1.0,.5,{mood:'proud'}),TINY:at(3.3,-.3,-.45,{mood:'worry'}),NOODLE:at(1.75,2.1,-.8,{mood:'worry'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'sleep',act0:'nap'})},{lump:1});
L('MAGS',"Twenty-two years. Two hundred and eleven jobs. And now, my friends, the last one.",{mu:'drumroll',c:[[-2.4,3.6,12.4,0,2.6,-1,38],[-1.2,3.4,11.0,0,2.5,-1,38]],lk:{MAGS:[0,3,9],TINY:[0,2,0],NOODLE:[0,2,0]},g:.4});
B(1.5,{lump:2,mu:'stop',c:[[0,3.0,9.4,0,2.5,-.5,38],[0,3.0,9.0,0,2.5,-.5,38]],a:{MAGS:'yank'},f:{MAGS:'joy'},lk:{TINY:'MOSS',NOODLE:'MOSS'},fx:[['fanfare',.1],['whoosh',.2],['towel',1.1]]});
B(2.0,{lump:0,c:[[0,2.8,7.6,0,2.4,-.5,36],[0,2.8,7.0,0,2.4,-.5,36]],f:{MAGS:'shock',TINY:'shock',NOODLE:'shock'},lk:{MAGS:'MOSS',TINY:'MOSS',NOODLE:'MOSS'},fx:[['snore',.3]]});
L('MOSS',"Hello.",{lump:0,p:{MOSS:{act0:null,mood:'calm'}},c:'cu:MOSS',an:0,lk:{MOSS:[0,3,9]},g:.6,d:.6});
L('MAGS',"Where is the bear?",{lump:0,c:'cu:MAGS',an:-.1,f:{MAGS:'shock'},to:'MOSS',g:.1});
L('MOSS',"What bear?",{lump:0,c:'mcu:MOSS',an:-.05,to:'MAGS',g:.4,d:.2});
L('NOODLE',"Maybe he's gold on the inside.",{lump:0,c:[[1.0,2.9,7.4,.9,2.3,-.3,36],[1.0,2.9,7.0,.9,2.3,-.3,36]],a:{NOODLE:'tap'},f:{NOODLE:'suspicious'},to:'MOSS',fx:[['tap',.3],['tap',.6]]});
L('MAGS',"What were you doing in a museum?",{lump:0,c:'mcu:MAGS',an:-.1,f:{MAGS:'angry'},to:'MOSS',mu:'sneak5'});
L('MOSS',"Sitting.",{lump:0,c:'mcu:MOSS',an:-.05,to:'MAGS',g:.5,d:.3});
L('MAGS',"Under a sheet?",{lump:0,c:'mcu:MAGS',an:-.1,f:{MAGS:'suspicious'},to:'MOSS'});
L('MOSS',"That came later.",{lump:0,c:'cu:MOSS',an:-.05,to:'MAGS',g:.4,d:.4});
L('NOODLE',"We stole him, and he's not even bothered! He's a professional!",{lump:0,c:'mcu:NOODLE',an:.25,a:{NOODLE:'fret'},f:{NOODLE:'scared'},to:'MAGS'});
L('MOSS',"Is that a toaster?",{lump:0,c:'cu:MOSS',an:-.05,lk:{MOSS:[-5,1.4,3]},f:{MOSS:'soft'},g:.3,d:.5});

// ===== 7. THE RANSOM CALL
scene('hide',{MAGS:at(1.7,1.4,.5,{mood:'firm',act0:'phone'}),TINY:at(-2.6,-.2,.5,{mood:'happy'}),NOODLE:at(3.9,1.0,-.6,{mood:'worry'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft'})},{toast:1,phone:1});
L('MAGS',"Somebody will want him back. And they are going to pay for him.",{mu:'sneak5',c:[[.6,3.2,10.8,1.0,2.4,-.3,38],[.8,3.1,10.0,1.2,2.4,-.3,38]],to:'NOODLE',a:{MAGS:'phone'},fx:[['ringing',1.2]],d:1.2});
scene('lobby',{GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'neutral',act0:'phone'})},{bath:1,phone:2});
L('GWEN',"The Bathhouse.",{mu:'stop',c:'mcu:GWEN',an:.1,lk:{GWEN:[1.6,2.8,8]},g:.2,d:.1});
scene('hide',{MAGS:at(1.7,1.4,.1,{mood:'firm',act0:'phone'}),NOODLE:at(3.7,1.0,-.6,{mood:'worry'}),TINY:at(-2.6,-.2,.5,{mood:'happy'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft'})},{toast:1,phone:1});
L('MAGS',"We have your capybara.",{c:'mcu:MAGS',an:0,f:{MAGS:'suspicious'},lk:{MAGS:[1.4,2.8,9]},g:.2,d:.1});
scene('lobby',{GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'neutral',act0:'phone'})},{bath:1,phone:2});
L('GWEN',"Is he sitting down?",{c:'mcu:GWEN',an:.1,lk:{GWEN:[1.6,2.8,8]},g:.3});
scene('hide',{MAGS:at(1.7,1.4,.1,{mood:'firm',act0:'phone'}),NOODLE:at(3.7,1.0,-.6,{mood:'worry'}),TINY:at(-2.6,-.2,.5,{mood:'happy'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft'})},{toast:1,phone:1});
L('MAGS',"Yes?",{c:'cu:MAGS',an:0,f:{MAGS:'worry'},lk:{MAGS:'MOSS'},g:.3});
scene('lobby',{GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'happy',act0:'phone'})},{bath:1,phone:2});
L('GWEN',"That's him.",{c:'mcu:GWEN',an:.1,lk:{GWEN:[1.6,2.8,8]},g:.1,d:.2});
scene('hide',{MAGS:at(1.7,1.4,.1,{mood:'firm',act0:'phone'}),NOODLE:at(3.7,1.0,-.6,{mood:'worry'}),TINY:at(-2.6,-.2,.5,{mood:'happy'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft'})},{toast:1,phone:1});
L('MAGS',"If you ever want to see him again, it will cost you one million dollars!",{c:'mcu:MAGS',an:0,f:{MAGS:'angry'},lk:{MAGS:[1.4,2.8,9]}});
scene('lobby',{GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'neutral',act0:'phone'})},{bath:1,phone:2});
L('GWEN',"Please hold.",{c:'cu:GWEN',an:.1,lk:{GWEN:[1.6,2.8,8]},g:.6,d:.1,fx:[['clunk',.9]]});
scene('hide',{MAGS:at(1.7,1.4,.05,{mood:'tired',act0:'phone'}),NOODLE:at(3.6,1.1,-.2,{mood:'tired'}),TINY:at(-2.5,.7,.2,{mood:'happy',act0:'sway'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft',act0:'sway'})},{toast:1,phone:1});
B(4.2,{mu:'hold',c:[[0,3.4,12.4,.2,2.4,-1,38],[.4,3.3,11.2,.4,2.4,-1,38]],lk:{MAGS:[1.4,2.8,9],NOODLE:[3,2.6,9],TINY:[-2,2.6,9]},a:{NOODLE:'sway'}});
L('NOODLE',"How long has it been?",{c:'two:MAGS,NOODLE',f:{NOODLE:'tired'},to:'MAGS',g:.2});
L('MAGS',"Four hours. I quite like the song.",{c:'mcu:MAGS',an:0,f:{MAGS:'tired'},lk:{MAGS:[1.4,2.4,9]},g:.3,d:.4});

// ===== 8. FORTY MILLION
scene('hide',{MAGS:at(-1.9,1.2,.35,{mood:'neutral'}),TINY:at(-3.5,-.5,.5,{mood:'neutral'}),NOODLE:at(2.4,1.3,-.5,{mood:'neutral'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'soft'})},{radio:1,toast:1});
L('NEWS',"The museum was robbed last night. The Golden Bear was not touched. But the thieves took the most beloved piece in the building. It is called, Capybara, Resting.",{mu:'stop',c:[[2.6,3.0,9.2,1.2,2.3,-.3,38],[1.4,3.0,8.2,.6,2.3,-.3,38]],lk:{MAGS:[5,1.5,.6],TINY:[5,1.5,.6],NOODLE:[5,1.5,.6],MOSS:[5,1.5,.6]},fx:[['radio',0]],g:.4});
L('NOODLE',"They think he's a statue!",{c:'mcu:NOODLE',an:.2,f:{NOODLE:'shock'},to:'MOSS'});
L('NEWS',"Four thousand people came to see it yesterday. One of them cried. It is worth forty million.",{c:'cu:MOSS',an:0,lk:{MOSS:[1.4,2.6,8]},fx:[['radio',0]]});
L('TINY',"Four thousand people? Did you notice?",{p:{MAGS:null},c:'mcu:TINY',f:{TINY:'worry'},to:'MOSS'});
L('MOSS',"It was a bit busy.",{c:'mcu:MOSS',an:0,to:'TINY',g:.4,d:.3});
L('MAGS',"Forty million. That's enough. We could stop tomorrow.",{p:{MAGS:at(-1.9,1.2,.35,{mood:'neutral'})},c:'mcu:MAGS',an:-.05,f:{MAGS:'neutral'},lk:{MAGS:[-.4,2.0,6]},g:.4,d:.5});
L('TINY',"Hooray.",{c:'cu:TINY',an:-.2,f:{TINY:'sad'},lk:{TINY:[-1,1.2,5]},g:.4,d:.1});
L('NOODLE',"Hooray.",{c:'cu:NOODLE',an:.2,f:{NOODLE:'sad'},lk:{NOODLE:[1,1.2,5]},g:.2,d:.4});
B(1.6,{c:'cu:MOSS',an:0,lk:{MOSS:'NOODLE'},f:{MOSS:'neutral'},fx:[['crunch',.3]]});

// ===== 9. WHAT'S THIS ONE
scene('hide',{MAGS:at(-1.35,.2,.35,{mode:'sit',y:.72,mood:'tired'}),MOSS:at(1.15,.15,-.3,{mode:'sit',y:.66,mood:'calm'}),TINY:at(-6.7,1.9,.5,{mode:'sit',y:0,mood:'sleep',act0:'nap'}),NOODLE:at(-5.5,3.0,.6,{mode:'sit',y:0,mood:'sleep',act0:'nap'})},{dark:1});
L('MOSS',"What's this one?",{mu:'attic',c:[[-1.4,3.8,13.4,-.8,2.6,-1,38],[-.6,3.4,10.8,-.2,2.4,-1,38]],a:{MOSS:'offer2'},hold5:'crown',to:'MAGS',g:1.5});
L('MAGS',"The Crown of Ostrova. Noodle got stuck in the chimney. We laughed so hard, the king came down to see if we were all right.",{hold5:'crown',c:'mcu:MAGS',an:-.05,f:{MAGS:'soft'},a:{},to:'MOSS'});
L('MOSS',"And this?",{hold5:'pot',c:'mcu:MOSS',an:.05,a:{MOSS:'offer2'},to:'MAGS',g:.3,d:.2});
L('MAGS',"The Emperor's Teapot. It rained for three days. Tiny made us all soup in it.",{hold5:'pot',c:'mcu:MAGS',an:-.05,f:{MAGS:'happy'},to:'MOSS'});
L('MOSS',"This is a doorknob.",{hold5:'knob',c:[[1.2,2.7,5.2,1.0,2.0,.8,32],[1.2,2.7,4.7,1.0,2.0,.8,32]],a:{MOSS:'offer2'},to:null,lk:{MOSS:[.9,1.7,2.4]},g:.3,d:.2});
L('MAGS',"That was our very first job. We couldn't open the door. So we stole the doorknob.",{hold5:'knob',c:'cu:MAGS',an:-.05,f:{MAGS:'joy'},to:'MOSS',d:.3});
L('MAGS',"Best night of my life.",{hold5:'knob',c:'cu:MAGS',an:-.05,f:{MAGS:'soft'},lk:{MAGS:[-.4,2.2,6]},g:.2,d:.6});
L('MOSS',"And the gold?",{c:'mcu:MOSS',an:.05,to:'MAGS',g:.2});
L('MAGS',"Oh, that's under the rug somewhere. I never look at it.",{c:'mcu:MAGS',an:-.05,f:{MAGS:'neutral'},to:'MOSS',d:.2});
B(2.0,{c:'cu:MOSS',an:.05,f:{MOSS:'neutral'},lk:{MOSS:'MAGS'}});
L('MAGS',"Don't look at me like that. Everybody stops one day. Tiny will have his wool shop. Noodle will live by the sea. We'll send each other cards.",{c:[[-.9,2.9,7.6,-1.0,2.4,0,34],[-1.0,2.9,6.6,-1.1,2.45,0,34]],f:{MAGS:'sad'},lk:{MAGS:[-3.6,1.4,3]},d:.4});
L('MOSS',"And you?",{c:'cu:MOSS',an:.05,to:'MAGS',g:.6,d:.4});
B(3.2,{c:[[-5.0,2.7,10.6,-6.0,1.5,2,34],[-5.2,2.6,9.4,-6.1,1.5,2,34]],fx:[['snore',.3]]});
L('MAGS',"Go to sleep, capybara.",{c:'cu:MAGS',an:-.05,f:{MAGS:'sad'},lk:{MAGS:[-3.6,1.4,3]},g:.4,d:1.0});

// ===== 10. PUT HIM BACK
scene('hide',{MAGS:at(-2.1,1.0,.45,{mood:'tired'}),TINY:at(3.4,-.3,-.45,{mood:'neutral'}),NOODLE:at(1.75,2.0,-.7,{mood:'tired'}),MOSS:at(0,-.5,0,{mode:'loaf',y:1.0,mood:'calm'})},{toast:1});
L('MOSS',"I should go back.",{mu:'stop',c:[[-.4,3.3,10.8,.2,2.4,-.5,38],[-.2,3.2,10.2,.2,2.4,-.5,38]],to:'MAGS',g:.5,d:.1,fx:[['birds',0]]});
L('MAGS',"Back where?",{c:'mcu:MAGS',an:-.05,f:{MAGS:'neutral'},to:'MOSS'});
L('MOSS',"My bench. I wasn't finished.",{c:'mcu:MOSS',an:-.05,to:'MAGS',g:.4,d:.3});
L('NOODLE',"We can't put him back! Nobody has ever put anything back!",{c:'mcu:NOODLE',an:.2,f:{NOODLE:'shock'},to:'MAGS'});
L('TINY',"They'll have twice as many guards now. It would be the hardest job in the world.",{c:'mcu:TINY',an:.1,f:{TINY:'worry'},to:'MAGS',d:.4});
B(1.9,{mu:'caper2intro',c:[[0,3.0,8.6,0,2.5,.2,40],[0,3.0,8.0,0,2.5,.2,40]],lk:{MAGS:'TINY',TINY:'NOODLE',NOODLE:'MAGS',MOSS:[0,3,9]},f:{MAGS:'neutral',TINY:'neutral',NOODLE:'neutral'}});
L('MAGS',"We would need a very good plan.",{c:'cu:MAGS',an:-.05,f:{MAGS:'happy'},to:'TINY',g:.1});
L('NOODLE',"I'll get the van!",{c:'mcu:NOODLE',an:.2,f:{NOODLE:'joy'},a:{NOODLE:'cheer'},to:'MAGS',g:.05,d:.05});
L('TINY',"I'll get the wool!",{c:'mcu:TINY',an:.1,f:{TINY:'joy'},a:{TINY:'cheer'},to:'MAGS',g:.05,d:.1});
L('MAGS',"One last job!",{c:[0,3.0,8.8,0,2.5,.2,40],a:{MAGS:'up'},f:{MAGS:'joy',TINY:'joy',NOODLE:'joy'},lk:{TINY:'MAGS',NOODLE:'MAGS'},g:.05,d:0});
B(1.4,{c:[0,2.9,8.4,0,2.5,.2,40],a:{MAGS:'cheer',TINY:'cheer',NOODLE:'cheer'},f:{MAGS:'joy',TINY:'joy',NOODLE:'joy'},fx:[['cheer',0]]});

// ===== 11. THE HEIST, BACKWARDS
scene('street',{},{sp:1.5});
B(2.6,{mu:'caper2',c:[[4,2.4,13,0,2.6,-1,40],[-3,2.4,12.6,0,2.6,-1,40]],lin:1,fx:[['engine',0]]});
scene('roof',{TINY:at(2.7,1.0,-.35,{mode:'sit',y:0,mood:'firm',act0:'picklock'}),MAGS:at(-.7,1.1,.7,{mood:'happy'}),NOODLE:at(-2.9,1.3,.8,{mood:'happy'}),MOSS:at(-5.0,.9,.9,{mood:'calm'})},{});
L('TINY',"Open.",{c:[[.2,2.9,10.4,-.4,2.0,.4,38],[.4,2.9,9.8,-.2,2.0,.4,38]],f:{TINY:'proud'},to:'MAGS',g:.6,d:.1,fx:[['clunk',.45]]});
L('MAGS',"Four seconds! He's back!",{c:'mcu:MAGS',an:0,f:{MAGS:'joy'},to:'TINY'});
scene('gal',{MOSS:at(.2,.4,0,{y:7,mood:'soft',act0:'dangle'})},{night:1,sheets:3,rope:2,lz:1});
B(3.0,{c:[[-1.4,2.8,13.5,0,4.2,-1,40],[-.6,2.8,12.0,.2,2.8,-1,40]],m:{MOSS:{x:.2,z:.4,y:.05,slide:1,keep:1,lin:1}},fx:[['zip',.2]]});
B(3.6,{rope:0,p:{MOSS:at(3.6,1.2,-1.45,{mood:'calm',act0:null})},m:{MOSS:{x:-1.4,z:1.2,lin:1}},c:[[1.0,2.4,11.4,.8,2.0,0,40],[-.8,2.4,11.0,-.4,2.0,0,40]],lin:1,fx:[['slowsteps',0]]});
scene('gal',{MOSS:at(-2.8,-1.4,0,{mode:'loaf',y:1.0,mood:'soft'}),MAGS:at(-5.1,.3,.75,{mood:'soft'}),TINY:at(-.4,-.3,-.5,{mood:'soft'}),NOODLE:at(.9,1.1,-.8,{mood:'soft'})},{night:1,sheets:3,scf:0});
L('TINY',"I finished this. It's for you. So you match.",{mu:'jslow',c:[[-1.0,2.9,8.4,-1.6,2.3,-.6,36],[-1.2,2.8,7.6,-1.8,2.3,-.6,36]],a:{TINY:'offerL'},scarf:1,to:'MOSS',f:{TINY:'soft'},g:.4});
L('MOSS',"It's a good scarf.",{scf:1,c:'mcu:MOSS',an:.05,f:{MOSS:'soft'},to:'TINY',g:.5,d:.5});
L('MAGS',"Well. We should go.",{scf:1,c:'mcu:MAGS',an:-.2,f:{MAGS:'worry'},to:'TINY',g:.4,d:.2});
L('NOODLE',"Yes. Definitely.",{scf:1,c:'mcu:NOODLE',an:.2,f:{NOODLE:'sad'},to:'MAGS',g:.3,d:.2});
B(3.2,{scf:1,c:[[-1.8,3.2,11.4,-1.8,2.1,-.5,38],[-1.8,3.2,11.0,-1.8,2.1,-.5,38]],lk:{MAGS:'NOODLE',TINY:'MAGS',NOODLE:'TINY',MOSS:[0,2.6,8]},f:{MAGS:'worry',TINY:'worry',NOODLE:'worry'},fx:[['tick',.6],['tick',1.4],['tick',2.2]]});
L('TINY',"We're not going.",{scf:1,c:'cu:TINY',an:.1,f:{TINY:'worry'},to:'MAGS',g:.1,d:.4});
L('DROOP',"No.",{scf:1,mu:'stop',c:[[2.4,2.7,6.6,3.0,2.0,-1.2,34],[2.5,2.7,6.0,3.0,2.0,-1.2,34]],p:{DROOP:at(5.6,-1.2,-.45,{mode:'sit',y:.7,mood:'tired'})},und:1,g:.5,d:.4,lk:{}});
B(1.7,{scf:1,und:2,c:[[4.4,2.8,7.4,5.4,2.4,-1.2,34],[4.5,2.8,6.8,5.5,2.4,-1.2,34]],lk:{DROOP:[0,2.6,3]},fx:[['whoosh',.2],['clunk',.9]]});
L('DROOP',"Good evening, Mags.",{scf:1,und:3,c:'mcu:DROOP',an:.05,f:{DROOP:'soft'},lk:{DROOP:'MAGS'},g:.2,d:.2});
L('NOODLE',"Why were you under a sheet?",{scf:1,und:3,c:'mcu:NOODLE',an:.6,f:{NOODLE:'shock'},to:'DROOP'});
L('DROOP',"I sat very still. That guard is thorough.",{scf:1,und:3,c:'mcu:DROOP',an:.05,f:{DROOP:'tired'},to:'NOODLE',g:.3,d:.4});

// ===== 12. THE SAME LIE
scene('room',{...trio({mood:'worry'}),DROOP:droop({mood:'firm'}),MOSS:moss({mood:'calm'})},{evs:3,scf:1});
L('DROOP',"So. Twenty-two years, and I catch you putting something down.",{mu:'noir',c:RW,to:'MAGS',g:.5});
L('DROOP',"You all lied to me today. That's fine. Everybody lies to me. But you all told me the same lie.",{c:'mcu:DROOP',f:{DROOP:'firm'},to:'TINY',d:.3});
L('DROOP',"Tiny. It wasn't a difficult lock. It was a hook.",{c:'mcu:DROOP',f:{DROOP:'suspicious'},to:'TINY',mu:'stop'});
B(1.3,{c:'cu:TINY',f:{TINY:'scared'},lk:{TINY:[0,1.4,5]},fx:[['tick',.4]]});
L('TINY',"I opened it in four seconds.",{c:'cu:TINY',f:{TINY:'sad'},lk:{TINY:[0,1.4,5]},g:.3,d:.2});
scene('roof',{TINY:at(2.7,1.0,-.35,{mode:'sit',y:0,mood:'worry',act0:'picklock'}),MAGS:at(-1.6,-.2,2.6,{mood:'neutral'})},{ver:4});
L('TINYV',"And then I locked it again. I locked it eleven times.",{mu:'jslow',c:[[1.4,2.6,7.2,1.9,1.7,.8,34],[1.5,2.5,6.4,2.0,1.7,.8,34]],lk:{TINY:[1.6,.7,2]},f:{TINY:'worry'},fx:[['clunk',.9],['clunk',1.8],['clunk',2.7]]});
scene('room',{...trio({mood:'worry'}),DROOP:droop({mood:'soft'}),MOSS:moss({mood:'calm'})},{evs:3,scf:1});
L('MAGS',"Why would you do that?",{c:'mcu:MAGS',f:{MAGS:'shock'},to:'TINY'});
L('TINY',"I thought, if it gets light, we'll have to come back tomorrow. And then there would be a tomorrow.",{c:'cu:TINY',f:{TINY:'sad'},to:'MAGS',lk:{TINY:[-1.2,2.0,4]},g:.4,d:.8,tear:'TINY'});
L('DROOP',"Noodle. Does the van have a switch for the music?",{c:'mcu:DROOP',f:{DROOP:'neutral'},to:'NOODLE'});
L('NOODLE',"It's a very big switch.",{c:'cu:NOODLE',f:{NOODLE:'sad'},lk:{NOODLE:[.8,1.4,5]},g:.6,d:.2});
scene('van',{NOODLE:at(1.35,.2,-.05,{mode:'sit',y:.75,mood:'worry',act0:'steer1'}),MAGS:at(-1.4,.1,.1,{mode:'sit',y:.75,mood:'neutral'}),TINY:at(-.1,-1.7,0,{y:-.35,mood:'sad'})},{ver:4,sp:.6,lump:1,swi:1});
L('NOODLEV',"And I drove around the block nine times. I just didn't want to get home. When we got home, it was finished.",{c:[[.9,2.6,6.4,.7,2.1,0,36],[.8,2.6,5.6,.7,2.1,0,36]],lk:{NOODLE:[.6,2.6,8],MAGS:[-3,2.4,5],TINY:[.4,1.6,3]},d:.4});
scene('room',{...trio({mood:'worry'}),MAGS:mags({mood:'angry'}),DROOP:droop({mood:'soft'}),MOSS:moss({mood:'calm'})},{evs:3,scf:1});
L('MAGS',"I planned that job for eleven weeks! It was perfect! And you two...",{mu:'stop',c:'mcu:MAGS',f:{MAGS:'angry'},a:{MAGS:'fists'},to:'TINY',d:.1});
L('DROOP',"Mags.",{c:'cu:DROOP',f:{DROOP:'soft'},to:'MAGS',g:.2,d:.4});
L('DROOP',"He was warm.",{c:'cu:DROOP',f:{DROOP:'soft'},to:'MAGS',g:.2,d:.6});
B(2.2,{c:'cu:MAGS',f:{MAGS:'worry'},lk:{MAGS:[-.6,1.7,5]},fx:[['tick',.4],['tick',1.4]]});
L('DROOP',"Nobody alive has touched more gold than you. You put your wing on that sheet.",{c:'mcu:DROOP',f:{DROOP:'soft'},to:'MAGS',d:.3});
scene('gal',{MAGS:at(1.0,.2,2.5,{mood:'neutral',act0:'touch'}),TINY:at(-6.4,1.4,1.1,{mood:'worry'}),NOODLE:at(-5.1,2.0,1.0,{mood:'worry'})},{ver:4,night:1,sheets:1});
L('MAGSV',"The first one was cold. That was the bear.",{mu:'jslow',c:[[1.4,2.9,8.2,2.1,2.1,-1,34],[1.6,2.8,7.2,2.2,2.1,-1,34]],lk:{MAGS:[2.8,1.6,-1.6]},g:.4,d:.3,fx:[['tink',.5]]});
L('MAGSV',"I thought, this is it. This is the last thing we will ever do.",{c:[[-3.6,2.8,8.4,-5.4,2.3,1.4,34],[-3.8,2.8,7.8,-5.5,2.3,1.4,34]],lk:{TINY:[-4,1.2,5],NOODLE:[-3,1.0,5]},f:{TINY:'sad',NOODLE:'sad'},d:.3});
L('MAGSV',"And right beside it, somebody was snoring.",{p:{MAGS:at(-1.1,.1,-2.4,{mood:'worry',act0:'touch'})},c:[[-1.6,2.7,7.6,-2.3,2.0,-1,34],[-1.8,2.6,6.6,-2.4,2.0,-1,34]],lk:{MAGS:[-2.8,1.8,-1.4]},snz:1,fx:[['snore',1.2]],d:1.2});
L('MAGS',"This one.",{c:[[-.9,2.8,5.6,-1.1,2.45,.1,32],[-.9,2.8,5.2,-1.1,2.45,.1,32]],p:{MAGS:at(-1.1,.1,-.35,{mood:'soft',act0:null})},lk:{MAGS:[-4,2.4,4]},f:{MAGS:'soft'},g:.3,d:.8});
scene('room',{...trio({mood:'worry'}),MAGS:mags({mood:'sad'}),DROOP:droop({mood:'soft'}),MOSS:moss({mood:'soft'})},{evs:3,scf:1});
L('TINY',"You knew?",{c:'cu:TINY',f:{TINY:'worry'},to:'MAGS',g:.4,d:.4});
L('MAGS',"I've lifted forty gold statues, Tiny. Not one of them ever snored.",{c:'cu:MAGS',f:{MAGS:'sad'},lk:{MAGS:[-.4,2.0,5]},tear:'MAGS',d:.5});
L('NOODLE',"So nobody wanted to stop?",{c:'mcu:NOODLE',f:{NOODLE:'worry'},to:'MAGS',g:.3,d:.2});
L('MAGS',"You said hooray!",{c:'mcu:MAGS',f:{MAGS:'shock'},to:'NOODLE',g:.1,d:.05});
L('NOODLE',"You said hooray!",{c:'mcu:NOODLE',f:{NOODLE:'shock'},to:'TINY',g:.05,d:.05});
L('TINY',"It was a very sad hooray!",{c:'mcu:TINY',f:{TINY:'sad'},a:{TINY:'cry'},to:null,g:.05,d:.4});

// ===== 13. THE ALARM
L('NOODLE',"Wait. Who turned off the alarm?",{mu:'stop',c:'mcu:NOODLE',f:{NOODLE:'suspicious'},to:'MAGS',g:.6});
L('MAGS',"You did.",{c:'cu:MAGS',f:{MAGS:'neutral'},to:'NOODLE',g:.1,d:.1});
L('NOODLE',"I thought Tiny did.",{c:'cu:NOODLE',f:{NOODLE:'worry'},to:'TINY',g:.05,d:.1});
L('TINY',"There was an alarm?",{c:'cu:TINY',f:{TINY:'shock'},to:'NOODLE',g:.2,d:.3});
L('MAGS',"My tail went straight through a laser. I thought I got away with it.",{c:'mcu:MAGS',f:{MAGS:'suspicious'},lk:{MAGS:[0,2.6,6]},g:.1,d:.2});
L('NOODLE',"Inspector? You never asked us about the alarm.",{c:'cu:NOODLE',f:{NOODLE:'suspicious'},to:'DROOP',g:.2,d:.3});
B(1.8,{c:'cu:DROOP',f:{DROOP:'worry'},lk:{DROOP:[-1.4,1.8,6]},fx:[['tick',.3],['tick',1.2]]});
L('MOSS',"He unplugged it.",{c:'cu:MOSS',an:0,to:'DROOP',g:.3,d:.7});
L('DROOP',"I was told you were asleep.",{c:'cu:DROOP',f:{DROOP:'worry'},to:'MOSS',g:.2,d:.1});
L('MOSS',"Mostly.",{c:'mcu:MOSS',an:0,to:'DROOP',g:.4,d:.4});
L('DROOP',"I retire on Friday. They're giving me a clock.",{mu:'jslow',c:[[-4.4,3.0,7.4,-4.4,2.7,1,34],[-4.5,3.0,6.4,-4.4,2.75,1,34]],f:{DROOP:'sad'},lk:{DROOP:[-2.4,1.4,6]},g:.6,d:.4});
L('DROOP',"I know all your birthdays. I know how Tiny takes his tea. For twenty-two years, every night, I got up and ran after you three.",{c:'mcu:DROOP',f:{DROOP:'sad'},to:'TINY',lk:{DROOP:[-2.0,1.8,6]},d:.4});
L('DROOP',"If you stop, who am I one step behind?",{c:'cu:DROOP',f:{DROOP:'sad'},to:'MAGS',g:.4,d:1.0,tear:'DROOP'});
L('MAGS',"Oh, Basil.",{c:'cu:MAGS',f:{MAGS:'soft'},to:'DROOP',g:.3,d:.6});

// ===== 14. TWO HUNDRED AND ELEVEN
L('DROOP',"But I have to write something down. That's the job. A crime is a crime.",{mu:'stop',c:'mcu:DROOP',a:{DROOP:'write'},pad:1,f:{DROOP:'worry'},to:'MAGS',g:.3});
L('MOSS',"What's missing?",{c:'mcu:MOSS',an:0,to:'DROOP',g:.4,d:.3});
L('DROOP',"From the museum? Nothing. You brought it back.",{c:'mcu:DROOP',f:{DROOP:'neutral'},to:'MOSS',g:.4});
L('DROOP',"It's the other two hundred and eleven. I'd need all of those back, where they came from.",{c:'mcu:DROOP',f:{DROOP:'firm'},to:'MAGS'});
L('MAGS',"We can't just knock on the door of a palace and hand in a crown.",{c:'mcu:MAGS',f:{MAGS:'worry'},to:'DROOP',d:.2});
L('MOSS',"Same way.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},to:'MAGS',g:.7,d:1.0});
L('TINY',"Break in. And put it back.",{mu:'dawnup',c:'cu:TINY',f:{TINY:'neutral'},to:'MAGS',g:.2,d:.2});
L('NOODLE',"Two hundred and eleven times.",{c:'cu:NOODLE',f:{NOODLE:'happy'},to:'MAGS',g:.1,d:.3});
L('DROOP',"That would take years.",{c:'cu:DROOP',f:{DROOP:'neutral'},to:'MAGS',g:.2,d:.3});
L('MAGS',"Years, and years, and years.",{c:'cu:MAGS',f:{MAGS:'joy'},to:'DROOP',g:.2,d:.4});
L('DROOP',"I would have to come after you. Every single time.",{c:'mcu:DROOP',f:{DROOP:'happy'},to:'MAGS',g:.2});
L('MAGS',"You would have to try.",{c:'mcu:MAGS',f:{MAGS:'smug'},to:'DROOP',g:.1,d:.4});
L('DROOP',"I'd better tell them to keep the clock.",{c:'cu:DROOP',f:{DROOP:'joy'},lk:{DROOP:[-1.6,2.6,7]},g:.3,d:.3});
L('TINY',"One last job?",{c:'mcu:TINY',f:{TINY:'happy'},to:'MAGS',g:.1});
L('MOSS',"Two hundred and eleven.",{c:'mcu:MOSS',an:0,f:{MOSS:'soft'},to:'TINY',g:.3,d:.1});
B(2.4,{mu:'jband',c:[[0,3.4,11.6,0,2.2,-1,38],[0,3.3,10.6,0,2.2,-1,38]],a:{MAGS:'cheer',TINY:'cheer',NOODLE:'cheer'},f:{MAGS:'joy',TINY:'joy',NOODLE:'joy',DROOP:'joy'},fx:[['cheer',0]]});

// ===== 15. AFTER
scene('gal',{MOSS:at(-2.8,-1.4,0,{mode:'loaf',y:1.0,mood:'soft'}),GUARD:at(-5.3,-.2,.6,{mood:'proud'}),RAB:at(-.6,1.5,-2.3,{mood:'happy'}),PIG:at(1.4,1.9,-2.2,{mood:'happy'}),DUCK:at(3.3,2.1,-2.1,{mood:'happy'}),FOX:at(5.0,2.2,-2.0,{mood:'happy'})},{day:1,plq:1,bear:1,scf:1});
B(3.4,{c:[[3.6,3.6,13.4,1.0,2.2,-1,38],[1.2,3.3,11.8,-.6,2.1,-1,38]],lk:{RAB:'MOSS',PIG:'MOSS',DUCK:'MOSS',FOX:'MOSS',GUARD:[0,2.4,6]}});
L('RAB',"It's so peaceful. Who does it belong to?",{c:'two:RAB,MOSS',p:{RAB:at(-.7,.9,-1.0,{mood:'soft'})},to:'GUARD',lk:{MOSS:[0,2.6,9]}});
L('GUARD',"It's on loan.",{c:'mcu:GUARD',an:.1,f:{GUARD:'proud'},to:'RAB'});
L('RAB',"From who?",{c:'mcu:RAB',to:'GUARD'});
L('MOSS',"Me.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,2.8,9]},g:.6,d:.3});
B(1.2,{c:'mcu:RAB',a:{RAB:'gasp'},f:{RAB:'shock'},lk:{RAB:'MOSS'},fx:[['gasp',0]]});
scene('street',{MAGS:at(.15,.3,-.45,{y:.62,mood:'joy'}),DROOP:at(-6.35,.6,1.1,{mode:'sit',y:.8,mood:'happy',act0:'ride'})},{sp:1.3,jing:2,hatch:1,cop:1,crw:1});
B(3.2,{c:[[-6.6,2.8,14.6,-1.8,2.5,-1,42],[-4.0,2.8,13.6,-1.4,2.5,-1,42]],lk:{MAGS:[-7,2.4,3],DROOP:'MAGS'},a:{MAGS:'wave'},fx:[['siren',0]]});
L('MAGS',"You're getting slow, Basil!",{c:'mcu:MAGS',an:-.3,f:{MAGS:'joy'},lk:{MAGS:[-6,2.4,2]}});
L('DROOP',"You're going the wrong way! The palace is on the left!",{c:[[-3.0,2.6,7.8,-5.8,2.35,.3,34],[-3.2,2.6,7.0,-5.9,2.4,.3,34]],copf:1,fx:[['siren',0]]});
L('NOODLE',"He's right!",{set:'van',reset:{NOODLE:at(1.35,.2,-.05,{mode:'sit',y:.75,mood:'shock',act0:'steer1'}),TINY:at(-1.3,-.9,.1,{y:-.3,mood:'joy'})},sp:1.4,c:'mcu:NOODLE',f:{NOODLE:'shock'},lk:{NOODLE:[1,3,9]},g:.1,d:.1,cop:0,fx:[['skid',.2]]});
scene('hide',{MAGS:at(1.7,1.4,.1,{mood:'soft',act0:null}),TINY:at(-3.0,-.1,.5,{mode:'sit',y:.1,mood:'soft',act0:'knit'}),NOODLE:at(-.6,-.35,.1,{mode:'sit',y:.72,mood:'sleep',act0:'nap'})},{board:209,phone:3,dark:1});
B(3.0,{mu:'hold',c:[[-1.2,3.8,13.4,.2,2.8,-1,38],[-.4,3.5,12.0,.4,2.7,-1,38]],a:{MAGS:'lookboard'},lk:{MAGS:[3.4,1.6,1.4]}});
L('GWENP',"Thank you for holding.",{mu:'stop',c:'mcu:MAGS',an:0,p:{MAGS:{act0:'phone'}},phone:1,f:{MAGS:'shock'},lk:{MAGS:[1.4,2.8,9]},g:.6,d:.2});
L('MAGS',"It's been nine days.",{phone:1,c:'cu:MAGS',an:0,f:{MAGS:'shock'},lk:{MAGS:[1.4,2.8,9]},g:.2});
scene('lobby',{GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'neutral',act0:'phone'}),MOSS:at(-.9,1.0,.2,{mode:'sit',y:0,mood:'soft'})},{bath:1,phone:2,scf:1});
L('GWEN',"We asked him if he wants to come home. He is already home. Would you like to leave a message?",{c:[[-.2,3.3,11.0,1.0,2.3,-.5,36],[.0,3.2,10.2,1.0,2.3,-.5,36]],lk:{GWEN:[1.6,2.8,8],MOSS:[0,2.6,9]}});
scene('hide',{MAGS:at(1.7,1.4,.1,{mood:'soft',act0:'phone'}),TINY:at(-3.0,-.1,.5,{mode:'sit',y:.1,mood:'soft',act0:'knit'}),NOODLE:at(-.6,-.35,.1,{mode:'sit',y:.72,mood:'sleep',act0:'nap'})},{board:209,phone:1,dark:1});
L('MAGS',"Tell him we have a spare seat on Tuesday.",{c:'mcu:MAGS',an:0,f:{MAGS:'soft'},lk:{MAGS:[1.4,2.8,9]},g:.4,d:.4});
scene('lobby',{MOSS:at(-.9,1.0,.2,{mode:'sit',y:0,mood:'soft'}),GWEN:at(2.9,-1.1,-.2,{y:.35,mood:'neutral',act0:'phone'})},{bath:1,phone:2,scf:1});
L('MOSS',"Okay.",{c:'cu:MOSS',an:0,f:{MOSS:'soft'},lk:{MOSS:[0,2.6,9]},g:.8,d:.7});
scene('hide',{MAGS:at(1.2,1.3,.35,{mood:'soft',act0:'lookboard'}),TINY:at(-3.0,-.1,.5,{mode:'sit',y:.1,mood:'soft',act0:'knit'}),NOODLE:at(-.6,-.35,.1,{mode:'sit',y:.72,mood:'sleep',act0:'nap'})},{board:209,phone:3,dark:1,hold5:'knob'});
L('MAGSV',"We have put back the crown. We have put back the teapot.",{mu:'jend',c:[[.3,3.0,8.6,.6,2.5,0,36],[.7,2.9,7.4,.9,2.4,0,36]],hold5:'knob',lk:{MAGS:[1.4,1.8,3]},g:.4,d:.2});
L('MAGSV',"But the doorknob goes last.",{c:[[1.7,2.6,5.8,1.4,1.75,1.6,32],[1.7,2.4,4.8,1.4,1.62,1.6,32]],hold5:'knob',lk:{MAGS:[1.4,1.8,3]},f:{MAGS:'soft'},g:.3,d:1.6,fadeOut:.7});
B(5.5,{end:1,c:[0,0,0,0,0,0]});
