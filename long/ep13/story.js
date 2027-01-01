// EPISODE 13 - "I Rented My Spare Room to a Snowstorm". A house-share sitcom told through the notes on a fridge, led by Bert (frog, landlord, cold-blooded, never listens) and newcomer GUSTA (a snowstorm).
// THE SHAPE: "no weather indoors" -> the whole street loves her -> she is so happy she takes the roof off -> "be less" -> she fits into a snow globe -> the heat wins.
// Fair play: steam + Gusta = rain in the kitchen (scene 2). Moss says "I've got one too" and Bert does not listen: a HEATWAVE (HUGH MIDITY) is staying next door. Weather needs pushing.
// sn 0..1 = snow indoors. ht 0..3 = the heat outside (0 perfect, 1 hot, 2 very, 3 fifty degrees). storm 0..1 = the dark sky. pond 0..1. roof 1/0. door 0/1. rn = rain.
// Voices: BERTC = Bert seizing up. GUSTAS/GUSTAT = small / in the globe. GUSTAB/HUGHB = as big as the sky. WX = the man on the radio. FOG = somebody about the shed.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,d:.3,...o}),B=(d,o={})=>push({d,...o});export default I;
export const VO={BERTC:'BERT',GUSTAS:'GUSTA',GUSTAT:'GUSTA',GUSTAB:'GUSTA',HUGHB:'HUGH'};
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});

// ===== 0. ABOUT THE ROOM
const HB=(o={})=>at(-1.1,1.1,.35,{mood:'neutral',...o}),HG=(o={})=>at(2.1,.5,-.25,{mood:'joy',...o});
scene('hall',{BERT:HB({mood:'tired'})},{ht:1,door:0,sn:0});
L('WX',"And now the weather. It's still hot.",{off:1,mu:'heat13',fadeIn:.25,c:[[4.4,2.3,4.6,5.0,1.9,-2.4,36],[4.5,2.3,4.2,5.0,1.9,-2.4,36]],hide:['BERT'],g:.35,d:.2,fx:[['static',0]]});
L('BERT',"I KNOW it's hot. I'm a FROG.",{c:'mcu:BERT',lk:{BERT:[2,1.6,4]},a:{BERT:'fan13'},f:{BERT:'tired'},g:.15,d:.2});
B(1.0,{mu:'stop',c:[[.4,2.7,8.8,.4,1.9,-1,37],[.4,2.6,8.4,.4,1.9,-1,37]],lk:{BERT:[2.1,2,-3]},f:{BERT:'neutral'},fx:[['knock',.1]]});
L('BERT',"At LAST! Somebody about the ROOM!",{c:'mcu:BERT',lk:{BERT:[2.1,2,-3]},f:{BERT:'joy'},g:.05,d:.05});
B(2.3,{p:{BERT:at(.35,-1.2,.6,{mood:'happy'}),GUSTA:at(2.2,-4.9,0,{mood:'joy'})},door:[0,1],blast:.35,c:[[-.4,2.8,7.4,1.1,2.1,-2,38],[-.5,2.9,8.6,1.1,2.2,-2,38]],lk:{BERT:[2.2,2,-3],GUSTA:[.5,1.5,2]},a:{BERT:'blown13'},sh:.012,fx:[['door',0],['slowwhoosh',.3],['wind',.35]]});
L('GUSTA',"HELLO! I've come about the ROOM!",{door:1,frost:1,sno:60,c:[[1.9,2.9,1.6,2.2,2.7,-4,38],[1.9,2.9,1.1,2.2,2.7,-4,38]],hide:['BERT'],lk:{GUSTA:[1.2,1.9,2]},a:{GUSTA:'wave'},g:.1,d:.2});
L('BERT',"But it's AUGUST.",{door:1,frost:1,c:'cu:BERT',an:.1,lk:{BERT:[.9,1.9,5]},f:{BERT:'shock'},g:.45,d:.25});
L('GUSTA',"AugustA. Call me GUSTA!",{door:1,frost:1,sno:60,c:[[1.9,3.0,-.3,2.2,2.9,-4,36],[1.9,3.0,-.6,2.2,2.9,-4,36]],hide:['BERT'],lk:{GUSTA:[1.5,2.2,2]},g:.1,d:.35,fx:[['tinyjingle',.9]]});
B(3.2,{title:1,mu:'title13',c:[0,3,10,0,2,0,36]});

// ===== 1. REFERENCES
scene('hall',{BERT:HB(),GUSTA:HG()},{ht:1,door:0,sn:.22,frost:1});
L('BERT',"You're a SNOWSTORM.",{mu:'house13',c:[[.5,3.0,9.8,.5,2.1,0,38],[.5,2.9,9.2,.5,2.1,0,38]],to:'GUSTA',f:{BERT:'shock'},g:.3});
L('GUSTA',"I'm only a LITTLE one! I've got references!",{c:'mcu:GUSTA',to:'BERT',a:{GUSTA:'offer'},letter:1,g:.1});
L('BERT',"'She came on Tuesday. We have found most of the roof.'",{c:'mcu:BERT',lk:{BERT:[-.6,1.0,3]},a:{BERT:'read13'},f:{BERT:'suspicious'},g:.25,d:.2,fx:[['paper',0]]});
L('GUSTA',"They were SO sweet about it.",{c:'mcu:GUSTA',lk:{GUSTA:[1.2,2.6,7]},f:{GUSTA:'soft'},g:.15});
L('BERT',"My card said a QUIET person. No pets.",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'firm'},g:.1});
L('GUSTA',"I haven't GOT any pets!",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'joy'},g:.05,d:.2});
L('BERT',"Why aren't you wherever snow GOES? In the summer?",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'neutral'},g:.15});
L('GUSTA',"It's all booked. And you try renting a ROOM. They open the door, and they all say the same thing.",{mu:'stop',c:'mcu:GUSTA',to:'BERT',f:{GUSTA:'worry'},g:.15});
L('BERT',"What?",{c:'cu:BERT',to:'GUSTA',g:.15,d:.05});
L('GUSTA',"'Shut the door.'",{c:'cu:GUSTA',lk:{GUSTA:[1.5,1.8,6]},f:{GUSTA:'sad'},g:.3,d:.5});
L('BERT',"Well, I'm very sorry. But I can't possibly have a...",{c:'mcu:BERT',to:'GUSTA',a:{BERT:'hips'},f:{BERT:'firm'},g:.1,d:.0});
L('GUSTA',"I'll pay double.",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'happy'},g:.02,d:.25});
L('BERT',"Mind the step!",{mu:'house13',c:'cu:BERT',to:'GUSTA',f:{BERT:'joy'},g:.35,d:.3});

// ===== 2. THE KITCHEN
const KB=(o={})=>at(-2.3,1.0,.35,{mood:'neutral',...o}),KG=(o={})=>at(1.5,.3,-.25,{mood:'joy',...o}),KM=(o={})=>at(3.6,1.0,-.45,{mood:'calm',...o});
scene('kit',{BERT:KB(),GUSTA:KG()},{ht:1,sn:.04});
L('BERT',"This is the kitchen. That's your shelf. That's MY shelf. And that's the BUTTER.",{c:[[-.2,3.3,11.2,-.3,2.1,-1,38],[-.3,3.1,10.0,-.4,2.1,-1,38]],to:'GUSTA',a:{BERT:'pointL'},g:.35});
L('GUSTA',"Ooh, who lives in HERE?",{p:{GUSTA:at(-1.7,-.9,-.9)},m:{},c:[[-1.0,3.0,6.4,-2.9,2.5,-2,40],[-1.2,3.0,6.0,-2.9,2.5,-2,40]],hide:['BERT'],frid:[0,1],lk:{GUSTA:[-4.2,2.4,-1.6]},g:.25,fx:[['clunk',.1]]});
L('BERT',"That's the FRIDGE.",{frid:1,c:'mcu:BERT',lk:{BERT:[-1.7,3.4,-1]},f:{BERT:'tired'},g:.1});
L('GUSTA',"It's just like HOME!",{frid:1,c:[[-1.6,3.1,4.0,-2.3,2.9,-2,38],[-1.6,3.1,3.6,-2.3,2.9,-2,38]],hide:['BERT'],lk:{GUSTA:[-4.0,2.2,-.6]},a:{GUSTA:'aww13'},f:{GUSTA:'joy'},g:.1,d:.2});
L('BERT',"There are only four rules. No noise. No mess. No visitors. And no weather indoors.",{p:{GUSTA:KG()},c:'mcu:BERT',to:'GUSTA',a:{BERT:'count13'},f:{BERT:'firm'},g:.15});
L('GUSTA',"No weather.",{mu:'stop',c:'mcu:GUSTA',lk:{GUSTA:[.6,2.2,6]},f:{GUSTA:'worry'},g:.25,d:.1});
L('BERT',"Is that going to be a PROBLEM?",{c:'cu:BERT',to:'GUSTA',f:{BERT:'suspicious'},g:.05});
L('GUSTA',"No!",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'joy'},sno:0,g:.2,d:.25});
B(2.4,{flake:1,c:[[-.6,2.3,3.4,-.5,1.55,-1.2,34],[-.5,2.1,2.6,-.5,1.35,-1.2,34]],hide:['BERT','GUSTA'],sno:0,fx:[['tink',1.7]]});
L('BERT',"Was that...",{c:'mcu:BERT',lk:{BERT:[-.6,1.2,-1]},f:{BERT:'suspicious'},g:.1,d:.0});
L('GUSTA',"LOVELY butter!",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'scared'},g:.02,d:.25});
L('BERT',"I'll put the kettle on.",{mu:'house13',p:{BERT:at(2.3,.4,.1),GUSTA:at(-.9,.3,.25)},c:[[1.2,3.1,9.4,1.2,2.2,-1,38],[1.2,3.0,8.8,1.2,2.2,-1,38]],to:'GUSTA',f:{BERT:'neutral'},g:.15,d:.3,fx:[['pour',.9]]});
B(2.8,{mu:'stop',stm:1,p:{BERT:at(2.3,.4,.1,{mood:'neutral'})},c:[[1.3,3.5,7.4,1.5,2.7,-1,40],[1.4,3.7,6.6,1.6,2.9,-1,40]],lk:{BERT:[3.2,3.6,-1],GUSTA:[2.6,3.9,-1]},f:{GUSTA:'shock'},kcl:[0,1],fx:[['kettle6',0],['thunder13s',2.0]]});
B(2.6,{mu:'rain13',kcl:1,krn:1,c:'cu:BERT',z:1.2,lk:{BERT:[2.4,4.4,2]},f:{BERT:'shock'},a:{BERT:'bliss13'},fx:[['rain',0]]});
L('BERT',"Ohhh.",{kcl:1,krn:1,c:'cu:BERT',z:1.1,lk:{BERT:[2.4,3.4,4]},a:{BERT:'bliss13'},f:{BERT:'soft'},g:.1,d:.5,fx:[['rain',0]]});
L('GUSTA',"I'm so SORRY! It's the STEAM! Hot and cold, it always makes RAIN!",{kcl:1,krn:1,c:[[.5,3.3,8.4,.7,2.5,0,38],[.5,3.2,8.0,.7,2.5,0,38]],to:'BERT',lk:{BERT:[2.4,4.4,2]},a:{GUSTA:'fret',BERT:'bliss13'},f:{GUSTA:'scared',BERT:'soft'},g:.05,fx:[['rain',0]]});
L('BERT',"Don't stop. I mean STOP. No RAINING in the KITCHEN!",{mu:'stop',kcl:1,hide:['GUSTA'],c:[[1.1,1.65,4.9,2.35,1.1,.3,34],[1.15,1.62,4.6,2.35,1.12,.3,34]],to:'GUSTA',f:{BERT:'angry'},a:{BERT:'stampf13'},g:.35,d:.3,fx:[['drip',.1],['drip',.8]]});

// ===== 2b. THE SPARE ROOM
scene('spare',{BERT:at(-1.9,1.2,.35,{mood:'neutral'}),GUSTA:at(1.3,.4,-.2,{mood:'joy'})},{ht:1,sn:0,tod:'gold'});
L('BERT',"And this is the spare room. It's quite small.",{mu:'house13',c:[[0,3.3,11.0,0,2.3,-1,39],[0,3.1,10.0,0,2.3,-1,39]],to:'GUSTA',g:.35,d:.1});
L('GUSTA',"I can be SMALL!",{c:'mcu:GUSTA',to:'BERT',a:{GUSTA:'squash13'},f:{GUSTA:'scared'},g:.1,d:.3,fx:[['squeak8',1.0]]});
L('BERT',"Goodnight, then. And quietly, please.",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'neutral'},g:.15});
L('GUSTA',"I'll be as quiet as SNOW!",{c:'mcu:GUSTA',to:'BERT',f:{GUSTA:'joy'},g:.1,d:.1});
L('BERT',"Snow IS quiet.",{c:'cu:BERT',lk:{BERT:[-1.2,1.7,6]},f:{BERT:'smug'},g:.25,d:.5});
scene('hall',{BERT:at(-3.1,-1.9,.6,{y:1.75,mood:'tired'})},{tod:'night',sn:0,cap:1,door:0});
B(1.6,{mu:'stop',c:[[.3,3.3,8.6,-1.9,3.2,-2,40],[.1,3.2,8.0,-2.0,3.2,-2,40]],lk:{BERT:[-4.5,5,-2]},snor:1,fx:[['crickets',0]]});
B(2.5,{c:[[.0,3.2,7.4,-2.4,3.2,-2,40],[.0,3.2,7.0,-2.4,3.2,-2,40]],snor:2,lk:{BERT:[-5,4.6,-2]},a:{BERT:'hang13'},f:{BERT:'shock'},sh:.02,fx:[['snore13',0],['clatter6',.5]]});
L('BERT',"Is that SNORING?",{c:'cu:BERT',lk:{BERT:[-2.4,3.2,5]},f:{BERT:'scared'},g:.2,d:.15});
B(1.9,{c:[[.0,3.2,7.0,-2.4,3.2,-2,40],[.0,3.2,6.8,-2.4,3.2,-2,40]],snor:3,lk:{BERT:[-5,4.6,-2]},a:{BERT:'flail'},m:{BERT:{x:5.5,z:2.5,y:.4,w:.35,d:1.2,slide:1,keep:1,lin:1}},sh:.03,fx:[['snore13',0],['crash',1.1]]});

// ===== 3. THE FRIDGE
const N=(w,x,cards,o={})=>L(w,x,{off:1,note:cards,c:[0,3,10,0,2,0,36],g:.3,d:.3,fx:[['paper',0]],...o});
const c1=['B','PLEASE DO NOT SNOW|ON THE BUTTER.|Bert'],c2=['G','It was only a|LITTLE butter!|Gusta x'],c3=['B','PLEASE DO NOT|FREEZE THE BATH.|Bert'],c4=['G','I was making|you a RINK!|Gusta x'],c5=['B','THERE IS A SNOWMAN|IN MY SLIPPERS.|Bert'],c6=['G','He was COLD!|Gusta x'],c7=['M','Nice snowman.|Moss'],c8=['B','WHO LET|MOSS IN?'],c9=['M','The door|was open.|Moss'];
scene('kit',{},{ht:1,sn:.3});
N('BERT',"Please do not snow on the butter. Bert.",[c1],{mu:'notes13',g:.5});
N('GUSTA',"It was only a LITTLE butter! Gusta.",[c1,c2]);
N('BERT',"Please do not freeze the BATH.",[c3]);
N('GUSTA',"I was making you a RINK!",[c3,c4]);
N('BERT',"There is a snowman. In my SLIPPERS.",[c5]);
N('GUSTA',"He was COLD!",[c5,c6]);
N('MOSS',"Nice snowman.",[c5,c6,c7],{g:.4});
N('BERT',"WHO let MOSS in?",[c5,c6,c7,c8],{g:.15});
N('MOSS',"The door was open.",[c5,c6,c7,c8,c9],{g:.35,d:.6});

// ===== 3b. HOLD IT IN
scene('kit',{BERT:KB(),GUSTA:KG({mood:'neutral'})},{ht:1,sn:.3,sno:0});
L('BERT',"I've had a little think. You just need to hold it IN.",{mu:'house13',c:[[-.2,3.1,9.8,-.3,2.1,-1,38],[-.2,3.0,9.2,-.3,2.1,-1,38]],to:'GUSTA',f:{BERT:'firm'},g:.35});
L('GUSTA',"Hold it in. Yes. I can do that.",{c:'mcu:GUSTA',to:'BERT',a:{GUSTA:'squash13'},f:{GUSTA:'scared'},g:.1});
L('BERT',"There you are! Not a FLAKE!",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'joy'},g:.5,d:.1});
B(1.3,{mu:'stop',c:'mcu:GUSTA',lk:{GUSTA:[1.2,2.8,7]},a:{GUSTA:'hic13'},f:{GUSTA:'shock'},hic:1,sno:0,fx:[['hic13',.5],['fluff10',.58]]});
L('BERT',"What was that?",{hatsn:1,c:'cu:BERT',to:'GUSTA',f:{BERT:'suspicious'},g:.3,d:.05});
L('GUSTA',"Nothing.",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'scared'},a:{GUSTA:'squash13'},sno:0,g:.15,d:.15});
B(1.2,{hatsn:1,sn:[.3,.5],c:[[-.2,3.0,8.8,-.3,2.1,-1,38],[-.2,3.0,8.6,-.3,2.1,-1,38]],a:{GUSTA:'hic13',BERT:'blown13'},f:{GUSTA:'shock',BERT:'shock'},hic:1,sno:0,fx:[['hic13',.5],['whoosh',.55]]});
L('BERT',"Hold your BREATH!",{hatsn:1,c:'mcu:BERT',to:'GUSTA',a:{BERT:'panic'},f:{BERT:'scared'},g:.05});
L('GUSTA',"I AM my breath!",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'scared'},sno:0,g:.05,d:.1});
B(1.7,{hatsn:1,sn:[.5,1],c:[[-.2,3.0,8.8,-.3,2.1,-1,38],[-.2,3.3,10.4,-.3,2.1,-1,40]],a:{GUSTA:'hic13',BERT:'duck13'},f:{GUSTA:'shock',BERT:'scared'},hic:2,sno:30,sh:.03,fx:[['hic13',.5],['boom',.55],['clatter6',.8]]});

// ===== 4. COLD-BLOODED
scene('kit',{BERT:KB({x:-1.7}),MOSS:at(1.5,1.0,-.3,{mood:'calm',act0:'mug13'})},{ht:1,sn:.75,scarf:1});
L('BERT',"Look at it, Moss! It's a KITCHEN! It's got DRIFTS!",{mu:'house13',c:[[-.1,3.1,9.6,-.1,2.0,-1,38],[-.1,3.0,9.0,-.1,2.0,-1,38]],to:'MOSS',f:{BERT:'angry'},g:.35});
L('MOSS',"It's nice and cool.",{c:'mcu:MOSS',to:'BERT',g:.15});
L('BERT',"Cool? I'm COLD-BLOODED! Do you know what happens to a frog in the COLD?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'worry'},a:{BERT:'shiver'},g:.1});
L('BERTC',"He gets slower. And slower. And then he just...",{mu:'stop',c:'cu:BERT',z:1.1,to:'MOSS',f:{BERT:'tired'},a:{BERT:'seize13'},g:.15,d:.1,fx:[['ice',2.2]]});
B(2.2,{ice:.4,c:[[-.1,3.0,9.0,-.1,2.0,-1,38],[-.1,3.0,8.8,-.1,2.0,-1,38]],a:{BERT:'stuck13'},f:{BERT:'neutral'},lk:{MOSS:'BERT',BERT:[1.5,2.2,2]},fx:[['wind',0]]});
L('MOSS',"Just what?",{ice:.4,c:'mcu:MOSS',to:'BERT',g:.25,d:.55});
B(2.3,{carry:1,mu:'carry13',set:'gard',ht:1,p:{MOSS:at(-6.8,3.3,1.5,{act0:'hold'}),BERT:at(-5.9,3.4,.6,{y:.9,act0:'stuck13'})},m:{MOSS:{x:-3.6,z:3.3,lin:1},BERT:{x:-2.7,z:3.4,y:.9,lin:1,slide:1,keep:1}},c:[[-3.6,3.0,11.5,-3.2,2.1,0,40],[-3.4,3.0,11.0,-3.0,2.1,0,40]],fx:[['slowsteps',0]]});
const YB=(o={})=>at(-1.75,1.5,.35,{y:.0,mood:'neutral',...o}),YM=(o={})=>at(1.95,1.2,-.3,{mood:'calm',...o});
scene('gard',{BERT:at(-1.75,1.5,.1,{act0:'stuck13'}),MOSS:at(1.95,1.2,-.3,{act0:'mug13'})},{ht:1,pond:.85,carry:1});
B(1.9,{c:[[.1,3.0,9.6,.1,1.9,0,39],[.1,3.0,9.4,.1,1.9,0,39]],ice:.25,lk:{BERT:[1.5,2.2,4],MOSS:[2.2,2.3,8]},mu:'stop',fx:[['birds',0],['drip',.9]]});
L('BERT',"STOPS! You see? He just STOPS!",{c:'mcu:BERT',p:{BERT:YB()},to:'MOSS',f:{BERT:'firm'},g:.05,d:.2});
L('BERT',"Why am I in the GARDEN?",{c:'cu:BERT',lk:{BERT:[-1.2,2,6]},f:{BERT:'suspicious'},g:.25});
L('MOSS',"You stopped.",{c:'mcu:MOSS',to:'BERT',g:.2});
L('BERT',"How long for?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'worry'},g:.1});
L('MOSS',"Since lunch.",{c:'cu:MOSS',to:'BERT',g:.35,d:.1});
L('BERT',"It's nine in the MORNING!",{c:'mcu:BERT',to:'MOSS',f:{BERT:'shock'},g:.15});
L('MOSS',"Yes.",{c:'cu:MOSS',to:'BERT',g:.3,d:.4});

// the clue nobody listens to
L('BERT',"You don't know what it's LIKE, Moss. Having somebody to stay.",{mu:'fence13',c:[[.1,2.9,9.4,.1,1.9,0,38],[.1,2.8,8.8,.1,1.9,0,38]],to:'MOSS',f:{BERT:'tired'},g:.2});
L('MOSS',"I've got one too.",{c:'mcu:MOSS',to:'BERT',g:.15,d:.05});
L('BERT',"In my SLIPPERS! In my BATH!",{c:'mcu:BERT',lk:{BERT:[-1.0,2.2,7]},f:{BERT:'angry'},g:.02});
L('MOSS',"He's out the back.",{c:'mcu:MOSS',to:'BERT',g:.1,d:.02});
L('BERT',"And the NOISE, Moss!",{c:'mcu:BERT',lk:{BERT:[-1.2,2.4,7]},a:{BERT:'panic'},f:{BERT:'worry'},g:.02});
L('MOSS',"He's very quiet.",{c:'cu:MOSS',to:'BERT',g:.15,d:.02});
L('BERT',"Nobody on this street ever LISTENS. That's the trouble.",{mu:'stop',c:'cu:BERT',to:'MOSS',f:{BERT:'sad'},g:.05,d:.3});
B(1.4,{c:'mcu:MOSS',lk:{MOSS:[2.1,2.3,8]}});
L('BERT',"What happened to your GNOME?",{gnome:1,c:[[3.7,1.9,4.4,4.1,.75,-.3,36],[3.8,1.8,3.9,4.1,.75,-.3,36]],hide:['MOSS','BERT'],g:.3,d:.15});
L('MOSS',"He got warm.",{c:'cu:MOSS',lk:{MOSS:[3.8,1,1]},g:.3,d:.4});

// ===== 5. VISITORS
scene('front',{GWEN:at(1.6,2.2,-.35,{mood:'tired'}),VELVET:at(3.9,1.9,-.5,{mood:'tired'})},{ht:2,crowd:'pant13',roof:1,door:0});
L('WX',"It's thirty-nine degrees. My microphone has gone BENDY.",{off:1,mu:'heat13',c:[[2,4.6,17,0,3.6,-3,42],[1,4.2,15.4,0,3.4,-3,42]],g:.4,d:.1,fx:[['static',0]]});
L('VELVET',"All my life I have been COLD. I have longed to be warm. Well. Now I AM.",{c:'mcu:VELVET',lk:{VELVET:[2.9,2.6,8]},f:{VELVET:'tired'},a:{VELVET:'fanself13'},g:.2,d:.15});
L('GWEN',"How is it?",{c:'mcu:GWEN',to:'VELVET',g:.1});
L('VELVET',"DREADFUL.",{c:'cu:VELVET',to:'GWEN',f:{VELVET:'sad'},g:.3,d:.3});
B(1.7,{letb:1,c:[[1.2,2.3,2.6,.1,1.5,-3.2,36],[1.0,2.1,1.4,.05,1.4,-3.2,36]],hide:['GWEN','VELVET'],fx:[['windlow',0],['tink',.7]]});
L('GWEN',"There's snow coming out of your letterbox.",{p:{BERT:at(0,-2.5,.0,{y:.3,mood:'scared'}),GWEN:at(1.9,-.3,-.55,{mood:'neutral'}),VELVET:at(3.9,.6,-.6,{mood:'suspicious'})},door:.35,crowd:'stand',c:[[.9,3.0,7.4,1.0,2.1,-2,38],[.9,2.9,7.0,1.0,2.1,-2,38]],to:'BERT',mu:'sneak13',g:.3});
L('BERT',"No, there isn't.",{door:.35,crowd:'stand',c:'cu:BERT',z:1.15,to:'GWEN',f:{BERT:'scared'},frost:1,g:.1,d:.15});
L('GWEN',"There's some on your HEAD.",{door:.35,crowd:'stand',c:'mcu:GWEN',to:'BERT',g:.1});
L('BERT',"It's DANDRUFF.",{door:.35,crowd:'stand',frost:1,c:'cu:BERT',z:1.15,to:'GWEN',f:{BERT:'scared'},g:.3,d:.05});
L('GWEN',"You haven't got any HAIR.",{door:.35,crowd:'stand',c:'cu:GWEN',to:'BERT',f:{GWEN:'suspicious'},g:.25,d:.05});
L('BERT',"That's how BAD it is!",{door:.35,crowd:'stand',frost:1,c:'cu:BERT',z:1.1,to:'GWEN',f:{BERT:'worry'},g:.15,d:.15});
L('GUSTA',"Ooh, are they VISITORS?",{door:[.35,1],crowd:'gasp',p:{GUSTA:at(0,-4.3,0,{mood:'joy',y:.3}),BERT:at(-1.3,-2.3,.35,{y:.3,mood:'scared'})},c:[[.4,3.1,6.4,.1,2.7,-3,38],[.4,3.1,5.8,.1,2.7,-3,38]],lk:{GUSTA:[.8,2.3,4]},g:.1,d:.1,fx:[['door',0],['whoosh',.1]]});
L('BERT',"NO visitors! It's rule THREE!",{door:1,crowd:'stand',c:'mcu:BERT',lk:{BERT:[.9,2,4]},a:{BERT:'block13'},f:{BERT:'shock'},g:.02,d:.1});
L('VELVET',"Is it COLD in there?",{door:1,crowd:'stand',c:'mcu:VELVET',lk:{VELVET:[.2,3,-3]},f:{VELVET:'shock'},g:.15});
L('GUSTA',"It's FREEZING!",{door:1,crowd:'stand',c:'cu:GUSTA',lk:{GUSTA:[1.5,2.4,3]},f:{GUSTA:'joy'},g:.05,d:.05});
B(1.6,{mu:'rush13',door:1,crowd:'rush13',c:[[1.5,4.2,13.5,.5,2.3,-2,42],[1.0,3.6,11.0,.3,2.2,-2,42]],p:{GWEN:null,VELVET:null,BERT:at(-1.3,-2.3,.35,{y:.3})},a:{BERT:'panic',GUSTA:'cheer'},f:{BERT:'scared'},sh:.02,fx:[['stampede',0],['cheer',.2]]});

// ===== 6. SNOW DAY
scene('hall',{BERT:at(2.9,1.6,-.4,{mood:'shock'}),GUSTA:at(5.3,-.6,-.5,{mood:'joy'})},{ht:2,door:0,sn:1,crowd:'play13'});
B(3.0,{mu:'sled13',sled:1,c:[[3.6,4.6,12.5,-.2,2.4,-2,42],[2.6,3.9,11.0,-.8,2.2,-2,42]],a:{BERT:'panic',GUSTA:'cheer'},fx:[['slidey',.1],['cheer',.6],['slidey',1.4]]});
L('BERT',"Those are my STAIRS!",{c:'mcu:BERT',lk:{BERT:[-1,2,-2]},f:{BERT:'shock'},g:.05});
L('GWEN',"It says TRAY on it. I'm using it as a SLEDGE.",{p:{GWEN:at(-4.6,-1.95,1.2,{y:3.3,mode:'sit',mood:'neutral'})},tray:1,c:[[-2.2,4.9,3.6,-4.5,4.9,-2,38],[-2.3,4.9,3.2,-4.5,4.9,-2,38]],lk:{GWEN:[-2.6,4.6,3]},g:.15,d:.1});
B(1.5,{tray:2,c:[[2.6,3.4,7.5,-1.4,2.4,-2,42],[2.8,3.0,6.6,.2,1.8,-1,42]],m:{GWEN:{x:1.1,z:-.6,y:.35,lin:1,slide:1,ry:1.2,d:1.1}},f:{GWEN:'shock'},a:{GWEN:'cheer'},hide:['BERT'],fx:[['slidedown',0],['thud',1.1]]});
L('GWEN',"I have broken the tray. I would like ANOTHER tray.",{p:{GWEN:at(.6,.9,.2,{mood:'happy'})},c:'mcu:GWEN',lk:{GWEN:[1.4,2.4,7]},f:{GWEN:'joy'},g:.1,d:.1});
L('VELVET',"Frog! This is the finest house on the STREET!",{p:{GWEN:null,VELVET:at(-.4,1.3,.45,{mood:'joy'})},c:'mcu:VELVET',to:'BERT',f:{VELVET:'joy'},a:{VELVET:'cheer'},g:.1});
L('BERT',"Is it?",{mu:'warm13',c:'cu:BERT',to:'VELVET',f:{BERT:'neutral'},g:.3,d:.2});
L('BERT',"Well. I did choose the WALLPAPER.",{c:'mcu:BERT',lk:{BERT:[2.2,2.2,7]},f:{BERT:'proud'},g:.15,d:.2});
L('BERT',"One at a TIME, please! Would anybody like a TOUR?",{mu:'sled13',sled:1,c:[[1.9,3.3,10.2,1.4,2.2,-1,40],[1.7,3.2,9.4,1.2,2.2,-1,40]],lk:{BERT:[0,2,3]},a:{BERT:'cheer'},f:{BERT:'joy'},g:.1,fx:[['cheer',.1]]});
L('BERT',"Nobody ever comes IN, you know. They mostly just nod.",{p:{VELVET:null},crowd:'none',mu:'warm13',c:'mcu:BERT',to:'GUSTA',f:{BERT:'soft'},g:.3});
L('GUSTA',"And they're HAPPY! Oh, I do like people! I like them so MUCH!",{crowd:'none',hide:['BERT'],c:'mcu:GUSTA',lk:{GUSTA:[4.0,2.4,6]},a:{GUSTA:'aww13'},f:{GUSTA:'joy'},g:.1,d:.1});
L('BERT',"Gusta? You're getting a bit BIG.",{mu:'swell13',p:{GUSTA:at(5.0,-.6,-.45,{sz:1.18,mood:'joy'})},c:[[3.9,2.5,8.6,4.1,2.7,0,40],[3.9,2.4,8.2,4.1,2.8,0,40]],crowd:'none',to:'GUSTA',lk:{GUSTA:[4,2.5,6]},f:{BERT:'worry'},g:.15,d:.05,fx:[['inflate',.2]]});
L('GUSTA',"I'm having such a NICE TIME!",{crowd:'none',p:{GUSTA:at(4.8,-.6,-.4,{sz:1.42,mood:'joy'})},hide:['BERT'],c:'cu:GUSTA',lk:{GUSTA:[4,3.0,7]},a:{GUSTA:'shake13'},sh:.02,g:.05,d:.05,fx:[['rumble',0]]});
L('BERT',"Gusta!",{crowd:'none',c:'cu:BERT',to:'GUSTA',f:{BERT:'scared'},sh:.03,g:.02,d:.05,fx:[['rumble',0]]});
L('GUSTA',"I could just BURST!",{crowd:'none',p:{GUSTA:at(4.6,-.6,-.3,{sz:1.7,mood:'joy'})},c:[[3.8,1.5,7.4,4.0,3.6,0,46],[3.8,1.5,6.6,4.0,3.8,0,46]],lk:{GUSTA:[3.9,3.4,7]},a:{GUSTA:'shake13',BERT:'duck13'},sh:.05,g:.02,d:.1,fx:[['rumble',0],['inflate',.3]]});
scene('front',{},{ht:2,roof:[1,0],crowd:'none',door:0});
B(3.4,{mu:'stop',c:[[.5,4.0,15.5,0,5.0,-4,44],[.5,4.0,19,0,7.6,-4,46]],burst:1,sh:.05,fx:[['creak',0],['boom',.45],['wavebig',.5],['slowwhoosh',.9]]});
B(1.9,{roof:0,burst:2,crowd:'run',c:[[0,3.9,14.5,0,3.4,-3,42],[0,3.9,14.0,0,3.4,-3,42]],fx:[['screams',0],['thud',1.4]]});

// ===== 7. TOO MUCH
scene('hall',{BERT:at(-.6,1.2,.25,{act0:'stuckY13',mood:'angry'}),GUSTA:at(2.3,.6,-.35,{mood:'worry'})},{ht:1,sn:1,door:1,crowd:'none',roof:0,ice:1,hole:1});
B(2.6,{mu:'stop',c:[[.8,4.2,12.0,.8,2.3,-1,40],[.8,3.4,9.8,.8,2.1,0,39]],lk:{GUSTA:'BERT',BERT:[1.8,2.4,4]},fx:[['windlow',0],['creak',1.0]]});
L('GUSTA',"Bert? You've gone all SHINY.",{c:'mcu:GUSTA',to:'BERT',f:{GUSTA:'worry'},g:.2,d:.3});
B(2.0,{c:[[-.5,1.9,5.6,-.6,1.25,1,34],[-.5,1.9,5.2,-.6,1.25,1,34]],ice:[1,.6],lk:{BERT:[.6,2,5]},fx:[['drip',.3],['drip',.9],['ice',1.4]]});
L('BERTC',"TOO...",{ice:.6,c:'cu:BERT',z:1.15,to:'GUSTA',f:{BERT:'angry'},a:{BERT:'stuck13'},g:.15,d:.35,fx:[['ice',.6]]});
L('BERT',"MUCH! You are TOO MUCH!",{ice:[.6,0],c:[[.7,3.0,8.8,.7,2.1,0,38],[.7,2.9,8.2,.7,2.1,0,38]],to:'GUSTA',a:{BERT:'stampf13'},f:{BERT:'angry',GUSTA:'shock'},g:.05,d:.25,fx:[['crash',.0]]});
L('GUSTA',"Yes. People say.",{ice:0,c:'cu:GUSTA',lk:{GUSTA:[1.6,1.6,6]},f:{GUSTA:'sad'},g:.5,d:.45});
L('BERT',"My STAIRS! My ROOF! I asked for somebody QUIET!",{ice:0,c:'mcu:BERT',to:'GUSTA',f:{BERT:'angry'},g:.1});
L('GUSTA',"I can be less.",{ice:0,mu:'less13',c:'mcu:GUSTA',to:'BERT',f:{GUSTA:'worry'},g:.3,d:.15});
L('BERT',"Then BE less!",{ice:0,c:'cu:BERT',to:'GUSTA',f:{BERT:'angry'},g:.1,d:.35});
L('GUSTA',"How much less?",{ice:0,c:'cu:GUSTA',to:'BERT',f:{GUSTA:'sad'},g:.35,d:.3});
L('BERT',"Just... LESS.",{ice:0,c:'mcu:BERT',lk:{BERT:[-1.2,1.2,5]},f:{BERT:'sad'},g:.35,d:.45});
const d1=['B','PLEASE BE LESS.|Bert'],d2=['g','all right. g'];
scene('kit',{},{ht:1,sn:.3});
N('BERT',"Please be less. Bert.",[d1],{g:.5,d:.4});
N('GUSTAS',"All right.",[d1,d2],{g:.6,d:.8});

// ===== 8. LESS
scene('kit',{BERT:at(-2.0,1.2,.35,{mood:'firm'}),GUSTA:at(1.5,.9,-.3,{mood:'worry',sz:.72})},{ht:1,sn:.12,sno:10,globe:1});
L('GUSTAS',"Is this less?",{mu:'less13',c:[[-.2,2.9,9.4,-.2,1.8,0,37],[-.2,2.8,8.8,-.2,1.8,0,37]],to:'BERT',g:.4});
L('BERT',"A bit less.",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'neutral'},g:.25});
L('GUSTAS',"Is THIS less?",{p:{GUSTA:at(1.3,.9,-.3,{mood:'worry',sz:.4})},c:[[-.3,2.4,8.0,-.3,1.3,0,36],[-.3,2.3,7.5,-.3,1.3,0,36]],to:'BERT',g:.35,fx:[['deflate',0]]});
L('BERT',"It's just that you still DRIP.",{c:'cu:BERT',to:'GUSTA',f:{BERT:'worry'},g:.3,d:.25});
L('GUSTAS',"What's THIS?",{p:{GUSTA:at(-1.35,-.55,.7,{y:1.05,sz:.3,mood:'neutral'}),BERT:at(-3.0,.4,.6,{mood:'neutral'})},c:[[-.5,2.3,3.6,-.6,1.75,-1,36],[-.5,2.2,3.2,-.6,1.75,-1,36]],lk:{GUSTA:[-.1,1.7,-.8]},hide:['BERT'],g:.25});
L('BERT',"It's a souvenir. Don't touch it.",{c:'mcu:BERT',lk:{BERT:[-.9,1.8,0]},f:{BERT:'tired'},g:.1});
L('GUSTAS',"There's a little HOUSE in it. And it's got its own SNOW.",{c:[[-.9,1.95,2.2,-.7,1.72,-1,34],[-.9,1.95,1.9,-.7,1.72,-1,34]],lk:{GUSTA:[-.1,1.7,-.8]},hide:['BERT'],f:{GUSTA:'soft'},g:.2,d:.2});
B(1.8,{pop13:1,c:[[-.3,2.3,3.0,-.2,1.9,-.9,34],[-.2,2.2,2.5,-.15,1.92,-.9,34]],hide:['BERT'],p:{GUSTA:at(-.1,-.85,0,{y:1.58,sz:.125,mood:'worry'})},fx:[['zip',.15],['plop',.75]]});
L('GUSTAT',"Is this less?",{in13:1,c:[[-.1,2.12,1.7,-.1,1.95,-.9,32],[-.1,2.1,1.35,-.1,1.95,-.9,32]],hide:['BERT'],lk:{GUSTA:[-.5,1.9,3]},g:.3,d:.35});
L('BERT',"Yes. That's perfect.",{in13:1,c:'cu:BERT',lk:{BERT:[-.3,1.7,.2]},f:{BERT:'neutral'},g:.35,d:.3});
L('GUSTAT',"Oh, good.",{mu:'stop',in13:1,c:[[-.1,2.12,1.3,-.1,1.95,-.9,32],[-.1,2.15,2.0,-.1,1.95,-.9,32]],hide:['BERT'],lk:{GUSTA:[-.3,1.6,3]},f:{GUSTA:'soft'},g:.3,d:.6});
scene('kit',{BERT:at(-1.6,1.0,.1,{mood:'proud'}),GUSTA:at(-.1,-.85,0,{y:1.58,sz:.125,mood:'sad'})},{ht:1,sn:0,globe:1,in13:1});
L('BERT',"Peace. And QUIET.",{c:[[-.4,3.0,9.8,-.5,1.9,-1,38],[-.4,2.9,9.2,-.5,1.9,-1,38]],lk:{BERT:[-1.2,1.8,7]},g:.7,d:.2,fx:[['tick',.1],['tick',1.1],['tick',2.1]]});
B(2.4,{c:'mcu:BERT',lk:{BERT:[-1.3,1.5,7]},f:{BERT:'neutral'},fx:[['tick',.1],['tick',1.1],['tick',2.1]]});
L('BERT',"At LAST.",{c:'cu:BERT',lk:{BERT:[-1.3,1.5,7]},f:{BERT:'worry'},g:.2,d:.7,fx:[['tick',.1],['tick',1.1]]});
scene('hall',{BERT:at(.5,-1.1,.5,{mood:'joy'}),GWEN:at(2.2,-4.6,0,{mood:'neutral'})},{ht:2,door:[0,1],sn:0,hole:1,roof:0});
L('BERT',"Come IN! Come in! Wipe your...",{mu:'less13',c:[[-.6,2.8,8.0,.9,2.1,-2,38],[-.5,2.8,7.6,.9,2.1,-2,38]],to:'GWEN',holdtray:1,a:{BERT:'cheer'},g:.7,d:.05,fx:[['knock',0],['door',.45]]});
L('GWEN',"Is the snow in?",{door:1,c:[[1.7,2.6,1.2,2.2,2.05,-4,38],[1.7,2.6,.9,2.2,2.05,-4,38]],hide:['BERT'],lk:{GWEN:[1.0,1.6,1]},holdtray:1,g:.15,d:.1});
L('BERT',"No. It's only me.",{door:1,c:'cu:BERT',to:'GWEN',lk:{BERT:[1.2,2.0,3]},holdtray:1,f:{BERT:'neutral'},g:.3,d:.2});
L('GWEN',"Oh.",{door:1,c:[[1.7,2.6,1.0,2.2,2.05,-4,38],[1.7,2.6,.8,2.2,2.05,-4,38]],hide:['BERT'],lk:{GWEN:[1.0,1.6,1]},holdtray:1,a:{GWEN:'slownod'},g:.3,d:.6});
L('BERT',"You could look at the WALLPAPER.",{door:1,c:'mcu:BERT',lk:{BERT:[1.2,2.0,3]},holdtray:1,f:{BERT:'worry'},a:{BERT:'pointL'},g:.1,d:.1});
L('GWEN',"No, thank you.",{door:1,c:[[1.7,2.6,1.0,2.2,2.05,-4,38],[1.7,2.6,.8,2.2,2.05,-4,38]],hide:['BERT'],lk:{GWEN:[1.0,1.6,1]},holdtray:1,g:.25,d:.2});
B(1.7,{door:[1,0],p:{GWEN:null},c:[[-.6,2.8,8.0,.5,2.0,-2,38],[-.6,2.9,8.8,.4,2.0,-2,38]],lk:{BERT:[2.0,1.4,-2]},f:{BERT:'sad'},a:{BERT:'slump'},fx:[['door',.5]]});
scene('kit',{BERT:at(-1.6,1.0,.1,{mood:'worry'}),GUSTA:at(-.1,-.85,0,{y:1.58,sz:.125,mood:'sad'})},{ht:1,sn:0,globe:1,in13:1});
B(2.1,{melt:[0,1],c:[[-1.0,2.1,2.2,-1.25,1.25,-1.1,34],[-1.0,2.0,1.8,-1.25,1.2,-1.1,34]],hide:['BERT','GUSTA'],fx:[['hiss',.1],['plop',1.5]]});
L('WX',"It's forty-six degrees. I am in the FRIDGE. Goodnight.",{off:1,ht:[1,2.4],c:[[1.0,2.7,2.6,1.5,2.35,-2.8,36],[1.1,2.6,1.9,1.5,2.35,-2.8,36]],hide:['BERT','GUSTA'],radm:1,g:.3,d:.3,fx:[['static',0],['powerdown',3.2]]});

// ===== 9. FIFTY
scene('gard',{BERT:at(-6.9,1.6,1.1,{mood:'tired'})},{ht:3,pond:.25,roof:0});
B(2.2,{mu:'desert13',c:[[-5.0,4.2,12.0,-4.4,1.6,-1,40],[-4.8,3.4,9.6,-4.4,1.2,-.5,40]],m:{BERT:{x:-5.3,z:1.5,lin:1,ry:.3}},lk:{BERT:[-4.6,.3,0]},fx:[['slowsteps',0]]});
L('BERT',"It used to come up to HERE.",{pond:.25,p:{BERT:at(-4.6,.35,.1,{mode:'sit',y:-.1,mood:'sad'})},c:[[-4.5,2.3,6.0,-4.6,.8,0,36],[-4.5,2.2,5.6,-4.6,.8,0,36]],lk:{BERT:[-4.2,1.4,6]},a:{BERT:'here13'},g:.3,d:.3,fx:[['drip',.1]]});
B(1.9,{pond:[.25,0],c:[[-4.5,2.0,5.0,-4.6,.6,0,36],[-4.5,1.9,4.6,-4.6,.5,0,36]],lk:{BERT:[-4.3,.1,1.5]},f:{BERT:'shock'},fx:[['hiss',.1],['gurgle',.3],['plop',1.3]]});
scene('front',{VELVET:at(3.1,2.5,-.3,{mood:'tired',act0:'rug13'}),GWEN:at(-2.2,2.1,.2,{mood:'tired',act0:'melt13'})},{ht:3,roof:0,crowd:'sleep8',bend:1});
L('VELVET',"I have become a RUG.",{c:[[2.9,2.4,8.2,3.0,.8,2,36],[2.9,2.3,7.7,3.0,.8,2,36]],lk:{VELVET:null},g:.4,d:.15});
L('GWEN',"I'm done on this side. Would somebody turn me over?",{c:'mcu:GWEN',lk:{GWEN:[-1.6,2.3,8]},f:{GWEN:'tired'},g:.15,d:.3});

const NB=(o={})=>at(.95,1.7,.35,{mood:'tired',...o}),NM=(o={})=>at(3.1,1.2,-.35,{mood:'calm',...o}),NH=(o={})=>at(6.9,-1.9,-.35,{mode:'sit',y:1.05,mood:'calm',act0:'loll13',...o});
scene('gard',{BERT:NB(),MOSS:NM({act0:'mug13'})},{ht:3,pond:0,roof:0});
L('BERT',"Moss. Have you got a cup of WATER?",{c:[[1.9,2.9,8.4,2.0,1.9,0,37],[1.9,2.8,8.0,2.0,1.9,0,37]],to:'MOSS',f:{BERT:'tired'},g:.3});
B(1.7,{c:[[1.9,2.7,7.2,2.0,1.8,1,36],[1.9,2.6,6.6,2.0,1.8,1,36]],a:{MOSS:'give13'},lk:{MOSS:'BERT'},cup:1,fx:[['hiss',.5]]});
L('MOSS',"It was full.",{c:'mcu:MOSS',to:'BERT',g:.3,d:.3});
L('BERT',"Why is it HOTTER on your side?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'suspicious'},g:.2});
L('MOSS',"He's out the back.",{c:'cu:MOSS',to:'BERT',g:.25,d:.1});
L('BERT',"WHO is?",{mu:'stop',c:'cu:BERT',to:'MOSS',f:{BERT:'shock'},g:.25,d:.1});
L('MOSS',"I did say.",{c:'cu:MOSS',lk:{MOSS:[5.5,2.6,-1]},g:.3,d:.2});
B(2.5,{mu:'hugh13',p:{HUGH:NH()},c:[[2.6,2.9,7.6,4.4,2.5,-1,40],[4.8,3.1,6.0,6.6,2.7,-2,38]],lk:{BERT:'HUGH',MOSS:'HUGH',HUGH:[5,2.6,6]},f:{BERT:'shock'},g:0});
L('HUGH',"Hey there.",{c:'mcu:HUGH',lk:{HUGH:[5.8,2.8,5]},g:.1,d:.35});
L('BERT',"Who is THAT?",{c:'mcu:BERT',to:'HUGH',f:{BERT:'shock'},g:.1});
L('HUGH',"Hugh. Hugh Midity.",{c:'mcu:HUGH',to:'BERT',f:{HUGH:'smug'},g:.3,d:.35});
L('BERT',"You're a HEATWAVE!",{c:'cu:BERT',to:'HUGH',f:{BERT:'angry'},g:.15});
L('HUGH',"I'm only here for the week, man.",{c:'mcu:HUGH',to:'BERT',a:{HUGH:'loll13'},g:.2});
L('BERT',"How long has he BEEN here?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'suspicious'},g:.1});
L('MOSS',"Seven weeks.",{c:'cu:MOSS',to:'BERT',g:.25,d:.25});
L('HUGH',"Time just kind of melts.",{c:'cu:HUGH',lk:{HUGH:[6.2,3.6,5]},g:.2,d:.25});
L('BERT',"Why didn't you TELL me?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'shock'},g:.1});
L('MOSS',"I did. Twice.",{c:'cu:MOSS',to:'BERT',g:.3,d:.3});
L('BERT',"Then GO! Shoo! Everybody's COOKING!",{c:[[3.8,2.9,8.6,4.0,2.1,-1,40],[3.8,2.9,8.2,4.0,2.1,-1,40]],to:'HUGH',a:{BERT:'stampf13'},f:{BERT:'angry'},lk:{MOSS:'BERT'},g:.05});
L('HUGH',"I can't, little dude. Weather doesn't GO anywhere. It gets PUSHED.",{mu:'stop',c:'mcu:HUGH',to:'BERT',f:{HUGH:'sad'},g:.35,d:.15});
L('BERT',"Pushed by WHAT?",{c:'cu:BERT',to:'HUGH',f:{BERT:'neutral'},g:.15,d:.1});
L('HUGH',"Something cold. Something really, really BIG.",{mu:'hush13',c:'cu:HUGH',to:'BERT',f:{HUGH:'neutral'},g:.25,d:.3});
B(1.5,{c:'cu:BERT',lk:{BERT:[.4,1.4,6]},f:{BERT:'scared'}});
L('MOSS',"He's got one.",{c:'mcu:MOSS',to:'HUGH',g:.1,d:.1});
L('BERT',"I've got a SMALL one!",{c:'cu:BERT',to:'MOSS',f:{BERT:'scared'},g:.05});
L('MOSS',"She lives in a jar.",{c:'cu:MOSS',to:'HUGH',g:.3,d:.15});
L('HUGH',"You put a STORM. In a JAR?",{c:'cu:HUGH',shd:1,to:'BERT',f:{HUGH:'shock'},g:.3,d:.25});
L('BERT',"She FITS! She's very HAPPY in there! She SAID!",{c:'mcu:BERT',to:'HUGH',f:{BERT:'worry'},a:{BERT:'fret'},g:.1});
L('MOSS',"Why's she indoors?",{mu:'stop',c:'cu:MOSS',to:'BERT',g:.45,d:.35});
L('BERT',"Because it's a ROOM, Moss! It was a room to LET! She wanted a...",{c:'mcu:BERT',to:'MOSS',f:{BERT:'angry'},g:.15,d:.5});
B(2.3,{mu:'hush13',c:[[1.3,1.9,5.0,1.0,1.9,1.5,38],[1.6,1.1,4.4,1.0,2.6,0,46]],lk:{BERT:[-1,12,-6]},f:{BERT:'neutral'},hide:['MOSS','HUGH']});
L('BERT',"Oh. She's WEATHER.",{c:'cu:BERT',lk:{BERT:[.2,5.5,3]},f:{BERT:'sad'},g:.1,d:.2});
L('MOSS',"Yes.",{c:'cu:MOSS',to:'BERT',f:{MOSS:'soft'},g:.35,d:.5});

// ===== 10. IN THE JAR
scene('globe',{GUSTA:at(1.7,.6,-.15,{mood:'worry',mode:'sit',y:.25}),BERT:at(-4.4,-17,.1,{y:-6.6,sz:10,mood:'worry'})},{ht:3});
B(2.4,{mu:'tiny13',hide:['BERT'],c:[[-1.2,2.8,10.2,.0,1.9,0,40],[-.2,2.6,9.0,.5,2.0,0,40]],lk:{GUSTA:[1.6,.8,5]},fx:[['tinyjingle',.3]]});
L('BERT',"GUSTA!",{c:[[.9,2.3,9.0,-.4,3.5,-2,46],[.9,2.3,8.6,-.4,3.5,-2,46]],lk:{GUSTA:[-2.5,5,-6],BERT:[.5,2,3]},f:{GUSTA:'shock'},sh:.03,g:.25,fx:[['thud',0]]});
L('GUSTAT',"Quiet! I'm being LESS!",{c:'mcu:GUSTA',lk:{GUSTA:[.2,2.6,7]},f:{GUSTA:'worry'},g:.15});
L('BERT',"You've got to come OUT. It's fifty DEGREES.",{c:[[.9,2.3,8.6,-.4,3.5,-2,46],[.9,2.3,8.2,-.4,3.5,-2,46]],lk:{GUSTA:[-2.5,5,-6],BERT:[.5,2,3]},f:{BERT:'scared'},g:.1});
L('GUSTAT',"I'm fine in here. I've only bumped the chimney ONCE.",{c:'mcu:GUSTA',lk:{GUSTA:[.2,2.4,7]},f:{GUSTA:'soft'},g:.2,d:.15});
L('BERT',"We NEED you, Gusta.",{c:[[.5,2.6,7.6,-1.7,4.3,-5,44],[.5,2.6,7.0,-1.7,4.3,-5,44]],hide:['GUSTA'],lk:{BERT:[.5,2,3]},f:{BERT:'sad'},g:.15});
L('GUSTAT',"I might break something.",{c:'cu:GUSTA',lk:{GUSTA:[.6,1.5,6]},f:{GUSTA:'sad'},g:.3,d:.2});
L('GUSTAT',"I'm too much.",{c:'cu:GUSTA',lk:{GUSTA:[.4,1.2,6]},f:{GUSTA:'sad'},g:.3,d:.35});
L('BERT',"Who SAID that?",{c:[[.5,2.6,7.0,-1.7,4.3,-5,44],[.5,2.6,6.6,-1.7,4.3,-5,44]],hide:['GUSTA'],lk:{BERT:[.5,2,3]},f:{BERT:'angry'},g:.1,d:.1});
L('GUSTAT',"You did. It's on the fridge.",{mu:'stop',c:'mcu:GUSTA',lk:{GUSTA:[.1,2.5,7]},f:{GUSTA:'neutral'},g:.35,d:.5});
scene('kit',{BERT:at(-2.3,.9,-.35,{mood:'sad'}),GUSTA:at(-.1,-.85,0,{y:1.58,sz:.125,mood:'sad'})},{ht:3,sn:0,globe:1,in13:1,fnote:1});
B(2.4,{c:[[-.9,2.4,6.6,-3.2,2.1,-2,38],[-1.3,2.3,5.6,-3.5,2.1,-2,38]],lk:{BERT:[-4.0,2.2,-1.6]},hide:['GUSTA'],fx:[['tick',.2],['tick',1.2]]});
B(1.6,{p:{BERT:at(-2.3,.9,.0,{mood:'firm'})},fnote:1,tong:1,c:[[-1.6,2.1,6.0,-2.9,1.9,-1,38],[-1.6,2.1,5.8,-2.9,1.9,-1,38]],lk:{BERT:[-4.0,2.2,-1.6]},hide:['GUSTA'],f:{BERT:'angry'},fx:[['inhale6',0],['slurp10',.55],['paper',.75]]});
B(1.8,{fnote:0,c:'cu:BERT',z:1.1,lk:{BERT:[-2.0,1.4,7]},a:{BERT:'chew13'},f:{BERT:'firm'},fx:[['crunch',.2],['crunch',.7],['gulp',1.3]]});
L('BERT',"No, it isn't.",{fnote:0,c:'cu:BERT',lk:{BERT:[-.9,1.7,2.5]},f:{BERT:'firm'},g:.2,d:.5});
L('GUSTAT',"Did you EAT that?",{fnote:0,c:[[-.1,2.12,1.3,-.1,1.95,-.9,32],[-.1,2.1,1.1,-.1,1.95,-.9,32]],hide:['BERT'],lk:{GUSTA:[-.5,1.9,3]},f:{GUSTA:'shock'},g:.2});
L('BERT',"Every WORD.",{mu:'warm13',fnote:0,p:{BERT:at(-1.35,.1,.5,{y:.45,mood:'soft'})},c:'mcu:BERT',lk:{BERT:[-.1,1.7,-.2]},g:.25,d:.3});
L('BERT',"I asked for somebody small. And quiet. And I GOT it.",{fnote:0,c:[[-.6,2.5,4.8,-.75,1.75,-.5,36],[-.6,2.4,4.4,-.75,1.75,-.5,36]],to:'GUSTA',lk:{BERT:[-.1,1.7,-.6],GUSTA:[-1,2.2,0]},f:{BERT:'sad'},g:.2,d:.25});
L('BERT',"It's HORRIBLE.",{fnote:0,c:'cu:BERT',lk:{BERT:[-.2,1.7,0]},f:{BERT:'sad'},g:.3,d:.35});
L('BERT',"I don't want less. I want the LOT.",{fnote:0,c:'cu:BERT',lk:{BERT:[-.2,1.7,0]},f:{BERT:'firm'},g:.25,d:.2});
L('GUSTAT',"ALL of me?",{fnote:0,c:[[-.1,2.12,1.1,-.1,1.95,-.9,32],[-.1,2.1,.85,-.1,1.95,-.9,32]],hide:['BERT'],lk:{GUSTA:[-.5,1.9,3]},f:{GUSTA:'neutral'},g:.35,d:.25});
L('BERT',"Is there a lot?",{fnote:0,c:'cu:BERT',lk:{BERT:[-.2,1.7,0]},f:{BERT:'worry'},g:.25,d:.15});
L('GUSTAT',"You'd better open a WINDOW.",{fnote:0,mu:'swell13',c:[[-.1,2.12,1.0,-.1,1.95,-.9,32],[-.1,2.1,.55,-.1,1.99,-.9,32]],hide:['BERT'],lk:{GUSTA:[-.3,1.9,3]},f:{GUSTA:'joy'},g:.35,d:.4});

// ===== 11. THE LOT
scene('gard',{BERT:at(-1.9,2.2,0,{mood:'scared'}),MOSS:at(1.9,1.6,-.15,{mood:'calm'}),HUGH:NH()},{ht:3,pond:0,roof:0,held:1});
L('BERT',"All right. Everybody hold on to your HATS.",{mu:'hush13',c:[[0,3.1,10.6,.1,2.0,0,40],[-.4,2.8,8.8,-.4,1.9,0,39]],lk:{BERT:[-1.4,2.0,7],HUGH:'BERT'},a:{BERT:'holdg13'},g:.4,d:.1});
B(1.5,{c:'mcu:MOSS',lk:{MOSS:[1.9,4.2,2]},a:{MOSS:'holdhat13'},f:{MOSS:'calm'}});
B(2.3,{mu:'stop',held:2,c:[[-1.8,2.3,6.0,-1.9,1.7,2,36],[-1.8,2.2,5.2,-1.9,1.7,2,36]],lk:{BERT:[-1.8,2.9,3.4]},a:{BERT:'holdg13'},f:{BERT:'neutral'},hide:['MOSS','HUGH'],one13:1,fx:[['pop',.2],['tink',1.8]]});
L('BERT',"Is that IT?",{held:0,frost:0,c:'cu:BERT',lk:{BERT:[-1.5,1.9,6]},f:{BERT:'worry'},g:.25,d:.3});
B(3.6,{mu:'lot13',held:0,storm:[0,.75],grow:[.2,5.2],p:{GUSTA:at(-7,-19,.1,{y:-4,sz:5.2,mood:'joy'})},a:{GUSTA:'cheer',BERT:'blown13'},c:[[-1.0,2.2,13.0,-1.0,3.2,-3,44],[-.5,2.4,21,-1.5,8.2,-8,50]],lk:{GUSTA:[0,8,10],BERT:[-5,12,-12],MOSS:[-5,12,-12],HUGH:[-5,12,-12]},f:{BERT:'shock',HUGH:'shock'},sh:.03,fx:[['rumble',0],['boom',.5],['slowwhoosh',.6],['wind',.8]]});
L('GUSTAB',"Oh! Oh, I'd forgotten my ARMS!",{storm:.75,sno:120,c:'mcu:GUSTA',lk:{GUSTA:[-3,13,12]},a:{GUSTA:'arms13'},f:{GUSTA:'joy'},g:.1,d:.15});
L('BERT',"LOOK at her.",{storm:.75,c:'mcu:BERT',lk:{BERT:[-4,8,0]},f:{BERT:'joy'},g:.15,d:.1});
L('MOSS',"Nice room.",{storm:.75,c:'cu:MOSS',lk:{MOSS:[-1,7,0]},f:{MOSS:'soft'},g:.25,d:.3});
L('GUSTAB',"WHO left all this HEAT here?",{storm:.75,c:'mcu:GUSTA',lk:{GUSTA:[5,8,2]},a:{GUSTA:'hips'},f:{GUSTA:'firm'},g:.2});
const SH=(o={})=>at(8.5,-19,-.15,{y:-5,sz:5.2,mood:'calm',...o}),SG=(o={})=>at(-7.5,-19,.15,{y:-4,sz:5.2,mood:'firm',...o});
L('HUGHB',"Whoa. Hey. It's fine. Just relax.",{storm:.75,p:{HUGH:SH(),GUSTA:SG()},c:[[0,4,21.5,.3,9.0,-8,45],[0,4,20.5,.3,9.2,-8,45]],to:'GUSTA',lk:{GUSTA:'HUGH',BERT:[2,10,-8],MOSS:[2,10,-8]},a:{HUGH:'calmdown13'},f:{HUGH:'smug'},g:.4,d:.2,fx:[['slowwhoosh',0]]});
L('GUSTAB',"RELAX?",{mu:'stop',storm:.75,c:'cu:GUSTA',to:'HUGH',f:{GUSTA:'shock'},g:.3,d:.25});
L('BERT',"Oh, he shouldn't have said that.",{storm:.75,c:[[0,2.4,7.6,0,1.9,1.5,38],[0,2.4,7.2,0,1.9,1.5,38]],to:'MOSS',lk:{MOSS:[2,8,-3]},f:{BERT:'scared'},g:.15});
L('GUSTAB',"I have been in a JAR! I have been LESS! I haven't relaxed since JULY!",{mu:'row13',storm:[.75,1],c:'mcu:GUSTA',to:'HUGH',a:{GUSTA:'rage13'},f:{GUSTA:'angry'},g:.1,d:.1,sh:.01,fx:[['thunder13',1.2],['wind',0]]});
L('HUGHB',"Okay, but you're being a bit MUCH.",{mu:'stop',storm:1,c:'mcu:HUGH',to:'GUSTA',f:{HUGH:'worry'},g:.25,d:.4});
B(1.5,{storm:1,c:[[0,2.6,8.6,0,2.0,1,39],[0,2.6,8.2,0,2.0,1,39]],lk:{BERT:[-3,10,-8],MOSS:'BERT'},f:{BERT:'angry'}});
L('BERT',"She is EXACTLY as much as she IS!",{storm:1,p:{BERT:at(-.5,2.6,.05,{y:1.0,mood:'angry'})},crate:1,c:[[-.2,1.7,6.2,-.3,2.5,2,40],[-.2,1.6,5.7,-.3,2.6,2,40]],hide:['MOSS'],lk:{BERT:[1.3,3.9,8]},a:{BERT:'rage13'},f:{BERT:'angry'},g:.1,d:.15});
L('BERT',"And I LIKE it!",{storm:1,crate:1,c:'cu:BERT',lk:{BERT:[.6,4.4,8]},f:{BERT:'firm'},g:.15,d:.35});
L('GUSTAB',"Do you?",{storm:1,mu:'hush13',c:'cu:GUSTA',lk:{GUSTA:[-3,4,10]},f:{GUSTA:'soft'},g:.35,d:.3});
L('BERT',"GET him, Gusta!",{storm:1,crate:1,c:'mcu:BERT',lk:{BERT:[-1,6,6]},f:{BERT:'joy'},a:{BERT:'cheer'},g:.1,d:.05});
L('GUSTAB',"Then MOVE! Move all this HEAT!",{mu:'push13',storm:1,m:{GUSTA:{x:-1.6,z:-19,w:.15,d:1.25,keep:1,slide:1},HUGH:{x:11.5,z:-19,w:.35,d:1.5,keep:1,slide:1}},c:[[0,4,21,1.5,9.2,-8,43],[.6,4,20,2.6,9.4,-8,43]],to:'HUGH',lk:{HUGH:'GUSTA'},a:{GUSTA:'push13',HUGH:'pushed13'},f:{GUSTA:'angry',HUGH:'shock'},sh:.04,g:.1,d:.1,fx:[['thunder13',0],['boom',.9]]});
L('HUGHB',"Okay! Okay! I'm UP! I'm MOVING!",{storm:1,c:'mcu:HUGH',lk:{HUGH:[3,11,4]},a:{HUGH:'panic'},f:{HUGH:'shock'},sh:.02,g:.05,fx:[['wind',0]]});
B(1.9,{storm:1,swirl:1,p:{GUSTA:SG({x:-3.6}),HUGH:SH({x:6.4})},c:[[0,5,21.5,.8,9.8,-8,42],[0,5,20,.8,10.2,-8,42]],lk:{HUGH:'GUSTA',GUSTA:'HUGH'},a:{GUSTA:'push13',HUGH:'pushed13'},f:{GUSTA:'angry',HUGH:'shock'},sh:.03,fx:[['thunder13',.1],['slowwhoosh',.3]]});
B(2.0,{mu:'stop',storm:1,crate:1,drop13:1,c:'cu:BERT',z:1.15,lk:{BERT:[-.4,4.6,4]},f:{BERT:'neutral'},fx:[['drip',1.2]]});
L('BERT',"Hot. And COLD.",{storm:1,crate:1,c:'cu:BERT',lk:{BERT:[-.3,2.6,7]},f:{BERT:'shock'},g:.25,d:.5});

// ===== 12. IT ALWAYS MAKES RAIN
scene('front',{VELVET:at(2.9,2.3,-.2,{mood:'shock'}),GWEN:at(-2.6,2.1,.2,{mood:'shock'})},{ht:1,storm:.7,rn:1,roof:0,crowd:'cheer'});
B(3.2,{mu:'bigrain13',c:[[0,3.4,14.5,0,3.4,-3,44],[0,4.4,17.5,0,4.0,-3,44]],a:{VELVET:'gasp',GWEN:'cheer'},fx:[['thunder13',0],['rain',.2],['cheer',.5]]});
L('VELVET',"I'm WET! I am soaking WET! Oh, carry ON!",{c:'mcu:VELVET',lk:{VELVET:[2.4,3.4,8]},a:{VELVET:'cheer'},f:{VELVET:'joy'},g:.1,fx:[['rain',0]]});
L('GWEN',"It's raining on a GOOSE.",{c:'mcu:GWEN',lk:{GWEN:[-2.0,2.6,8]},f:{GWEN:'joy'},g:.1,d:.2,fx:[['rain',0]]});
scene('gard',{BERT:at(-4.4,1.9,.1,{mood:'joy'}),MOSS:at(1.9,1.6,-.1,{mood:'calm',act0:'mugout13'})},{ht:1,storm:.6,rn:1,pond:[.2,1],roof:0});
B(3.0,{c:[[-3.9,4.0,12.5,-3.6,2.2,0,42],[-3.9,3.4,10.4,-3.9,1.8,0,42]],hide:['MOSS'],a:{BERT:'dance13'},fx:[['rain',0],['splash',1.6]]});
L('BERT',"It's raining EVERYWHERE! It's raining on EVERYTHING!",{pond:1,c:'mcu:BERT',lk:{BERT:[-4.2,3.2,7]},a:{BERT:'panic'},f:{BERT:'joy'},g:.05,fx:[['rain',0]]});
B(1.7,{pond:1,c:[[-4.3,3.0,9.6,-4.5,1.4,0,40],[-4.3,3.0,9.2,-4.5,1.2,0,40]],jmp:1,m:{BERT:{x:-4.6,z:.2,y:-.9,d:.85,slide:1,keep:1}},a:{BERT:'cheer'},fx:[['bigsplash9',.75],['rain',0]]});
L('MOSS',"It's full now.",{pond:1,c:'mcu:MOSS',lk:{MOSS:[2.0,1.6,5]},f:{MOSS:'soft'},cupf:1,g:.5,d:.5,fx:[['rain',0],['drip',.2]]});

// ===== 13. TWENTY-ONE DEGREES
scene('gard',{GUSTA:SG({x:-7.4,mood:'firm'}),HUGH:SH({x:7.4}),BERT:at(-2.2,2.0,.2,{mode:'sit',y:.35,mood:'happy'}),MOSS:at(1.9,1.8,-.15,{mode:'sit',y:.3,mood:'calm'})},{ht:0,storm:0,pond:1,roof:0,chairs:1,grn:1,crowd:'picnic8',sno:24});
L('WX',"And now the weather. Twenty-one degrees. Light breeze.",{off:1,mu:'nice13',c:[[0,5.2,24,0,7.4,-6,48],[0,4.6,21,0,7.0,-6,48]],lk:{GUSTA:'HUGH',HUGH:'GUSTA',BERT:[-1,2,8],MOSS:[1.5,2,8]},a:{GUSTA:'hips'},g:.9,d:.2,fx:[['birds',.2]]});
L('WX',"Oh, well DONE, everybody.",{off:1,c:[[0,2.9,9.4,-.1,1.9,1,38],[0,2.8,9.0,-.1,1.9,1,38]],lk:{BERT:[-1.6,2,8],MOSS:[1.7,2.2,8]},g:.2,d:.3});
L('GUSTAB',"You're on my SIDE.",{c:'mcu:GUSTA',to:'HUGH',a:{GUSTA:'pointR'},f:{GUSTA:'angry'},g:.1});
L('HUGHB',"There's no SIDES, man. It's SKY.",{c:'mcu:HUGH',to:'GUSTA',f:{HUGH:'tired'},g:.15});
L('GUSTAB',"There is a FENCE!",{c:'cu:GUSTA',to:'HUGH',f:{GUSTA:'angry'},g:.05,d:.1});
L('BERT',"Have they been like this all DAY?",{c:'mcu:BERT',to:'MOSS',f:{BERT:'neutral'},g:.2});
L('MOSS',"Since lunch.",{c:'mcu:MOSS',to:'BERT',g:.3,d:.15});
L('BERT',"It's lovely, isn't it? So long as they never AGREE on anything.",{c:[[0,2.8,8.6,-.1,1.8,1,38],[0,2.7,8.2,-.1,1.8,1,38]],to:'MOSS',f:{BERT:'happy'},g:.2,d:.25});
L('HUGHB',"I like your hair, though.",{mu:'stop',c:'mcu:HUGH',to:'GUSTA',f:{HUGH:'soft'},g:.3,d:.25});
L('GUSTAB',"Oh. THANK you.",{c:'mcu:GUSTA',to:'HUGH',f:{GUSTA:'soft'},a:{GUSTA:'aww13'},g:.3,d:.2});
B(1.7,{ht:[0,2.6],c:[[0,2.9,9.0,-.1,2.0,1,38],[0,2.8,8.6,-.1,2.0,1,38]],lk:{BERT:[-1.5,8,2],MOSS:[1.6,8,2]},f:{BERT:'scared'},crowd:'gasp',fx:[['hiss',0],['creak',.6],['gasp',.9]]});
L('BERT',"GUSTA! He put his FEET on your CLOUD!",{ht:2.6,p:{BERT:at(-2.2,2.3,.1,{mood:'scared'})},c:'mcu:BERT',lk:{BERT:[-3,7,5]},a:{BERT:'shout13'},f:{BERT:'scared'},g:.02,d:.1});
L('GUSTAB',"He did WHAT?",{ht:[2.6,0],mu:'nice13',c:'cu:GUSTA',to:'HUGH',f:{GUSTA:'angry'},g:.1,d:.2,fx:[['whoosh',.3],['birds',.5]]});
L('MOSS',"Nice day.",{ht:0,p:{BERT:at(-2.2,2.0,.2,{mode:'sit',y:.35,mood:'proud'})},c:[[0,2.9,9.0,-.1,1.9,1,38],[0,2.8,8.6,-.1,1.9,1,38]],lk:{MOSS:[1.7,2.4,8],BERT:[-1.9,2,8]},g:.5,d:.6});

// ===== 13b. A ROOM THAT FITS
scene('spare',{BERT:at(-2.0,1.3,.35,{mood:'neutral'}),GUSTA:at(1.3,.5,-.2,{mood:'neutral'})},{ht:0,sn:.35,tod:'night',roof:0,scarf:1,sno:0});
L('GUSTA',"It hasn't got a CEILING.",{mu:'warm13',c:[[0,2.6,10.6,0,3.4,-1,44],[0,2.9,10.0,0,2.9,-1,42]],lk:{GUSTA:[0,8,-2],BERT:'GUSTA'},g:.6});
L('BERT',"No. I thought I'd leave it like that.",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'soft'},g:.25});
L('GUSTA',"Won't you be COLD?",{c:'mcu:GUSTA',to:'BERT',f:{GUSTA:'worry'},g:.1});
L('BERT',"I've bought four hot-water bottles. I'm wearing them.",{c:'mcu:BERT',to:'GUSTA',f:{BERT:'proud'},g:.15,d:.2});
L('BERT',"It's your room. It ought to FIT.",{c:'cu:BERT',to:'GUSTA',f:{BERT:'soft'},g:.25,d:.3});
L('GUSTA',"Can I do ONE flake?",{c:'cu:GUSTA',to:'BERT',f:{GUSTA:'soft'},sno:0,g:.3,d:.1});
L('BERT',"One.",{c:'cu:BERT',to:'GUSTA',f:{BERT:'firm'},g:.25,d:.2});
B(2.6,{sno:160,wide13:1,c:[[0,2.9,9.6,0,2.7,-1,42],[0,3.4,12.4,0,3.6,-1,46]],lk:{GUSTA:[0,7,2],BERT:[-1,6,2]},a:{GUSTA:'arms13'},f:{GUSTA:'joy',BERT:'happy'},fx:[['tinyjingle',.1],['bong12',.8]]});

// ===== 14. THE SHED
const e1=['B','SNOW WHEREVER|YOU LIKE. (Not the|butter.)|Bert'],e2=['G','What about a|LITTLE butter?|Gusta x'],e3=['B','A LITTLE|butter.'];
scene('kit',{},{ht:0,sn:0});
N('BERT',"Snow wherever you like. Not the butter.",[e1],{mu:'notes13',g:.5});
N('GUSTA',"What about a LITTLE butter?",[e1,e2]);
N('BERT',"A LITTLE butter.",[e1,e2,e3],{g:.55,d:.6});
scene('hall',{BERT:HB({mood:'happy'}),MOSS:at(-3.9,.9,.45,{mood:'calm',act0:'mug13'})},{ht:0,door:0,sn:0,hole:1,roof:0});
B(1.3,{mu:'stop',c:[[-.4,3.0,9.8,-.5,2.0,-1,39],[-.4,2.9,9.4,-.5,2.0,-1,39]],lk:{BERT:[2.1,2,-3],MOSS:[2.1,2,-3]},fx:[['knock',.35]]});
B(2.2,{mu:'fog13',door:[0,1],fog:[0,1],p:{BERT:at(.4,-.9,.5,{mood:'neutral'})},c:[[-.7,2.8,8.6,.6,2.1,-1.5,40],[-.6,2.8,8.2,.7,2.1,-1.5,40]],lk:{BERT:[2.2,2,-3],MOSS:[2.2,2,-3]},fx:[['door',0],['windlow',.3]]});
L('FOG',"Hello? Is there anybody there? I can't see a THING.",{off:1,fog:1,door:1,c:[[1.7,2.5,4.2,2.0,2.1,-3,38],[1.7,2.4,3.6,2.0,2.1,-3,38]],hide:['BERT','MOSS'],g:.3,d:.2});
L('BERT',"Who SAID that?",{fog:1,door:1,c:'cu:BERT',lk:{BERT:[1.0,2.0,4]},f:{BERT:'suspicious'},g:.15,d:.15});
L('FOG',"I've come about the SHED.",{off:1,fog:1,door:1,c:[[1.8,2.4,3.2,2.0,2.1,-3,36],[1.8,2.4,2.9,2.0,2.1,-3,36]],hide:['BERT','MOSS'],g:.25,d:.35});
L('MOSS',"Mind the step!",{fog:1,door:1,c:'cu:MOSS',lk:{MOSS:[-2.6,2.3,6]},g:.45,d:.9,fx:[['clatter6',1.2]]});
B(10,{end:1,mu:'end13',c:[0,3,10,0,2,0,36]});
