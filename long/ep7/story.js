// EPISODE 7 - "Everyone Forgot Tuesday Except This Capybara". A fair-play puzzle on one day against one clock, led by newcomer HAZEL (barn owl, detective).
// The answer: nobody can keep a secret from Hazel, because she reads it on their faces. So the whole town drank a tea that forgets a day, to give her the first surprise of her life.
// Moss is the one who remembers. He promised. HAZELV = Hazel's written words. BERTM = Bert with a plaster over his mouth.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const bench=(o={})=>at(4.7,-.6,-.2,{mode:'sit',y:.42,mood:'soft',...o});

// ===== 1. GOOD MORNING, HAPPY TUESDAY
scene('sq',{MAYOR:at(-4.4,-1.0,.3,{mode:'soak',y:.05,mood:'sleep'}),MOSS:bench()},{tod:'morn',clk:[8,0],cr:'none'});
B(2.7,{mu:'town7',fadeIn:.3,c:[[-1.5,8.6,7,-.6,8.9,-6,34],[-3.6,2.7,9.4,-4.2,1.9,-1,34]],fx:[['bong',0],['birds',.6],['snore',1.5]]});
L('RORY',"Papers! Get your papers!",{p:{RORY:at(-9,2.6,1.4,{mood:'happy'})},m:{RORY:{x:-1.8,z:1.7,ry:-.75,run:1,d:1.3}},pap:1,c:[[-3.4,2.4,9.2,-3.4,1.5,0,34],[-3.4,2.4,8.6,-3.4,1.5,0,34]],to:null,lk:{RORY:[-2,1.5,8]},g:.15});
L('MAYOR',"Good morning, Rory! And a very happy Tuesday!",{pap:1,p:{MAYOR:{mood:'joy'}},c:'mcu:MAYOR',dy:-.42,z:1.12,a:{MAYOR:'wave'},to:'RORY',g:.1});
L('RORY',"It's Wednesday, Mister Mayor.",{pap:1,c:'mcu:RORY',to:'MAYOR',f:{RORY:'neutral'}});
L('MAYOR',"Nonsense. Yesterday was Monday.",{pap:1,c:'mcu:MAYOR',dy:-.42,z:1.12,to:'RORY',f:{MAYOR:'smug'}});
L('RORY',"It says Wednesday. On the paper.",{pap:2,c:'mcu:RORY',a:{RORY:'holdUp'},to:'MAYOR',f:{RORY:'worry'}});
L('MAYOR',"Then where's Tuesday?",{pap:1,mu:'stop',c:'cu:MAYOR',dy:-.3,to:'RORY',f:{MAYOR:'neutral'},g:.4,d:.5});
L('RORY',"And why are you in the fountain?",{pap:1,c:'cu:RORY',to:'MAYOR',f:{RORY:'suspicious'}});
B(1.3,{pap:1,c:'ms:MAYOR',lk:{MAYOR:[-4,.4,2]},f:{MAYOR:'shock'},fx:[['splash',.5]]});
L('RORY',"And what's that on your antlers?",{pap:1,c:'mcu:RORY',to:'MAYOR',lk:{RORY:[-4.4,4.2,-1]}});
L('MAYOR',"Flags! There are FLAGS on me! Rory! We've been invaded!",{mu:'panic7',pap:1,c:'ms:MAYOR',a:{MAYOR:'panic'},f:{MAYOR:'scared'},lk:{MAYOR:[-4,5,2]},g:.35,sh:.015});
L('MABEL',"I've been robbed! Every egg in the shop! On a Tuesday!",{pap:1,p:{MAYOR:at(-2.9,1.0,.5,{mood:'scared'}),RORY:at(-.7,2.1,-.4,{mood:'worry'}),MABEL:at(-9,1.6,1.4,{mood:'scared'})},m:{MABEL:{x:-5.1,z:2.0,ry:.7,run:1,d:.9}},c:[[-3.6,2.8,10,-3.4,1.8,.6,36],[-3.4,2.7,9.2,-3.2,1.8,.6,36]],a:{MABEL:'panic'},to:'MAYOR'});
L('RORY',"Wednesday.",{pap:1,c:'cu:RORY',to:'MABEL',f:{RORY:'tired'},g:.1});
L('MABEL',"What?",{pap:1,c:'cu:MABEL',to:'RORY',f:{MABEL:'shock'},g:.1});
L('MAYOR',"Somebody has STOLEN TUESDAY!",{pap:1,c:'cu:MAYOR',f:{MAYOR:'shock'},lk:{MAYOR:[-2,3.4,8]},g:.2,d:.05,sh:.02});
B(2.0,{pap:1,cr:'panic',c:[[0,4.4,17,0,2.6,-2,42],[0,4.0,15,0,2.5,-2,42]],a:{MAYOR:'panic',MABEL:'panic',RORY:'panic'},f:{RORY:'scared'},sh:.02,fx:[['screams',0],['crash',.9]]});
B(1.2,{pap:1,cr:'panic',mu:'stop',c:[[4.7,2.8,7.6,4.7,2.15,-.6,32],[4.7,2.75,6.2,4.7,2.2,-.6,32]],lk:{MOSS:[4.7,2.5,8]}});
L('MOSS',"Morning.",{cr:'panic',c:'cu:MOSS',lk:{MOSS:[4.7,2.1,8]},g:.15,d:.4});
B(3.2,{title:1,mu:'title7',c:[0,3,10,0,2,0,36]});

// ===== 2. HAZEL READS FACES
scene('stop',{HAZEL:at(-.6,.7,.1,{mood:'neutral'})},{tod:'morn',cr:'none',suit:1,bus:3});
B(2.2,{mu:'case7',bus:1,c:[[-2,2.6,12.6,0,2.0,-1.5,38],[0,2.4,11.4,0,1.9,-1.5,38]],fx:[['engine',0],['hiss',1.3]],p:{HAZEL:null}});
B(1.7,{bus:2,p:{HAZEL:at(-.6,.7,.1,{mood:'neutral'})},c:[[-.2,1.9,7.4,-.6,1.5,.4,34],[-.3,1.9,6.4,-.6,1.6,.4,34]],lk:{HAZEL:[0,1.8,9]},fx:[['engine',0]]});
L('MAYOR',"Hazel! Thank goodness! Where have you BEEN?",{p:{MAYOR:at(8.4,1.6,-1.4,{mood:'scared'}),MABEL:at(9.4,2.6,-1.4,{mood:'scared'}),RORY:at(11,2.8,-1.4,{mood:'worry'}),HAZEL:at(-1.6,.8,.7,{mood:'neutral'})},m:{MAYOR:{x:1.9,z:.7,ry:-.7,run:1,d:1.0},MABEL:{x:5.0,z:1.0,ry:-.7,run:1,d:1.2},RORY:{x:6.5,z:2.0,ry:-.8,run:1,d:1.0}},c:[[2.2,2.9,13.4,2.2,2.0,.6,36],[2.2,2.8,12.6,2.2,2.0,.6,36]],to:'HAZEL',fx:[['steps2',0]]});
L('HAZEL',"Little Dunnock. Somebody wrote to say that their ferry was missing.",{c:'mcu:HAZEL',to:'MAYOR',f:{HAZEL:'tired'},let:1,a:{HAZEL:'offer'}});
L('MAYOR',"And was it?",{c:'mcu:MAYOR',to:'HAZEL'});
L('HAZEL',"They don't have a ferry. They don't have any water.",{c:'cu:HAZEL',to:'MAYOR',f:{HAZEL:'tired'},g:.25,d:.3});
L('HAZEL',"You've slept in a fountain. You've lost forty eggs. And you had jam for breakfast.",{c:[[-1.4,2.3,6.2,-1.0,1.75,.8,34],[-.6,2.3,6.0,-.2,1.75,.8,34]],to:null,lk:{HAZEL:'MAYOR'},f:{HAZEL:'neutral'}});
L('MABEL',"How does she do that?",{c:'mcu:MABEL',to:'HAZEL',f:{MABEL:'shock'}});
L('RORY',"She's a detective. She reads faces. Nobody's ever kept a secret from Hazel.",{c:'mcu:RORY',to:'MABEL',f:{RORY:'proud'}});
L('RORY',"She knew I had a wobbly tooth before I did.",{c:'cu:RORY',lk:{RORY:[1.4,1.8,8]},f:{RORY:'happy'},g:.15});
scene('sq',{HAZEL:at(-.4,1.0,.0,{mood:'neutral'}),MAYOR:at(-3.0,.2,.6,{mood:'worry'}),MABEL:at(-4.6,1.5,.8,{mood:'worry'}),RORY:at(-1.6,2.3,.6,{mood:'neutral'}),HOB:at(2.2,.0,-.6,{mood:'worry'}),TWILL:at(3.4,1.9,-.7,{mood:'worry'}),MOSS:at(7.6,-1.3,-.4,{mode:'sit',y:.42,mood:'soft'})},{tod:'morn',clk:[8,55],cr:'stand',bn:1,nb:1});
L('HAZEL',"One at a time. What's the last thing you remember?",{c:[[0,3.4,12.8,-.2,2.0,0,38],[0,3.3,11.8,-.2,2.0,0,38]],to:'MAYOR'});
L('MAYOR',"Monday. Going to bed.",{c:'mcu:MAYOR',to:'HAZEL'});
L('TWILL',"Monday. Going to bed.",{c:'mcu:TWILL',to:'HAZEL'});
L('HOB',"Monday. Not wanting to go to bed.",{c:'mcu:HOB',to:'HAZEL',d:.15});
L('HAZEL',"And Tuesday?",{mu:'stop',c:'cu:HAZEL',to:'HOB',f:{HAZEL:'suspicious'},g:.3,d:.3});
B(2.9,{lin:1,c:[[-4.6,2.5,6.2,-4.6,2.0,.6,30],[3.4,2.5,6.2,3.4,2.0,.6,30]],a:{MAYOR:'shake',MABEL:'shake',HOB:'shake',TWILL:'shake',RORY:'shake'},lk:{MAYOR:[-3,2.4,8],MABEL:[-4.6,1.7,8],HOB:[2.2,2.2,8],TWILL:[3.4,1.8,8],RORY:[-1.6,1.2,8]},p:{HAZEL:null},fx:[['tick',0],['tick',.7],['tick',1.4],['tick',2.1]]});
L('HAZEL',"That's odd. Forty-seven people, and not one of you is lying.",{p:{HAZEL:at(-.4,1.0,.0,{mood:'suspicious'})},c:'mcu:HAZEL',lk:{HAZEL:[1.2,2.2,8]},nb:2,a:{HAZEL:'write'}});
L('RORY',"Is that bad?",{c:'mcu:RORY',to:'HAZEL'});
L('HAZEL',"I don't know. It's never happened before.",{c:'cu:HAZEL',to:'RORY',f:{HAZEL:'worry'},g:.2,d:.2});
L('HAZEL',"So nobody here, nobody at all, remembers Tuesday?",{c:[[0,3.2,11.2,0,2.0,0,38],[0,3.2,10.8,0,2.0,0,38]],lk:{HAZEL:[-2,2.4,8]},d:.35});
L('MOSS',"I do.",{c:[[5.0,2.7,6.6,7.3,2.1,-1.3,34],[5.2,2.65,5.8,7.4,2.15,-1.3,34]],lk:{MOSS:'HAZEL'},g:.15,d:.2});
B(1.6,{mu:'dread7',cr:'gasp',c:[[2.6,3.0,12.0,1.4,2.0,-.4,40],[2.6,3.0,11.2,1.4,2.0,-.4,40]],p:{HAZEL:{ry:.9},MAYOR:{ry:1.0},MABEL:{ry:1.1},RORY:{ry:1.0},HOB:{ry:1.0},TWILL:{ry:1.2}},lk:{HAZEL:'MOSS',MAYOR:'MOSS',MABEL:'MOSS',RORY:'MOSS',HOB:'MOSS',TWILL:'MOSS'},a:{MAYOR:'gasp',MABEL:'gasp',RORY:'gasp',HOB:'gasp',TWILL:'gasp'},f:{MAYOR:'shock',MABEL:'shock',RORY:'shock',HOB:'shock',TWILL:'shock'},fx:[['gasp',0]]});
scene('sq',{MOSS:bench({ry:-.35}),HAZEL:at(1.9,.5,.75,{mood:'suspicious'}),RORY:at(.6,1.7,.9,{mood:'worry'}),MAYOR:at(-.9,-.3,.9,{mood:'scared'}),MABEL:at(-2.5,1.0,.9,{mood:'scared'})},{tod:'morn',clk:[8,59],cr:'stand',nb:1});
L('HAZEL',"What happened on Tuesday?",{c:'two:HAZEL,MOSS',to:'MOSS',lk:{MOSS:'HAZEL'}});
L('MOSS',"Can't say.",{c:'mcu:MOSS',to:'HAZEL',g:.5,d:.25});
L('HAZEL',"Why not?",{c:'mcu:HAZEL',to:'MOSS'});
L('MOSS',"I promised.",{c:'mcu:MOSS',to:'HAZEL',g:.35,d:.25});
L('HAZEL',"Promised who?",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'suspicious'}});
B(1.5,{c:'cu:MOSS',lk:{MOSS:[-1,2.2,7]}});
L('MOSS',"Everyone.",{c:'cu:MOSS',lk:{MOSS:[-1,2.2,7]},g:.05,d:.3});
L('MABEL',"I never did!",{c:'mcu:MABEL',to:'MOSS',f:{MABEL:'shock'},g:.05});
L('HAZEL',"When CAN you say?",{c:'mcu:HAZEL',to:'MOSS'});
L('MOSS',"Six o'clock.",{c:'mcu:MOSS',to:'HAZEL',g:.5,d:.15});
B(1.9,{clk:[9,0],mu:'stop',c:[[.8,6.6,5.5,0,8.9,-6,36],[.5,6.9,3.8,0,8.9,-6,36]],p:{HAZEL:null,MOSS:null,RORY:null,MAYOR:null,MABEL:null},fx:[['bong',.1]],cr:'none'});
L('MAYOR',"What happens at six o'clock?",{clk:[9,0],cr:'stand',p:{MOSS:bench({ry:-.35}),HAZEL:at(1.9,.5,.75,{mood:'suspicious'}),RORY:at(.6,1.7,.9,{mood:'worry'}),MAYOR:at(-.9,-.3,.9,{mood:'scared'}),MABEL:at(-2.5,1.0,.9,{mood:'scared'})},c:'cu:MAYOR',to:'MOSS',f:{MAYOR:'scared'}});
B(1.8,{c:[[4.4,2.85,5.6,4.6,2.45,-.4,30],[4.4,2.8,4.2,4.6,2.5,-.4,30]],f:{MOSS:'happy'},lk:{MOSS:[4.4,2.0,8]}});
L('MOSS',"Can't say.",{c:'cu:MOSS',f:{MOSS:'happy'},lk:{MOSS:[4.4,2.1,8]},g:.1,d:.2});
L('MAYOR',"Arrest him!",{mu:'dread7',c:'mcu:MAYOR',a:{MAYOR:'point'},to:'MOSS',f:{MAYOR:'angry'},g:.05});
L('HAZEL',"What for?",{c:'mcu:HAZEL',to:'MAYOR',f:{HAZEL:'neutral'},g:.1});
L('MAYOR',"For TUESDAY!",{c:'cu:MAYOR',to:'HAZEL',f:{MAYOR:'angry'},g:.1,d:.2,sh:.015});

// ===== 3. THE FACE SHE CANNOT READ
scene('jail',{HAZEL:at(-1.5,.5,.45,{mood:'firm'}),MOSS:at(2.5,-.1,-.4,{mode:'sit',y:.58,mood:'soft'})},{nb:1});
B(2.0,{mu:'jail7',c:[[-2.8,3.1,12.0,.2,2.1,-1,38],[-2.4,2.9,10.4,.4,2.1,-1,38]],fx:[['clang',.1]],lk:{HAZEL:'MOSS',MOSS:'HAZEL'}});
L('HAZEL',"Sorry about the jam. We've never had a criminal before.",{c:[[-2.0,2.8,9.4,.5,2.1,-.6,36],[-2.0,2.8,9.0,.5,2.1,-.6,36]],to:'MOSS',f:{HAZEL:'neutral'}});
L('MOSS',"I like jam.",{c:'mcu:MOSS',to:'HAZEL',g:.3,d:.2});
L('HAZEL',"This is how it works. I ask you a question. You don't answer. And then your face tells me anyway.",{c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'firm'}});
L('HAZEL',"What happened on Tuesday?",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'suspicious'},g:.3,mu:'stop'});
B(1.8,{c:'cu:MOSS',lk:{MOSS:'HAZEL'},f:{MOSS:'calm'},fx:[['tick',.2],['tick',.9]]});
B(1.4,{c:[[-.1,2.24,3.3,-1.42,2.14,.5,26],[-.35,2.22,2.7,-1.42,2.14,.5,26]],lk:{HAZEL:'MOSS'},f:{HAZEL:'shock'},fx:[['tick',.1],['tick',.8]]});
B(1.8,{c:[[1.35,2.95,3.6,2.42,2.8,0,26],[1.55,2.93,3.0,2.42,2.8,0,26]],lk:{MOSS:'HAZEL'},f:{MOSS:'calm'},fx:[['tick',.1],['tick',.8]]});
L('HAZEL',"There's nothing there. It's like reading a potato.",{mu:'jail7',c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'shock'},d:.2});
L('MOSS',"Thank you.",{c:'cu:MOSS',to:'HAZEL',f:{MOSS:'soft'},g:.35,d:.3});
L('HAZEL',"Is something bad going to happen at six o'clock?",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'worry'}});
L('MOSS',"Do you like cake?",{c:'mcu:MOSS',to:'HAZEL',g:.6,d:.3});
L('HAZEL',"What?",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'neutral'},g:.1});
L('MOSS',"Cake.",{c:'cu:MOSS',to:'HAZEL',g:.2,d:.2});
L('HAZEL',"Everybody likes cake. Is that a threat?",{c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'suspicious'},g:.35});
L('RORY',"Hazel! Come quick! The baker's threatening herself!",{p:{RORY:at(-7,2.2,1.3,{mood:'scared'})},m:{RORY:{x:-3.6,z:1.7,ry:.8,run:1,d:.8}},c:[[-2.4,2.3,8.4,-2.4,1.6,.8,36],[-2.4,2.3,8.0,-2.4,1.6,.8,36]],to:'HAZEL',fx:[['door',0]]});

// ===== 4. THE BAKERY
scene('bake',{MABEL:at(-1.9,.3,.5,{mood:'scared'}),HAZEL:at(1.0,.7,-.5,{mood:'neutral'}),RORY:at(2.5,1.5,-.5,{mood:'worry'})},{nb:1});
L('MABEL',"Forty eggs. Nine bags of flour. And every grain of sugar!",{mu:'case7',c:[[-.4,3.0,11.4,-.1,2.0,-.8,38],[-.3,2.9,10.4,-.1,2.0,-.8,38]],to:'HAZEL',a:{MABEL:'fret'},fx:[['door',0]]});
L('MABEL',"And the thief left me a note.",{c:'mcu:MABEL',to:'HAZEL',card1:1,a:{MABEL:'offer'},f:{MABEL:'scared'}});
B(2.8,{note:1,c:[0,0,0,0,0,0],fx:[['paper',0]]});
L('HAZEL',"This is your handwriting.",{c:'mcu:HAZEL',to:'MABEL',f:{HAZEL:'suspicious'}});
L('MABEL',"I know! I've never threatened myself before!",{c:'mcu:MABEL',to:'HAZEL',a:{MABEL:'panic'},f:{MABEL:'scared'},g:.1});
L('HAZEL',"And have you looked in the big oven?",{c:'cu:HAZEL',to:'MABEL',f:{HAZEL:'neutral'}});
L('MABEL',"No! I'm scared of me!",{c:'cu:MABEL',to:'HAZEL',f:{MABEL:'scared'},g:.1,d:.2});
B(2.4,{mu:'stop',oven:1,p:{MABEL:at(-1.9,1.0,.9,{mood:'scared'}),HAZEL:at(-.2,1.2,.9,{mood:'suspicious'}),RORY:at(1.3,-.3,1.2,{mood:'worry'})},c:[[1.2,2.3,7.6,2.6,1.7,-2,36],[1.4,2.2,6.6,2.7,1.7,-2,36]],lk:{MABEL:[3.4,1.6,-2],HAZEL:[3.4,1.6,-2],RORY:[3.4,1.5,-2]},a:{RORY:'pull'},fx:[['creak',.4],['thud',1.6]]});
L('RORY',"It's a cake tin. You could bath a pig in that.",{oven:2,mu:'case7',c:[[2.0,2.1,5.0,2.7,1.5,-1.6,34],[2.0,2.1,4.6,2.7,1.5,-1.6,34]],p:{RORY:at(1.3,-.2,.3,{mood:'worry'})},to:'HAZEL',f:{RORY:'shock'},g:.3});
L('MABEL',"Who has been bathing PIGS in my OVEN?",{oven:2,c:'mcu:MABEL',an:-.6,lk:{MABEL:[-.6,2,8]},a:{MABEL:'hips'},f:{MABEL:'angry'}});
B(1.5,{oven:2,c:'cu:HAZEL',a:{HAZEL:'sniff'},f:{HAZEL:'suspicious'},lk:{HAZEL:[.6,2.0,6]},fx:[['snort',.2]]});
L('HAZEL',"Vanilla. I've smelled that somewhere else. Where have I smelled that?",{oven:2,c:'mcu:HAZEL',f:{HAZEL:'suspicious'},lk:{HAZEL:[.8,2.4,6]},g:.1,d:.2});
L('HOB',"My ladders! Eleven ladders! And all of my string!",{oven:2,p:{HOB:at(-6.8,1.4,1.3,{mood:'shock'}),MABEL:at(-.3,-.2,-.7,{mood:'shock'}),HAZEL:at(1.2,.8,-.7,{mood:'neutral'}),RORY:at(2.7,1.6,-.7,{mood:'neutral'})},m:{HOB:{x:-3.6,z:1.0,ry:.7,run:1,d:.7}},c:[[-1.6,2.9,10.8,-1.4,2.0,0,38],[-1.6,2.9,10.4,-1.4,2.0,0,38]],to:'HAZEL',fx:[['door',0]]});
L('TWILL',"My PIANO! Somebody has taken my piano!",{oven:2,p:{TWILL:at(-7,2.6,1.3,{mood:'shock'})},m:{TWILL:{x:-5.2,z:1.9,ry:.8,run:1,d:.6}},c:'ms:TWILL',to:'HAZEL',a:{TWILL:'cry'}});
L('MAYOR',"This is too much. I need to sit down.",{oven:2,p:{TWILL:at(-5.6,1.2,.9,{mood:'sad'}),HOB:at(-4.0,-.2,.8,{mood:'worry'}),MAYOR:at(-7.4,3.0,1.3,{mood:'sad'})},m:{MAYOR:{x:-2.2,z:2.1,ry:.35,d:1.5}},c:[[-1.9,2.8,10.4,-1.9,2.0,.6,38],[-1.9,2.8,10.0,-1.9,2.0,.6,38]],to:null,lk:{MAYOR:[-1,2.6,8]},g:.4});
B(1.5,{oven:2,mu:'stop',c:[-1.9,2.8,10.0,-1.9,2.0,.6,38],a:{MAYOR:'sitfall'},f:{MAYOR:'shock'},sh:u=>u>.45&&u<.7?.06:0,fx:[['stomp',.42],['clatter6',.5]],p:{MAYOR:{act0:'floor',mood:'shock'}}});
L('MAYOR',"Where are all the CHAIRS?",{oven:2,c:[[-2.0,2.8,8.4,-2.1,2.15,2,36],[-2.0,2.7,7.8,-2.1,2.15,2,36]],lk:{MAYOR:[-1.7,1.8,8]},f:{MAYOR:'worry'},g:.25,d:.3});

// ===== 5. THE EVIDENCE
scene('off',{HAZEL:at(-2.5,-.3,.55,{mood:'firm'}),RORY:at(1.9,.8,-.5,{mood:'neutral'})},{bd:1,nb:0});
L('RORY',"Forty eggs. Eleven ladders. One piano. And two hundred chairs.",{mu:'case7',c:[[.2,3.2,11.6,-.2,2.3,-1.4,38],[-.1,3.1,10.4,-.3,2.4,-1.4,38]],lk:{RORY:[-.4,3,-3],HAZEL:[-.4,3,-3]}});
L('HAZEL',"What would anybody do with all that, Rory?",{c:'mcu:HAZEL',to:'RORY',f:{HAZEL:'suspicious'}});
L('RORY',"Pirates.",{c:'mcu:RORY',to:'HAZEL',f:{RORY:'firm'},g:.35});
L('HAZEL',"Pirates don't need chairs.",{c:'cu:HAZEL',to:'RORY',f:{HAZEL:'neutral'}});
L('RORY',"Tired pirates.",{c:'cu:RORY',to:'HAZEL',f:{RORY:'firm'},g:.3,d:.3});
L('BERTM',"Mmm! Mmm mmm! Mmm!",{as:'BERT',plas:1,p:{BERT:at(6.6,2.2,-1.3,{mood:'scared'}),RORY:at(.7,1.4,.6,{mood:'shock'})},m:{BERT:{x:2.6,z:1.0,ry:-.6,run:1,d:.6}},c:[[1.4,2.4,8.6,1.2,1.6,.6,36],[1.4,2.4,8.2,1.2,1.6,.6,36]],a:{BERT:'panic'},to:'HAZEL',fx:[['door',0]]});
L('RORY',"It says, leave this on. Signed, Bert.",{plas:1,c:[[2.0,2.0,5.4,2.4,1.4,.9,32],[2.0,2.0,5.0,2.4,1.4,.9,32]],p:{RORY:at(1.3,1.7,1.0,{mood:'suspicious'})},lk:{RORY:'BERT',BERT:[1.8,1.8,6]}});
B(1.3,{plas:2,p:{HAZEL:at(1.3,.6,.9,{mood:'neutral'}),RORY:at(-.4,1.6,.8,{mood:'shock'})},c:'mcu:BERT',an:-.1,f:{BERT:'shock'},lk:{BERT:[1.8,1.8,6]},fx:[['zip',.05],['pop',.7]]});
L('BERT',"OW! Thank you! I'm only here on holiday! And I've got nothing to tell anybody! Me! It's horrible!",{c:'mcu:BERT',to:'HAZEL',a:{BERT:'fret'},f:{BERT:'worry'},g:.05});
L('HAZEL',"Bert, you've never kept a secret in your life.",{c:'mcu:HAZEL',to:'BERT',f:{HAZEL:'neutral'}});
L('BERT',"I know! So who would tell ME one?",{c:'cu:BERT',to:'HAZEL',f:{BERT:'shock'},d:.25});
L('HAZEL',"Stick out your tongue.",{mu:'stop',c:'cu:HAZEL',to:'BERT',f:{HAZEL:'suspicious'},g:.25});
B(1.2,{tong:['BERT'],c:'cu:BERT',an:0,lk:{BERT:[2.3,1.7,7]},f:{BERT:'neutral'},fx:[['boop',.15]]});
L('RORY',"It's BLUE!",{c:'cu:RORY',to:'BERT',f:{RORY:'shock'},g:.05});
B(1.0,{tong:['RORY'],c:'cu:RORY',an:0,lk:{RORY:[-.4,1.3,7]},f:{RORY:'neutral'},fx:[['boop',.1]]});
scene('sq',{MABEL:at(-3.0,1.2,.1,{mood:'neutral'}),HOB:at(-1.2,.9,.05,{mood:'neutral'}),MAYOR:at(1.0,.8,0,{mood:'neutral'}),TWILL:at(2.9,1.2,-.1,{mood:'neutral'})},{tod:'day',clk:[12,20],cr:'none',tong:['MABEL','HOB','MAYOR','TWILL']});
B(1.9,{c:[[0,2.5,9.0,0,2.1,.6,36],[0,2.5,8.4,0,2.1,.6,36]],lk:{MABEL:[-2,1.7,8],HOB:[-1,2,8],MAYOR:[.6,2.2,8],TWILL:[2,1.7,8]},fx:[['boop',.1],['boop',.45],['boop',.8],['boop',1.15]]});
scene('off',{HAZEL:at(-1.9,.6,.3,{mood:'suspicious'}),RORY:at(.6,1.5,-.5,{mood:'worry'})},{bd:2});
L('HAZEL',"The whole town has a blue tongue. Everyone but me.",{mu:'case7',bd:2,c:[[-.8,2.7,8.6,-.9,2.2,-.6,36],[-.8,2.7,8.0,-.9,2.2,-.6,36]],lk:{HAZEL:[.6,1.9,6]}});
L('MAYOR',"Hazel. I have come to confess.",{bd:2,p:{MAYOR:at(6.9,2.0,-1.2,{mood:'sad'}),HAZEL:at(-1.2,.4,.6,{mood:'shock'}),RORY:at(-2.9,1.4,.8,{mood:'shock'})},m:{MAYOR:{x:2.7,z:.5,ry:-.6,d:1.2}},c:[[.7,3.0,10.4,.6,2.2,0,38],[.7,3.0,10.0,.6,2.2,0,38]],to:'HAZEL',fx:[['door',0]]});
L('HAZEL',"To what?",{bd:2,c:'mcu:HAZEL',to:'MAYOR',g:.1});
L('MAYOR',"I don't know! But I found this in my pocket!",{bd:2,card2:1,c:'mcu:MAYOR',to:'HAZEL',a:{MAYOR:'offer'},f:{MAYOR:'scared'}});
B(2.8,{note:2,c:[0,0,0,0,0,0],fx:[['paper',0]]});
L('MAYOR',"What have I DONE?",{bd:2,c:'mcu:MAYOR',to:'HAZEL',f:{MAYOR:'scared'},a:{MAYOR:'fret'},g:.1,d:.25});

// ===== 6. THE TOWN HALL
scene('sq',{HAZEL:at(-1.1,-4.3,.5,{mood:'firm'}),RORY:at(1.5,-3.9,-.4,{mood:'worry'}),MAYOR:at(3.4,-3.6,-.6,{mood:'scared'}),MABEL:at(-3.3,-3.4,.7,{mood:'scared'})},{tod:'day',clk:[14,0],cr:'none',nail:1,nb:1});
B(2.0,{mu:'dread7',c:[[0,3.6,8.0,0,3.4,-6,40],[0,3.0,4.2,0,3.0,-6,40]],lk:{HAZEL:[0,3,-7],RORY:[0,3,-7],MAYOR:[0,3,-7],MABEL:[0,3,-7]},fx:[['windlow',0],['bong',.2]]});
L('RORY',"Has that been there all day?",{c:'mcu:RORY',to:'MAYOR',f:{RORY:'suspicious'}});
L('MAYOR',"Nobody reads SIGNS, Rory.",{c:'mcu:MAYOR',to:'RORY',f:{MAYOR:'smug'},g:.1});
L('HAZEL',"Keep out until six. Signed, everybody.",{c:[[0,3.2,-1.2,0,3.0,-6.4,38],[0,3.2,-2.0,0,3.0,-6.4,38]],p:{HAZEL:at(-2.2,-4.6,.7,{mood:'suspicious'}),RORY:null,MAYOR:null,MABEL:null},lk:{HAZEL:[0,3,-7]},g:.2});
L('RORY',"That's MY name! I do my R's backwards!",{c:'mcu:RORY',p:{HAZEL:at(-1.1,-4.3,.5,{mood:'firm'}),RORY:at(1.5,-3.9,-.4,{mood:'shock'}),MAYOR:at(3.4,-3.6,-.6,{mood:'scared'}),MABEL:at(-3.3,-3.4,.7,{mood:'scared'})},to:'HAZEL',a:{RORY:'pointR'}});
L('HAZEL',"Forty-seven names. Everybody signed it. Everybody but me.",{nb:2,c:'mcu:HAZEL',a:{HAZEL:'write'},lk:{HAZEL:[-.4,2.6,1]},f:{HAZEL:'suspicious'}});
B(1.5,{mu:'stop',c:[[0,2.7,3.4,0,2.0,-4.4,40],[0,2.7,3.1,0,2.0,-4.4,40]],a:{HAZEL:'duckdn',RORY:'duckdn',MAYOR:'duckdn',MABEL:'duckdn'},f:{HAZEL:'shock',RORY:'scared',MAYOR:'scared',MABEL:'scared'},lk:{HAZEL:[0,2,-7],RORY:[0,2,-7],MAYOR:[0,2,-7],MABEL:[0,2,-7]},sh:u=>u>.25&&u<.5?.06:0,fx:[['bang',.25],['screams',.45]]});
L('MAYOR',"It's ALIVE!",{c:'cu:MAYOR',f:{MAYOR:'scared'},lk:{MAYOR:[0,3,-1]},g:0});
B(1.9,{c:[[0,3.0,1.0,0,2.7,-6.4,38],[0,3.0,-.4,0,2.7,-6.4,38]],p:{HAZEL:null,RORY:null,MAYOR:null,MABEL:null},fx:[['raspberry',.2]]});
L('RORY',"And it's got a bad tummy.",{p:{HAZEL:at(-1.1,-4.3,.5,{mood:'suspicious'}),RORY:at(1.5,-3.9,-.4,{mood:'worry'}),MAYOR:at(3.4,-3.6,-.6,{mood:'scared'}),MABEL:at(-3.3,-3.4,.7,{mood:'scared'})},c:'cu:RORY',lk:{RORY:[0,2.4,0]},g:.3,d:.3});
L('HAZEL',"Rory. What turns a tongue blue?",{mu:'case7',c:'mcu:HAZEL',to:'RORY',f:{HAZEL:'firm'}});
L('RORY',"Ink. Blueberries. Tea.",{c:'mcu:RORY',to:'HAZEL',f:{RORY:'neutral'},g:.2,d:.15});
B(1.1,{c:'cu:HAZEL',f:{HAZEL:'shock'},lk:{HAZEL:[-.6,2.4,1.5]},fx:[['ding',.2]]});

// ===== 7. THE TEA SHOP
scene('tea',{OLIVE:at(-2.3,-1.1,.35,{mood:'sleep',act0:'doze'}),HAZEL:at(1.2,.5,-.55,{mood:'neutral'}),RORY:at(2.8,1.2,-.55,{mood:'neutral'})},{nb:1});
B(2.2,{mu:'tea7',c:[[.8,3.3,12,0,2.3,-1.6,38],[.3,3.1,10.6,0,2.3,-1.6,38]],lk:{HAZEL:'OLIVE',RORY:'OLIVE'},fx:[['door',0],['snorer',.8]]});
L('HAZEL',"Olive?",{c:'two:OLIVE,HAZEL',to:'OLIVE'});
L('OLIVE',"We're open.",{c:'mcu:OLIVE',an:0,g:.5,d:.3,f:{OLIVE:'sleep'},to:null,lk:{OLIVE:null}});
L('HAZEL',"Did you sell anything on Tuesday?",{c:'mcu:HAZEL',to:'OLIVE'});
L('OLIVE',"I've lost Tuesday. But I write everything down. Because of the falling asleep.",{p:{OLIVE:{mood:'tired',act0:null}},c:'mcu:OLIVE',to:'HAZEL',f:{OLIVE:'tired'},g:.3,d:.2});
L('RORY',"Calm Down. Cheer Up. Never Mind. What was in the gap?",{c:[[.5,3.2,5.6,.5,3.2,-3,34],[2.4,3.4,4.6,2.4,3.5,-3,34]],lin:1,p:{RORY:null,HAZEL:null},g:.1});
L('OLIVE',"Forget-Me-Lots. One cup, and you lose one day. People buy it after weddings.",{p:{HAZEL:at(1.2,.5,-.55,{mood:'shock'}),RORY:at(2.8,1.2,-.55,{mood:'shock'})},c:'mcu:OLIVE',to:'RORY',f:{OLIVE:'soft'},g:.2,d:.2});
L('HAZEL',"Show me the book.",{mu:'stop',c:'cu:HAZEL',to:'OLIVE',f:{HAZEL:'firm'},g:.3});
B(3.4,{note:3,c:[0,0,0,0,0,0],fx:[['paper',0],['thud',1.6]]});
L('HAZEL',"Nobody stole Tuesday.",{c:'cu:HAZEL',f:{HAZEL:'shock'},lk:{HAZEL:[-.6,1.6,4]},g:.5,d:.4});
L('HAZEL',"They drank it. All of them. On purpose.",{mu:'dread7',c:[[.6,2.6,7.8,.8,1.9,.2,34],[.7,2.5,6.6,.9,1.9,.2,34]],to:'RORY',f:{HAZEL:'worry'},d:.4});
L('OLIVE',"Forty-seven. So I'd have made forty-eight. I always make one over.",{mu:'tea7',c:'mcu:OLIVE',cup:1,f:{OLIVE:'tired'},lk:{OLIVE:[-1.2,1.5,2]},g:.5});
L('OLIVE',"Shame to waste it. I'll take it to that poor man in the jail.",{c:[[-1.6,2.1,5.6,-1.7,1.4,-.4,34],[-1.6,2.1,5.2,-1.7,1.4,-.4,34]],cup:1,f:{OLIVE:'soft'},lk:{OLIVE:[-1.0,1.3,1.6]},d:.4});

// ===== 8. WHAT DID WE DO?
scene('sq',{HAZEL:at(0,.2,0,{y:.5,mood:'worry'}),MAYOR:at(-3.0,1.8,.8,{mood:'worry'}),MABEL:at(-4.9,2.2,.9,{mood:'worry'}),RORY:at(1.7,2.0,-.7,{mood:'worry'}),HOB:at(3.4,1.6,-.8,{mood:'worry'}),TWILL:at(5.0,2.4,-.9,{mood:'worry'}),BERT:at(-1.5,2.7,.5,{mood:'worry'})},{tod:'aft',clk:[16,0],cr:'stand',crate:1,nail:1});
L('HAZEL',"Nobody did this to you. You did it to yourselves.",{c:[[0,3.6,13.6,0,2.2,0,38],[0,3.4,12.4,0,2.2,0,38]],lk:{HAZEL:[1,2.2,9]},mu:'dread7',fx:[['bong',0]],g:.9});
L('MABEL',"Why would we want to forget a whole day?",{c:[[-5.7,2.3,6.9,-4.9,1.8,2.2,32],[-5.6,2.25,6.3,-4.9,1.8,2.2,32]],lk:{MABEL:[-3.6,2.2,6]}});
L('HAZEL',"That's what worries me.",{c:'mcu:HAZEL',to:'MABEL',f:{HAZEL:'worry'},g:.3,d:.3});
L('TWILL',"What if we did something awful?",{c:'mcu:TWILL',to:'HOB',f:{TWILL:'scared'},g:.1});
L('HOB',"What if we buried something?",{c:'mcu:HOB',to:'TWILL',f:{HOB:'scared'},g:.05});
L('BERT',"What if we did a DANCE?",{c:'cu:BERT',lk:{BERT:[0,2,8]},f:{BERT:'shock'},g:.05,d:.2});
B(1.3,{cr:'duck',mu:'stop',c:[[0,3.8,14.4,0,2.4,-2,42],[0,3.8,14.0,0,2.4,-2,42]],a:{HAZEL:'duckdn',MAYOR:'duckdn',MABEL:'duckdn',RORY:'duckdn',HOB:'duckdn',TWILL:'duckdn',BERT:'duckdn'},f:{HAZEL:'shock',MAYOR:'scared',MABEL:'scared',RORY:'scared',HOB:'scared',TWILL:'scared',BERT:'scared'},sh:u=>u>.1&&u<.35?.06:0,fx:[['bang',.1],['screams',.25]]});
L('MAYOR',"That's it! We're leaving! Everybody! On the half past five bus! Before it gets OUT!",{mu:'leave7',cr:'panic',c:'ms:MAYOR',a:{MAYOR:'up'},f:{MAYOR:'scared'},lk:{MAYOR:[-2,3,8]},g:.05,sh:.01,fx:[['cheerbed',1.5]]});
L('HAZEL',"Wait! I can solve this! I always solve it!",{cr:'run',p:{MAYOR:null,MABEL:null,HOB:null,TWILL:null,BERT:null},c:[[0,2.8,8.8,0,2.1,.4,36],[0,2.8,8.2,0,2.1,.4,36]],a:{HAZEL:'shrug'},f:{HAZEL:'scared'},lk:{HAZEL:[-3,2.2,6]}});
L('RORY',"You've got an hour and a half.",{cr:'none',mu:'stop',c:'mcu:RORY',to:'HAZEL',f:{RORY:'sad'},g:.3,d:.4});

// ===== 9. YOU CAN'T SURPRISE SOMEBODY WHO'S ALWAYS LOOKING
scene('jail',{HAZEL:at(-1.3,.7,.4,{mode:'sit',y:.55,mood:'sad'}),MOSS:at(2.5,-.1,-.4,{mode:'sit',y:.58,mood:'soft'})},{aft:1,cup:2,stool:1});
B(2.2,{mu:'jail7s',c:[[-2.2,2.9,10.6,.5,2.1,-.6,36],[-2.0,2.8,9.6,.5,2.1,-.6,36]],a:{HAZEL:'slump'},lk:{HAZEL:[-1,.8,4],MOSS:'HAZEL'},fx:[['sigh',.5]]});
L('HAZEL',"They're all leaving. By six o'clock there won't be a town.",{c:'mcu:HAZEL',lk:{HAZEL:[-.4,1.4,6]},f:{HAZEL:'sad'},d:.2});
L('HAZEL',"I've never not known. Is this what it's like? For everybody else?",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'worry'},g:.3});
L('MOSS',"Mostly.",{c:'mcu:MOSS',to:'HAZEL',g:.5,d:.4});
L('HAZEL',"When I was six, my mum threw me a surprise party. I'd worked it out by breakfast.",{c:[[-.9,2.6,5.4,-1.25,2.2,.7,32],[-1.0,2.6,4.7,-1.25,2.25,.7,32]],lk:{HAZEL:[.4,1.7,6]},f:{HAZEL:'soft'},g:.6});
L('HAZEL',"There was a receipt. And her left eyebrow.",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'soft'},d:.4});
L('HAZEL',"She tried again when I was seven. And eight. And then people stopped trying. You can't surprise somebody who's always looking.",{c:'mcu:HAZEL',lk:{HAZEL:[.2,1.6,6]},f:{HAZEL:'sad'},g:.2,d:.4});
L('MOSS',"Do you mind?",{c:'cu:MOSS',to:'HAZEL',g:.4,d:.5});
B(1.4,{c:'cu:HAZEL',f:{HAZEL:'neutral'},lk:{HAZEL:'MOSS'}});
L('HAZEL',"Only once a year.",{c:'cu:HAZEL',f:{HAZEL:'sad'},lk:{HAZEL:[-.4,1.5,6]},g:.2,d:.8});
B(2.0,{let:2,mu:'stop',c:[[-1.0,2.5,5.6,-1.2,2.05,.9,32],[-1.05,2.5,4.8,-1.2,2.1,.9,32]],a:{HAZEL:'sniff2'},lk:{HAZEL:[-1.1,1.4,3]},f:{HAZEL:'suspicious'},fx:[['paper',.1],['snort',.9]]});
L('HAZEL',"Vanilla.",{let:2,c:'cu:HAZEL',a:{HAZEL:'hold'},f:{HAZEL:'shock'},lk:{HAZEL:[-.8,1.5,4]},g:.1,d:.4});
L('HAZEL',"The letter about the ferry. It smells of the bakery! Somebody HERE wanted me out of town on Tuesday!",{mu:'solve7a',let:2,c:'mcu:HAZEL',a:{HAZEL:'hold'},to:'MOSS',f:{HAZEL:'shock'}});
B(1.5,{c:'cu:MOSS',f:{MOSS:'soft'},lk:{MOSS:'HAZEL'}});
L('HAZEL',"Don't go anywhere!",{p:{HAZEL:at(-2.0,1.2,.6,{mood:'firm'})},m:{HAZEL:{x:-7.6,z:2.4,run:1,w:.7,d:1.6}},c:[[-2.0,2.9,10.4,-.2,2.0,-.4,38],[-2.0,2.9,10,-.2,2.0,-.4,38]],a:{HAZEL:'point'},to:'MOSS',g:.1,d:.5,fx:[['steps2',.7]]});

// ===== 10. OH
scene('off',{HAZEL:at(-3.0,-.2,.5,{mood:'firm'})},{bd:3,aft:1});
L('HAZEL',"Eggs. Flour. Sugar. A tin that you could bath a pig in.",{mu:'solve7a',c:[[-.4,3.0,7.4,-.5,3.0,-3,36],[-.4,3.0,6.4,-.5,3.0,-3,36]],p:{HAZEL:at(-4.0,-.6,.9,{mood:'firm'})},lk:{HAZEL:[-.4,3,-3]},g:.2});
L('HAZEL',"Chairs. A piano. Ladders and string. And flags.",{c:'mcu:HAZEL',p:{HAZEL:at(-2.6,.0,.35,{mood:'firm'})},lk:{HAZEL:[.4,2.9,3]},f:{HAZEL:'suspicious'},g:.1});
L('HAZEL',"Who would they be hiding it from? Everybody signed. Everybody but me.",{c:[[-2.0,2.4,5.4,-2.5,2.0,0,32],[-2.1,2.35,4.8,-2.5,2.0,0,32]],lk:{HAZEL:[-1.2,2.2,6]},f:{HAZEL:'suspicious'},g:.2,d:.3});
L('HAZEL',"Forty-seven people, and not one of them lying. Because if even one of them knew...",{c:'mcu:HAZEL',an:0,lk:{HAZEL:[-2.2,2.4,6]},f:{HAZEL:'neutral'},g:.2,d:.3});
L('HAZEL',"I'd have seen it on his face.",{mu:'stop',c:'cu:HAZEL',an:0,lk:{HAZEL:[-2.4,2.2,6]},f:{HAZEL:'shock'},g:.35,d:.5});
B(1.6,{c:[[4.3,4.0,2.6,4.55,4.0,-3,32],[4.5,4.0,.6,4.6,4.0,-3,32]],p:{HAZEL:null},fx:[['tick',.2],['tick',.9]]});
L('HAZEL',"It's my birthday.",{mu:'solve7',p:{HAZEL:at(-2.4,.2,.25,{mood:'shock'})},c:[[-2.2,2.15,4.2,-2.4,1.92,.2,30],[-2.25,2.12,3.6,-2.4,1.92,.2,30]],lk:{HAZEL:[-1.8,2.5,6]},g:.9,d:1.0});
B(2.0,{c:[[-.4,2.8,9.2,-1.2,2.0,-1,36],[-.6,2.7,8.4,-1.3,2.0,-1,36]],p:{HAZEL:at(-2.4,.8,.25,{mode:'sit',mood:'soft',y:.02})},lk:{HAZEL:[-1.4,2.6,5]}});
L('HAZEL',"They couldn't keep it off their faces. So they gave up the whole day. All forty-seven of them.",{c:[[-2.1,2.2,5.4,-2.4,1.75,.8,32],[-2.2,2.15,4.5,-2.4,1.85,.8,32]],lk:{HAZEL:[-1.4,1.9,6]},f:{HAZEL:'soft'},g:.2,d:.5});
L('HAZEL',"So that I could have a surprise.",{c:'cu:HAZEL',an:.1,lk:{HAZEL:[-1.9,1.7,6]},f:{HAZEL:'joy'},tear:'HAZEL',g:.4,d:1.1});
L('HAZEL',"And I've just solved it.",{mu:'stop',c:'cu:HAZEL',an:.1,lk:{HAZEL:[-1.9,1.5,6]},f:{HAZEL:'sad'},g:.7,d:.8});
L('RORY',"Hazel! They're getting on the bus!",{p:{HAZEL:at(-1.6,.6,.8,{mood:'shock'}),RORY:at(6.4,2.0,-1.2,{mood:'scared'})},m:{RORY:{x:2.4,z:1.1,ry:-.7,run:1,d:.7}},c:[[.4,2.6,9.0,.4,1.8,.3,36],[.4,2.6,8.6,.4,1.8,.3,36]],to:'HAZEL',fx:[['door',0]]});

// ===== 11. SURPRISE, FOR EXAMPLE
scene('stop',{MAYOR:at(1.2,-.2,-.6,{mood:'scared'}),MABEL:at(2.9,.4,-.6,{mood:'worry'}),HOB:at(4.6,.0,-.7,{mood:'worry'}),TWILL:at(6.0,.8,-.7,{mood:'worry'}),BERT:at(7.0,1.8,-.8,{mood:'worry'})},{tod:'gold',cr:'queue',bus:4,bags:1});
L('MAYOR',"Mayors and beavers first!",{mu:'leave7',c:[[2.0,3.2,13.6,1.6,2.0,-1,40],[2.0,3.1,12.6,1.6,2.0,-1,40]],a:{MAYOR:'up'},to:'MABEL',f:{MAYOR:'scared'},g:.6,fx:[['engine',0]]});
L('HAZEL',"Stop! I've solved it!",{p:{HAZEL:at(-8,2.2,1.4,{mood:'firm'}),RORY:at(-9,3.0,1.4,{mood:'worry'})},m:{HAZEL:{x:-1.9,z:1.0,ry:.8,run:1,d:.8},RORY:{x:-3.4,z:2.0,ry:.9,run:1,d:.9}},c:[[-.4,2.9,11.0,-.4,1.9,.4,38],[-.4,2.8,10.6,-.4,1.9,.4,38]],to:'MAYOR',fx:[['steps2',0]]});
L('MABEL',"What did we do?",{mu:'stop',c:'cu:MABEL',to:'HAZEL',f:{MABEL:'scared'},g:.1});
B(2.4,{c:'cu:HAZEL',an:.1,f:{HAZEL:'soft'},lk:{HAZEL:'MABEL'}});
L('HAZEL',"Can't say.",{c:'cu:HAZEL',to:'MABEL',f:{HAZEL:'soft'},g:.2,d:.3});
B(1.1,{cr:'gasp',c:[[2.6,2.7,9.4,2.8,1.8,.2,38],[2.6,2.7,9.0,2.8,1.8,.2,38]],a:{MAYOR:'gasp',MABEL:'gasp',HOB:'gasp',TWILL:'gasp',BERT:'gasp'},f:{MAYOR:'shock',MABEL:'shock',HOB:'shock',TWILL:'shock',BERT:'shock'},lk:{MAYOR:'HAZEL',MABEL:'HAZEL',HOB:'HAZEL',TWILL:'HAZEL',BERT:'HAZEL'},fx:[['gasp',0]]});
L('HAZEL',"But I know who's behind it. And at six o'clock exactly, they'll walk through the door of that hall.",{cr:'queue',mu:'plan7',c:'mcu:HAZEL',to:'MAYOR',f:{HAZEL:'firm'}});
L('HAZEL',"I need every one of you in there. In the dark. Not a sound.",{c:[[-.4,2.6,8.6,0,1.9,.4,36],[-.4,2.6,8.0,0,1.9,.4,36]],to:'MAYOR',f:{HAZEL:'firm'},a:{HAZEL:'point'}});
L('HOB',"In THERE? With the THING?",{c:'mcu:HOB',to:'HAZEL',f:{HOB:'scared'},g:.05});
L('HAZEL',"And when the door opens, you all jump out at once, and shout.",{c:'mcu:HAZEL',to:'MABEL',f:{HAZEL:'firm'}});
L('MABEL',"Shout what?",{c:'mcu:MABEL',to:'HAZEL',f:{MABEL:'worry'},g:.1});
L('HAZEL',"Anything. Anything at all.",{c:'cu:HAZEL',to:'MABEL',f:{HAZEL:'neutral'},g:.25,d:.5});
L('HAZEL',"Surprise, for example.",{c:'cu:HAZEL',lk:{HAZEL:[-.6,2.4,6]},f:{HAZEL:'neutral'},g:.1,d:.5});
L('MAYOR',"Surprise?",{c:'mcu:MAYOR',to:'HAZEL',f:{MAYOR:'suspicious'},g:.1});
L('HAZEL',"It's terrifying, if you do it properly.",{c:'mcu:HAZEL',to:'MAYOR',f:{HAZEL:'firm'},g:.2});
L('MAYOR',"She's a genius. Fetch the frying pans!",{c:'cu:MAYOR',lk:{MAYOR:[2,2.6,8]},f:{MAYOR:'proud'},a:{MAYOR:'up'},g:.2});
L('RORY',"Hazel? You're doing a funny face.",{p:{MAYOR:null,MABEL:null,HOB:null,TWILL:null,BERT:null},m:{},cr:'none',bus:0,c:'mcu:RORY',to:'HAZEL',f:{RORY:'suspicious'},g:.3});
L('HAZEL',"Am I?",{bus:0,cr:'none',c:'cu:HAZEL',to:'RORY',f:{HAZEL:'joy'},g:.2,d:.3});
L('RORY',"You look happy.",{bus:0,cr:'none',c:'cu:RORY',to:'HAZEL',f:{RORY:'worry'},g:.1,d:.4});
// the dark: only eyes
scene('hall',{MAYOR:at(2.4,-.6,-.4,{mood:'scared'}),MABEL:at(.4,.6,-.2,{mood:'scared'}),RORY:at(-1.2,1.6,.0,{mood:'neutral'}),HOB:at(4.6,.2,-.4,{mood:'scared'}),TWILL:at(-3.0,.4,.2,{mood:'scared'}),BERT:at(3.6,1.8,-.3,{mood:'neutral'})},{dark:1,lamp:0});
B(1.6,{mu:'dark7',c:[0,2.3,11.6,0,1.7,0,38],hold:1,fx:[['slowsteps',0],['bonk',.9],['pianobump',1.0]]});
L('MAYOR',"Nobody touch anything.",{c:[0,2.3,11.6,0,1.7,0,38],hold:1,lk:{MAYOR:[1,2,8]}});
L('TWILL',"There's something soft in here.",{c:[0,2.3,11.6,0,1.7,0,38],hold:1,lk:{TWILL:[-2,1.6,8]},g:.4});
L('HOB',"That's me.",{c:[0,2.3,11.6,0,1.7,0,38],hold:1,lk:{HOB:[3,2,8]},g:.3,d:.2});
L('BERT',"I can smell cake.",{c:[0,2.3,11.6,0,1.7,0,38],hold:1,lk:{BERT:[3,1.6,8]},g:.4});
L('MAYOR',"It's a TRAP!",{mu:'stop',c:[0,2.3,11.6,0,1.7,0,38],hold:1,lk:{MAYOR:[2,2,8]},g:.15,d:.4});

// ===== 12. ONE OVER
scene('jail',{HAZEL:at(1.4,1.2,.35,{mood:'soft'}),MOSS:at(3.5,-.1,-.45,{mode:'sit',y:.58,mood:'soft'})},{aft:2,cup:2,gate:1});
L('HAZEL',"You can come out now. I know.",{mu:'quiet7',c:[[2.0,2.7,9.8,1.9,1.8,-.2,36],[2.1,2.6,8.8,2.1,1.8,-.2,36]],to:'MOSS',g:.8,fx:[['clunk',.1],['gatecreak',.2]]});
L('MOSS',"Okay.",{c:'mcu:MOSS',to:'HAZEL',g:.4,d:.3});
L('HAZEL',"That's why they picked you. Somebody had to remember. And yours is the one face in the world I can't read.",{c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'soft'},g:.2});
L('MOSS',"Potato.",{c:'cu:MOSS',to:'HAZEL',g:.4,d:.6});
L('HAZEL',"It's the kindest thing that anybody has ever done for me. And I've spoiled it.",{c:'mcu:HAZEL',lk:{HAZEL:[2,1.5,6]},f:{HAZEL:'sad'},g:.3,d:.3});
L('HAZEL',"I'll have to do my surprised face. I've done it every birthday since I was seven. Look.",{c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'worry'},d:.1});
B(1.8,{mu:'stop',c:'cu:HAZEL',an:.1,a:{HAZEL:'fakewow'},f:{HAZEL:'smug'},lk:{HAZEL:[1.9,1.9,6]},fx:[['tick',.9]]});
B(1.3,{c:'cu:MOSS',lk:{MOSS:'HAZEL'},f:{MOSS:'calm'}});
L('HAZEL',"I know. It's not very good.",{c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'sad'},g:.1,d:.5});
B(2.2,{mu:'quiet7',cup:3,c:[[2.6,2.7,7.2,2.6,2.05,.4,34],[2.6,2.65,6.2,2.7,2.05,.4,34]],a:{MOSS:'offer'},lk:{MOSS:'HAZEL',HAZEL:'MOSS'},fx:[['tink',.3]]});
L('MOSS',"One over.",{cup:3,c:'cu:MOSS',a:{MOSS:'offer'},to:'HAZEL',g:.2,d:.7});
B(1.4,{cup:3,c:'cu:HAZEL',f:{HAZEL:'shock'},lk:{HAZEL:[2.9,1.4,1]}});
L('HAZEL',"I'd lose today. All of it. It's the best case that I've ever solved.",{cup:3,c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'worry'},g:.3});
L('MOSS',"Yes.",{cup:3,c:'mcu:MOSS',a:{MOSS:'offer'},to:'HAZEL',g:.4,d:.4});
L('HAZEL',"Nobody would ever know how clever I was.",{cup:3,c:'cu:HAZEL',to:'MOSS',f:{HAZEL:'sad'},g:.3,d:.3});
L('MOSS',"I would.",{cup:3,c:'cu:MOSS',to:'HAZEL',g:.7,d:1.0});
B(2.6,{mu:'drink7',nb:2,cup:2,c:[[1.7,2.5,5.6,1.4,1.7,1.2,32],[1.6,2.45,4.8,1.4,1.7,1.2,32]],a:{HAZEL:'write'},f:{HAZEL:'happy'},lk:{HAZEL:[1.5,1.2,2.6]},fx:[['chalk',.2],['chalk',1.2]]});
L('HAZEL',"Give me this on Thursday. Promise?",{nb:3,cup:2,c:'two:HAZEL,MOSS',a:{HAZEL:'offer'},to:'MOSS',f:{HAZEL:'soft'},lk:{MOSS:'HAZEL'}});
L('MOSS',"Promise.",{nb:0,cup:2,c:'mcu:MOSS',to:'HAZEL',g:.3,d:.4});
B(2.8,{cup:4,c:[[1.7,2.1,4.7,1.45,1.8,1.2,30],[1.6,2.05,3.9,1.45,1.82,1.2,30]],a:{HAZEL:'drink'},f:{HAZEL:'soft'},lk:{HAZEL:[1.8,2.2,5]},fx:[['slurp',.9],['gulp',1.7]]});
B(1.4,{cup:0,mu:'stop',c:'cu:HAZEL',an:.1,a:{HAZEL:'blinky'},f:{HAZEL:'neutral'},lk:{HAZEL:[1.9,1.9,6]},fx:[['tinyjingle',0]]});
L('HAZEL',"Oh. Hello. Have I missed the bus?",{cup:0,c:'mcu:HAZEL',an:.1,to:'MOSS',f:{HAZEL:'neutral'},g:.2,d:.3});
L('MOSS',"This way.",{cup:0,c:'mcu:MOSS',to:'HAZEL',f:{MOSS:'happy'},g:.3,d:.4});

// ===== 13. SIX O'CLOCK
scene('sq',{HAZEL:at(1.0,2.8,2.9,{mood:'neutral'}),MOSS:at(-1.4,2.4,2.9,{mood:'soft'})},{tod:'night',clk:[17,59],cr:'none',nail:0});
B(2.4,{mu:'walk7',m:{HAZEL:{x:.8,z:-1.4,lin:1},MOSS:{x:-1.2,z:-1.6,lin:1}},c:[[0,3.0,10.6,0,2.9,-4,40],[0,2.9,8.8,0,3.0,-4,40]],lin:1,fx:[['steps',0],['crickets6',0]]});
L('HAZEL',"Why's it so quiet? Where is everybody?",{p:{HAZEL:at(1.1,-3.2,-.3,{mood:'worry'}),MOSS:at(-1.3,-3.5,.4,{mood:'soft'})},c:'mcu:HAZEL',to:'MOSS'});
L('MOSS',"Can't say.",{c:'mcu:MOSS',to:'HAZEL',f:{MOSS:'happy'},g:.4,d:.3});
B(1.8,{clk:[18,0],mu:'stop',c:[[.5,7.0,3.4,0,8.9,-6,34],[.4,7.2,2.6,0,8.9,-6,34]],p:{HAZEL:null,MOSS:null},fx:[['bong',.1],['bong',1.1]]});
scene('hall',{HAZEL:at(-6.0,1.0,.85,{mood:'worry'}),MOSS:at(-8.5,-.4,.9,{mood:'soft'})},{dark:2,lamp:0});
B(1.6,{c:[[-3.6,2.3,8.2,-5.4,1.8,.6,34],[-3.8,2.3,7.4,-5.5,1.8,.6,34]],lk:{HAZEL:[-1,1.8,3]},fx:[['creak',.1],['steps',.7]]});
L('HAZEL',"Hello?",{c:'cu:HAZEL',an:.1,lk:{HAZEL:[-2,1.9,5]},f:{HAZEL:'worry'},g:.3,d:.7});
scene('hall',{HAZEL:at(-6.0,1.0,.85,{mood:'shock'}),MOSS:at(-8.5,-.4,.9,{mood:'soft'}),MAYOR:at(3.6,.3,-.7,{mood:'angry'}),MABEL:at(-.6,1.5,-.8,{mood:'angry'}),RORY:at(-2.0,2.4,-.9,{mood:'joy'}),HOB:at(5.6,.9,-.7,{mood:'angry'}),TWILL:at(-1.7,-.4,-.7,{mood:'angry'}),BERT:at(1.9,2.6,-.8,{mood:'angry'}),OLIVE:at(6.6,2.5,-.7,{mood:'sleep',act0:'doze'})},{lamp:1,cr:'pans',pans:1});
B(2.5,{sur:1,mu:'party7hit',cr:'jump',c:[[-1.5,3.6,13.4,-1.0,2.6,-1,42],[-1.5,3.5,12.4,-1.0,2.6,-1,42]],a:{MAYOR:'ambush',MABEL:'ambush',RORY:'ambush',HOB:'ambush',TWILL:'ambush',BERT:'ambush'},sh:u=>u<.5?.03:0,fx:[['surprise',0]]});
B(1.6,{mu:'stop',c:'cu:HAZEL',an:.1,lk:{HAZEL:[-3,2.6,5]},f:{HAZEL:'shock'},p:{HAZEL:{mood:'shock'}}});
L('MAYOR',"Wait. That's HAZEL!",{c:'mcu:MAYOR',to:'HAZEL',f:{MAYOR:'shock'},p:{MAYOR:{mood:'shock'},MABEL:{mood:'shock'},HOB:{mood:'shock'},TWILL:{mood:'shock'},BERT:{mood:'shock'}},g:.1,d:.2});
B(2.6,{cr:'lookup',c:[[0,2.8,8.6,.6,3.0,-2,42],[0,3.0,10.6,.6,4.0,-2,46]],lk:{MAYOR:[0,6,-4],MABEL:[0,5,-4],RORY:[0,6,-4],HOB:[0,6,-4],TWILL:[0,6,-4],BERT:[0,6,-4]},p:{HAZEL:null,MOSS:null},mu:'wonder7'});
L('RORY',"Happy birthday, Hazel.",{c:[[0,4.9,8.8,0,5.2,-4,44],[0,4.9,7.8,0,5.3,-4,44]],p:{RORY:null,MAYOR:null,MABEL:null,HOB:null,TWILL:null,BERT:null,OLIVE:null},cr:'none',g:.3,d:.4});
L('MABEL',"That's my cake. I made that. It's BEAUTIFUL!",{cr:'pans',p:{HAZEL:at(-5.4,1.2,.85,{mood:'shock'}),MOSS:at(-8.3,-.3,.9,{mood:'soft'}),MAYOR:at(3.6,.3,-.6,{mood:'shock'}),MABEL:at(-.6,1.5,.4,{mood:'joy'}),RORY:at(-2.4,2.4,-.9,{mood:'joy'}),HOB:at(5.6,.9,-.6,{mood:'shock'}),TWILL:at(-1.9,-.4,-.7,{mood:'shock'}),BERT:at(1.9,2.6,-.8,{mood:'shock'}),OLIVE:at(6.6,2.5,-.7,{mood:'sleep',act0:'doze'})},pans:0,c:'mcu:MABEL',lk:{MABEL:[1.4,2.8,4]},f:{MABEL:'joy'},a:{MABEL:'clasp'}});
L('MAYOR',"WE did this?",{c:'mcu:MAYOR',lk:{MAYOR:[0,4,4]},f:{MAYOR:'shock'},g:.1});
L('MABEL',"We're LOVELY!",{c:'cu:MABEL',to:'MAYOR',f:{MABEL:'joy'},g:.1,d:.2});
B(2.2,{mu:'wonder7b',c:[[-4.6,2.2,5.8,-5.35,1.9,1.2,32],[-4.7,2.15,4.6,-5.35,1.92,1.2,32]],lk:{HAZEL:[-3,2.7,5]},f:{HAZEL:'shock'}});
L('HAZEL',"I didn't know.",{c:'cu:HAZEL',an:.1,lk:{HAZEL:[-3.6,2.3,6]},f:{HAZEL:'shock'},g:.3,d:.5});
L('HAZEL',"I didn't KNOW! I had no idea!",{c:'cu:HAZEL',an:.1,lk:{HAZEL:[-3.4,2.2,6]},f:{HAZEL:'joy'},tear:'HAZEL',a:{HAZEL:'clasp'},g:.2,d:.3});
L('MAYOR',"NEITHER DID WE!",{mu:'party7',c:'ms:MAYOR',a:{MAYOR:'cheer'},f:{MAYOR:'joy'},lk:{MAYOR:[-3,2.4,6]},g:.05});
B(2.6,{cr:'cheer',conf:1,c:[[-.6,3.6,13.6,-.6,2.7,-1,42],[-.4,3.8,14.6,-.4,2.9,-1,42]],a:{MAYOR:'cheer',MABEL:'cheer',RORY:'cheer',HOB:'cheer',TWILL:'cheer',BERT:'cheer',HAZEL:'laugh'},f:{MAYOR:'joy',MABEL:'joy',RORY:'joy',HOB:'joy',TWILL:'joy',BERT:'joy',HAZEL:'joy'},lk:{HAZEL:'RORY'},fx:[['cheer',0]]});
B(1.2,{cr:'duck',conf:1,balpop:1,c:[[1.6,4.4,6.4,1.8,5.0,-1,38],[1.6,4.4,6.0,1.8,5.0,-1,38]],p:{MAYOR:{mood:'joy'},HOB:{mood:'joy'},TWILL:{mood:'joy'},BERT:{mood:'joy'}},fx:[['bang',.4]]});
L('RORY',"It was BALLOONS!",{cr:'stand',c:'mcu:RORY',lk:{RORY:[-1,2.4,6]},f:{RORY:'joy'},a:{RORY:'up'},g:.05,d:.2});
L('BERT',"I kept a secret! I didn't tell ANYBODY!",{c:'mcu:BERT',to:'RORY',f:{BERT:'proud'},g:.1});
L('RORY',"You didn't know it, Bert.",{c:'cu:RORY',to:'BERT',f:{RORY:'neutral'},g:.1});
L('BERT',"It still counts!",{c:'cu:BERT',to:'RORY',f:{BERT:'joy'},g:.1,d:.2});
L('MOSS',"Cake?",{p:{RORY:at(-.7,2.6,-.5,{mood:'joy'}),MOSS:at(-3.6,1.6,.5,{mood:'happy',act0:'plate'}),HAZEL:at(-5.4,1.4,.7,{mood:'joy'})},slice:1,c:'mcu:MOSS',an:.3,lk:{MOSS:[-2.6,2.1,7]},g:.3,d:.4});
B(4.2,{cr:'cheer',dance:1,slice:1,c:[[2.4,3.4,13.2,.2,2.5,-1,42],[-1.6,3.2,12.0,-.4,2.4,-1,42]],p:{TWILL:at(6.4,-2.15,-.1,{mood:'joy',act0:'type'}),MAYOR:at(3.5,.2,-.2,{mood:'joy',act0:'dance'}),MABEL:at(-.4,1.4,.2,{mood:'joy',act0:'dance'}),HOB:at(5.6,1.4,-.4,{mood:'joy',act0:'dance'}),RORY:at(-1.9,2.5,.2,{mood:'joy',act0:'dance'}),BERT:at(1.8,2.8,-.2,{mood:'joy',act0:'dance'}),HAZEL:at(-3.4,.6,.3,{mood:'joy',act0:'dance'}),MOSS:at(-5.4,1.6,.4,{mood:'happy',act0:'plate'}),OLIVE:at(7.6,2.0,-.6,{mood:'sleep',act0:'doze'})}});

// ===== 14. THURSDAY
scene('stop',{MOSS:at(1.3,.8,-.45,{mood:'soft'}),HAZEL:at(-1.3,.8,.45,{mood:'happy'})},{tod:'morn',cr:'none',bus:0});
B(2.2,{mu:'morning7',c:[[0,2.9,12.0,0,2.0,-1,38],[0,2.7,10.4,0,1.9,-1,38]],nb:4,a:{MOSS:'offer'},lk:{MOSS:'HAZEL',HAZEL:'MOSS'},fx:[['birds',0]]});
L('MOSS',"Thursday.",{nb:4,c:'mcu:MOSS',a:{MOSS:'offer'},to:'HAZEL',d:.3});
L('HAZEL',"That's my notebook. That's my writing.",{nb:1,c:'mcu:HAZEL',a:{HAZEL:'hold'},f:{HAZEL:'suspicious'},lk:{HAZEL:[-1.0,1.3,3]}});
L('HAZELV',"Dear Hazel. You solved it. Eleven minutes past five. Everybody lost a day for you. So you lost one for them.",{note:4,c:[0,0,0,0,0,0],as:'NOBODY',g:.4,d:.3,fx:[['paper',0]]});
L('HAZELV',"It was the best case you ever had. Don't tell them. And practise lying. You're terrible.",{note:4,c:[0,0,0,0,0,0],as:'NOBODY',g:.1,d:.4});
B(1.7,{nb:1,c:'cu:HAZEL',a:{HAZEL:'hold'},f:{HAZEL:'shock'},lk:{HAZEL:'MOSS'}});
L('HAZEL',"Was I clever?",{nb:1,c:'cu:HAZEL',a:{HAZEL:'hold'},to:'MOSS',f:{HAZEL:'soft'},g:.1,d:.3});
L('MOSS',"Very.",{c:'cu:MOSS',to:'HAZEL',f:{MOSS:'happy'},g:.5,d:.9});
B(1.8,{bus:1,c:[[-2,2.8,12.4,0,2.0,-1.2,38],[-1,2.7,11.8,0,2.0,-1.2,38]],lk:{MOSS:[0,2,-3],HAZEL:[0,2,-3]},fx:[['engine',0],['hiss',1.2]]});
L('HAZEL',"What will they do next year?",{bus:4,c:'mcu:HAZEL',to:'MOSS',f:{HAZEL:'happy'},p:{MOSS:at(1.6,-.2,-.45,{mood:'soft'})}});
B(1.5,{bus:4,c:'cu:MOSS',lk:{MOSS:'HAZEL'},f:{MOSS:'happy'}});
L('MOSS',"Can't say.",{bus:4,c:'cu:MOSS',to:'HAZEL',f:{MOSS:'happy'},g:.1,d:.5});
B(2.8,{bus:2,mu:'sneak7',p:{MOSS:null,HAZEL:at(-2.6,1.4,.3,{mood:'happy'}),MAYOR:at(9.6,.2,-1.4,{mood:'worry'}),MABEL:at(12.8,.6,-1.4,{mood:'worry'})},m:{MAYOR:{x:3.2,z:.2,lin:1},MABEL:{x:6.4,z:.6,lin:1}},cratew:1,a:{MAYOR:'carry',MABEL:'carry'},lk:{HAZEL:[-2,1.8,8],MAYOR:[2,2.4,8],MABEL:[4,1.6,8]},c:[[2.0,3.2,16.4,2.2,2.7,0,38],[2.0,3.1,15.6,2.2,2.7,0,38]],fx:[['engine',0],['steps2',.3]]});
B(1.6,{bus:0,mu:'stop',cratew:1,p:{HAZEL:{mood:'neutral',ry:.75},MAYOR:{ry:-.4,act0:'carry',mood:'shock'},MABEL:{ry:-.4,act0:'carry',mood:'shock'}},lk:{HAZEL:'MAYOR',MAYOR:'HAZEL',MABEL:'HAZEL'},c:[2.0,3.1,15.4,2.2,2.7,0,38],fx:[['tick',.2],['tick',.9],['trumpetlet',1.0]]});
L('HAZEL',"I'm not looking!",{cratew:1,mu:'end7a',c:'mcu:HAZEL',an:.1,a:{HAZEL:'coverup'},f:{HAZEL:'joy'},p:{HAZEL:{ry:.2,mood:'joy',act0:'coverup'}},lk:{HAZEL:[-2.4,1.8,8]},g:.3,d:.9});
B(1.9,{cratew:1,m:{MAYOR:{x:-.6,z:.2,lin:1},MABEL:{x:2.6,z:.6,lin:1}},p:{HAZEL:at(-2.8,2.0,.2,{mood:'joy',act0:'coverup'})},a:{MAYOR:'carry',MABEL:'carry'},lk:{HAZEL:[-2.4,1.8,8],MAYOR:'HAZEL',MABEL:'HAZEL'},f:{MAYOR:'worry',MABEL:'worry'},c:[[.4,3.1,15.4,.4,2.7,0,38],[.2,3.1,15.0,.2,2.7,0,38]],fadeOut:.5,fx:[['steps2',0]]});
B(5.5,{end:1,mu:'end7',c:[0,0,0,0,0,0]});
