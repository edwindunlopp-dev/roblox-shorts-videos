// EPISODE 10 - "The World's Worst Magician Is Actually Magic". A plain adventure down a hat, told in two places at once, in the interval of a show.
// Fair play: "Abracadabra" never does anything (it is only two rabbits' names: Abra, C., Dabra). The word is SORRY. Every single time MERVYN says it, something enormous happens. He thinks it is him getting it wrong.
// PEG was sawn in half in March and it worked. Her top half (PEG) stays on the stage, her bottom half (LEGS) goes down the hat, and what one feels the other feels. She can't reach her laces, so he ties them every night.
// Moss is not impressed by any of it, until the one thing in the show that is only a trick.
// Voices: MOSSH = Moss inside the hat. PEGS = Peg heard from the bottom of the hat. PEGV = Peg's letter. TAN = the theatre loudspeaker.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const VO={PEGS:'PEG'};
const L=(w,x,o={})=>push({w,x,...(VO[w]&&!o.off?{as:VO[w]}:{}),...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const PI=Math.PI;
const SW=[[0,3.6,15.5,0,2.3,0,36],[0,3.4,13.6,0,2.2,0,36]],HATC=[[-2.2,3.0,5.6,-2.2,1.75,.1,30],[-2.2,2.8,4.4,-2.2,1.75,.1,30]];
const MSC=(o={})=>at(2.7,-1.25,-.12,{mode:'sit',y:.42,mood:'soft',...o}),PG=(o={})=>at(-3.9,.1,.35,{mood:'neutral',...o}),MV=(o={})=>at(.1,.9,.1,{mood:'worry',...o});

// ===== 1. THE CABINET OF NO RETURN
scene('stage',{MERV:MV({mood:'joy'}),PEG:PG()},{cab:1,hat:1});
L('MERV',"And now! The Cabinet of No Return!",{mu:'show10',fadeIn:.25,c:SW,lk:{MERV:[0,2.4,10],PEG:'MERV'},a:{MERV:'cheer'},g:.7,fx:[['drumroll6',0]]});
L('PEG',"We said we wouldn't call it that.",{c:'mcu:PEG',to:'MERV',g:.12});
L('MERV',"The Cabinet of... Probably Returning!",{c:'mcu:MERV',lk:{MERV:[0,2.4,10]},f:{MERV:'worry'},g:.15});
L('MERV',"I shall need a volunteer from the...",{cab:2,p:{MOSS:MSC(),MERV:MV({x:-.2,z:1.1,ry:.05,mood:'happy'})},c:[[.9,2.9,10.4,1.1,2.1,0,34],[1.0,2.8,9.8,1.2,2.1,0,34]],lk:{MERV:[-1,2.4,10],MOSS:[1,2,10]},a:{MERV:'offer'},g:.1,d:.25});
L('MOSS',"It has a chair.",{c:'mcu:MOSS',lk:{MOSS:[1.6,2.2,6]},g:.4,d:.35});
L('MERV',"Lovely. Now, sir, don't be frightened.",{c:'mcu:MERV',to:'MOSS',f:{MERV:'worry'},g:.05});
L('MOSS',"Okay.",{c:'cu:MOSS',to:'MERV',g:.35,d:.25});
L('MERV',"Abracadabra!",{cab:1,mu:'roll10',c:[[1.0,2.9,10.0,1.3,2.0,0,34],[1.1,2.8,9.0,1.4,2.0,0,34]],p:{MOSS:null,MERV:MV({x:.4,ry:.5,mood:'firm'})},a:{MERV:'wand10'},lk:{MERV:[2.7,2.4,0]},g:.45,d:.3,fx:[['knock1',.05]]});
L('MOSS',"Hello.",{cab:2,mu:'stop',p:{MOSS:MSC()},c:'mcu:MOSS',lk:{MOSS:[1.2,2.2,7]},g:.75,d:.4,fx:[['creak',.05]]});
L('MERV',"ABRACADABRA!",{cab:1,mu:'roll10',p:{MOSS:null},c:'mcu:MERV',an:.25,a:{MERV:'wand10'},lk:{MERV:[2.7,2.4,0]},f:{MERV:'firm'},g:.25,d:.2,fx:[['knock1',.02]]});
L('MOSS',"Hello.",{cab:2,mu:'stop',p:{MOSS:MSC()},c:'cu:MOSS',lk:{MOSS:[1.2,2.2,7]},g:.65,d:.4,fx:[['creak',.05]]});
scene('house',{},{cr:'mute8'});
B(1.5,{c:[[0,3.6,11.5,0,2.4,-3,36],[0,3.5,11.0,0,2.4,-3,36]],fx:[['cough10',.35],['crickets',.5]]});
scene('stage',{MERV:MV({mood:'sad'}),PEG:PG()},{cab:1,hat:1});
L('MERV',"Oh dear. Sorry. Sorry, everybody.",{c:'mcu:MERV',lk:{MERV:[-.6,2.0,9]},f:{MERV:'sad'},g:.3,d:.12});
B(1.5,{poof:[2.7,2.1,-.2,.08,1.5],cabshake:1,c:[[1.0,2.9,10.2,1.2,2.1,0,35],[1.0,2.9,10.0,1.2,2.1,0,35]],lk:{MERV:[2.7,2.4,0],PEG:[2.7,2.4,0]},f:{MERV:'shock',PEG:'shock'},sh:u=>u>.08&&u<.5?.05:0,fx:[['poof10',.05]]});
B(1.6,{cab:2,c:[[1.6,2.7,7.8,1.9,2.0,-1,34],[2.0,2.6,6.4,2.4,2.0,-1,34]],lk:{MERV:[2.7,2.2,-1]},f:{MERV:'shock'},p:{MERV:MV({x:.2,z:.4,ry:.7,mood:'shock'})},fx:[['creak',.1],['gasp',.8]]});
scene('house',{},{cr:'cheer'});
B(1.7,{mu:'show10',c:[[0,3.4,11.0,0,2.5,-3,38],[0,3.5,11.6,0,2.5,-3,38]],fx:[['cheer',0],['clap10',.1]]});
scene('stage',{MERV:at(-1.0,1.0,-.5,{mood:'joy'}),PEG:PG()},{cab:2,hat:1});
L('MERV',"Peg! It worked! The trapdoor WORKED!",{c:'two:PEG,MERV',to:'PEG',lk:{PEG:'MERV'},a:{MERV:'clap'},f:{MERV:'joy'},g:.1});
L('PEG',"Mervyn. The trapdoor's stuck. It's been stuck since Tuesday.",{mu:'stop',c:'mcu:PEG',to:'MERV',g:.35,d:.3});
L('MERV',"Then where is he?",{c:'cu:MERV',to:'PEG',f:{MERV:'worry'},g:.3,d:.35});
L('MOSSH',"Hello.",{off:1,c:HATC,p:{PEG:null,MERV:null},g:.7,d:.45});
B(1.0,{c:'two:PEG,MERV',p:{MERV:at(-.6,.9,-.6,{mood:'shock'}),PEG:PG({mood:'shock'})},lk:{MERV:[-2.2,1.9,.1],PEG:[-2.2,1.9,.1]},fx:[['tink',.1]]});
B(3.2,{title:1,mu:'title10',c:[0,3,10,0,2,0,36]});

// ===== 2. THE INTERVAL
const DM=(o={})=>at(-1.75,.7,.55,{mood:'worry',...o}),DP=(o={})=>at(1.75,.5,-.4,{mood:'neutral',...o}),DL=(o={})=>at(3.7,.9,-.3,o);
const DW=[[.5,3.0,11.6,.6,1.9,0,36],[.5,2.9,10.8,.6,1.9,0,36]],HD=[[0,2.9,5.6,0,1.75,.9,30],[0,2.75,4.9,0,1.7,.9,30]];
scene('dress',{MERV:DM(),PEG:DP()},{hat:1});
L('TAN',"Ladies and gentlemen, there will now be an interval of twenty minutes.",{off:1,mu:'dress10',c:[[-1.2,3.2,13.5,.2,2.2,0,36],[-.2,3.0,11.6,.1,1.9,0,36]],lk:{MERV:[0,1.6,.9],PEG:[0,1.6,.9]},g:.3,fx:[['ringing',0]]});
L('MERV',"Sir? Are you all right in there?",{c:'mcu:MERV',lk:{MERV:[0,1.4,.9]},g:.1});
L('MOSSH',"Yes.",{off:1,c:HD,g:.45,d:.2});
L('MERV',"What can you see?",{c:'mcu:MERV',lk:{MERV:[0,1.4,.9]},g:.05});
L('MOSSH',"It's a hat.",{off:1,c:HD,g:.5,d:.4});
L('MERV',"Hold on! I'll get you out!",{c:[[-.9,2.8,7.6,-.7,1.8,.4,34],[-.8,2.7,7.0,-.6,1.8,.4,34]],a:{MERV:'reach10'},f:{MERV:'firm'},lk:{MERV:[0,1.2,.9],PEG:[0,1.6,.9]},g:.1,fx:[['clatter6',.6]]});
L('PEG',"That's not him.",{pull:1,c:[[-.5,2.7,7.2,-.4,2.1,.4,34],[-.5,2.7,6.9,-.4,2.1,.4,34]],a:{MERV:'show10'},lk:{MERV:[-1.1,3,1.8],PEG:'MERV'},g:.4,fx:[['pop',.02]]});
L('PEG',"And nor is that.",{pull:2,c:[[-.5,2.7,7.2,-.4,2.1,.4,34],[-.5,2.7,6.9,-.4,2.1,.4,34]],a:{MERV:'show10'},lk:{MERV:[-1.1,3,1.8],PEG:'MERV'},g:.35,fx:[['pop',.02],['quack10',.12]]});
L('MERV',"I spent six YEARS on that trapdoor. I just wanted to do ONE trick, Peg. One real trick.",{pull:0,c:'mcu:MERV',to:'PEG',f:{MERV:'sad'},g:.15});
L('MERV',"Where I know how it's done.",{c:'cu:MERV',to:'PEG',f:{MERV:'sad'},g:.12,d:.35});
L('PEG',"There's somebody at the door. I'll get it.",{c:'mcu:PEG',lk:{PEG:[4.6,2,-3]},g:.55,fx:[['knock',.0]]});
B(3.1,{p:{LEGS:at(-.2,2.5,1.3)},m:{LEGS:{x:4.5,z:-1.3,ry:PI*.8,lin:1,d:2.2}},c:[[1.6,2.5,11.2,1.8,1.5,0,36],[2.0,2.5,11.0,2.3,1.5,0,36]],lk:{PEG:[8,2,0],MERV:'PEG'},a:{LEGS:'kick10b'},door10:[2.5],fx:[['steps',.1],['door',2.5]]});
L('VELVET',"You have my capybara.",{door:1,p:{VELVET:at(4.6,-2.0,-.25,{mood:'angry'}),LEGS:at(2.9,-.2,.3)},mu:'stop',c:'mcu:VELVET',to:'PEG',g:.2,d:.15});
L('VELVET',"I turn my back for ONE minute, to complain about the seats, and you VANISH him.",{door:1,mu:'dress10',c:[[1.4,2.7,9.6,2.0,1.9,-1,34],[1.8,2.6,9.0,2.4,1.9,-1,34]],to:'MERV',lk:{MERV:'VELVET',PEG:'VELVET'},a:{VELVET:'fold'},g:.1});
L('VELVET',"Why is that lady in two pieces?",{door:1,c:'cu:VELVET',lk:{VELVET:[2.9,1.0,.4]},f:{VELVET:'suspicious'},g:.45});
L('PEG',"He sawed me in half in March.",{c:'mcu:PEG',to:'VELVET',f:{PEG:'neutral'},g:.1});
L('VELVET',"But that's only a TRICK.",{door:1,c:'mcu:VELVET',to:'PEG',f:{VELVET:'worry'},g:.1});
L('PEG',"That's what I thought.",{c:'cu:PEG',to:'VELVET',f:{PEG:'neutral'},g:.2,d:.4});

// ===== 3. MIRRORS
L('LOR',"Mirrors.",{mu:'stop',wall:1,p:{LOR:at(-.05,-2.75,0,{mood:'neutral'}),MERV:null,PEG:null,VELVET:null,LEGS:null},hat:0,c:[[-.05,2.7,4.4,-.05,2.15,-2.7,34],[-.05,2.6,3.2,-.05,2.2,-2.7,34]],lk:{LOR:[0,2.4,8]},g:1.0,d:.35,fx:[['tink',.55]]});
scene('dress',{MERV:DM({mood:'shock'}),PEG:DP({mood:'suspicious'}),LOR:at(-.05,-1.3,.0,{mood:'proud'}),VELVET:at(4.2,-.6,-.4,{mood:'suspicious'}),LEGS:at(3.1,1.5,-.3)},{hat:1});
L('PEG',"Lorenzo! How long have you been the wallpaper?",{mu:'dress10',c:[[.5,2.9,10.4,.5,2.0,0,36],[.5,2.8,9.8,.5,2.0,0,36]],to:'LOR',lk:{MERV:'LOR',VELVET:'LOR'},sk:.5,g:.15,fx:[['whoosh',0]]});
L('LOR',"Since Thursday.",{c:'mcu:LOR',an:-.12,lk:{LOR:[1.4,2.2,3.4]},f:{LOR:'proud'},g:.2,d:.25});
L('LOR',"Nineteen years I have shared a stage with this man. I've sat in the front row. I've brought binoculars. How do you DO it, Mervyn?",{c:'mcu:LOR',to:'MERV',f:{LOR:'suspicious'},g:.1});
L('MERV',"I don't KNOW! It just goes WRONG!",{c:'cu:MERV',to:'LOR',f:{MERV:'worry'},g:.05});
L('LOR',"He always says that. What a professional.",{c:'mcu:LOR',an:-.12,lk:{LOR:[1.6,2.2,3.4]},f:{LOR:'smug'},g:.2,d:.1});
L('LOR',"The doves!",{c:'cu:LOR',an:-.14,lk:{LOR:[1.2,2.2,3.4]},f:{LOR:'angry'},g:.05,d:.05});
const FB=(o)=>({cab:0,hat:1,...o});
scene('stage',{MERV:MV({x:-.6,z:.8,ry:-.25,mood:'firm'})},FB({flash:'A WET WEDNESDAY'}));
L('MERV',"Abracadabra!",{mu:'show10',c:[[-.8,2.6,8.6,-1.0,2.0,0,34],[-.8,2.6,8.4,-1.0,2.0,0,34]],a:{MERV:'wand10'},lk:{MERV:[-2.2,1.8,.1]},g:.15,d:.25});
L('MERV',"Sorry.",{c:'mcu:MERV',lk:{MERV:[.5,2,8]},f:{MERV:'sad'},g:.15,d:.05});
B(1.6,{dvb:1,poof:[-2.2,2.4,.1,.02,1.3],c:[[-.4,3.0,12.4,-.4,2.8,0,40],[-.4,3.0,12.8,-.4,2.9,0,40]],a:{MERV:'panic'},f:{MERV:'shock'},lk:{MERV:[0,4,3]},sh:.02,fx:[['poof10',0],['flap10',.05]]});
scene('dress',{MERV:DM({mood:'sad'}),PEG:DP({mood:'neutral'}),LOR:at(-.05,-1.3,.2,{mood:'angry'}),VELVET:at(4.2,-.6,-.4,{mood:'suspicious'}),LEGS:at(3.1,1.5,-.3)},{hat:1});
L('LOR',"The balloon animals!",{c:'cu:LOR',an:-.14,lk:{LOR:[1.2,2.2,3.4]},f:{LOR:'angry'},g:.05,d:.05});
scene('stage',{MERV:MV({x:0,z:1.2,ry:0,mood:'sad'})},FB({flash:"A CHILDREN'S PARTY",bdog:1}));
L('MERV',"It was meant to be a sausage dog. Sorry.",{c:'mcu:MERV',dy:-.25,z:1.12,a:{MERV:'hold'},lk:{MERV:[.5,1.5,7]},f:{MERV:'sad'},g:.1,d:.05,fx:[['squeak8',.05]]});
B(1.7,{bdog:2,poof:[1.1,.7,1.8,.0,.8],c:[[.8,2.3,8.6,.6,1.3,0,36],[.8,2.3,8.4,.6,1.3,0,36]],lk:{MERV:[2,.4,3]},f:{MERV:'shock'},fx:[['poof10',0],['yap10',.35],['yap10',.95]]});
scene('dress',{MERV:DM({mood:'sad'}),PEG:DP({mood:'neutral'}),LOR:at(-.05,-1.3,.2,{mood:'angry'}),VELVET:at(4.2,-.6,-.4,{mood:'suspicious'}),LEGS:at(3.1,1.5,-.3)},{hat:1});
L('LOR',"And PEG!",{c:'cu:LOR',an:-.14,lk:{LOR:[1.2,2.2,3.4]},f:{LOR:'angry'},g:.05,d:.05});
scene('stage',{MERV:MV({x:1.15,z:-.7,ry:-.3,y:.85,mood:'firm'}),PEG:at(-.55,.9,PI/2,{mode:'lie',y:1.12,mood:'suspicious',act0:'boxed10'}),LEGS:at(1.15,.9,PI/2,{act0:'boxed10b',y:1.12})},FB({flash:'MARCH',saw:1,hat:0}));
L('PEG',"Is that a trick saw, Mervyn?",{c:[[0,3.1,10.0,0,2.1,.6,35],[0,3.0,9.6,0,2.1,.6,35]],a:{MERV:'sawing10'},lk:{MERV:'PEG'},g:.2,fx:[['saw10',0],['saw10',.6]]});
L('MERV',"It's meant to be. Sorry.",{c:'mcu:MERV',a:{MERV:'sawing10'},to:'PEG',f:{MERV:'worry'},g:.1,d:.05});
B(1.9,{saw:2,poof:[0,1.6,1.0,.0,1.0],m:{PEG:{x:-2.0,z:.9,y:1.12,keep:1,slide:1,d:.7},LEGS:{x:2.6,z:.9,y:1.12,keep:1,slide:1,d:.7}},c:[[0,2.9,10.4,0,1.9,.6,37],[0,2.8,10.2,0,1.9,.6,37]],a:{MERV:'gasp'},f:{MERV:'shock',PEG:'shock'},lk:{MERV:[-1,1,3]},fx:[['poof10',0],['zip',.3]]});

// ===== 4. DOUBLE KNOT
scene('dress',{MERV:DM({mood:'sad'}),PEG:DP(),LOR:at(-.05,-1.3,.3,{mood:'suspicious'}),VELVET:at(4.6,-.4,-.4,{mood:'angry'}),LEGS:at(3.2,1.7,-.3)},{hat:1});
L('PEG',"It doesn't hurt. It's mostly admin.",{mu:'dress10',c:'mcu:PEG',to:'VELVET',g:.15,d:.15});
L('VELVET',"I want him BACK. He is holding my ice cream money.",{c:'mcu:VELVET',to:'MERV',f:{VELVET:'angry'},g:.1});
L('MERV',"Then I'll go in and get him.",{c:'mcu:MERV',lk:{MERV:[0,1.5,.9]},f:{MERV:'firm'},g:.4,d:.15});
L('LOR',"Into the HAT? Ha! It has a false bottom. They ALL have a false bottom. I shall come too, and I shall KNOCK on it.",{c:'mcu:LOR',to:'MERV',f:{LOR:'smug'},g:.05});
L('PEG',"Take my legs. They're the sensible half.",{c:[[2.2,2.4,8.6,2.3,1.5,.6,34],[2.3,2.3,8.0,2.4,1.5,.6,34]],to:'MERV',lk:{VELVET:'LEGS'},a:{LEGS:'bob10'},g:.2});
L('PEG',"Whatever they feel, I feel. If you're in trouble, I'll know.",{c:'mcu:PEG',to:'MERV',g:.05,d:.1});
L('PEG',"Mervyn. My laces.",{c:'cu:PEG',to:'MERV',f:{PEG:'soft'},g:.35,d:.25});
B(2.6,{mu:'laces10a',lace:1,p:{MERV:at(2.0,1.75,.62,{mood:'soft',act0:'kneel10'}),VELVET:null,LOR:null,LEGS:at(3.25,2.15,-.3)},c:[[2.5,1.9,8.0,2.6,1.05,1.8,32],[2.6,1.6,7.2,2.7,.9,1.8,32]],lk:{MERV:[3.0,.6,3.4]},fx:[['towel',.5],['towel',1.3]]});
L('PEG',"He does them every night. I can't reach. Not since March.",{hide:['MERV'],c:'mcu:PEG',lk:{PEG:[3.4,1.2,3]},f:{PEG:'soft'},g:.1});
L('MERV',"Double knot. Sorry, Peg. About the sawing.",{lace:1,c:[[2.2,2.2,8.4,2.3,1.45,1.6,33],[2.2,2.2,8.1,2.3,1.45,1.6,33]],lk:{MERV:'PEG'},f:{MERV:'sad'},g:.2,d:.1});
B(1.5,{ket:1,poof:[-4.9,1.9,-1.5,.05,.7],p:{MERV:null,LEGS:null},c:[[-4.3,2.4,3.4,-4.8,1.9,-1.6,32],[-4.4,2.4,3.0,-4.8,1.9,-1.6,32]],fx:[['poof10',.03],['squawk10',.55]]});
L('PEG',"I liked that kettle.",{ket:1,mu:'stop',c:'mcu:PEG',lk:{PEG:[-4.9,1.9,-1.5]},f:{PEG:'tired'},g:.3,d:.2});
L('PEG',"You say that word forty times a day. I've never said it in my life, and look at me. I'm FINE.",{ket:1,mu:'dress10',p:{MERV:at(-1.7,.7,.55,{mood:'sad'})},c:'mcu:PEG',to:'MERV',f:{PEG:'proud'},g:.1});
L('MERV',"You're in two halves.",{ket:1,c:'mcu:MERV',to:'PEG',f:{MERV:'worry'},g:.15});
L('PEG',"I'm FINE. And stay out of my pocket.",{ket:1,c:'cu:PEG',to:'MERV',f:{PEG:'firm'},g:.1,d:.15});
B(1.9,{ket:1,p:{LEGS:at(3.1,1.9,-.3),LOR:at(4.7,.6,-.4,{mood:'worry'})},c:[[3.6,1.9,6.6,3.8,1.35,.9,34],[3.6,1.9,6.3,3.8,1.45,.9,34]],lk:{LOR:'LEGS'},sk:[0,1],a:{LEGS:'shuf10'},fx:[['paper',.3]]});
L('LOR',"It's nothing. It's an envelope. I mean it's a pocket. Shall we GO?",{ket:1,skc:0xe04a40,c:'mcu:LOR',to:'PEG',f:{LOR:'scared'},g:.1});
scene('dress',{MERV:at(0,.9,0,{y:1.5,mood:'scared'}),PEG:DP({mood:'worry'}),LOR:at(-2.5,.8,.5,{mood:'smug'}),VELVET:at(4.4,-.2,-.4,{mood:'suspicious'}),LEGS:at(3.3,1.6,-.4)},{hat:1,ket:1});
B(1.7,{mu:'dive10',c:[[.4,3.0,9.4,.3,2.0,0,36],[.4,3.0,9.0,.3,2.0,0,36]],suck:'MERV',a:{MERV:'cheer'},lk:{PEG:'MERV',VELVET:'MERV',LOR:'MERV'},fx:[['slurp10',.55]]});
L('LOR',"Mirrors! It's only m...",{suckT:1.0,p:{MERV:null,LOR:at(0,.9,0,{y:1.5,mood:'smug'})},suck:'LOR',sk0:1.0,c:[[.4,2.9,8.6,.3,2.1,0,36],[.4,2.9,8.4,.3,2.1,0,36]],lk:{PEG:'LOR',VELVET:'LOR',LOR:[0,3,9]},g:.1,d:.35,fx:[['slurp10',1.05]]});
B(1.8,{p:{LOR:null,LEGS:at(1.6,1.9,-1.2)},m:{LEGS:{x:0,z:.9,y:-.2,keep:1,slide:1,d:.75}},jump:'LEGS',legin:1,c:[[.6,2.8,8.4,.5,1.8,0,36],[.6,2.8,8.2,.5,1.8,0,36]],lk:{PEG:[0,1.8,.9],VELVET:[0,1.8,.9]},f:{VELVET:'shock'},fx:[['boing8',.05],['pop',.8]]});

// ===== 5. THE LINING
scene('fall',{MERV:at(-2.0,.3,.3,{y:2.2,mood:'scared',act0:'flail'}),LOR:at(1.5,0,-.3,{y:1.5,mood:'worry',act0:'fall10'}),LEGS:at(4.0,.6,-.4,{y:1.6,act0:'cross10'})},{});
L('MERV',"We're FALLING!",{mu:'fall10',c:[[.6,3.4,12.6,.6,3.0,0,38],[.6,3.2,11.4,.6,3.0,0,38]],lk:{MERV:'LOR',LOR:[1,4,6]},g:.3,fx:[['wind',0]]});
L('LOR',"It's MIRRORS!",{c:'mcu:LOR',lk:{LOR:[2,3,8]},f:{LOR:'firm'},g:.05});
L('MERV',"Mirrors of WHAT?",{c:'cu:MERV',to:'LOR',f:{MERV:'scared'},g:.05});
L('LOR',"FALLING!",{c:'cu:LOR',to:'MERV',f:{LOR:'scared'},sk0:.6,g:.05});
B(1.9,{hank:1,c:[[-.8,3.6,10.6,-.4,3.6,0,38],[-.8,3.4,10.2,-.4,3.4,0,38]],a:{MERV:'climb10'},p:{MERV:at(-2.25,.3,.3,{y:2.2,mood:'scared',act0:'flail'})},lk:{MERV:[-1.2,6,1],LOR:'MERV'},f:{MERV:'firm'},fx:[['zip',.1],['zip',.55],['zip',1.0]]});
L('MERV',"It isn't tied to ANYTHING!",{hank:1,c:'mcu:MERV',a:{MERV:'climb10'},lk:{MERV:'LOR'},f:{MERV:'scared'},g:.02});
L('LOR',"They never ARE! Brace yourself! Here comes the FALSE BOTTOM!",{c:'mcu:LOR',lk:{LOR:[1,-1,5]},f:{LOR:'joy'},sk0:.6,g:.02});
L('MERV',"SORRY!",{c:[[.2,5.4,10.4,.6,2.0,0,40],[.2,8.0,11.4,.6,1.4,0,44]],lk:{MERV:[-1,-4,4]},f:{MERV:'scared'},white:1,g:.02,d:.35,sh:.03});

// ===== 6. WHERE THE DOVES GO
scene('doves',{MERV:at(-1.7,1.5,.2,{y:-.75,mood:'shock',act0:'flail'}),LOR:at(.8,1.5,-.2,{y:-1.25,mood:'shock',act0:'flail'}),LEGS:at(3.6,1.2,-.3)},{heap:1});
B(2.4,{mu:'stop',fromw:1,c:[[0,3.4,13.4,0,1.8,0,38],[0,3.2,12.6,0,1.7,0,38]],a:{LEGS:'dust10'},heapw:1,fx:[['fluff10',0],['coo10',.8],['coo10',1.5]]});
scene('doves',{MERV:at(-1.7,.7,.3,{mood:'shock'}),LOR:at(1.2,.6,-.3,{mood:'shock'}),LEGS:at(3.6,1.0,-.3)},{heap:1});
L('MERV',"Doves!",{mu:'doves10',c:'two:MERV,LOR',lk:{MERV:[-3,3.4,4],LOR:[3,4,5]},f:{MERV:'joy'},g:.15});
L('LOR',"Pigeons. Painted.",{dvon:'LOR',c:'mcu:LOR',lk:{LOR:[1,2.4,8]},f:{LOR:'suspicious'},g:.25,d:.25,fx:[['coo10',.0]]});
L('MERV',"These are all MINE. That one's Kevin! He went up my sleeve, and I never saw him again!",{dvon:'MERV',c:'mcu:MERV',lk:{MERV:[-.6,3.3,2]},f:{MERV:'joy'},g:.05});
L('ABRA',"Name?",{mu:'rabbits10',p:{ABRA:at(-.75,2.0,-.1,{mood:'tired'}),DABRA:at(.75,2.1,-.1,{mood:'tired'}),MERV:at(-3.1,.8,.7,{mood:'worry'}),LOR:at(3.0,.7,-.6,{mood:'worry'}),LEGS:at(4.6,.9,-.5)},hop:1,holes:1,c:[[0,2.8,10.6,0,1.6,0,36],[0,2.7,9.8,0,1.6,0,36]],to:'MERV',lk:{MERV:'ABRA',LOR:'DABRA',DABRA:'MERV'},g:.4,d:.1,fx:[['pop',.05],['pop',.17]]});
L('MERV',"Mervyn.",{c:'mcu:MERV',to:'ABRA',g:.1});
L('DABRA',"THE Mervyn?",{holes:1,c:'mcu:DABRA',to:'MERV',f:{DABRA:'suspicious'},g:.1});
L('ABRA',"Four hundred doves in one go Mervyn?",{holes:1,c:'mcu:ABRA',to:'MERV',f:{ABRA:'angry'},g:.05});
L('MERV',"Oh, I'm so sorry about that.",{c:'mcu:MERV',to:'ABRA',f:{MERV:'sad'},g:.1,d:.05});
B(1.7,{holes:1,dvd:1,c:[[0,3.0,11.0,0,1.9,0,38],[0,3.0,10.8,0,1.9,0,38]],lk:{MERV:[0,6,2],LOR:[1,6,2],ABRA:[0,1.4,9],DABRA:[0,1.4,9]},f:{MERV:'shock',LOR:'shock',ABRA:'tired',DABRA:'tired'},fx:[['poof10',0],['fluff10',.4],['coo10',.9]]});
L('DABRA',"Every time.",{holes:1,dvon:'DABRA',c:'cu:DABRA',lk:{DABRA:[0,1.5,8]},f:{DABRA:'tired'},g:.3,d:.15});
L('ABRA',"Lovely manners, though.",{holes:1,dvon:'ABRA',c:'cu:ABRA',to:'DABRA',f:{ABRA:'neutral'},g:.15,d:.25});
L('DABRA',"You've no idea what it's LIKE. You're in the bath. You're having your tea. And a great big HAND comes down and gets you by the EARS.",{holes:1,c:'mcu:DABRA',to:'MERV',f:{DABRA:'angry'},g:.1});
L('ABRA',"In front of PEOPLE.",{holes:1,c:'cu:ABRA',to:'MERV',f:{ABRA:'sad'},g:.1,d:.2});
L('MERV',"We've lost a capybara.",{c:'mcu:MERV',to:'ABRA',f:{MERV:'worry'},g:.15});
L('ABRA',"Towel on his head? He'll be in Elsewhere. They all end up in Elsewhere.",{holes:1,c:'mcu:ABRA',to:'MERV',g:.1});
L('LOR',"ALL? All who?",{c:'mcu:LOR',to:'ABRA',f:{LOR:'worry'},sk0:.35,g:.1});
L('DABRA',"Everybody who ever volunteered.",{holes:1,mu:'stop',c:'cu:DABRA',to:'LOR',f:{DABRA:'neutral'},g:.25,d:.55});

// ===== 7. SOMEBODY HAS TO GO ON
scene('wings',{PEG:at(-1.4,.7,.35,{mood:'worry'}),VELVET:at(1.3,.5,-.35,{mood:'worry'})},{hat:1});
L('TAN',"Please take your seats for the second half.",{off:1,mu:'dress10',c:[[0,2.9,10.6,0,2.0,0,36],[0,2.8,9.8,0,2.0,0,36]],lk:{PEG:[0,1.7,1.4],VELVET:[0,1.7,1.4]},g:.25,fx:[['ringing',0]]});
L('VELVET',"What's happening? What do they feel?",{c:'mcu:VELVET',to:'PEG',f:{VELVET:'worry'},g:.05});
L('PEG',"Feathers.",{c:'mcu:PEG',lk:{PEG:[1,2.4,6]},f:{PEG:'suspicious'},g:.35,d:.3});
L('PEG',"Somebody will have to go on and fill in till they're back.",{c:'mcu:PEG',to:'VELVET',f:{PEG:'worry'},g:.1});
L('VELVET',"I couldn't POSSIBLY.",{c:'mcu:VELVET',to:'PEG',f:{VELVET:'proud'},g:.1,d:.02});
scene('stage',{VELVET:at(0,1.3,0,{mood:'proud'})},{cab:1,hat:0,spot:1});
L('VELVET',"Good evening. I shall now recite a poem. It is called... Me.",{mu:'stop',c:[[0,3.0,12.6,0,2.2,0,34],[0,2.7,8.4,0,2.3,0,34]],lk:{VELVET:[0,3,10]},a:{VELVET:'grand10'},g:.45,d:.3,fx:[['fanfare',0]]});
L('VELVET',"I am not like other cats. I am MORE.",{c:'mcu:VELVET',lk:{VELVET:[.4,3,10]},a:{VELVET:'grand10'},f:{VELVET:'proud'},g:.5,d:.4});
scene('house',{GWEN:at(3.4,2.6,-.35,{mood:'neutral'})},{cr:'mute8',tray:1});
L('GWEN',"Ice creams. One each. This one's taken. He's paid, and he's in a hat.",{c:[[2.2,2.7,9.4,2.6,1.9,1,34],[2.5,2.6,8.8,2.9,1.9,1,34]],lk:{GWEN:[1,2,9]},a:{GWEN:'hold'},g:.35,d:.25,fx:[['cough10',0]]});

// ===== 8. MIND THE MOON
scene('satin',{MERV:at(-2.0,1.6,.3,{mood:'worry'}),LOR:at(.6,1.4,-.1,{mood:'suspicious'}),LEGS:at(2.9,1.8,-.3)},{});
B(2.8,{mu:'satin10',c:[[0,4.4,17,0,4.2,-6,40],[0,3.4,14.6,0,3.0,-4,40]],lk:{MERV:[0,5,-20],LOR:[1,5,-20]},fx:[['waves',0]]});
L('LOR',"It's a cloth. Black satin. Pulled by two boys. I'll SHOW you.",{c:'mcu:LOR',to:'MERV',f:{LOR:'smug'},g:.1});
B(1.7,{sink:1,p:{LOR:at(.6,.5,PI)},m:{LOR:{x:.8,z:-2.6,y:-2.7,keep:1,slide:0,d:.9}},c:[[.2,3.0,10.8,.4,1.2,-1,37],[.2,3.0,10.4,.4,1.2,-1,37]],lk:{MERV:[.8,.4,-2]},f:{MERV:'shock'},spl:[.8,-2.2,.75],fx:[['splash',.72]]});
L('LOR',"It's a DEEP cloth.",{p:{LOR:at(.7,1.0,-.1,{mood:'tired'})},wet:'LOR',sk0:.55,c:'mcu:LOR',lk:{LOR:[-.4,2.0,8]},f:{LOR:'tired'},g:.3,d:.3,fx:[['drip',.05],['drip',.4]]});
scene('satin',{MERV:at(-1.4,1.7,.1,{mood:'firm'}),LOR:at(1.8,1.2,-.4,{mood:'worry'}),LEGS:at(3.6,1.8,-.4)},{raft:1});
L('MERV',"We'll build a raft! Out of cards! Just nobody... breathe.",{c:[[-.2,2.8,10.0,-.2,1.6,1,34],[-.4,2.6,8.8,-.4,1.5,1,34]],a:{MERV:'build10'},lk:{MERV:[-.2,1.1,2.6],LOR:[-.2,1.1,2.6]},g:.15,d:.35});
B(1.0,{raft:2,c:[[-.3,2.5,8.0,-.3,1.3,1.4,34],[-.3,2.5,7.8,-.3,1.3,1.4,34]],a:{MERV:'gasp'},lk:{MERV:[-.2,.6,2.6],LOR:[-.2,.6,2.6]},f:{MERV:'shock'},fx:[['cards10',.05]]});
L('MERV',"Sorry. I'm no good at this.",{raft:3,c:'mcu:MERV',lk:{MERV:[-.2,.4,3]},f:{MERV:'sad'},g:.2,d:.1});
B(2.9,{raft:3,rise:1,c:[[0,3.2,14.0,0,2.4,-3,40],[0,3.6,15.2,0,3.0,-3,40]],lk:{MERV:[0,3,-6],LOR:[0,3,-6]},sh:.015,fx:[['poof10',.15],['bigsplash9',.35],['creak',1.4]]});
L('LOR',"How. How did you do that.",{mu:'stop',raft:3,rise:2,sk0:1,c:'cu:LOR',to:'MERV',f:{LOR:'shock'},g:.25,d:.15});
L('MERV',"I DIDN'T! I was trying to make a RAFT!",{raft:3,rise:2,c:'cu:MERV',to:'LOR',f:{MERV:'worry'},g:.05,d:.1});
scene('satin',{MERV:at(-1.35,.5,.3,{y:-.45,mood:'sad'}),LOR:at(1.35,.5,-.3,{y:-.45,mood:'sad'}),LEGS:at(.1,3.8,0,{y:-.24,act0:'sit10'})},{boat:1});
L('LOR',"I don't sleep, Mervyn. I lie there. Nineteen years. How does he DO it?",{mu:'satin10b',c:[[0,3.0,15.4,0,2.6,0,38],[0,2.6,12.6,0,1.6,1,36]],to:'MERV',lk:{MERV:'LOR'},g:.7,d:.1,fx:[['waves',0]]});
L('MERV',"But you're BRILLIANT. The Great Vanish! How do you do it?",{c:'mcu:MERV',to:'LOR',f:{MERV:'soft'},g:.15});
L('LOR',"I stand in front of a green curtain. And I go green.",{c:'mcu:LOR',to:'MERV',f:{LOR:'sad'},g:.45,d:.2});
L('LOR',"I'm a chameleon, Mervyn. It's not a trick. It's just... my face.",{c:'cu:LOR',lk:{LOR:[.6,1.6,8]},f:{LOR:'sad'},sk0:.2,g:.2,d:.35});
L('MERV',"I've got one trick. It's only a coin. I've practised it since I was six.",{coin:1,c:'mcu:MERV',a:{MERV:'show10b'},lk:{MERV:[-1.1,1.5,2.4]},f:{MERV:'soft'},g:.15,d:.1});
L('MERV',"Abracadabra! And it's gone from my hand, and...",{coin:2,c:[[-.9,2.6,9.2,-.9,1.4,1,33],[-.9,2.6,8.9,-.9,1.4,1,33]],a:{MERV:'coin10'},lk:{MERV:[-.6,1.2,2.6],LOR:'MERV'},f:{MERV:'happy'},g:.05,d:.45,fx:[['coin10',2.35],['plop',2.95]]});
L('MERV',"Sorry.",{c:'cu:MERV',lk:{MERV:[-.4,.4,4]},f:{MERV:'sad'},g:.2,d:.05});
B(1.5,{duck:1,poof:[1.3,.4,4.6,.02,.6],c:[[.1,2.6,12.2,.2,1.1,1,34],[.1,2.6,11.8,.2,1.1,1,34]],lk:{MERV:[1.3,0,4.4],LOR:[1.3,0,4.4]},f:{LOR:'shock',MERV:'tired'},fx:[['poof10',.0],['quack10',.55]]});
L('MERV',"It's always a duck.",{duck:1,c:'mcu:MERV',lk:{MERV:[.6,.7,5]},f:{MERV:'tired'},g:.2,d:.35});
B(2.0,{duck:2,c:[[.5,2.0,10.6,.2,.8,2,33],[.5,1.9,10.0,.2,.7,2,33]],a:{LEGS:'dip10'},lk:{MERV:'LEGS',LOR:'LEGS'},f:{MERV:'neutral',LOR:'neutral'},fx:[['splash',1.1]]});
scene('stage',{VELVET:at(.9,1.4,-.1,{mood:'proud'}),PEG:at(-3.9,.1,.4,{mood:'neutral'})},{cab:1,hat:1,spot:1});
L('VELVET',"Verse forty. My eyes: a description.",{mu:'stop',c:'mcu:VELVET',lk:{VELVET:[0,3,10]},a:{VELVET:'grand10'},g:.1,d:.1});
L('PEG',"My FEET are WET!",{c:[[-1.4,2.9,10.4,-1.5,2.1,0,35],[-1.6,2.8,9.6,-1.7,2.1,0,35]],lk:{PEG:[0,2.4,9],VELVET:'PEG'},f:{PEG:'shock',VELVET:'shock'},a:{PEG:'jolt10'},g:.02,d:.1,fx:[['squeak8',0]]});
scene('house',{GWEN:at(4.4,2.6,-.4,{mood:'neutral'})},{cr:'cheer',tray:1});
B(1.5,{c:[[0,3.4,11.4,0,2.4,-3,38],[0,3.4,11.0,0,2.4,-3,38]],fx:[['laugh10',0]]});
scene('stage',{VELVET:at(.9,1.4,-.3,{mood:'angry'}),PEG:at(-3.9,.1,.4,{mood:'worry'})},{cab:1,hat:1,spot:1});
L('VELVET',"They prefer HER?",{c:'cu:VELVET',to:'PEG',f:{VELVET:'shock'},g:.05,d:.15});

// ===== 9. ELSEWHERE
const TM_=(o={})=>at(-2.7,1.0,.6,{mood:'shock',...o}),TL=(o={})=>at(-5.1,1.9,.75,{mood:'shock',...o}),TT=(o={})=>at(2.5,1.0,-.45,{mood:'happy',...o}),TS=(o={})=>at(.1,.4,0,{mode:'sit',y:.62,mood:'soft',...o}),TG=(o={})=>at(-3.6,2.7,.5,o);
scene('town',{MOSS:TS({act0:'sip'}),TUP:TT()},{cr:'stand',cup:1});
B(3.4,{mu:'town10',c:[[-3,5.0,24,0,6.2,-6,44],[-.6,3.6,15.0,.2,3.0,-3,40]],lk:{TUP:[0,2,9],MOSS:[0,2,9]},fx:[['clap10s',.4]]});
scene('town',{MOSS:TS({act0:'sip'}),TUP:TT(),MERV:TM_(),LOR:TL(),LEGS:TG()},{cr:'stand',cup:1});
L('MERV',"There he IS!",{c:[[-.8,2.9,12.4,-.8,1.9,0,37],[-.8,2.8,11.8,-.8,1.9,0,37]],to:'MOSS',lk:{LOR:'MOSS',MOSS:'MERV',TUP:'MERV'},f:{MERV:'joy'},a:{MERV:'point'},g:.1});
L('TUP',"I say. Is it finished?",{c:'mcu:TUP',to:'MERV',card:1,g:.15});
L('MERV',"Is what finished?",{c:'mcu:MERV',to:'TUP',f:{MERV:'worry'},g:.05});
L('TUP',"The trick. I put my hand up in nineteen eleven. A chap told me to think of a card.",{c:'mcu:TUP',to:'MERV',card:1,a:{TUP:'card10'},g:.1});
L('LOR',"You've been here since NINETEEN ELEVEN?",{c:'cu:LOR',to:'TUP',f:{LOR:'shock'},sk0:.5,g:.05});
L('TUP',"I thought it was a long trick.",{c:'cu:TUP',to:'LOR',card:1,f:{TUP:'neutral'},g:.3,d:.35});
L('MERV',"Didn't anybody come and look for you?",{c:'mcu:MERV',to:'TUP',f:{MERV:'worry'},g:.1});
L('TUP',"My wife was in the front row. She CLAPPED.",{c:'mcu:TUP',to:'MERV',card:1,f:{TUP:'proud'},g:.25,d:.35});
L('MERV',"And you, sir? Are you hurt?",{c:'mcu:MERV',to:'MOSS',f:{MERV:'worry'},g:.05});
L('MOSS',"Did I miss the ice cream?",{cup:1,c:'mcu:MOSS',to:'MERV',g:.5,d:.35});
L('MERV',"Right! Everybody! We're going HOME!",{c:[[0,4.0,15.4,0,2.6,-2,40],[0,3.9,14.8,0,2.6,-2,40]],lk:{MERV:[0,3,-6]},a:{MERV:'cheer'},cr:'cheer',f:{MERV:'joy',TUP:'joy'},g:.05,fx:[['cheer',.7]]});
L('MERV',"Which way is out?",{mu:'stop',c:'mcu:MERV',lk:{MERV:[1,2,8]},f:{MERV:'happy'},g:.05,d:.1});
const RA=at(-1.2,2.6,-.1,{mood:'tired'}),RD=at(1.55,2.6,-.2,{mood:'tired'});
L('ABRA',"Up there.",{p:{ABRA:RA,DABRA:RD,LEGS:at(-3.9,2.9,.6)},hop:1,c:[[0,2.9,11.8,0,1.8,0,36],[0,2.9,11.6,0,1.8,0,36]],lk:{ABRA:[0,9,-6],DABRA:[0,9,-6],MERV:'ABRA',LOR:'ABRA',MOSS:'ABRA'},g:.35,d:.15,fx:[['pop',.05],['pop',.17]]});
B(2.4,{p:{ABRA:null,DABRA:null},cr:'lookup',mu:'hole10',c:[[0,1.9,13.5,0,3.0,-3,42],[0,1.8,13.5,0,10.5,-24,42]],lk:{MERV:[0,13,-28],LOR:[0,13,-28],TUP:[0,13,-28],MOSS:[0,13,-28]}});
L('MERV',"Is that the top of the HAT?",{c:'cu:MERV',lk:{MERV:[-1,8,3]},f:{MERV:'shock'},g:.1});
L('DABRA',"And nobody can pull himself out of a hat.",{p:{ABRA:RA,DABRA:RD},c:'mcu:DABRA',to:'MERV',g:.1});
L('ABRA',"Somebody up there has to want you back. And say the word.",{c:'mcu:ABRA',to:'MERV',g:.1,d:.1});
L('MERV',"What word? Abracadabra?",{c:'mcu:MERV',to:'ABRA',f:{MERV:'worry'},g:.15,d:.05});
L('ABRA',"WHAT?",{c:'mcu:ABRA',to:'MERV',f:{ABRA:'angry'},g:.03});
L('DABRA',"WHAT?",{c:'mcu:DABRA',to:'MERV',f:{DABRA:'angry'},g:.03,d:.1});
L('ABRA',"That's not a magic word. That's our NAMES.",{mu:'rabbits10',c:'two:ABRA,DABRA',to:'MERV',lk:{DABRA:'MERV'},f:{ABRA:'tired'},g:.25});
L('ABRA',"I'm Abra.",{c:'cu:ABRA',to:'MERV',f:{ABRA:'neutral'},g:.1,d:.05});
L('DABRA',"C. Dabra.",{c:'cu:DABRA',to:'MERV',f:{DABRA:'neutral'},g:.1,d:.35});
L('ABRA',"Three hundred years people have been shouting for us. We only come up to see what you WANT.",{c:'mcu:ABRA',to:'MERV',f:{ABRA:'sad'},g:.1,d:.1});
L('LOR',"Then what IS the word?",{c:'mcu:LOR',to:'DABRA',f:{LOR:'suspicious'},g:.1});
L('DABRA',"We're not SAYING it. We've only just got the pigeons out.",{c:'mcu:DABRA',to:'LOR',f:{DABRA:'suspicious'},g:.1});
L('ABRA',"And HE should know. He says it more than anybody who ever lived.",{c:'cu:ABRA',to:'MERV',f:{ABRA:'suspicious'},g:.1,d:.2});
L('MERV',"Me?",{mu:'stop',c:'cu:MERV',to:'ABRA',f:{MERV:'shock'},g:.25,d:.35});

// ===== 10. HAVE YOU TRIED PLEASE
scene('stage',{PEG:at(-2.2,.7,0,{mood:'firm'}),VELVET:at(1.4,1.0,-.4,{mood:'worry'})},{cab:1,hat:2,spot:1});
L('PEG',"Abracadabra!",{mu:'show10',c:[[-.6,2.8,9.8,-.6,2.0,0,35],[-.6,2.8,9.4,-.6,2.0,0,35]],a:{PEG:'wand10'},lk:{PEG:[-.6,1.8,1.5],VELVET:[-.6,1.8,1.5]},g:.3,d:.15});
L('ABRA',"WHAT?",{p:{ABRA:at(-.83,1.5,-.15,{y:1.35,sz:.6,mood:'angry'}),DABRA:at(-.37,1.5,.15,{y:1.35,sz:.6,mood:'angry'})},inhat:1,c:[[-.6,2.9,7.4,-.6,2.1,1,34],[-.6,2.9,7.2,-.6,2.1,1,34]],lk:{ABRA:'PEG',DABRA:'PEG',PEG:'ABRA',VELVET:'ABRA'},f:{PEG:'shock',VELVET:'shock'},g:.1,fx:[['pop',.02]]});
L('PEG',"Not YOU!",{inhat:1,c:'cu:PEG',lk:{PEG:[-.6,2.3,1.5]},f:{PEG:'angry'},g:.05,d:.1});
L('PEG',"Open sesame! Hocus pocus! PLEASE!",{p:{ABRA:null,DABRA:null},c:'mcu:PEG',a:{PEG:'wand10'},lk:{PEG:[-.6,1.8,1.5]},f:{PEG:'angry'},g:.1});
L('VELVET',"Have you tried saying it as though it MATTERS?",{c:'mcu:VELVET',to:'PEG',f:{VELVET:'smug'},g:.05,d:.1});
L('PEG',"OI!",{c:[[-.9,2.8,6.6,-.9,2.0,1,33],[-.9,2.8,6.2,-.9,2.0,1,33]],a:{PEG:'peer10'},lk:{PEG:[-.6,.8,1.6]},f:{PEG:'angry'},g:.15,d:.1});
scene('town',{MOSS:TS(),TUP:TT({mood:'shock'}),MERV:TM_(),LOR:TL(),LEGS:TG(),PEG:at(0,-36.4,0,{sz:6.5,y:-3.2,mood:'angry',act0:'peer10b'})},{cr:'duck',cup:1,sky10:1});
L('PEGS',"MERVYN! ARE YOU DOWN THERE?",{mu:'stop',c:[[0,2.0,15.0,0,6.4,-10,42],[0,2.0,14.4,0,8.6,-14,30]],lk:{PEG:[0,4,0],MERV:'PEG',LOR:'PEG',TUP:'PEG',MOSS:'PEG'},sh:.03,g:.25,d:.1,fx:[['rumble',0]]});
L('MERV',"PEG! We're DOWN here! PEG!",{cr:'lookup',c:'mcu:MERV',lk:{MERV:[-1,8,3]},a:{MERV:'wave'},f:{MERV:'joy'},g:.05});
L('PEGS',"I CAN'T HEAR A THING. IT'S JUST A HAT.",{c:[[0,2.0,14.4,0,10.8,-20,24],[0,2.0,14.4,0,11.0,-20,22]],lk:{PEG:[0,4,0],MERV:'PEG',LOR:'PEG',TUP:'PEG',MOSS:'PEG'},f:{PEG:'worry'},sh:.02,g:.1,d:.3});
B(1.3,{c:'mcu:MOSS',lk:{MOSS:[.6,7,5]},a:{MOSS:'wave'},cr:'lookup'});
L('MERV',"It's all right! She'll get us out! Peg ALWAYS gets me out.",{p:{PEG:null},sky10:0,cr:'stand',c:'mcu:MERV',to:'LOR',f:{MERV:'joy'},g:.1,d:.1});
B(1.7,{c:'cu:LOR',lk:{LOR:[-1,1.2,6]},f:{LOR:'worry'},sk:[0,1],skc:0xe04a40,fx:[['creak',.2]]});
L('LOR',"Mervyn. Look in her pocket.",{skc:0xe04a40,sk0:1,mu:'low10',c:'mcu:LOR',to:'MERV',f:{LOR:'sad'},g:.3,d:.4});

// ===== 11. THE LETTER
scene('town',{MERV:at(-1.2,1.3,.15,{mood:'neutral',act0:'letter10'}),LOR:at(-4.0,1.6,.75,{mood:'sad'}),LEGS:at(1.0,2.0,-.35),MOSS:at(3.3,.0,-.4,{mode:'sit',y:.62,mood:'soft'}),TUP:at(5.4,.4,-.5,{mood:'worry'})},{cr:'stand',cup:1,letter:1});
L('PEGV',"Dear Mervyn. I'm leaving tonight, after the second half.",{off:1,mu:'letter10',c:[[.2,2.6,10.4,.2,1.7,0,35],[-.2,2.5,8.4,-.2,1.8,0,34]],lk:{MERV:[-1.0,1.6,3],LOR:'MERV',MOSS:'MERV',TUP:'MERV'},g:.5,d:.2,fx:[['paper',0]]});
L('PEGV',"Lorenzo has offered me a job. He says he'll only saw me in half on Saturdays.",{off:1,c:'mcu:MERV',lk:{MERV:[-1.0,1.6,3]},f:{MERV:'neutral'},g:.1,d:.2});
L('PEGV',"You'll be all right. You don't need me. I only hold the hat.",{off:1,c:'cu:MERV',lk:{MERV:[-1.0,1.5,3]},f:{MERV:'sad'},g:.1,d:.7});
L('LOR',"I only asked her because I thought she knew how you did it.",{c:'mcu:LOR',to:'MERV',f:{LOR:'sad'},g:.2,d:.3});
L('MERV',"No. She should go. She'd be in a proper act. With tricks.",{c:'mcu:MERV',lk:{MERV:[-.4,1.6,4]},f:{MERV:'sad'},g:.5,d:.5});
L('MERV',"She'll want her laces done.",{c:'cu:MERV',to:'LEGS',f:{MERV:'soft'},g:.4,d:.3});
B(4.2,{mu:'laces10',lace:1,letter:0,p:{MERV:at(-.35,1.8,.6,{mood:'soft',act0:'kneel10'}),LEGS:at(.95,2.2,-.3)},c:[[.4,2.5,9.4,.4,1.4,1.5,34],[.3,1.7,7.2,.3,1.0,1.9,32]],lk:{MERV:[.7,.6,3.4],LOR:'MERV',MOSS:'MERV'},cr:'stand',fx:[['towel',.9],['towel',2.2]]});

L('LOR',"She's leaving you. And you're doing up her SHOES?",{lace:1,letter:0,c:'mcu:LOR',to:'MERV',f:{LOR:'shock'},g:.25,d:.15});
L('MERV',"Well. She can't reach.",{lace:1,letter:0,p:{MERV:at(-.35,1.8,.6,{mood:'soft',act0:'kneel10'}),LEGS:at(.95,2.2,-.3)},c:[[.0,1.8,6.6,.05,1.35,1.9,30],[-.05,1.75,6.0,.0,1.4,1.9,30]],lk:{MERV:[-.1,1.5,6]},f:{MERV:'soft'},g:.45,d:.9});

// ===== 12. THE WORD
scene('stage',{PEG:at(-2.2,.9,.0,{mood:'angry'}),VELVET:at(1.4,1.0,-.4,{mood:'worry'})},{cab:1,hat:2,spot:1});
L('PEG',"I'll tell you what, when I get hold of that man, I'm going to...",{c:[[-.6,2.8,9.4,-.6,2.0,0,35],[-.7,2.8,8.6,-.8,2.0,0,35]],to:'VELVET',a:{PEG:'fold'},lk:{VELVET:'PEG'},f:{PEG:'angry'},g:.1,d:.3});
B(1.5,{c:'cu:PEG',lk:{PEG:[-1.8,1.8,8]},f:{PEG:'neutral'}});
L('VELVET',"What is it?",{c:'mcu:VELVET',to:'PEG',f:{VELVET:'worry'},g:.1,d:.1});
L('PEG',"Somebody's got hold of my foot.",{c:'mcu:PEG',lk:{PEG:[-1.8,1.9,8]},f:{PEG:'suspicious'},g:.2,d:.5});
L('PEG',"He's doing my laces.",{c:'cu:PEG',lk:{PEG:[-1.8,1.9,8]},f:{PEG:'soft'},g:.4,d:.5});
L('PEG',"Double knot.",{c:'cu:PEG',lk:{PEG:[-1.8,1.7,8]},f:{PEG:'soft'},g:.3,d:.7});
L('PEG',"He's read the letter.",{c:'cu:PEG',lk:{PEG:[-2.0,1.6,8]},f:{PEG:'sad'},g:.4,d:.3});
L('VELVET',"How do you know?",{c:'mcu:VELVET',to:'PEG',f:{VELVET:'soft'},g:.15,d:.1});
L('PEG',"It's in the same pocket as the spare laces. He's read it. And then he's done my shoes up.",{c:'mcu:PEG',to:'VELVET',f:{PEG:'sad'},tear:'PEG',g:.4,d:.5});
B(1.9,{c:HATC.map(a=>[a[0]+1.6,a[1],a[2]+1.5,a[3]+1.6,a[4],1.5,30]),p:{PEG:at(-2.15,1.35,.5,{mood:'sad'}),VELVET:null},lk:{PEG:[-.6,1.8,1.8]}});
L('PEG',"Mervyn? I don't say this. You KNOW I don't say this.",{c:'mcu:PEG',lk:{PEG:[-.7,2.05,2.9]},f:{PEG:'sad'},tear:'PEG',g:.2,d:.7});
L('PEG',"I'm sorry.",{mu:'stop',c:'cu:PEG',lk:{PEG:[-.7,2.05,2.9]},f:{PEG:'soft'},tear:'PEG',g:.5,d:1.0});
B(1.7,{glow:1,c:[[-.6,2.6,7.6,-.6,1.8,1,33],[-.6,2.6,6.8,-.6,1.8,1,33]],lk:{PEG:[-.6,1.9,1.5]},f:{PEG:'shock'},sh:u=>.012+.03*u,mu:'rise10',fx:[['rumble',0]]});
scene('town',{MOSS:at(3.3,.0,-.4,{mode:'sit',y:.62,mood:'soft'}),TUP:at(5.4,.4,-.5,{mood:'shock'}),MERV:at(-.6,1.7,.1,{mood:'shock'}),LOR:at(-3.7,.6,.4,{mood:'shock'}),LEGS:at(1.2,2.0,-.2)},{cr:'lookup',cup:1,glow10:1});
L('ABRA',"Oh, she's SAID it. Hold on to your ears.",{p:{ABRA:at(-1.75,2.7,0,{mood:'shock'}),DABRA:at(2.4,2.7,-.1,{mood:'shock'})},c:[[0,2.7,11.6,0,2.0,0,37],[0,2.7,11.2,0,2.0,0,37]],lk:{ABRA:'DABRA',DABRA:[0,9,-6],MERV:[0,9,-6],LOR:[0,9,-6],TUP:[0,9,-6],MOSS:[0,9,-6]},a:{ABRA:'ears10',DABRA:'ears10'},sh:.03,g:.1,d:.15});
B(1.3,{lift:1,c:[[0,2.4,13.0,0,3.0,0,40],[0,2.4,13.0,0,7.0,-6,42]],a:{MERV:'flail',LOR:'flail',TUP:'gasp',MOSS:'sip'},sh:.05,white2:1,fx:[['slideup',0],['screams',.1]]});

// ===== 13. EVERYBODY
scene('stage',{PEG:at(-3.6,.8,.35,{mood:'shock'}),VELVET:at(6.7,1.9,-.4,{mood:'shock'}),MOSS:at(.9,1.5,-.05,{mode:'sit',y:.62,mood:'soft',act0:'sip'}),MERV:at(-1.55,1.4,.1,{mood:'shock',act0:'flail'}),LOR:at(3.2,1.2,-.2,{mood:'shock',act0:'flail'}),TUP:at(5.0,.9,-.4,{mood:'shock',act0:'flail'}),LEGS:at(-5.2,1.2,.4)},{cab:0,hat:2,spot:0,chair10:1,cup:1});
B(3.0,{mu:'burst10',erupt:1,fromw:1,c:[[-.2,3.6,14.0,-.2,3.4,0,42],[-.2,4.0,15.6,-.2,3.8,0,42]],a:{PEG:'gasp',VELVET:'panic'},lk:{PEG:[-.6,6,1],VELVET:[-.6,6,1]},sh:u=>.06*Math.max(0,1-u/2),fx:[['boom',0],['poof10',.05],['flap10',.3],['cheerbed',.9]]});
scene('house',{},{cr:'gasp',dvh:1});
B(1.6,{c:[[0,3.4,11.6,0,2.6,-3,38],[0,3.4,11.2,0,2.6,-3,38]],fx:[['flap10',0]]});
const AF=(o={})=>({MOSS:at(.9,1.5,-.05,{mode:'sit',y:.62,mood:'soft'}),MERV:at(-1.55,1.4,.1,{mood:'shock'}),LOR:at(3.2,1.2,-.2,{mood:'shock'}),TUP:at(5.0,.9,-.4,{mood:'shock'}),PEG:at(-3.6,.8,.35,{mood:'shock'}),LEGS:at(-5.2,1.2,.4),...o});
scene('stage',AF(),{cab:0,hat:0,vol:'gasp',chair10:1,cup:1,mess:1});
B(2.0,{mu:'stop',c:[[0,3.8,15.4,0,2.6,-1,39],[0,3.6,14.4,0,2.5,-1,39]],lk:{MOSS:[0,2.3,10],MERV:[0,2.3,10],LOR:[0,2.3,10],TUP:[0,2.3,10],PEG:'MERV'},fx:[['coo10',.5],['quack10',1.3]]});
L('MOSS',"Hello.",{c:'mcu:MOSS',lk:{MOSS:[.4,2.2,8]},g:.4,d:.35});
scene('house',{},{cr:'cheer',dvh:1});
B(2.1,{mu:'burst10b',c:[[0,3.4,11.0,0,2.6,-3,38],[0,3.8,12.6,0,2.8,-3,40]],fx:[['cheer',0],['clap10',.05]]});
scene('stage',AF({MERV:at(-1.4,1.7,-.5,{mood:'joy'}),PEG:at(-3.5,1.4,.5,{mood:'joy'})}),{cab:0,hat:0,vol:'cheer',chair10:1,cup:1,mess:1});
L('MERV',"Peg! How did you DO that?",{mu:'stop',c:'two:PEG,MERV',to:'PEG',lk:{PEG:'MERV'},g:.1});
L('PEG',"I said the word! It's what YOU say! It's what you ALWAYS say!",{c:'mcu:PEG',to:'MERV',f:{PEG:'joy'},g:.05});
L('MERV',"What do I always say?",{c:'cu:MERV',to:'PEG',f:{MERV:'worry'},g:.2,d:.3});
const Q=(set,p,o,l)=>{scene(set,p,{...o,echo:1});L('MERV',l,{c:'cu:MERV',f:{MERV:'sad'},lk:{MERV:[.4,2,8]},g:.05,d:.02});};
Q('stage',{MERV:MV()},{cab:1,hat:1,mu:'solve10'},"Sorry.");B(.5,{echo:1,poof:[2.7,2.1,-.2,0,1.5],c:[1.0,2.9,10,1.2,2.1,0,35],fx:[['poof10',0]]});
Q('stage',{MERV:MV({x:-.6})},{cab:0,hat:1},"Sorry.");B(.5,{echo:1,dvb:1,poof:[-2.2,2.4,.1,0,1.3],c:[-.4,3,12.6,-.4,2.8,0,40],a:{MERV:'panic'},f:{MERV:'shock'},fx:[['poof10',0],['flap10',0]]});
Q('stage',{MERV:MV({x:.2,z:-.7,y:.85})},{cab:0,hat:0},"Sorry.");B(.5,{echo:1,p:{PEG:at(-2.0,.9,PI/2,{mode:'lie',y:1.12,mood:'shock',act0:'boxed10'}),LEGS:at(2.6,.9,PI/2,{act0:'boxed10b',y:1.12})},saw:2,poof:[0,1.6,1.0,0,1.0],c:[0,2.9,10.4,0,1.9,.6,37],f:{MERV:'shock'},fx:[['poof10',0]]});
Q('satin',{MERV:at(-1.4,1.7,.1)},{raft:3},"Sorry.");B(.8,{echo:1,rise:3,c:[0,3.5,15,0,2.9,-3,40],fx:[['poof10',0],['bigsplash9',0]]});
scene('stage',AF({MERV:at(-1.4,1.7,-.5,{mood:'shock'}),PEG:at(-3.5,1.4,.5,{mood:'joy'})}),{cab:0,hat:0,vol:'stand',chair10:1,cup:1,mess:1});
L('MERV',"But I only say that because it's gone wrong.",{mu:'stop',c:'mcu:MERV',to:'PEG',f:{MERV:'worry'},g:.3,d:.15});
L('PEG',"It HASN'T gone wrong! It hasn't gone ANYTHING! Then you say sorry, and it's four hundred DOVES!",{c:'mcu:PEG',to:'MERV',a:{PEG:'panic'},f:{PEG:'joy'},g:.05,d:.1});
L('MERV',"Sorry?",{c:'cu:MERV',lk:{MERV:[-.6,2.2,8]},f:{MERV:'worry'},g:.4,d:.1});
B(1.3,{poof:[-1.4,3.3,1.9,.0,.7],mduck:1,c:'mcu:MERV',z:1.3,dy:.35,lk:{MERV:[-1.3,5,4]},f:{MERV:'shock'},fx:[['poof10',0],['quack10',.45]]});
L('MERV',"Oh. OH!",{mduck:1,c:'cu:MERV',z:1.4,dy:.35,lk:{MERV:[-2.4,2,6]},f:{MERV:'joy'},g:.1,d:.15});
L('LOR',"Nineteen years. I looked up his sleeves. I looked under his floor. And it was MANNERS.",{c:'mcu:LOR',lk:{LOR:[2.4,2.0,8]},f:{LOR:'shock'},sk0:.6,g:.3,d:.4});
L('TUP',"I say. Is it my turn?",{card:1,c:'mcu:TUP',to:'MERV',f:{TUP:'happy'},g:.2});
scene('stage',{TUP:at(1.6,1.6,-.45,{mood:'happy'}),MERV:at(-1.3,1.6,.45,{mood:'worry'}),MOSS:at(4.6,.3,-.35,{mode:'sit',y:.62,mood:'soft'})},{cab:0,hat:0,vol:'stand',mess:1,cup:1,chair10:2});
L('MERV',"Of course. Sir. Is your card... the nine of clubs?",{mu:'roll10',card:1,c:[[.1,2.7,10.2,.1,1.9,0,34],[.1,2.6,8.4,.1,1.9,0,34]],to:'TUP',lk:{TUP:'MERV',MOSS:'TUP'},a:{MERV:'point',TUP:'card10'},g:.2,d:.3});
L('TUP',"No.",{mu:'stop',card:1,c:'cu:TUP',to:'MERV',f:{TUP:'sad'},g:.6,d:.5});
L('MERV',"Oh, I'm ever so sorry.",{c:'mcu:MERV',to:'TUP',f:{MERV:'sad'},g:.2,d:.05});
B(2.3,{mu:'burst10b',four:1,card:1,c:[[.1,3.0,11.6,.1,2.4,0,38],[.1,3.0,12.0,.1,2.6,0,38]],lk:{MERV:[0,6,3],TUP:[0,6,3],MOSS:[3,6,3]},f:{MERV:'shock',TUP:'shock'},a:{TUP:'gasp'},fx:[['poof10',0],['cards10',.2],['cards10',.9]]});
L('TUP',"The FOUR of HEARTS! A hundred and fifteen years! It was worth EVERY MINUTE!",{four:2,card:2,c:'mcu:TUP',lk:{TUP:[.8,2.2,8]},a:{TUP:'show10'},f:{TUP:'joy'},g:.1,d:.2,fx:[['cheer',.6]]});

// ===== 14. ONLY MAGIC
scene('stage',{MERV:at(-1.0,2.2,.15,{mode:'sit',y:.1,mood:'sad'}),LOR:at(2.1,1.6,-.4,{mood:'soft'}),PEG:at(-3.4,1.4,.45,{mood:'soft'}),LEGS:at(-5.0,1.7,.4)},{cab:0,hat:2.5,work:1,mess:2});
L('PEG',"What's the matter NOW? They stood on the SEATS.",{mu:'after10',c:[[-.8,3.0,12.4,-.8,1.8,0,36],[-.9,2.7,10.8,-1.0,1.6,0,36]],to:'MERV',lk:{LOR:'MERV',MERV:[-.6,1.4,6]},g:.8});
L('MERV',"It isn't a trick, though, is it? It's only magic.",{c:'mcu:MERV',lk:{MERV:[-.4,1.6,6]},f:{MERV:'sad'},g:.3,d:.15});
L('LOR',"ONLY?",{c:'cu:LOR',to:'MERV',f:{LOR:'shock'},g:.15,d:.25});
L('MERV',"I've still never fooled anybody.",{c:'cu:MERV',to:'LOR',f:{MERV:'sad'},g:.2,d:.5});
B(1.3,{c:'mcu:LOR',lk:{LOR:'MERV'},f:{LOR:'soft'}});
L('LOR',"Give me your hand. I'll show you how it's done.",{coin:3,p:{LOR:at(.95,2.2,-.45,{mode:'sit',y:.1,mood:'soft'})},c:'two:MERV,LOR',to:'MERV',lk:{MERV:'LOR'},a:{LOR:'show10b'},f:{MERV:'shock'},g:.3,d:.3,fx:[['tink',.1]]});
B(2.6,{coin:3,mu:'lesson10',c:[[0,2.2,7.0,0,1.5,2.2,32],[0,2.1,6.2,0,1.5,2.2,32]],a:{LOR:'coin10',MERV:'coin10b'},lk:{LOR:[-.1,1.3,3.4],MERV:[-.1,1.3,3.4]},f:{MERV:'firm'},fx:[['tink',.7],['coin10',1.6]]});
L('PEG',"That job. I'm not taking it.",{c:'mcu:PEG',to:'LOR',f:{PEG:'neutral'},g:.2});
L('LOR',"There isn't one. I'm coming to work for HIM.",{c:'mcu:LOR',to:'PEG',f:{LOR:'proud'},g:.15,d:.15});
L('MERV',"Peg. I know the word now. I could put you back together.",{c:'mcu:MERV',to:'PEG',f:{MERV:'soft'},g:.3,d:.1});
L('PEG',"Don't you DARE. I've been on holiday since April, and I haven't missed a day's work.",{c:[[-3.6,2.5,8.4,-3.9,1.5,1.4,33],[-3.7,2.4,7.9,-4.0,1.5,1.4,33]],to:'MERV',a:{LEGS:'bob10',PEG:'fold'},f:{PEG:'proud'},g:.3,d:.35});

// ===== 15. BEHIND THE EAR
scene('house',{MOSS:at(0,1.4,0,{mode:'sit',y:.55,mood:'soft'}),GWEN:at(2.9,1.6,-.6,{mood:'neutral'})},{cr:'none',work:1,cone:1});
L('GWEN',"Your ice cream. It's mostly a drink now.",{mu:'after10b',c:[[.8,2.7,9.6,1.1,1.8,1,34],[.8,2.6,9.0,1.1,1.8,1,34]],to:'MOSS',lk:{MOSS:'GWEN'},a:{GWEN:'offer'},cone:2,g:.5});
L('MOSS',"Thank you.",{cone:1,p:{GWEN:null},a:{MOSS:'lick10'},c:'mcu:MOSS',lk:{MOSS:[.4,2.0,7]},g:.5,d:.5});
L('MERV',"Sir? Could I show you something? It's only small.",{cone:1,p:{MERV:at(-2.4,1.9,.75,{mood:'worry'})},c:[[-1.0,2.6,9.2,-1.0,1.8,1,33],[-1.0,2.5,8.6,-1.0,1.8,1,33]],to:'MOSS',lk:{MOSS:'MERV'},g:.2});
L('MOSS',"Okay.",{cone:1,c:'cu:MOSS',to:'MERV',g:.4,d:.3});
B(2.2,{coin:1,cone:1,mu:'coin10',c:[[-1.0,2.7,8.8,-1.0,2.1,1.6,32],[-1.05,2.7,8.2,-1.05,2.1,1.6,32]],a:{MERV:'show10b'},lk:{MERV:'MOSS',MOSS:[-1.9,2.3,3]},f:{MERV:'worry'},fx:[['tink',.5]]});
B(1.7,{coin:4,cone:1,c:[[-1.1,2.6,8.8,-1.2,1.9,1.8,33],[-1.2,1.9,7.2,-1.4,.9,2.4,33]],a:{MERV:'coin10'},lk:{MERV:[-1.6,.2,3.2],MOSS:[-1.6,.2,3.2]},f:{MERV:'shock'},mu:'stop',fx:[['coindrop10',.5]]});
B(1.3,{c:[[3.6,2.8,8.6,4.2,1.9,1,34],[3.6,2.8,8.4,4.2,1.9,1,34]],p:{PEG:at(3.4,2.0,-.5,{mood:'scared'}),LOR:at(5.3,1.8,-.6,{mood:'scared'}),MOSS:null,MERV:null},lk:{PEG:[-2.4,2,2],LOR:[-2.4,2,2]},a:{PEG:'gasp',LOR:'gasp'},sk0:.6,cone:0,fx:[['gasp',.05]]});
L('MERV',"S...",{p:{PEG:null,LOR:null,MERV:at(-2.4,1.9,.6,{mood:'sad'}),MOSS:at(0,1.4,0,{mode:'sit',y:.55,mood:'soft'})},cone:1,c:'cu:MERV',lk:{MERV:[-1.6,1.4,5]},f:{MERV:'sad'},g:.35,d:.7});
B(1.4,{c:'mcu:PEG',p:{PEG:at(3.4,2.0,-.5,{mood:'firm'}),MOSS:null},a:{PEG:'shake'},lk:{PEG:[-2.4,2,2]},cone:0});
B(1.7,{cone:1,p:{PEG:null,MOSS:at(0,1.4,0,{mode:'sit',y:.55,mood:'soft'}),MERV:at(-2.4,1.9,.6,{mood:'firm'})},c:'cu:MERV',lk:{MERV:'MOSS'},f:{MERV:'firm'},fx:[['inhale6',.3]]});
B(2.3,{coin:5,cone:1,mu:'coin10',c:[[-1.0,2.7,8.6,-1.0,2.1,1.6,32],[-1.1,2.7,7.6,-1.1,2.1,1.6,32]],a:{MERV:'coin10c'},lk:{MERV:'MOSS',MOSS:[-1.9,2.0,3.2]},f:{MERV:'firm'},fx:[['tink',.3]]});
B(1.9,{coin:6,cone:1,c:[[-.6,3.1,8.4,-.6,2.6,1.4,32],[-.5,3.1,7.2,-.5,2.75,1.4,32]],p:{MERV:at(-1.72,1.5,.8,{y:.75,mood:'firm'})},a:{MERV:'ear10'},lk:{MERV:'MOSS',MOSS:[1.0,2.0,7]},fx:[['ding',1.2]]});
B(2.4,{coin:6,cone:1,mu:'stop',c:'cu:MOSS',p:{MERV:at(-1.72,1.5,.8,{y:.75,mood:'firm',act0:'earhold10'})},lk:{MOSS:[-1.0,2.4,4]},f:{MOSS:'soft'}});
B(1.6,{coin:6,cone:3,c:'cu:MOSS',z:.92,lk:{MOSS:[-1.0,2.4,4]},f:{MOSS:'shock'},fx:[['splat10',.75]]});
L('MOSS',"How did you DO that?",{coin:6,cone:3,mu:'wonder10',c:'cu:MOSS',to:'MERV',f:{MOSS:'shock'},g:.5,d:.7});
B(2.0,{coin:6,c:'cu:MERV',an:-.25,lk:{MERV:[-.5,2.9,4.6],MOSS:[.6,2.5,7]},f:{MERV:'soft'},tear:'MERV',cone:3});
L('MERV',"I can't tell you.",{coin:6,cone:3,c:'cu:MERV',an:-.25,lk:{MERV:[-.5,2.9,4.6],MOSS:[.6,2.5,7]},f:{MERV:'joy'},tear:'MERV',g:.2,d:.3});
L('MERV',"It's a TRICK.",{coin:6,cone:3,c:'cu:MERV',an:-.25,lk:{MERV:[-.5,2.9,4.6],MOSS:[.6,2.5,7]},f:{MERV:'joy'},tear:'MERV',g:.1,d:.6});
L('MOSS',"Again.",{coin:6,cone:3,c:'cu:MOSS',to:'MERV',f:{MOSS:'shock'},g:.4,d:.8});

// ===== 16. ON THE WAY HOME
scene('street',{VELVET:at(-3.4,1.2,1.2,{mood:'suspicious'}),MOSS:at(-6.0,1.6,1.2,{mood:'neutral'})},{});
L('VELVET',"You have been inside a HAT. You met a man from nineteen eleven. You FLEW.",{mu:'home10',m:{VELVET:{x:.8,z:1.2,lin:1,ry:.3},MOSS:{x:-1.8,z:1.6,lin:1,ry:.3}},c:[[-2.4,3.0,14.6,-1.8,2.6,0,38],[-.8,2.9,13.4,-.4,2.4,0,38]],lk:{VELVET:'MOSS'},g:.6,d:.1,fx:[['steps2',0]]});
scene('street',{VELVET:at(1.2,1.2,-.4,{mood:'suspicious'}),MOSS:at(-1.4,1.6,.3,{mood:'neutral'})},{});
L('MOSS',"Yes.",{c:'mcu:MOSS',to:'VELVET',a:{MOSS:'earfeel10'},g:.35,d:.2});
L('VELVET',"And the thing that amazed you was the COIN?",{c:'mcu:VELVET',to:'MOSS',f:{VELVET:'shock'},g:.1,d:.1});
L('MOSS',"It was behind my EAR.",{c:'cu:MOSS',to:'VELVET',f:{MOSS:'shock'},g:.4,d:.5});
B(2.0,{c:'mcu:VELVET',a:{VELVET:'earfeel10'},lk:{VELVET:[.4,2.2,8]},f:{VELVET:'suspicious'}});
B(2.4,{c:[[2.2,2.9,10.4,3.2,2.5,-1,35],[3.8,2.8,6.4,4.6,2.6,-2,33]],lk:{MOSS:'VELVET'},a:{MOSS:'earfeel10'},fx:[['tink',.9]]});
L('MOSS',"Sorry.",{off:1,bill:1,c:[[4.6,2.8,5.6,4.6,2.6,-2,33],[4.6,2.8,5.4,4.6,2.6,-2,33]],p:{VELVET:null,MOSS:null},g:.4,d:.1});
B(2.2,{duckline:1,poof:[-1.2,1.2,1.6,0,1.1],p:{VELVET:at(1.4,.9,-.3,{mood:'shock'}),MOSS:at(-1.4,1.2,.2,{mood:'soft'})},c:[[0,2.9,12.0,0,1.8,0,37],[0,2.9,12.4,0,1.8,0,37]],lk:{VELVET:[0,.6,3],MOSS:[0,.6,3]},a:{VELVET:'gasp'},mu:'stop',fx:[['poof10',0],['quack10',.5],['quack10',.8],['quack10',1.25]]});
L('MOSS',"Good word.",{duckline:1,c:'cu:MOSS',lk:{MOSS:[.4,1.9,8]},f:{MOSS:'happy'},g:.4,d:.9,fadeOut:.4});
B(6.0,{end:1,mu:'end10',c:[0,0,0,0,0,0]});
