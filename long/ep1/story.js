// EPISODE 1 - "This Capybara Can't Be Fired"
// L(who,text,opts) = spoken shot, B(seconds,opts) = silent shot. See ../GUIDE.md for options.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});

// ===== COLD OPEN
scene('top',{MOSS:at(0,.35,0,{mode:'sit',y:.62,act0:'sip'}),PIG:at(-5,2,.6,{mood:'scared'}),RAB:at(5,1.5,-.6,{mood:'scared'}),DUCK:at(-3.6,-.8,.4,{mood:'scared'}),FOX:at(3.7,-1,-.4,{mood:'scared'})},{light:{red:1}});
B(2.6,{mu:'tense',fadeIn:.3,c:[[0,3,11,0,2.2,0,34],[0,2.7,7.5,0,2.2,0,34]],alarm:1,sh:.03,m:{PIG:{x:6,z:2.4,run:1,lin:1},RAB:{x:-6,z:2.8,run:1,lin:1},DUCK:{x:4,z:-1.6,run:1,lin:1},FOX:{x:-5,z:-1.4,run:1,lin:1}},a:{PIG:'panic',RAB:'panic',DUCK:'panic',FOX:'panic'},cup:1,fx:[['alarm',0],['screams',.1]]});
L('PIM',"Sir! The boiler is about to explode!",{p:{PIM:at(-4.5,2.2,1.2,{mood:'scared'}),PIG:null,RAB:null,DUCK:null,FOX:null},m:{PIM:{x:-1.9,z:1.4,ry:1.1,run:1,d:.9}},c:[-1,2.5,7.6,-.7,2,0.2,34],alarm:1,cup:1,sh:.02,to:'MOSS',fx:[['alarm',.2]]});
L('MOSS',"Okay.",{c:'cu:MOSS',alarm:1,cup:1,g:.7,d:.7});
L('PIM',"What do we do?",{c:'cu:PIM',a:{PIM:'fret'},alarm:1,to:'MOSS',sh:.02});
B(1.5,{c:'cu:MOSS',alarm:1,cup:1});
L('MOSS',"Is the water warm?",{c:'cu:MOSS',cup:1,alarm:1,an:.1,d:.5});
L('PIM',"It's boiling!",{c:'mcu:PIM',a:{PIM:'panic'},alarm:1,to:'MOSS',sh:.03});
L('MOSS',"Good.",{c:'cu:MOSS',cup:1,alarm:1,d:.4,cut:1});
B(2.6,{card:'NINE HOURS EARLIER',mu:'stop',fx:[['thud',0]]});

// ===== THE SPRING
scene('spring',{MOSS:at(0,.6,0,{mode:'soak',y:-.35,mood:'soft'}),BERT:at(2.7,.2,-.35,{mode:'soak',y:-.1,mood:'happy'})});
B(4.2,{mu:'calm',fadeIn:.8,c:[[-7,6.5,19,1,4.2,-8,36],[-3,3.4,12.5,.8,2,-2,34]],fx:[['birds',0],['birds',2.2]]});
L('BERT',"Good morning, Moss.",{c:[[1.3,2.1,8.2,1.3,1.35,0,32],[1.3,2.1,7.8,1.3,1.35,0,32]],to:'MOSS'});
L('MOSS',"Yes.",{c:'mcu:MOSS',a:{},g:.7,d:.5});
B(1.6,{c:'mcu:MOSS',a:{MOSS:'nap'},an:.1});
B(1.6,{mu:'stop',cold:1,c:[0,2.2,7.6,1.2,1.1,0,34],fx:[['gurgle',0],['ice',.9]]});
L('BERT',"Cold! Cold! Cold! It's freezing!",{cold:1,c:'ms:BERT',a:{BERT:'panic'},f:{BERT:'shock'},sh:.02,m:{BERT:{x:4.3,z:-.1,y:1.0,slide:1,keep:1,d:.35}},fx:[['splash',0],['splash',.9]],p:{BERT:{mode:'stand',mood:'scared'}}});
L('BERT',"The spring has been warm for a thousand years! Moss! Aren't you worried?",{cold:1,c:'mcu:BERT',a:{BERT:'shiver'},to:'MOSS'});
B(1.7,{cold:1,c:'cu:MOSS',f:{MOSS:'calm'},ices:1,p:{MOSS:{mood:'calm'}}});
L('MOSS',"No.",{cold:1,ices:1,c:'cu:MOSS',d:.6});
L('BERT',"Well, what are you going to do?",{cold:1,c:'two:MOSS,BERT',a:{BERT:'shiver'},to:'MOSS'});
L('MOSS',"Find the warm.",{cold:1,ices:1,c:'mcu:MOSS',g:.5,d:.5});
B(3.6,{cold:1,mu:'sneak',p:{MOSS:at(-3,-5.8,Math.PI,{mode:'stand',y:0})},m:{MOSS:{x:-1.2,z:-13,lin:1}},c:[[-5.5,2.6,3,-1,3,-12,34],[-5,4.4,4.5,.8,8,-20,38]],fx:[['steps',0]]});
L('BERT',"The tower? Nobody comes back from the tower!",{cold:1,p:{MOSS:null},c:'ms:BERT',f:{BERT:'worry'},lk:{BERT:[-4,2,4]}});
L('BERT',"My cousin went in for one meeting. He has a lanyard now.",{cold:1,c:'cu:BERT',f:{BERT:'sad'},lk:{BERT:[0,2,8]},d:.9,g:.4});

// ===== LOBBY
scene('lobby',{GWEN:at(2.9,-1.1,-.35,{y:.35,mood:'suspicious'})});
B(3.4,{mu:'muzak',c:[[-3,5.4,15,0,3.2,-3,36],[-1.4,3.4,12.6,.4,2.4,-2,34]],p:{MOSS:at(-7.6,1.8,1.4)},m:{MOSS:{x:-.4,z:1.6,ry:1.0,lin:1}},fx:[['steps',0],['door',0]]});
L('GWEN',"Name.",{c:'mcu:GWEN',to:'MOSS',g:.4});
L('MOSS',"Moss.",{c:'mcu:MOSS',to:'GWEN',g:.4});
L('GWEN',"Purpose of visit?",{c:'mcu:GWEN',to:'MOSS'});
L('MOSS',"Bath.",{c:'mcu:MOSS',to:'GWEN',g:.8,d:.4});
B(1.8,{c:'cu:GWEN',f:{GWEN:'neutral'},a:{GWEN:'type'},fx:[['typing',0]]});
L('GWEN',"B, A, T, H. Business Assistant To Headquarters.",{c:'mcu:GWEN',a:{GWEN:'type'},f:{GWEN:'neutral'},lk:{GWEN:[2.2,1.5,1]},fx:[['typing',0]]});
L('GWEN',"You're late! Your first day started an hour ago!",{c:'ms:GWEN',a:{GWEN:'panic'},f:{GWEN:'shock'},to:'MOSS'});
B(1.7,{c:'ms:MOSS',lany:1,fx:[['whoosh',.1],['pop',.35]]});
L('MOSS',"Okay.",{c:'cu:MOSS',lany:1,d:.5});
L('PIM',"Hot coffee! Coming through! Sorry! Sorry! So sorry!",{lany:1,p:{PIM:at(-7.4,3,1.5,{mood:'scared'})},m:{PIM:{x:-2.6,z:2.4,ry:.9,run:1,d:1.7}},a:{PIM:'hold'},coffee:1,c:[-1.6,2.6,10.4,-1.4,1.7,1.6,34],fx:[['steps2',0]],to:'MOSS'});
L('PIM',"You're the new guy! I'm Pim. Why are you so calm? Did nobody tell you?",{lany:1,c:'mcu:PIM',a:{PIM:'hold'},coffee:1,f:{PIM:'worry'},to:'MOSS'});
L('MOSS',"Tell me what?",{lany:1,c:'mcu:MOSS',to:'PIM',g:.4});
L('PIM',"We have to look worried. Always. Mister Velvet says if you're not worried, you're not working!",{lany:1,c:'two:PIM,MOSS',a:{PIM:'hold'},coffee:1,f:{PIM:'scared'},to:'MOSS'});
L('PIM',"Quick! Do your worried face!",{lany:1,c:'cu:PIM',f:{PIM:'scared'},to:'MOSS'});
B(2.3,{lany:1,c:'cu:MOSS',an:0,mu:'stop',lk:{MOSS:[0,2.4,10]}});
L('PIM',"Oh no.",{lany:1,c:'cu:PIM',f:{PIM:'worry'},to:'MOSS',d:.5});

// ===== OFFICE, FLOOR 2
scene('office',{MOSS:at(-1.2,2.6,.3,{lan:1}),PIM:at(1.0,2.6,-.3,{mood:'worry',lan:1})});
B(3.6,{mu:'busy',workers:1,c:[[-6,5.6,14,0,1.4,-3,38],[4,4.6,13,.5,1.6,-2,36]],p:{MOSS:at(-7,3,1.5,{lan:1}),PIM:at(-5.4,3.4,1.5,{lan:1,mood:'worry'})},m:{MOSS:{x:-1.2,z:2.6,ry:.3,lin:1},PIM:{x:1,z:2.6,ry:-.3,lin:1}},fx:[['typing',0],['typing',1.5],['steps',0]]});
L('PIM',"Floor two. Reports. Everybody here writes reports.",{workers:1,c:'two:MOSS,PIM',a:{PIM:'pointR'},to:'MOSS',fx:[['typing',0]]});
L('MOSS',"About what?",{workers:1,c:'mcu:MOSS',to:'PIM'});
L('PIM',"About the other reports.",{workers:1,c:'mcu:PIM',to:'MOSS',f:{PIM:'neutral'},d:.5});
L('MOSS',"And then?",{workers:1,c:'mcu:MOSS',to:'PIM'});
L('PIM',"Then they go in the chute!",{workers:1,c:[[6.2,2.6,8,4.8,2.2,0,34],[6,2.6,7.2,4.8,2.4,-1,34]],p:{PIM:at(3.1,1,.9,{mood:'neutral',lan:1})},a:{PIM:'offer'},paper:1,to:null,fx:[['whoosh',.8]]});
L('MOSS',"And then?",{workers:1,c:'cu:MOSS',lk:{MOSS:'PIM'},g:.35});
B(1.5,{workers:1,c:'cu:PIM',f:{PIM:'neutral'},p:{PIM:at(1.0,2.6,-.3,{mood:'worry',lan:1})},lk:{PIM:'MOSS'}});
L('PIM',"You know, in nine years nobody's ever asked that.",{workers:1,c:'mcu:PIM',to:'MOSS',f:{PIM:'worry'}});
L('PIM',"And this is the Employee of the Month wall!",{workers:1,mu:'busy',p:{PIM:at(-3.4,-.9,.35,{lan:1,mood:'happy'}),MOSS:at(-5.8,-.6,.5,{lan:1})},c:[-3.6,2.8,7,-4.2,2.6,-3,34],a:{PIM:'up'},lk:{PIM:[-4.4,3.6,-3.6],MOSS:[-4.4,3.6,-3.6]}});
L('PIM',"Nine years. A hundred and eight winners.",{workers:1,c:'mcu:PIM',f:{PIM:'proud'},to:'MOSS'});
L('MOSS',"It's a plant.",{workers:1,c:[[-4.4,3.6,1.2,-4.4,3.6,-4,30],[-4.4,3.6,.6,-4.4,3.6,-4,30]],g:.6,d:.4});
L('PIM',"It's always the plant.",{workers:1,c:'cu:PIM',f:{PIM:'sad'},lk:{PIM:[-6,1.4,-3]},g:.3,d:.8});
L('MOSS',"It's a good plant.",{workers:1,c:'mcu:MOSS',to:'PIM',d:.3});
L('PIM',"It is a really good plant.",{workers:1,c:'mcu:PIM',f:{PIM:'worry'},a:{PIM:'cry'},to:'MOSS',d:.4});
// Velvet arrives
B(1.8,{workers:1,mu:'stop',fx:[['ding',0],['thud',.6]],c:[[7.4,2.4,7.5,6.6,2.1,-3,32],[7.2,2.4,6.4,6.6,2.1,-3,32]],p:{VELVET:at(6.6,-2.6,0,{mood:'angry'}),MOSS:at(-1.2,2.6,.3,{lan:1}),PIM:at(1,2.6,.2,{lan:1,mood:'scared'})}});
L('PIM',"It's him. Look worried!",{workers:2,c:'cu:PIM',f:{PIM:'scared'},lk:{PIM:'VELVET'},g:.1});
B(2.4,{workers:2,mu:'sneak',c:[[-1,3.4,12.5,1,1.9,0,36],[0,3.2,11,1,1.9,0,36]],m:{VELVET:{x:3.4,z:2.7,ry:-1.1}},a:{PIM:'fret'},fx:[['typing',0],['typing',.7],['steps',0]]});
L('VELVET',"Faster. Worry faster. I can hardly hear you worrying.",{workers:2,c:'ms:VELVET',a:{VELVET:'fold'},lk:{VELVET:[-3,2,-4]},f:{VELVET:'suspicious'}});
L('VELVET',"You. Brown one. Why aren't you worrying?",{workers:2,c:[2.2,2.7,9.2,1.2,2.1,2.4,32],a:{VELVET:'point',PIM:'fret'},to:'MOSS',f:{VELVET:'angry'}});
L('MOSS',"I'm new.",{workers:2,c:'mcu:MOSS',to:'VELVET',g:.6});
L('VELVET',"And what have you made today?",{workers:2,c:'mcu:VELVET',to:'MOSS',f:{VELVET:'suspicious'}});
L('MOSS',"Nothing.",{workers:2,c:'cu:MOSS',to:'VELVET',g:.8,d:.2});
B(1.7,{workers:3,mu:'stop',c:[[0,3.6,11.5,0,1.7,-2,40],[0,3.4,10.2,0,1.7,-2,40]],a:{PIM:'faint'},f:{PIM:'shock',VELVET:'shock'},fx:[['gasp',0],['bonk',.75]]});
L('VELVET',"Nothing? Do you know what everyone else made today?",{workers:2,p:{PIM:at(1,3,.2,{lan:1,mode:'lie',mood:'sleep'})},c:'mcu:VELVET',f:{VELVET:'angry'},a:{VELVET:'hips'},to:'MOSS'});
L('VELVET',"Pig made a mistake. Rabbit made a mess. Duck made a mistake about the mess.",{workers:2,mu:'sneak',lin:1,c:[[-3.3,2.1,2.0,-3.3,1.6,-2,36],[2.4,2.1,2.0,2.4,1.6,-2,36]],g:.2});
L('VELVET',"You made nothing. Nothing at all. That makes you...",{workers:2,c:'cu:VELVET',f:{VELVET:'suspicious'},to:'MOSS',d:1.0});
L('VELVET',"The best employee I have ever had. Promoted!",{workers:2,mu:'stop',c:'ms:VELVET',f:{VELVET:'proud'},a:{VELVET:'up'},to:'MOSS',fx:[['fanfare',1.6]]});
B(1.8,{workers:4,confetti:1,c:[0,3,11,.6,1.8,0,38],p:{PIM:at(1,2.6,.2,{lan:1,mode:'stand',mood:'shock'})},fx:[['cheer',0]]});
L('MOSS',"Okay.",{workers:4,c:'cu:MOSS',d:.4});

// ===== ELEVATOR
scene('lift',{MOSS:at(-.85,.2,.1,{lan:1}),PIM:at(1.0,.3,-.15,{lan:1,mood:'shock'})});
B(2.2,{mu:'muzak',num:[2,9],c:[0,2.3,7.4,0,1.75,0,34],fx:[['ding',0]]});
L('PIM',"How did you do that?",{num:[9,12],c:'mcu:PIM',to:'MOSS'});
L('MOSS',"I said nothing.",{num:[12,14],c:'mcu:MOSS',to:'PIM',g:.4});
L('PIM',"Say... nothing. Brilliant!",{num:[14,17],c:'mcu:PIM',a:{PIM:'write'},pad:1,f:{PIM:'happy'},lk:{PIM:[1,.8,2]}});
B(2.2,{num:[17,19],c:[-1.4,2.2,6,-1.3,1.9,-.8,32],a:{MOSS:'pointL'},lk:{MOSS:[-3,2,0]},pat:1,fx:[['tink',.5]]});
L('MOSS',"Warmer.",{num:[19,20],c:'cu:MOSS',f:{MOSS:'soft'},d:.5,fx:[['ding',.9]]});

// ===== BOARDROOM, FLOOR 20
scene('board',{PIG:at(-4.0,-.9,.5,{mode:'sit',y:.35,mood:'angry'}),RAB:at(-2.35,-1.4,.25,{mode:'sit',y:.45,mood:'scared'}),DUCK:at(1.7,-1.5,-.25,{mode:'sit',y:.5,mood:'angry'}),BEAR:at(3.5,-.9,-.5,{mode:'sit',y:.3,mood:'scared'}),MOSS:at(0,-1.9,0,{mode:'sit',y:.4,lan:1}),PIM:at(-5.3,.9,.7,{lan:1,mood:'worry'}),VELVET:at(5.4,.9,-.7,{mood:'angry'})});
B(1.9,{mu:'busy',c:[[0,4.4,11.5,0,2,-2,38],[0,3.9,9.8,0,2,-2,38]],a:{PIG:'panic',RAB:'fret',DUCK:'flail',BEAR:'panic'},fx:[['argue',0]]});
L('PIG',"The line is going down! Look at it! Down!",{c:[-1.5,2.7,6.9,-2.6,2.4,-2,36],a:{PIG:'pointL'},f:{PIG:'angry'},lk:{PIG:[-6,3,-3]}});
L('DUCK',"Down is bad! We're all going to be downsized!",{c:'ms:DUCK',a:{DUCK:'panic'}});
L('RAB',"What do we do? What does the new vice president think?",{c:'ms:RAB',a:{RAB:'fret'},to:'MOSS'});
B(2.6,{mu:'stop',c:[[0,2.5,4.2,0,2.35,-2,34],[0,2.5,3.5,0,2.35,-2,34]],lk:{PIG:'MOSS',RAB:'MOSS',DUCK:'MOSS',BEAR:'MOSS'},a:{MOSS:'nap'},fx:[['snore',.4]]});
L('RAB',"He's thinking.",{c:'cu:RAB',lk:{RAB:'MOSS'},f:{RAB:'neutral'},a:{MOSS:'nap'},g:.2});
B(3.0,{mu:'sneak',c:[0,2.6,5.6,0,2.2,-2,40],a:{MOSS:'napTilt'},lk:{PIG:'MOSS',RAB:'MOSS',DUCK:'MOSS',BEAR:'MOSS'},f:{PIG:'neutral',RAB:'neutral',DUCK:'neutral',BEAR:'neutral'},fx:[['creak',.2],['snore',1.4]],p:{MOSS:{act0:'tilted'}}});
L('BEAR',"He's looking at the chart... sideways.",{c:'mcu:BEAR',lk:{BEAR:'MOSS'},f:{BEAR:'suspicious'}});
B(2.2,{c:[0,3.2,8.6,0,2.1,-1.6,40],a:{PIG:'tilt',RAB:'tilt',DUCK:'tilt',BEAR:'tilt',PIM:'tilt'},f:{PIG:'neutral',RAB:'neutral',DUCK:'neutral',BEAR:'neutral'},lk:{PIG:[-6,3,-2],RAB:[-6,3,-2],DUCK:[-6,3,-2],BEAR:[-6,3,-2]},fx:[['creak',0],['creak',.4]]});
B(2.4,{spin:1,c:[-5.4,3.1,2.2,-5.9,3.1,-3,32],p:{PIM:null},fx:[['whoosh',.6],['ding',1.5]]});
L('PIG',"The chart was upside down! We're not going down!",{chart:1,p:{PIM:at(-5.3,.9,.7,{lan:1,mood:'shock'})},c:'ms:PIG',f:{PIG:'shock'}});
L('DUCK',"We're going up! We've been doing great since March!",{chart:1,mu:'busy',c:'ms:DUCK',a:{DUCK:'cheer'},f:{DUCK:'joy'},fx:[['cheer',1]]});
L('VELVET',"He's asleep! Look at him! He is asleep!",{chart:1,c:[[4.6,2.7,5.6,3.6,2.4,-.8,36],[4.5,2.7,5.2,3.6,2.4,-.8,36]],a:{VELVET:'point'},f:{VELVET:'angry'},to:'MOSS'});
L('BEAR',"He's dreaming big, sir.",{chart:1,c:'mcu:BEAR',f:{BEAR:'proud'},to:'VELVET'});
L('RAB',"Make him president!",{chart:1,c:[0,3.2,8.6,0,2.1,-1.6,40],a:{PIG:'cheer',RAB:'cheer',DUCK:'cheer',BEAR:'cheer'},f:{PIG:'joy',RAB:'joy',DUCK:'joy',BEAR:'joy'},confetti:1,fx:[['cheer',.3],['fanfare',.6]]});
B(1.6,{chart:1,mu:'stop',c:'cu:VELVET',f:{VELVET:'shock'},twitch:1,fx:[['creak',.5]]});

// ===== HR
scene('hr',{DOLORES:at(.9,-.6,-.35,{y:.25,mood:'tired'}),VELVET:at(-2.8,1.4,1.0,{mood:'angry'})});
L('VELVET',"I want him fired!",{mu:'sneak',c:[[-1.4,2.9,9.4,-.8,2.1,0,34],[-1.2,2.8,8.8,-.8,2.1,0,34]],a:{VELVET:'point'},to:'DOLORES',fx:[['door',0]]});
L('DOLORES',"Cer... tain... ly.",{c:'mcu:DOLORES',to:'VELVET',g:.9});
L('DOLORES',"Form... nine.",{c:'mcu:DOLORES',a:{DOLORES:'offer'},to:'VELVET',g:.6});
B(1.5,{c:'cu:VELVET',f:{VELVET:'tired'},fx:[['tick',0],['tick',.5],['tick',1]]});
B(3.6,{lin:1,c:[[.2,1.9,4.2,.9,1.55,0,34],[.2,1.9,3.7,.9,1.5,0,34]],stamp:[0,.5],a:{DOLORES:'stamp1'},fx:[['tick',0],['tick',1],['tick',2],['tick',3]]});
L('VELVET',"Could you do it any faster?",{c:'mcu:VELVET',f:{VELVET:'angry'},a:{VELVET:'fret'},to:'DOLORES'});
L('DOLORES',"I could.",{c:'mcu:DOLORES',g:.7,d:1.3,to:'VELVET',f:{DOLORES:'neutral'}});
B(2.6,{lin:1,c:[.2,1.75,3.4,.9,1.4,0,32],stamp:[.5,1],a:{DOLORES:'stamp2'},fx:[['tick',0],['tick',1],['stamp',2.5]]});
B(2.4,{form:1,mu:'stop',c:[0,0,0,0,0,0],fx:[['stamp',0]]});
L('VELVET',"Higher? It says higher! I said fire!",{c:'mcu:VELVET',f:{VELVET:'shock'},a:{VELVET:'holdUp'},to:null,lk:{VELVET:[-1.4,2.6,3]}});
L('DOLORES',"You said... higher. So up... he goes.",{c:'mcu:DOLORES',f:{DOLORES:'soft'},to:'VELVET',g:.5,d:.4});
B(1.6,{c:'cu:VELVET',f:{VELVET:'angry'},twitch:1,sh:.015,fx:[['scream',.5]]});

// ===== PRESIDENT MOSS (montage, office)
scene('office',{MOSS:at(0,2.6,0,{lan:1,mode:'loaf',y:.75}),PIM:at(2.3,2.8,-.4,{lan:1,mood:'worry'})});
L('PIG',"President Moss! What are your orders?",{mu:'march',workers:1,throne:1,p:{PIG:at(-3,3,.7,{mood:'worry'})},c:[0,3,11,0,1.9,1,36],to:'MOSS'});
L('MOSS',"Sit down.",{workers:1,throne:1,c:'mcu:MOSS',g:.6,d:.3,to:'PIG'});
B(2.4,{workers:5,throne:1,poster:1,p:{PIG:at(-3,3,.4,{mode:'sit',mood:'soft'})},c:[[-1,4,12,0,1.6,-2,38],[1,4,12,0,1.6,-2,38]],fx:[['thud',.1],['sigh',.5]]});
L('RAB',"President Moss! What about lunch?",{workers:5,throne:1,poster:1,p:{PIG:null,RAB:at(-3,3,.7,{mood:'worry'})},c:'two:RAB,MOSS',to:'MOSS'});
L('MOSS',"Eat it.",{workers:5,throne:1,poster:1,c:'mcu:MOSS',to:'RAB',g:.4,d:.2});
L('RAB',"He's a genius.",{workers:5,poster:1,throne:1,c:'cu:RAB',f:{RAB:'joy'},lk:{RAB:[0,2.2,9]},g:.15});
B(3.4,{workers:6,throne:1,poster:1,p:{RAB:null},c:[[-5,3.6,8.6,-1,1.5,-2,38],[5,3.6,8.6,1,1.5,-2,38]],lin:1,a:{MOSS:'nap'},fx:[['snore',.3],['snore',1.8],['sigh',1]]});
L('PIM',"It's so quiet. Nobody's cried since eleven.",{workers:6,throne:1,poster:1,a:{MOSS:'nap'},c:'mcu:PIM',f:{PIM:'neutral'},lk:{PIM:[-3,1.5,-2]}});

// ===== Velvet keeps trying
scene('corner',{MOSS:at(.2,-.5,0,{mode:'sit',y:.35,lan:1}),VELVET:at(-3.6,1.5,.9,{mood:'angry'})},{day:1});
L('VELVET',"You are finished here. Clear your desk!",{mu:'sneak',junk:1,c:[[-2,2.9,10.4,-1.2,2.1,0,34],[-1.8,2.8,9.6,-1.2,2.1,0,34]],a:{VELVET:'point'},to:'MOSS',fx:[['door',0]]});
L('MOSS',"Okay.",{junk:1,c:'cu:MOSS',to:'VELVET',g:.6,d:.3});
B(2.6,{sweep:1,c:[.6,2.7,8.4,.4,1.6,.4,34],a:{MOSS:'sweep'},lk:{MOSS:[1.5,1,2]},f:{VELVET:'shock'},fx:[['slidey',.3],['crash',1.1],['clink',1.5]]});
B(2.2,{c:[.6,2.4,7.4,.3,1.6,.4,34],p:{MOSS:at(1.75,.9,Math.PI/2,{mode:'lie',y:.95,mood:'sleep',lan:0,look:null,act0:'snooze'})},f:{VELVET:'shock'},fx:[['thud',0],['snore',.7]]});
L('PIG',"A clear desk. A clear mind. He's teaching us!",{p:{PIG:at(4.6,1.6,-.9,{mood:'joy'})},c:'ms:PIG',a:{PIG:'gasp'},f:{PIG:'joy'},lk:{PIG:'MOSS'}});
scene('office',{});
B(2.6,{mu:'march',workers:4,toss:1,c:[[0,3.4,12,0,2,-2,40],[0,3.2,10.6,0,2,-2,40]],fx:[['paper',0],['cheer',.2],['crash',.9]]});
L('VELVET',"Attention, everyone. This is Mister Velvet. The capybara is finished. I repeat, he is finished.",{mu:'stop',workers:3,speaker:1,c:[[3.2,4.4,5,3.2,5.1,-3.6,34],[3.2,4.4,3.6,3.2,5.1,-3.6,34]],fx:[['ding',0]]});
L('SHEEP',"Finished? It's only Tuesday!",{workers:3,p:{SHEEP:at(-1.4,2.6,.3,{mood:'shock'}),BEAR:at(1.3,2.5,-.3,{mood:'shock'})},c:'two:SHEEP,BEAR',to:'BEAR'});
L('BEAR',"He finished everything! Already!",{workers:4,mu:'march',confetti:1,c:'ms:BEAR',a:{BEAR:'cheer'},f:{BEAR:'joy'},to:null,fx:[['cheer',.6]]});
scene('hr',{VELVET:at(-1.4,1.6,.1,{mood:'shock'}),DOLORES:at(.9,-.6,-.35,{y:.25,mood:'tired'})});
B(1.5,{mu:'stop',c:'cu:VELVET',twitch:1,f:{VELVET:'tired'},fx:[['cheer',0]]});
L('DOLORES',"Tea?",{c:'mcu:DOLORES',to:'VELVET',f:{DOLORES:'soft'},g:.5,d:.9});

// ===== MOSS'S OFFICE, EVENING: the suggestion box
scene('corner',{MOSS:at(.2,-.5,0,{mode:'sit',y:.35,lan:1}),PIM:at(3.4,1.4,-.7,{lan:1,mood:'worry'})});
L('PIM',"So this is your office. You have a lamp! Nobody gets a lamp.",{mu:'dusk',c:[[-3,3.2,12,.8,2.2,-1,36],[-1.5,3,10.6,.8,2.1,-1,36]],a:{PIM:'pointL'},to:'MOSS'});
L('MOSS',"What's in the box?",{c:[1.4,2.3,6.2,.6,1.7,0,34],a:{MOSS:'offer'},lk:{MOSS:[1.5,1.2,1]}});
L('PIM',"Oh. That's the suggestion box. Nobody's ever opened it. It's silly. Don't...",{c:'mcu:PIM',f:{PIM:'scared'},to:'MOSS'});
B(1.7,{notes:1,c:[1.2,2.7,5,1.2,1.4,.2,34],fx:[['door',.1],['paper',.4]]});
L('MOSS',"Put a window on floor two.",{notes:2,c:'mcu:MOSS',a:{MOSS:'hold'},read:1,lk:{MOSS:[.2,1.9,3]},f:{MOSS:'calm'}});
L('MOSS',"Let the night cleaner have a chair.",{notes:2,c:'cu:MOSS',a:{MOSS:'hold'},read:1,lk:{MOSS:[.2,1.9,3]}});
L('MOSS',"Say good morning to the plant.",{notes:2,c:'mcu:PIM',f:{PIM:'worry'},g:.3});
L('MOSS',"These are all signed Pim.",{notes:2,c:'two:MOSS,PIM',to:'PIM',g:.4});
L('PIM',"One a month. I thought, if I had one good idea, somebody might... notice.",{notes:2,mu:'tender',c:'mcu:PIM',f:{PIM:'sad'},a:{PIM:'slump'},to:'MOSS',g:.3,d:.4});
L('MOSS',"They're good.",{notes:2,c:'cu:MOSS',to:'PIM',f:{MOSS:'soft'},g:.8,d:.5});
B(3.2,{notes:2,c:'cu:PIM',f:{PIM:'worry'},tear:1,lk:{PIM:'MOSS'}});
L('PIM',"Nobody ever said that before.",{notes:2,c:'cu:PIM',f:{PIM:'soft'},tear:1,to:'MOSS',d:.6});
L('MOSS',"What's this one? The first one.",{notes:2,mu:'sneak',c:'mcu:MOSS',a:{MOSS:'hold'},read:1,to:'PIM'});
B(2.8,{note1:1,c:[0,0,0,0,0,0],fx:[['paper',0]]});
L('PIM',"I drew a map once. The pipe starts at the hot spring. It goes up the wall of every single floor.",{notes:2,c:[[4.1,2.8,5.4,4.0,2.4,-3,34],[4.1,2.8,4.6,4.0,2.5,-3,34]],p:{PIM:at(5.5,-1.9,-.5,{lan:1,mood:'neutral'})},map:1,a:{PIM:'pointL'},lk:{PIM:[4.4,2.8,-3.6]}});
L('PIM',"And so does the paper chute. They both stop at floor one hundred.",{notes:2,map:1,c:[[4.1,3,1.2,4.3,3,-3.6,32],[4.2,3.6,-.2,4.3,3.7,-3.6,32]]});
L('MOSS',"What's on floor one hundred?",{notes:2,map:1,c:'cu:MOSS',to:'PIM'});
L('PIM',"Nobody knows. Nobody's allowed.",{notes:2,map:1,c:'mcu:PIM',f:{PIM:'scared'},to:'MOSS',d:.4});
L('MOSS',"Is it warm?",{notes:2,map:1,c:'cu:MOSS',an:0,to:'PIM',g:.7,d:.7});

// ===== ELEVATOR 2
scene('lift',{MOSS:at(-.85,.2,.1,{lan:1}),PIM:at(1.0,.3,-.15,{lan:1,mood:'scared'})});
L('PIM',"We are going to be so fired. I have never been fired. I don't have the clothes for it.",{mu:'muzak2',num:[60,88],hot:1,c:[0,2.3,7.4,0,1.75,0,34],a:{PIM:'fret'},to:'MOSS'});
L('MOSS',"Warmer.",{num:[88,99],hot:1,c:'cu:MOSS',f:{MOSS:'soft'},d:.6});
B(1.3,{num:[100,100],hot:1,mu:'stop',c:[0,3,4.2,0,3.4,-1,32],fx:[['ding',.2]]});

// ===== TOP FLOOR: the truth
scene('top',{MOSS:at(-3.6,3.4,2.6,{lan:1}),PIM:at(-5,3.8,2.6,{lan:1,mood:'shock'})});
B(4.4,{mu:'dark',belt:1,c:[[-7.5,3.4,11,-1,2.6,-2,38],[-4,4.6,9.6,.6,2.8,-3,38]],lk:{MOSS:[0,3,-4],PIM:[0,3,-4]},fx:[['furnace',0],['paper',1.5]]});
L('PIM',"Those are the reports. They're burning the reports!",{belt:1,c:[[4.2,2.7,4.4,2.4,2.2,-3,34],[3.0,2.5,2.8,1.2,2.1,-3.6,34]],g:.2,fx:[['furnace',0]]});
L('PIM',"That one's mine. Page forty. I missed my own birthday for page forty.",{belt:1,mu:'tender',p:{PIM:at(2.4,-1.0,.25,{lan:1,mood:'sad'}),MOSS:at(-.6,-.2,1.2,{lan:1})},p40:1,c:'mcu:PIM',a:{PIM:'hold'},f:{PIM:'sad'},lk:{PIM:[2.8,1,2]},g:.6,d:.7});
B(2.4,{belt:1,p40:1,c:[1.4,2.3,6.6,1.1,1.7,-1,34],a:{PIM:'slump'},f:{PIM:'sad'},lk:{MOSS:'PIM',PIM:[2.8,.6,2]}});
L('PIM',"Nine years. We weren't making anything. We were firewood.",{belt:1,p40:1,c:'mcu:PIM',p:{PIM:at(1.4,.8,.2,{lan:1,mood:'sad'}),MOSS:at(-1.2,.9,.9,{lan:1})},f:{PIM:'sad'},to:null,lk:{PIM:[1.2,1,5]},g:.3,d:.8});
L('VELVET',"Do you have any idea how cold it is up here?",{belt:1,mu:'sneak',p:{VELVET:at(5.6,1.4,-1.1,{mood:'angry',act0:'shiver'})},c:[[5,2.7,8.2,5,2.3,0,34],[5,2.7,7.6,5,2.3,0,34]],to:'MOSS',fx:[['thud',0]]});
L('MOSS',"It's not cold.",{belt:1,c:'mcu:MOSS',to:'VELVET',g:.5});
L('VELVET',"It is always cold! I have the spring. I have a hundred floors of paper. And it is still never enough!",{belt:1,c:'mcu:VELVET',f:{VELVET:'angry'},a:{VELVET:'shiver'},to:'MOSS'});
L('VELVET',"And since you made them all sit down, nobody is writing! The fire is going out!",{belt:1,c:'ms:VELVET',a:{VELVET:'point'},to:'MOSS',f:{VELVET:'angry'}});
L('PIM',"You're fired, aren't we? I mean, we're fired.",{belt:1,c:'mcu:PIM',f:{PIM:'scared'},a:{PIM:'fret'},to:'VELVET'});
L('VELVET',"Him, I can't fire. Heaven knows I've tried. But you?",{belt:1,c:'mcu:VELVET',f:{VELVET:'suspicious'},to:'PIM',d:.3});
L('VELVET',"I don't even know your name.",{belt:1,mu:'stop',c:'cu:VELVET',f:{VELVET:'smug'},to:'PIM',g:.3,d:.8});
B(2.6,{belt:1,mu:'tender',c:'mcu:PIM',f:{PIM:'sad'},a:{PIM:'slump'},lk:{PIM:[1.4,.5,4]}});
L('PIM',"It's Pim.",{belt:1,c:'cu:PIM',f:{PIM:'sad'},to:null,lk:{PIM:[1.4,1.2,5]},g:.2,d:.8});
B(4.2,{belt:1,c:[[0,2.8,10.5,0,1.8,0,36],[-.4,2.7,9.6,-.6,1.8,0,36]],p:{PIM:{lan:0}},drop:1,m:{PIM:{x:-6.4,z:3.6,w:.7,lin:1}},f:{PIM:'sad'},lk:{MOSS:'PIM',PIM:[-8,.6,4]},fx:[['clink',.3],['slowsteps',.8]]});
B(2.2,{belt:1,p:{PIM:null},mu:'stop',c:'cu:MOSS',an:.05,lk:{MOSS:[-5,1.6,5]},fx:[['ding',.5]]});
// the towel falls
B(4.4,{belt:1,towel:1,lin:1,c:[[-.9,3.3,4.6,-1.2,2.9,.9,28],[-.9,2.9,4.7,-1.2,2.3,.9,30]],lk:{MOSS:[-5,1.6,5]},fx:[['slidey',1.2],['towel',2.9]]});
B(2.0,{belt:1,nohat:1,c:[-.55,.55,5.0,-.55,.42,1.6,30]});
L('VELVET',"Your towel fell. It never... are you... bothered?",{belt:1,nohat:1,c:'mcu:VELVET',f:{VELVET:'shock'},to:'MOSS',g:.2,d:.7});
B(1.6,{belt:1,nohat:1,c:'cu:MOSS',an:0,f:{MOSS:'firm'},lk:{MOSS:'VELVET'},p:{MOSS:{mood:'firm'}}});
L('MOSS',"His name is Pim.",{belt:1,nohat:1,mu:'resolve',c:'cu:MOSS',an:0,to:'VELVET',g:.4,d:.8});
L('MOSS',"He had one hundred and eight good ideas. You had one bad one.",{belt:1,nohat:1,c:'mcu:MOSS',to:'VELVET',d:.6});
L('VELVET',"Fine! If nobody will write, I'll take all of it! Every last drop of warm in the world!",{belt:1,nohat:1,mu:'tense',c:[[4.2,2.7,8,3.6,2.4,-.6,36],[4.4,2.8,7,4,2.5,-1,36]],m:{VELVET:{x:4.3,z:-1.6,ry:.2,d:1.4}},lever:1,a:{VELVET:'pull'},f:{VELVET:'angry'},sh:.01,fx:[['creak',1.6],['clang',2.6]]});
B(2.4,{belt:1,nohat:1,gauge:1,c:[[-2.3,4.9,1.2,-2.3,4.9,-4,32],[-2.3,4.9,.2,-2.3,4.9,-4,32]],sh:u=>u*.02,fx:[['gurgle',0],['rumble',0],['alarm',1.3]]});

// ===== PIM OUTSIDE (spring, dusk) - hears the alarm
scene('spring',{PIM:at(-1.35,5.7,.35,{mood:'sad'}),BERT:at(1.35,5.7,-.35,{mood:'worry',act0:'shiver'})},{dusk:1,cold:1});
L('BERT',"Did you get out? Nobody gets out!",{mu:'tender',c:'two:PIM,BERT',to:'PIM'});
L('PIM',"I got fired. I finally did something, and it was that.",{c:'mcu:PIM',f:{PIM:'sad'},to:'BERT'});
B(1.8,{mu:'tense',towerRed:1,c:[[-4,3,12,4,19,-48,46],[-4,3,11,4.6,28,-48,34]],sh:.02,fx:[['rumble',0],['alarm',.3]]});
L('BERT',"Is it supposed to glow?",{towerRed:1,c:'mcu:BERT',f:{BERT:'scared'},lk:{BERT:[-1,4,8]},a:{BERT:'shiver'}});
L('PIM',"The pressure. Suggestion number seven. I wrote about this! Moss is still in there!",{towerRed:1,c:'cu:PIM',f:{PIM:'shock'},to:null,lk:{PIM:[1,3,8]}});
B(1.9,{towerRed:1,c:[-5,2.8,10.5,-4.2,2.6,-3,36],p:{PIM:at(-7.4,3,3)},m:{PIM:{x:-4.4,z:-12,run:1,lin:1}},f:{PIM:'scared'},fx:[['steps2',0]]});

// ===== THE BOILER
scene('top',{MOSS:at(0,.35,0,{mode:'sit',y:.62,act0:'sip',mood:'calm'}),PIG:at(-5,2,.6,{mood:'scared'}),RAB:at(5,1.5,-.6,{mood:'scared'}),DUCK:at(-3.6,-.8,.4,{mood:'scared'}),FOX:at(3.7,-1,-.4,{mood:'scared'}),VELVET:at(5.7,.2,-1,{mood:'scared',act0:'fret'})},{light:{red:1}});
B(2.4,{mu:'tense',alarm:1,cup:1,sh:.03,nohat:1,c:[[0,3,11,0,2.2,0,34],[0,2.7,7.5,0,2.2,0,34]],m:{PIG:{x:6,z:2.4,run:1,lin:1},RAB:{x:-6,z:2.8,run:1,lin:1},DUCK:{x:4,z:-1.6,run:1,lin:1},FOX:{x:-5,z:-1.4,run:1,lin:1}},a:{PIG:'panic',RAB:'panic',DUCK:'panic',FOX:'panic'},fx:[['alarm',0],['screams',.1]]});
L('PIM',"The boiler is about to explode!",{p:{PIM:at(-4.5,2.2,1.2,{mood:'scared'}),PIG:null,RAB:null,DUCK:null,FOX:null},m:{PIM:{x:-1.9,z:1.4,ry:1.1,run:1,d:.9}},c:[-1,2.5,7.6,-.7,2,0.2,34],alarm:1,cup:1,nohat:1,sh:.02,to:'MOSS',fx:[['alarm',.2]]});
L('MOSS',"You came back.",{c:'cu:MOSS',alarm:1,cup:1,nohat:1,f:{MOSS:'soft'},to:'PIM',g:.4,d:.5});
L('PIM',"Of course I came back! I have a plan! I have nine plans! Suggestion number seven!",{c:'mcu:PIM',alarm:1,a:{PIM:'panic'},to:'MOSS',sh:.02});
L('PIM',"There's a plunger! Push it down, and all the water goes home!",{c:[[-3,2.6,7,1.6,1.8,-1.2,36],[-1,2.4,5.6,2.4,1.6,-1.6,34]],alarm:1,plug:1,a:{PIM:'pointR'},cup:1,nohat:1,sh:.02,to:'MOSS'});
B(3.2,{alarm:1,plug:1,nohat:1,sh:.03,p:{MOSS:at(-1.6,1.6,.9,{mode:'stand'}),PIM:at(1.6,.5,.75,{mood:'scared'}),VELVET:at(3.3,.6,-.75,{mood:'scared'})},c:[2.4,2.6,7.4,2.3,1.6,0,34],a:{PIM:'push',VELVET:'push'},fx:[['creak',0],['creak',.9],['creak',1.8],['alarm',.4]]});
L('VELVET',"It won't move! We're doomed!",{alarm:1,plug:1,nohat:1,sh:.03,c:'mcu:VELVET',f:{VELVET:'shock'},a:{VELVET:'fret'},to:'MOSS'});
L('PIM',"It needs somebody heavier! Somebody who never moves!",{alarm:1,plug:1,nohat:1,sh:.03,c:'mcu:PIM',f:{PIM:'scared'},to:'MOSS',d:.3});
B(1.6,{alarm:1,plug:1,nohat:1,mu:'stop',c:'cu:MOSS',an:0,lk:{MOSS:[0,2.4,9]},sh:.01});
L('MOSS',"I can sit.",{alarm:1,nohat:1,c:'cu:MOSS',an:0,lk:{MOSS:[0,2.4,9]},g:.2,d:.6});
B(2.8,{alarm:1,plug:1,nohat:1,lin:1,mu:'stop',p:{PIM:at(.3,1.6,.9,{mood:'shock'}),VELVET:at(4.9,1,-.9,{mood:'shock'})},sitplug:1,c:[[2.3,3,10.6,2.3,2.3,-.4,34],[2.4,3,9.4,2.4,2.4,-.4,34]],m:{MOSS:{x:2.5,z:-.45,y:1.15,ry:0,d:1.7,slide:1,keep:1}},fx:[['slowsteps',0],['thud',1.75],['creak',2.0]]});
B(1.7,{plug:1,nohat:1,sitplug:2,p:{MOSS:{mode:'sit',y:.35,x:2.5,z:-.45,ry:0}},c:[2.5,2.6,7.6,2.5,1.9,-.4,34],sh:u=>u*.07,fx:[['pop',.2],['rumble',.3]]});
// ===== THE FLOOD
B(2.4,{burst:1,mu:'chase',p:{VELVET:null},c:[[0,3,12.5,0,2.2,0,38],[0,3,14,0,2.2,0,38]],nohat:1,sh:.08,a:{PIM:'flail'},f:{PIM:'shock'},fx:[['splash',0],['splash',.4],['whoosh',.2],['rush',0]]});
scene('chute',{MOSS:at(-.65,.1,0,{mode:'loaf',mood:'soft',y:1.0}),PIM:at(.9,.25,0,{mode:'sit',y:1.0,mood:'scared',act0:'panic'})});
B(3.6,{nohat:1,ride:1,sp:1,c:[[1.8,3.4,8,0,1.6,-3,42],[-1.8,3,7.4,0,1.6,-3,42]],lin:1,sh:.05,fx:[['rush',0],['scream',.2]]});
L('PIM',"We're going to die in a desk!",{nohat:1,ride:1,sp:1,c:'mcu:PIM',a:{PIM:'panic'},f:{PIM:'shock'},sh:.05,to:null,fx:[['rush',0]]});
L('MOSS',"It's warm.",{nohat:1,ride:1,sp:1,c:'cu:MOSS',f:{MOSS:'joy'},sh:.03,to:null,fx:[['rush',0]],g:.3,d:.5});
scene('office',{});
B(3.0,{workers:7,flood:1,c:[[0,3.5,8.6,0,2.5,-2,40],[0,3.4,7.6,0,2.5,-2,40]],sh:.04,fx:[['rush',0],['splash',.5],['cheer',1]]});
scene('hr',{DOLORES:at(.9,-.6,-.35,{y:.25,mood:'tired'})});
B(3.2,{flood:2,m:{DOLORES:{x:.9,z:-.4,y:1.6,slide:1,keep:1,lin:1}},c:[[-.4,2.8,8.6,.6,2,0,34],[-.4,3,8.2,.6,2.3,0,34]],a:{DOLORES:'stamp1'},fx:[['rush',0]]});
L('DOLORES',"Wheee.",{flood:3,p:{DOLORES:{y:1.6,z:-.4}},c:'mcu:DOLORES',f:{DOLORES:'happy'},lk:{DOLORES:[.5,2.8,8]},g:.7,d:.5});
scene('chute',{VELVET:at(0,.2,0,{mode:'sit',y:.7,mood:'shock',act0:'flail'})});
L('VELVET',"I hate water! I hate water! I hate water!",{ride:2,sp:1.2,c:[[1.5,3,7,0,2,0,40],[-1.5,2.8,6.4,0,2,0,40]],sh:.06,fx:[['rush',0]]});
scene('outside',{});
B(4.4,{nohat:1,gush:1,c:[[14,5,34,0,13,0,42],[10,3,30,0,10,0,46]],lin:1,sh:.05,fx:[['rumble',0],['splash',.4],['rush',.2],['screams',1.2]]});
B(3.8,{nohat:1,gush:2,c:[[-6,3.2,31,0,7,4,44],[-4,3,27,0,5,8,44]],fly:1,sh:.03,fx:[['screams',0],['slidedown',.2],['splash',2.6]]});
scene('spring',{MOSS:at(-1.4,.9,.1,{mode:'soak',y:-.35,mood:'soft'}),PIM:at(1.2,.9,-.1,{mode:'soak',y:-.05,mood:'shock'}),PIG:at(-4.3,-.4,.4,{mode:'soak',y:-.3,mood:'joy'}),RAB:at(3.7,-.6,-.4,{mode:'soak',y:-.1,mood:'joy'}),DUCK:at(-2.9,-1.8,.2,{mode:'soak',y:0,mood:'joy'}),BEAR:at(2.6,-2.3,-.2,{mode:'soak',y:-.5,mood:'joy'}),FOX:at(-.2,-2.5,0,{mode:'soak',y:-.1,mood:'joy'}),BERT:at(4.9,.9,-.7,{mode:'soak',y:-.1,mood:'joy'})},{dusk:1});
B(1.6,{mu:'stop',splashin:1,nohat:1,c:[0,4,14,0,1.4,0,36],fx:[['splash',0],['splash',.3]]});
B(4.2,{mu:'warm',towdown:1,c:[[0,4,14,0,1.4,-1,36],[0,3.2,11.5,0,1.3,-1,36]],a:{PIG:'cheer',RAB:'cheer',BERT:'cheer',BEAR:'cheer'},fx:[['cheer',0]]});
L('BERT',"It's warm! It's warm again!",{dy:.8,c:'mcu:BERT',a:{BERT:'cheer'},f:{BERT:'joy'},to:null});
L('PIM',"We did it. I had a plan, and it worked. I've never been on this side of a plan.",{c:'mcu:PIM',f:{PIM:'happy'},to:'MOSS'});
L('MOSS',"It was a good plan.",{c:'mcu:MOSS',to:'PIM',f:{MOSS:'soft'},g:.4,d:.5});

// ===== VELVET IN THE RAIN OF IT
B(3.4,{mu:'tender',p:{VELVETWET:at(-6.6,3.6,.9,{mood:'sad',act0:'shiver'})},drip:1,c:[[-5.4,2.4,9.6,-6,1.7,2,32],[-5.6,2.2,8.6,-6.3,1.6,2,32]],lk:{VELVETWET:[-6,.6,6]},fx:[['drip',.3],['drip',1.3],['drip',2.2]]});
L('PIM',"He's so small.",{drip:1,c:'mcu:PIM',f:{PIM:'worry'},to:null,lk:{PIM:'VELVETWET'},g:.2,d:.4});
L('MOSS',"Why are you cold?",{drip:1,c:'mcu:MOSS',to:null,lk:{MOSS:'VELVETWET'},f:{MOSS:'calm'},g:.5,d:.3});
L('VELVET',"When I was a kitten, it rained.",{as:'VELVETWET',drip:1,c:'mcu:VELVETWET',f:{VELVETWET:'sad'},lk:{VELVETWET:[-6,1,6]},g:.6,d:.3});
scene('rain',{});
L('VELVET',"I knocked on a door. Somebody looked at me. And then they closed it.",{kitten:1,c:[[2.4,2.6,9,0,1.5,0,34],[1.6,2.2,7.4,0,1.3,0,34]],fx:[['rain',0],['knock',.9],['shut',3.4]],d:1.0});
L('VELVET',"I have been cold ever since. So I built a room nobody could ever throw me out of.",{kitten:2,c:[[.4,1.6,5.4,.2,.8,.6,32],[.4,1.4,4.4,.2,.7,.6,32]],fx:[['rain',0]],d:.6});
scene('spring',{MOSS:at(-3.9,1.9,-.3,{mode:'soak',y:-.35,mood:'calm'}),PIM:at(1.2,.9,-.8,{mode:'soak',y:-.05,mood:'sad'}),VELVETWET:at(-6.6,3.6,.9,{mood:'sad',act0:'shiver'}),RAB:at(3.7,-.6,-.4,{mode:'soak',y:-.1,mood:'sad'}),BEAR:at(2.6,-2.3,-.2,{mode:'soak',y:-.5,mood:'sad'}),FOX:at(-.2,-2.5,-.4,{mode:'soak',y:-.1,mood:'sad'})},{dusk:1});
L('MOSS',"Was it warm?",{drip:1,c:[-4.7,2.4,8.0,-3.8,1.95,1.9,30],to:null,lk:{MOSS:'VELVETWET'},g:.5,d:.3});
L('VELVET',"No.",{as:'VELVETWET',drip:1,c:'cu:VELVETWET',f:{VELVETWET:'sad'},lk:{VELVETWET:[-6,.8,6]},g:1.0,d:.9});
L('MOSS',"You were the only one in it.",{drip:1,c:[-4.6,2.4,7.1,-3.85,2.0,1.9,28],lk:{MOSS:'VELVETWET'},to:null,f:{MOSS:'soft'},g:.4,d:1.0});
B(4.2,{nohat:1,give:1,c:[[-4.6,2.7,9.2,-5.3,1.7,2.5,32],[-4.8,2.4,8,-5.5,1.7,2.5,32]],a:{MOSS:'offer'},lk:{MOSS:'VELVETWET',VELVETWET:'MOSS'},f:{VELVETWET:'worry'},fx:[['towel',1.9]]});
L('VELVET',"What do I have to do?",{as:'VELVETWET',vt:1,nohat:1,c:'mcu:VELVETWET',f:{VELVETWET:'worry'},lk:{VELVETWET:'MOSS'},g:.5,d:.3});
L('MOSS',"Sit.",{nohat:1,vt:1,c:[-4.6,2.4,7.1,-3.85,2.0,1.9,28],lk:{MOSS:'VELVETWET'},to:null,f:{MOSS:'soft'},g:.8,d:.6});
B(5.0,{vt:1,nohat:1,mu:'warm',p:{MOSS:at(-1.5,.9,.1,{mode:'soak',y:-.35,mood:'soft'}),VELVETWET:at(-4.1,1.2,.35,{mode:'soak',y:.05,mood:'soft',act0:null}),PIM:at(1.2,.9,-.1,{mode:'soak',y:-.05,mood:'soft'}),RAB:{mood:'soft'},BEAR:{mood:'soft'},FOX:{mood:'soft'}},c:[[-2.4,2.4,8.6,-2.3,1.2,0,32],[-1,4.6,14,-.6,2,-3,36]],a:{VELVETWET:'melt'},fx:[['purr',.8]],fadeOut:.8});

// ===== EPILOGUE
scene('lobby',{GWEN:at(2.9,-1.1,-.35,{y:.35,mood:'happy'}),SHEEP:at(-.6,1.6,1.0,{mood:'worry'})},{bath:1});
B(2.6,{mu:'finale',fadeIn:.6,c:[[-2,5.2,14.5,0,3.4,-3,36],[-1.4,3.6,12.6,.4,2.6,-2,34]]});
L('GWEN',"Purpose of visit?",{c:'mcu:GWEN',to:'SHEEP',f:{GWEN:'proud'}});
L('SHEEP',"Um. Bath?",{c:'mcu:SHEEP',to:'GWEN',f:{SHEEP:'worry'},g:.3});
L('GWEN',"Correct!",{c:'ms:GWEN',f:{GWEN:'joy'},a:{GWEN:'cheer'},to:'SHEEP',g:.5,d:.4,fx:[['ding',.6]]});
scene('office',{PIM:at(.6,2.4,0,{lan:1,mood:'proud'}),RAB:at(-3,2.6,.5,{mood:'happy'}),BEAR:at(3.6,2.2,-.5,{mood:'happy'})},{bath:1});
L('RAB',"Boss, we opened suggestion number twelve! The night cleaner loves the chair!",{workers:8,c:[.2,3,10.5,.2,2,0,36],to:'PIM',a:{RAB:'clap'}});
L('PIM',"Boss. He called me boss. Only a hundred and six to go!",{workers:8,c:'mcu:PIM',f:{PIM:'joy'},to:null,lk:{PIM:[0,2,9]}});
B(4.0,{workers:8,eotm:1,c:[[-4.4,3.5,2.6,-4.4,3.5,-4,30],[-4.4,3.5,.4,-4.4,3.5,-4,30]],fx:[['ding',.5]]});
L('PIM',"What about the plant?",{workers:8,eotm:1,c:'cu:PIM',f:{PIM:'worry'},to:'BEAR'});
L('BEAR',"Vice president.",{workers:8,eotm:1,c:'mcu:BEAR',f:{BEAR:'proud'},to:'PIM',g:.3,d:.3});
B(1.8,{workers:8,plantvp:1,c:[[-6.2,1.7,2.4,-6.2,1.5,-3,30],[-6.2,1.7,1.8,-6.2,1.5,-3,30]],fx:[['fanfare',0]]});
scene('spring',{MOSS:at(-.9,.7,.15,{mode:'soak',y:-.35,mood:'soft'}),PIM:at(1.5,.7,-.25,{mode:'soak',y:-.05,mood:'soft'}),VELVETWET:at(-3.5,-.4,.35,{mode:'soak',y:.05,mood:'soft'}),BERT:at(3.9,-.2,-.45,{mode:'soak',y:-.1,mood:'happy'})},{night:1,vt:1,nohat2:1});
B(3.4,{mu:'calm2',c:[[0,7,20,0,7,-14,38],[0,3.4,12.4,0,1.8,-2,34]],fx:[['crickets',0],['crickets',1.6]],fadeIn:.5});
L('PIM',"Moss? When it was about to explode, were you worried? Even a little?",{c:'mcu:PIM',to:'MOSS',f:{PIM:'neutral'}});
L('MOSS',"No.",{c:'mcu:MOSS',dy:-.2,to:'PIM',g:.8,d:.8});
L('MOSS',"Just before that.",{c:'mcu:MOSS',z:.9,dy:-.2,to:'PIM',f:{MOSS:'soft'},g:.3,d:.8});
B(3.0,{c:'cu:PIM',f:{PIM:'soft'},lk:{PIM:'MOSS'},tear:1});
B(3.4,{c:[[.3,2.2,8.4,.3,1.4,0,32],[.3,2.2,7.9,.3,1.4,0,32]],lk:{PIM:[1,3,6],MOSS:[0,3,6]},a:{MOSS:'nap'}});
// teaser
B(2.4,{mu:'stop',bub:1,c:[.2,2.1,6.6,.3,.7,1.6,34],fx:[['gurgle',.2],['knock',1.2]]});
L('PIM',"Moss. Is somebody knocking? From under the water?",{bub:1,c:'mcu:PIM',f:{PIM:'scared'},lk:{PIM:[.4,0,3]},g:.2,d:.4,fx:[['knock',2.2]]});
L('MOSS',"Okay.",{bub:1,c:'cu:MOSS',an:0,g:.9,d:.7,lk:{MOSS:[0,1.4,8]}});
B(5.5,{end:1,mu:'finale',fx:[['thud',0]]});
