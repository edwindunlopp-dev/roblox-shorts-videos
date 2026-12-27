// EPISODE 2 - "The Door at the Bottom of the Pool". A ghost story told by Mr. Velvet, in one night, that turns out to be about waiting.
// NARR = Velvet's voice-over. PELLB = Pell's voice arriving inside a bubble (pop:[x,z] shows it). mb:1 = the last bubble is sitting on Moss's towel.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const up=(x,o={},z=-5.9,ry=0)=>({x,z,ry,y:.5,...o});// standing on the deck behind the pool, facing us and the water

// ===== 1. TWO IN THE MORNING
scene('hall',{},{clock:2});
L('NARR',"There is a door at the bottom of our swimming pool.",{mu:'mystery',fadeIn:1.2,g:1.6,d:.4,c:[[0,7.5,17,0,2.4,-3,38],[0,5,12.5,0,1.6,-1.6,36]],fx:[['drip',.6],['drip',2.4]]});
L('NARR',"Nobody remembers building it. Nobody has ever used it.",{set:'deep',c:[[2.6,3.6,9.4,-1.2,2,-1,38],[.1,2.5,4.6,-2,2.1,-1.4,34]],g:.2,d:.3,fx:[['deep',0],['bubble',1.6]]});
L('NARR',"And on Tuesday, at two in the morning...",{set:'hall',c:[[4.5,6.3,-3.4,4.5,6.35,-9,27],[4.5,6.3,-4.4,4.5,6.35,-9,27]],d:.3,fx:[['tick',0],['tick',1],['tick',2]]});
B(2.4,{mu:'stop',knk:1,lin:1,c:[[.4,3.2,3.6,0,.8,-.8,34],[.3,2.8,2.6,0,.8,-.8,34]],fx:[['knock',.4]]});
L('NARR',"...somebody knocked.",{knk:2,c:[[.3,2.8,2.6,0,.8,-.8,34],[.2,2.4,1.9,0,.8,-.8,34]],g:.1,d:.7});
B(3.6,{title:1,mu:'door',c:[[0,5,12.5,0,1.6,-1.6,36],[0,5.6,14,0,1.8,-1.6,36]],fx:[['thud',.1]]});

L('NARR',"My name is Mister Velvet. I used to own a hundred floors. Now I mop this one.",{mu:'sneak2',p:{VELVET:at(-3.4,5.6,.45,{mood:'tired',act0:'mop'}),MOSS:at(1.7,.3,-.1,{mode:'soak',y:-.35,mood:'soft'})},mop:1,c:[[-6.4,2.8,12.4,-3,2,4.6,32],[-5,2.8,11.6,-2.8,2,4.6,32]],lk:{VELVET:[-2.6,0,8],MOSS:[0,2,9]},d:.3});
L('NARR',"I work nights. It is part of my apology.",{mop:1,c:'ms:VELVET',f:{VELVET:'tired'},lk:{VELVET:[-2.6,.4,8]}});
B(1.7,{mop:1,c:[-3.0,2.9,10.4,-3.3,2.3,5.6,32],a:{VELVET:'gasp'},f:{VELVET:'shock'},lk:{VELVET:[-3,0,7]},dripon:1,fx:[['drip',.1],['gasp',.3]]});
L('NARR',"I am a cat. I hate water. Please remember that for later.",{c:'cu:VELVET',f:{VELVET:'suspicious'},lk:{VELVET:[-3.2,2.5,12]},d:.4});
L('VELVET',"We closed at ten.",{mop:1,cup:1,c:'mcu:VELVET',lk:{VELVET:'MOSS'},f:{VELVET:'firm'},to:'MOSS'});
L('MOSS',"Okay.",{c:'mcu:MOSS',dy:-.2,cup:1,lk:{MOSS:[-1,2.6,6]},g:.4,d:.4});
L('VELVET',"It is two in the morning.",{mop:1,c:'mcu:VELVET',f:{VELVET:'angry'},to:'MOSS'});
L('MOSS',"Okay.",{c:'cu:MOSS',dy:-.2,cup:1,a:{MOSS:'sip'},f:{MOSS:'soft'},lk:{MOSS:null},g:.7,d:.7});
B(1.8,{knk:1,mop:1,mu:'stop',c:[[0,4.6,12.6,-.4,1.4,1,36],[0,4.4,11.8,-.4,1.4,1,36]],f:{VELVET:'shock'},lk:{VELVET:[0,1,0]},cup:1,fx:[['knock',.2]]});
L('VELVET',"Was that you?",{mop:1,c:'cu:VELVET',f:{VELVET:'scared'},to:'MOSS',g:.2});
L('MOSS',"No.",{c:'mcu:MOSS',dy:-.2,cup:1,g:.4,d:.3,lk:{MOSS:[-1,2.6,6]}});
L('VELVET',"Then it was a pipe. Pipes knock.",{mop:1,c:'mcu:VELVET',f:{VELVET:'worry'},to:'MOSS',d:.1});
L('PELLB',"Excuse me.",{pop:[-.4,1.4],mop:1,cup:1,c:[[-.6,2.6,8.4,-.4,1.5,1.2,32],[-.6,2.4,7,-.4,1.6,1.2,32]],g:1.7,d:.5,f:{VELVET:'shock'},lk:{MOSS:[-.4,1,1.6],VELVET:[-.4,1,1.6]},fx:[['bubble',.1],['pop',1.62]]});
L('MOSS',"Polite pipe.",{c:'cu:MOSS',dy:-.2,cup:1,lk:{MOSS:[-1.4,2.6,6]},g:.6,d:.5});
B(2.2,{c:[[-2.6,2.6,11.4,-3.2,2.2,5,34],[-3,2.6,12.4,-3.6,2,5,36]],a:{VELVET:'flail'},f:{VELVET:'shock'},p:{VELVET:at(-3.4,5.6,-1.2,{mood:'shock',act0:null})},m:{VELVET:{x:-13,z:5.8,run:1,lin:1,w:.35}},fx:[['scream',.15],['steps2',.5],['crash',1.5]]});

// ===== 2. SOMEBODY ASKS WHO IT IS
scene('hall',{MOSS:at(4.8,-1.3,-.2,{mode:'soak',y:-.35,mood:'soft'}),VELVET:up(-3.6,{mood:'scared'}),PIM:up(-1.35,{mood:'scared'}),GWEN:up(.9,{mood:'neutral'}),BERT:up(3.0,{mood:'scared'}),DOLORES:at(9.4,4.9,-.5,{mood:'calm'})},{clock:2.25});
L('PIM',"Nobody panic! I have a plan for this! I have a plan for everything!",{mu:'plan',c:[[0,4.6,9.4,0,2,-4.4,38],[-.2,3.9,6.4,-.4,2,-4.8,38]],a:{PIM:'panic',BERT:'fret',VELVET:'shiver'},to:null,lk:{PIM:[0,1.4,3]}});
L('PIM',"Fire. Flood. Angry geese.",{c:'mcu:PIM',a:{PIM:'write'},pad:1,f:{PIM:'worry'},lk:{PIM:[-1.2,1.4,-3]}});
L('GWEN',"I have never been angry.",{c:'mcu:GWEN',f:{GWEN:'angry'},to:'PIM',g:.3});
L('PIM',"There is nothing in here about knocking!",{c:'mcu:PIM',f:{PIM:'scared'},a:{PIM:'hold'},pad:1,to:'VELVET'});
L('BERT',"It's a ghost. My uncle rented a room to a ghost. He never got the deposit back.",{c:'mcu:BERT',f:{BERT:'worry'},to:'GWEN'});
L('DOLORES',"Be... fore... you...",{c:[[7.4,2.4,10.8,8.4,1.7,4.9,32],[7.2,2.4,10.4,8.1,1.7,4.9,32]],m:{DOLORES:{x:8.7,z:4.9,lin:1,keep:1}},to:null,lk:{DOLORES:[4,2,9]},g:.3,d:.1});
L('PIM',"Not now, Dolores!",{c:'cu:PIM',f:{PIM:'scared'},lk:{PIM:[6,1.6,3]},g:.05,d:.2});
L('GWEN',"When somebody is at the door, you ask who it is. That is the whole job.",{c:'mcu:GWEN',f:{GWEN:'proud'},to:'PIM'});
L('GWEN',"WHO IS THERE?",{c:[[.9,2.9,-1.2,.9,2.7,-5.9,32],[.9,2.8,-2.2,.9,2.7,-5.9,34]],a:{GWEN:'lean'},f:{GWEN:'firm'},to:null,lk:{GWEN:[.4,.8,0]},g:.4,d:.3});
B(2.4,{mu:'stop',c:[[0,3.6,5.4,0,1.7,-4,38],[0,3.4,4.6,0,1.7,-4,38]],a:{PIM:'fret'},lk:{VELVET:[0,.8,.4],PIM:[0,.8,.4],GWEN:[0,.8,.4],BERT:[0,.8,.4],MOSS:[0,.8,2]},fx:[['drip',.6],['bubble',1.5]]});
L('PELLB',"Oh! Oh, my goodness. Hello!",{pop:[-1.4,.6],c:[[-1.0,2.9,5.6,-1.2,1.9,-3.6,36],[-1.0,2.8,5.2,-1.2,1.9,-3.6,36]],a:{PIM:'gasp',BERT:'gasp'},f:{PIM:'shock',VELVET:'shock',BERT:'shock',GWEN:'neutral'},lk:{VELVET:[-1.4,1,.6],PIM:[-1.4,1,.6],GWEN:[-1.4,1,.6],BERT:[-1.4,1,.6]},g:.9,d:.2,fx:[['pop',.82]]});
L('PELLB',"I had something prepared, and now I've forgotten it.",{pop:[1.0,1.2],c:[[1.2,2.6,6.4,1.1,1.5,0,34],[1.2,2.5,6.0,1.1,1.6,0,34]],lk:{MOSS:[1,1.2,1.4]},g:1.1,d:.4,fx:[['bubble',0],['pop',1.02]]});
L('BERT',"That's how they get you.",{c:'cu:BERT',f:{BERT:'suspicious'},to:null,lk:{BERT:[1,1,0]},g:.2,d:.3});
L('GWEN',"Do you have a reservation?",{mu:'plan',c:'mcu:GWEN',a:{GWEN:'lean'},to:null,lk:{GWEN:[0,.8,0]}});
L('PELLB',"Yes.",{pop:[.1,.8],c:[[0,3.2,5.4,0,1.9,-4,38],[0,3.1,5.0,0,1.9,-4,38]],lk:{VELVET:[0,1,.8],PIM:[0,1,.8],GWEN:[0,1,.8],BERT:[0,1,.8]},a:{PIM:'fret'},g:1.0,d:.2,fx:[['bubble',0],['pop',.92]]});
B(1.1,{c:[0,3.1,4.6,0,2,-5,38],a:{VELVET:'gasp',PIM:'gasp',BERT:'gasp',GWEN:'gasp'},f:{VELVET:'shock',PIM:'shock',BERT:'shock',GWEN:'shock'},fx:[['gasp',0]]});
L('PIM',"It has a reservation!",{c:'cu:PIM',f:{PIM:'shock'},to:'VELVET'});
L('GWEN',"Name?",{c:'mcu:GWEN',a:{GWEN:'write'},f:{GWEN:'neutral'},to:null,lk:{GWEN:[.6,1.4,-3]}});
L('PELLB',"Pell. For a warm bath, please.",{pop:[.7,.9],c:[[.8,2.8,5.9,.8,1.8,-1,36],[.8,2.7,5.5,.8,1.8,-1,36]],lk:{GWEN:[.7,1,.9],MOSS:[.6,1.2,1.6]},g:.95,d:.3,fx:[['bubble',0],['pop',.87]]});
L('GWEN',"There is no Pell in the book. And I wrote the book.",{c:'mcu:GWEN',f:{GWEN:'suspicious'},to:'PIM',a:{GWEN:'hold'},d:.3});
// the misunderstanding
L('PELLB',"I do hope somebody can open the door.",{mu:'stop',pop:[-1.2,.9],c:[[-.4,3.0,6.2,-.4,1.7,-2,36],[-.4,2.9,5.7,-.4,1.7,-2,36]],lk:{VELVET:[-1.2,1,.9],PIM:[-1.2,1,.9],GWEN:[-1.2,1,.9],BERT:[-1.2,1,.9]},g:1.0,d:.3,fx:[['bubble',0],['pop',.92]]});
L('PELLB',"Or else...",{pop:[-.2,1.3],c:[[-.2,2.5,6.0,-.2,1.6,0,32],[-.2,2.3,5.0,-.2,1.7,0,32]],g:1.2,d:1.1,fx:[['bubble',0],['pop',1.12]]});
L('BERT',"Or else?",{mu:'tense',c:'cu:BERT',f:{BERT:'shock'},to:'PIM',g:.05,d:.1});
L('PIM',"Or else what?",{c:'cu:PIM',f:{PIM:'scared'},to:null,lk:{PIM:[-.2,1,.6]},g:.05,d:.1});
L('VELVET',"It is threatening us! In our own pool!",{c:'mcu:VELVET',a:{VELVET:'point'},f:{VELVET:'shock'},to:null,lk:{VELVET:[0,1,.6]}});
B(4.4,{mu:'sneak2',rise:1,lin:1,c:[[4.0,2.4,5.6,4.4,1.6,-1,36],[4.2,2.9,5.6,4.6,2.6,-1.3,34]],lk:{MOSS:[4.2,2.2,2]},a:{PIM:'panic',BERT:'panic'},fx:[['bubble',.2],['tink',3.2]]});
L('MOSS',"There's more.",{mb:1,c:'cu:MOSS',dy:.12,z:1.15,an:.1,lk:{MOSS:'PIM'},g:.3,d:.3});
L('PIM',"Not now, Moss! We are being threatened!",{mb:1,c:'mcu:PIM',a:{PIM:'panic'},f:{PIM:'scared'},to:null,lk:{PIM:'MOSS'}});
L('DOLORES',"That... is... not...",{mb:1,p:{DOLORES:at(8.4,4.7,-.5,{mood:'calm'})},m:{DOLORES:{x:7.9,z:4.7,lin:1,keep:1}},c:[[6.7,2.5,10.6,7.6,1.75,4.7,32],[6.6,2.5,10.2,7.4,1.75,4.7,32]],to:null,lk:{DOLORES:[3.4,2.4,8]},d:.05});
L('VELVET',"Dolores! We are in the middle of a crisis!",{mb:1,c:'mcu:VELVET',f:{VELVET:'angry'},to:null,lk:{VELVET:'DOLORES'},g:.02});
B(2.6,{mb:1,mu:'stop',p:{VELVET:null,PIM:null,GWEN:null,BERT:null},c:[5.0,3.3,11.4,6.0,1.7,2,36],lk:{MOSS:'DOLORES',DOLORES:'MOSS'},fx:[['drip',.8],['drip',1.9]]});
L('NARR',"So we did what anyone does with something they do not understand. We had a meeting.",{mb:1,c:[[5.0,3.3,11.4,6.0,1.7,2,36],[3.4,4.6,14.6,3.8,1.9,1,38]],lk:{MOSS:'DOLORES',DOLORES:'MOSS'},m:{DOLORES:{x:7.4,z:4.7,lin:1,keep:1}},g:.1});

// ===== 3. THE MEETING
scene('plan',{PIM:at(-2.6,-1.4,.35,{mood:'worry'}),VELVET:at(3.7,.3,-.7,{mood:'worry'}),GWEN:at(2.5,-1.3,-.45,{mood:'neutral'}),BERT:at(.6,-1.0,-.2,{mood:'scared'}),MOSS:at(-4.9,1.3,.6,{mood:'soft'})},{mb:1});
L('PIM',"This is us. This is the pool. And this is the door.",{mu:'plan',bd:1,c:[[-.3,3.1,11,-.5,2.2,-2,38],[-.5,3,9.8,-.7,2.3,-2.4,38]],a:{PIM:'pointL'},to:null,lk:{PIM:[-1,2.4,4],VELVET:[-1.4,3,-3],GWEN:[-1.4,3,-3],BERT:[-1.4,3,-3],MOSS:[-1.4,3,-3]},fx:[['chalk',0],['chalk',1.1],['chalk',2.4]]});
L('PIM',"If that door opens, the whole pool goes down it. Like a bath with the plug pulled out.",{bd:2,c:[[-.9,3.1,3.2,-.9,3.1,-3.6,34],[-.9,3.1,2.4,-.9,3.1,-3.6,34]],fx:[['chalk',.2],['chalk',1.4],['gurgle',2.4]]});
L('BERT',"How long would we have?",{bd:2,c:'mcu:BERT',to:'PIM',f:{BERT:'scared'}});
L('PIM',"Eleven seconds.",{bd:2,c:'cu:PIM',to:'BERT',f:{PIM:'scared'},g:.3,d:.4});
L('VELVET',"And the warm?",{bd:2,mu:'stop',c:'mcu:VELVET',to:'PIM',f:{VELVET:'worry'},g:.3});
L('PIM',"All the warm. Forever.",{bd:2,c:'mcu:PIM',to:'VELVET',f:{PIM:'sad'},g:.2,d:.3});
B(1.4,{bd:2,c:'cu:VELVET',f:{VELVET:'sad'},lk:{VELVET:[2,1.4,5]},an:-.3});
scene('rain',{},{});
L('NARR',"I should explain about the warm. When I was small, I knocked on a door in the rain, and nobody let me in.",{mu:'promise',kitten:1,c:[[2.4,2.4,8.4,0,1.5,0,34],[1.4,2.0,6.8,0,1.3,0,34]],fx:[['rain',0],['knock',.9],['shut',3.4]],g:.3,d:.2});
scene('spring',{MOSS:at(-1.2,.7,.35,{mode:'soak',y:-.35,mood:'soft'}),VELVETWET:at(1.3,.7,-.35,{mode:'soak',y:.05,mood:'soft'})},{night:1});
L('NARR',"I was cold for forty years. Then a capybara gave me his towel. And I was not.",{vt:1,nohat:1,c:[[.4,2.6,9.8,0,1.5,0,32],[.2,2.3,8.2,0,1.5,0,32]],lk:{MOSS:[0,2,8],VELVETWET:'MOSS'},g:.2,d:.4,fx:[['crickets',.2]]});
scene('plan',{PIM:at(-2.6,-1.4,.35,{mood:'worry'}),VELVET:at(3.7,.3,-.7,{mood:'firm'}),GWEN:at(2.5,-1.3,-.45,{mood:'neutral'}),BERT:at(.6,-1.0,-.2,{mood:'scared'}),MOSS:at(-4.9,1.3,.6,{mood:'soft'}),DOLORES:at(6.6,2.2,-.6,{mood:'calm'})},{mb:1});
L('VELVET',"The door stays shut.",{bd:2,c:'cu:VELVET',f:{VELVET:'firm'},to:'PIM',g:.3,d:.4});
L('PIM',"All in favour?",{bd:2,mu:'plan',c:'mcu:PIM',to:null,lk:{PIM:'GWEN'}});
B(1.5,{bd:2,c:[[.4,3,8.4,.4,2,-1,36],[.4,3,8.0,.4,2,-1,36]],a:{PIM:'up',VELVET:'up',GWEN:'up',BERT:'up'},f:{BERT:'worry'},lk:{},fx:[['whoosh',0]]});
L('MOSS',"Somebody should answer him.",{bd:2,c:'mcu:MOSS',dy:.12,z:1.1,to:'PIM',g:.4,d:.3});
L('PIM',"That's four to one. Sorry, Moss.",{bd:2,c:'mcu:PIM',f:{PIM:'worry'},to:'MOSS',d:.2});
L('DOLORES',"The... door... is...",{bd:2,c:'mcu:DOLORES',lk:{DOLORES:'PIM'},m:{DOLORES:{x:6.0,z:2.3,lin:1,keep:1}},g:.4,d:.05});
L('GWEN',"Dolores! Put your hand up if you want to speak.",{bd:2,c:'mcu:GWEN',f:{GWEN:'firm'},to:'DOLORES',g:.02});
B(2.6,{bd:2,mu:'stop',c:'ms:DOLORES',a:{DOLORES:'raise'},hr:[0,.18],lk:{DOLORES:'GWEN'},fx:[['creak',.2],['tick',.6],['tick',1.6]]});
L('PIM',"Nobody else? Good! Meeting over!",{bd:2,mu:'plan',c:'mcu:PIM',f:{PIM:'happy'},a:{PIM:'clap'},to:null,lk:{PIM:[1.6,1.8,3]},g:.1});
B(2.4,{bd:2,p:{PIM:null,VELVET:null,GWEN:null,BERT:null,MOSS:null},mu:'stop',c:[[5.2,2.7,8.6,5.6,1.8,2.2,34],[5.2,2.7,8.2,5.6,1.8,2.2,34]],a:{DOLORES:'raise'},hr:[.18,.32],lk:{DOLORES:[2,2,2]},mb:0,fx:[['shut',.1],['tick',.9],['tick',1.9]]});

// ===== 4. PLANS A TO C
scene('hall',{MOSS:at(4.8,-1.3,-.2,{mode:'soak',y:-.35,mood:'soft'}),VELVET:up(-3.6,{mood:'worry'}),PIM:up(-1.35,{mood:'worry'}),GWEN:up(.9,{mood:'neutral'}),BERT:up(3.0,{mood:'worry'})},{clock:3,mb:1});
L('PIM',"Plan A. Hello down there! There is nobody home!",{mu:'plan',c:[[-.4,3.8,6.8,-.6,1.9,-4.4,38],[-.9,3.2,2.0,-1.1,2.0,-5.4,38]],a:{PIM:'lean'},to:null,lk:{PIM:[-.4,.8,0],VELVET:[-.4,.8,0],BERT:'PIM',GWEN:'PIM'}});
L('PELLB',"Oh, I see. Do you know when they'll be back?",{pop:[-1.1,.7],c:[[-1.1,2.9,5.6,-1.1,1.9,-3,36],[-1.1,2.8,5.2,-1.1,1.9,-3,36]],lk:{PIM:[-1.1,1,.7],VELVET:[-1.1,1,.7],GWEN:[-1.1,1,.7],BERT:[-1.1,1,.7]},g:1.0,d:.1,fx:[['bubble',0],['pop',.92]]});
L('PIM',"Never!",{c:'cu:PIM',f:{PIM:'scared'},to:null,lk:{PIM:[-1,.8,0]},g:.4,d:.2});
L('PELLB',"That's quite all right. I'll wait.",{pop:[0,1.0],c:[[0,2.6,6,0,1.6,-.5,34],[0,2.4,5.2,0,1.7,-.5,34]],lk:{MOSS:[0,1.2,1.4]},g:1.0,d:.4,fx:[['bubble',0],['pop',.92]]});
L('PIM',"Why is that the scariest thing I ever heard?",{c:'mcu:PIM',f:{PIM:'scared'},a:{PIM:'fret'},to:'VELVET'});
L('BERT',"Plan B! Scare it first. Boo!",{c:'ms:BERT',a:{BERT:'cheer'},f:{BERT:'angry'},to:null,lk:{BERT:[1,.8,1]},g:.3});
L('PELLB',"Boo to you too. Is that how one says hello now?",{pop:[2.0,1.1],c:[[2.2,2.7,6.2,2.2,1.7,-2,36],[2.2,2.6,5.8,2.2,1.7,-2,36]],lk:{BERT:[2,1,1.1],GWEN:[2,1,1.1]},g:1.0,d:.2,fx:[['bubble',0],['pop',.92]]});
L('BERT',"Oh, it's good. It's very good.",{c:'cu:BERT',f:{BERT:'scared'},to:'GWEN'});
L('GWEN',"Plan C. Paperwork.",{c:'mcu:GWEN',f:{GWEN:'smug'},to:'PIM',g:.3});
L('GWEN',"Please prove your reservation!",{c:[[.7,3.0,4.6,.7,1.9,-4.6,36],[.7,2.9,4.0,.7,1.9,-4.6,36]],a:{GWEN:'lean'},f:{GWEN:'firm'},to:null,lk:{GWEN:[.4,.8,0]},d:.4});
B(3.0,{mu:'mystery',tick1:1,lin:1,c:[[.3,2.3,5.4,.3,1.5,1,32],[.3,2.2,4.6,.3,1.75,1,32]],lk:{VELVET:[.3,1.4,1],PIM:[.3,1.4,1],GWEN:[.3,1.4,1],BERT:[.3,1.4,1],MOSS:[.3,1.4,2]},fx:[['bubble',0],['bubble',.7],['pop',2.35]]});
L('GWEN',"It is a ticket. Number one.",{tick2:1,p:{GWEN:up(.9,{mood:'neutral',act0:'hold'}),VELVET:up(-1.3,{mood:'worry'}),PIM:up(-3.4,{mood:'worry'})},c:'mcu:GWEN',f:{GWEN:'neutral'},to:null,lk:{GWEN:[1.0,1.8,-4]}});
L('VELVET',"It says, Cold Spring Baths.",{ticket:1,c:[0,0,0,0,0,0],g:.3,d:.4});
L('BERT',"Then it's not ours! This spring has been warm for a thousand years!",{c:'mcu:BERT',f:{BERT:'proud'},to:'GWEN',tick2:1});
L('DOLORES',"Two... hun... dred.",{p:{DOLORES:at(-3.6,5.0,-.45,{mood:'calm'})},m:{DOLORES:{x:-4.1,z:5.0,lin:1,keep:1}},hr:[.42,.46],a:{DOLORES:'raise'},c:[[-4.6,2.5,10.6,-3.8,1.75,4.9,32],[-4.8,2.5,10.3,-4.0,1.75,4.9,32]],to:null,lk:{DOLORES:[-5,2.4,10]},g:.3,d:.05});
L('PIM',"Not now, Dolores!",{c:'cu:PIM',f:{PIM:'worry'},to:'DOLORES',g:.02,d:.5});
B(1.6,{mu:'stop',c:'cu:VELVET',f:{VELVET:'suspicious'},lk:{VELVET:[-.4,2.4,3]}});
L('VELVET',"Wait. What did she say?",{c:'mcu:VELVET',f:{VELVET:'neutral'},to:'PIM',d:.2});
L('MOSS',"You could ask her.",{c:'mcu:MOSS',dy:.12,z:1.1,to:'VELVET',lk:{MOSS:[2,2.8,4]},g:.4,d:.3});
L('VELVET',"Where is she? She cannot have gone far.",{p:{DOLORES:null},c:[[-1,3.2,4.4,-1,2.1,-4.6,36],[-1,3.1,4,-1,2.1,-4.6,36]],lk:{PIM:'VELVET',BERT:'VELVET',GWEN:'VELVET'},to:null,a:{VELVET:'shrug'},f:{VELVET:'worry'}});

// ===== 5. THE ROOM NOBODY VISITS
scene('archive',{VELVET:at(.9,1.4,-.4,{mood:'worry'}),MOSS:at(-1.5,1.2,.35,{mood:'soft'})},{mb:1});
L('NARR',"Under the bathhouse there is a room that nobody visits. Dolores keeps the old books there.",{mu:'mystery',c:[[0,8.5,12,0,3.5,-3,42],[0,3.2,9.4,0,2.3,-1,38]],p:{VELVET:at(6.8,3.2,-.8),MOSS:at(3.4,2.4,-.8)},m:{VELVET:{x:.9,z:1.4,ry:-.4,lin:1},MOSS:{x:-1.5,z:1.2,ry:.35,lin:1}},lk:{},fx:[['door',0],['slowsteps',.5]]});
L('NARR',"She has worked here longer than anyone. Nobody had ever asked how long.",{c:[[4.5,3.6,3.4,3,3.6,-5,34],[1,4.4,3.4,-.5,4.4,-5,34]],lin:1,d:.3,fx:[['tick',1],['tick',2]]});
L('MOSS',"Book one.",{c:[-1.5,2.8,5.8,-1.3,2.1,1,30],a:{MOSS:'offer'},book:1,to:'VELVET',lk:{MOSS:[.4,2.4,6]},g:.5,d:.3,fx:[['paper',0]]});
L('VELVET',"Cold Spring Baths. Guest number one. Mister Pell. One warm bath.",{page:1,c:[0,0,0,0,0,0],g:.3,d:.3,fx:[['paper',0]]});
L('VELVET',"Asked to wait. Two hundred years ago.",{page:2,c:[0,0,0,0,0,0],g:.2,d:.5});
L('MOSS',"Long wait.",{c:'mcu:MOSS',dy:.12,z:1.1,to:'VELVET',g:.4,d:.4});
L('VELVET',"Who tells somebody to wait for two hundred years? Who signed this?",{mu:'stop',c:'mcu:VELVET',a:{VELVET:'hold'},book:2,f:{VELVET:'angry'},to:null,lk:{VELVET:[.8,1.6,4]},d:.3});
B(2.4,{page:3,c:[0,0,0,0,0,0],fx:[['thud',.5]]});
L('DOLORES',"You are... stand... ing... on my... foot.",{p:{DOLORES:at(2.5,.7,-.5,{mood:'calm',act0:'cand'})},candle:1,c:[[1.7,2.8,7.2,1.7,2.2,.8,32],[1.7,2.7,6.6,1.7,2.2,.8,32]],f:{VELVET:'shock'},lk:{VELVET:'DOLORES',DOLORES:'VELVET',MOSS:'DOLORES'},g:.5,d:.2,to:'VELVET'});
B(1.4,{candle:1,c:'cu:VELVET',a:{VELVET:'panic'},f:{VELVET:'shock'},fx:[['scream',0]]});
L('VELVET',"Dolores! You knew? Why did you never say anything?",{candle:1,p:{VELVET:at(.3,1.6,.6,{mood:'worry'})},c:'mcu:VELVET',f:{VELVET:'angry'},to:'DOLORES',g:.3});
L('DOLORES',"I... tried.",{candle:1,c:'cu:DOLORES',f:{DOLORES:'sad'},to:'VELVET',g:.9,d:1.1});
L('DOLORES',"It is... a long... sen...",{candle:1,c:'mcu:DOLORES',to:'VELVET',g:.3,d:.02});
L('VELVET',"Sentence! Yes! Go on! Faster!",{candle:1,c:'mcu:VELVET',f:{VELVET:'angry'},a:{VELVET:'fret'},to:'DOLORES',g:.02,d:.1});
L('MOSS',"Let her finish.",{candle:1,mu:'promise',c:'cu:MOSS',dy:.12,z:1.15,f:{MOSS:'firm'},to:'VELVET',g:.6,d:.8});
B(2.4,{candle:1,c:[[.6,2.7,8.4,.5,1.9,1,34],[.6,2.6,7.6,.5,1.8,1,34]],a:{VELVET:'slump'},f:{VELVET:'sad'},p:{VELVET:{mode:'sit',mood:'sad'},MOSS:{mode:'sit'}},lk:{VELVET:[2,1.4,5],MOSS:'DOLORES',DOLORES:'VELVET'},fx:[['tick',.4],['tick',1.4]]});

// ===== 6. TWO HUNDRED YEARS AGO
scene('old',{DOLLY:at(4.4,1.4,-.6,{mood:'bright'})});
L('DOLORES',"It was... my first... day.",{c:[[0,4.2,12.5,0,2.4,-2,38],[0,3.6,10.8,0,2.2,-2,38]],as2:1,m:{DOLLY:{x:-3.4,z:1.6,run:1,lin:1}},f:{DOLLY:'bright'},g:.6,d:.2,fadeIn:.5,fx:[['steps2',.4],['birds',.4]]});
L('DOLORES',"I was... quick... then.",{p:{DOLLY:at(-4.5,2.4,1.2,{mood:'bright'})},m:{DOLLY:{x:4.2,z:.8,run:1,lin:1}},c:[[0,3,10,0,1.9,0,36],[0,3,9.4,0,1.9,0,36]],g:.1,d:.4,fx:[['steps2',0]]});
B(2.0,{p:{DOLLY:at(1.7,.2,-.4,{mood:'bright'})},c:[-.4,2.6,7.6,-.6,1.9,-1.6,34],lk:{DOLLY:[-1.6,1.8,-1]},f:{DOLLY:'shock'},fx:[['knock',.4]]});
L('DOLLY',"Our very first guest!",{c:'mcu:DOLLY',f:{DOLLY:'bright'},a:{DOLLY:'clap'},to:null,lk:{DOLLY:[-1,1.8,2]}});
L('DOLLY',"Welcome to Cold Spring Baths!",{op:1,p:{PELL:at(-1.35,-1.75,.45,{mood:'worry'}),DOLLY:at(1.1,.1,-.4,{mood:'bright'})},c:[[-.2,2.5,7.4,-.3,1.7,-1,34],[-.3,2.4,6.4,-.3,1.7,-1,34]],a:{DOLLY:'cheer'},to:null,lk:{PELL:'DOLLY',DOLLY:[-1.6,1.7,3]},fx:[['creak',0],['ding',.5]]});
L('PELL',"Oh, how lovely. It's my first time out. Is it warm?",{op:2,c:'mcu:PELL',f:{PELL:'soft'},to:'DOLLY',d:.2});
L('DOLLY',"It will be! I'll just fetch your towel. One moment, please!",{op:2,c:'mcu:DOLLY',f:{DOLLY:'bright'},to:'PELL',d:.2});
B(2.4,{op:3,m:{DOLLY:{x:6.5,z:5,run:1,lin:1,w:.3}},c:[[-1.4,2.3,4.6,-1.7,1.8,-2,32],[-1.4,2.3,4.0,-1.7,1.8,-2,32]],a:{PELL:'wave'},f:{PELL:'happy'},lk:{PELL:'DOLLY'},fx:[['steps2',.3],['creak',.9],['shut',1.6]]});
L('DOLORES',"And then... they turned on... the water.",{mu:'tense2',p:{PELL:null,DOLLY:null},fl:[0,.55],c:[[0,3.6,11,0,2,-2,38],[0,4,11.6,0,2.4,-2,38]],g:.3,d:.2,fx:[['clang',0],['rush',.5],['splash',.7]],sh:.02});
B(3.2,{fl:[.55,1],p:{DOLLY:at(8.2,1.2,-.6,{mood:'shock',y:3.6,act0:'tow'})},m:{DOLLY:{x:5.6,z:1.2,y:3.6,ry:-.45,run:1,d:.8}},otw:1,c:[[3.0,6.2,11.4,2.6,4.3,-1,38],[3.6,5.8,9.8,3.4,4.4,-.4,36]],f:{DOLLY:'shock'},lk:{DOLLY:[-1,2.5,3]},sh:.01,fx:[['steps2',0],['rush',0],['splash',1]]});
L('DOLLY',"One moment! I said one moment!",{mu:'promise',fl:[1,1],otw:1,c:'mcu:DOLLY',f:{DOLLY:'sad'},to:null,lk:{DOLLY:[-1.4,1.6,1]},g:.3,d:.5});
L('DOLORES',"I could not... reach him.",{fl:[1,1],otw:1,c:[[3.6,5.8,9.4,3.6,4.5,-.4,34],[1.6,8.4,14,1.4,3.6,-1.6,38]],a:{DOLLY:'slump'},f:{DOLLY:'sad'},lk:{DOLLY:[2,2.4,4]},g:.6,d:.8,fadeOut:.5});
// back in the archive
scene('archive',{VELVET:at(.3,1.6,.6,{mood:'sad',mode:'sit'}),MOSS:at(-1.5,1.2,.35,{mood:'soft',mode:'sit'}),DOLORES:at(2.5,.7,-.5,{mood:'sad',act0:'cand'})},{mb:1,candle:2});
L('DOLORES',"I hurried. I have never... hurried... since.",{c:'mcu:DOLORES',f:{DOLORES:'sad'},to:'VELVET',fadeIn:.4,g:.6,d:.6});
L('VELVET',"But you could have told someone!",{c:'mcu:VELVET',f:{VELVET:'worry'},to:'DOLORES',g:.2});
L('DOLORES',"I told... every owner. Nobody ever let me... get to the end.",{c:'cu:DOLORES',f:{DOLORES:'sad'},to:'VELVET',g:.5,d:.7});
L('VELVET',"I must have done that too.",{c:'cu:VELVET',f:{VELVET:'sad'},to:'DOLORES',g:.5,d:.3});
L('DOLORES',"You... were the... worst.",{c:'mcu:DOLORES',f:{DOLORES:'neutral'},to:'VELVET',g:.6,d:.7});
L('VELVET',"Yes. I expect I was.",{c:'mcu:VELVET',f:{VELVET:'sad'},to:null,lk:{VELVET:[.6,1,4]},g:.4,d:.5});
L('DOLORES',"I kept... his towel.",{otw2:1,p:{DOLORES:{act0:'tow'}},candle:0,c:[[1.6,2.3,6.2,2.3,1.7,.8,30],[2,2.1,5.2,2.4,1.6,.8,30]],f:{DOLORES:'soft'},to:null,lk:{DOLORES:[2.2,1.4,3],VELVET:'DOLORES'},g:.6,d:.9});
B(1.6,{otw2:1,candle:0,mu:'stop',c:[.6,2.7,8.4,.6,2.2,.8,34],f:{VELVET:'shock'},lk:{VELVET:[2,6,1],MOSS:[2,6,1],DOLORES:[2,6,1]},sh:.03,dust:1,fx:[['clang',.1],['rumble',.3]]});
L('VELVET',"What is Pim doing up there?",{otw2:1,candle:0,c:'cu:VELVET',f:{VELVET:'scared'},to:null,lk:{VELVET:[1,5,3]},g:.1});

// ===== 7. PLAN D
scene('hall',{PIM:up(-1.2,{mood:'happy'}),GWEN:up(1.0,{mood:'neutral'}),BERT:up(3.0,{mood:'worry'}),VELVET:up(-9.4,{mood:'shock'}),MOSS:at(-10.5,5.4,1.4,{mood:'soft'})},{clock:4.5,mb:1,rock:1});
L('PIM',"Plan D! One very big rock! It will never bother anybody again!",{mu:'tense',c:[[1.6,3.8,12,.2,3.7,-2,44],[1.0,3.6,10.6,.2,3.7,-2,44]],a:{PIM:'up'},f:{PIM:'joy'},to:null,lk:{PIM:[0,4,0],GWEN:[0,5,0],BERT:[0,5,0]},fx:[['creak',0],['creak',1.6]]});
L('VELVET',"Stop! Stop the rock!",{m:{VELVET:{x:-3.4,z:-5.9,y:.5,ry:.6,run:1,d:1.2}},c:[[-4.4,3.3,2.2,-4,2.4,-5.9,38],[-3.0,3.3,1.8,-2.6,2.4,-5.9,38]],f:{VELVET:'shock'},to:'PIM',fx:[['steps2',0]]});
L('PIM',"But we voted! It said, or else!",{c:'mcu:PIM',f:{PIM:'worry'},to:'VELVET'});
L('MOSS',"There's more.",{mu:'stop',p:{MOSS:at(-1.6,5.4,.35,{mood:'calm'})},c:'mcu:MOSS',dy:.12,z:1.1,an:.05,lk:{MOSS:[-1,2.4,9]},g:.6,d:.5});
B(2.2,{poke:1,c:[-1.5,3.6,12.0,-1.5,3.0,5.4,30],a:{MOSS:'poke'},lk:{MOSS:[-1,4,8]},fx:[['pop',1.45]],mb:0});
L('PELLB',"...I can always come back another time. No rush at all.",{mb:0,c:[[-.4,3.3,1.2,-.4,2.3,-5.9,40],[-.4,3.2,.2,-.4,2.3,-5.9,40]],f:{PIM:'neutral',GWEN:'neutral',BERT:'neutral',VELVET:'worry'},lk:{VELVET:[0,2.4,4],PIM:[0,2.4,4],GWEN:[0,2.4,4],BERT:[0,2.4,4]},g:.15,d:.9});
L('BERT',"That's the nicest thing a ghost ever said to me.",{mb:0,c:'mcu:BERT',f:{BERT:'sad'},to:null,lk:{BERT:[2,1,0]},g:.2});
L('PIM',"I was going to put a rock on him.",{mb:0,mu:'promise',c:'mcu:PIM',f:{PIM:'sad'},a:{PIM:'slump'},to:null,lk:{PIM:[-.6,1,-1]},g:.4,d:.4});
L('PIM',"But if we open that door, we lose the spring. I checked it three times.",{mb:0,c:'cu:PIM',f:{PIM:'worry'},to:'VELVET',d:.3});
B(2.0,{mb:0,mu:'stop',knk:3,c:[[0,3.4,4.6,0,.8,-.8,34],[0,3.0,3.6,0,.8,-.8,34]],fx:[['knock1',.6]]});
L('PELLB',"I think perhaps everyone has gone to bed. Good night, up there.",{mb:0,pop:[.2,.9],mu:'promise',c:[[.0,2.8,7.0,.0,2.0,-.5,36],[.0,2.7,5.8,.0,2.0,-.5,36]],lk:{VELVET:[.2,1,.9],PIM:[.2,1,.9],GWEN:[.2,1,.9],BERT:[.2,1,.9]},g:1.3,d:1.0,fx:[['bubble',.1],['pop',1.22]]});
L('NARR',"I know that voice. It is the voice you use when you have decided nobody is coming.",{mb:0,c:[[-2.8,3.4,-1.0,-3.35,3.0,-5.9,32],[-3.0,3.4,-1.9,-3.4,3.05,-5.9,30]],f:{VELVET:'sad'},lk:{VELVET:[.2,.8,0]},g:.2,d:.7});
L('VELVET',"Open it.",{mb:0,c:'cu:VELVET',f:{VELVET:'firm'},to:null,lk:{VELVET:[0,1,0]},g:.4,d:.4});
L('PIM',"But all the warm...",{mb:0,c:'mcu:PIM',f:{PIM:'worry'},to:'VELVET',d:.1});
L('VELVET',"Somebody is knocking, Pim. And we are standing here.",{mb:0,c:'mcu:VELVET',f:{VELVET:'firm'},to:'PIM',g:.2,d:.8});

// ===== 8. WHO SINKS
scene('hall',{PIM:up(-1.35,{mood:'worry'}),GWEN:up(.9,{mood:'neutral'}),VELVET:up(-3.6,{mood:'worry'}),BERT:at(2.4,0,-.2,{mode:'soak',y:-.1,mood:'proud'}),MOSS:at(-.9,.3,.1,{mode:'soak',y:-.35,mood:'soft'})},{clock:4.75});
L('BERT',"Step aside. I'm a frog. This is what I do.",{mu:'plan2',c:'mcu:BERT',dy:-.1,f:{BERT:'proud'},to:null,lk:{BERT:[1,1.6,6]},d:.1});
B(1.9,{dive:1,p:{BERT:null},c:[2.4,2.8,7.4,2.4,1.3,0,34],lk:{MOSS:[2.4,1,.4]},fx:[['splash',.1],['splash',1.45]]});
L('BERT',"It's very dark. And there's a sock.",{p:{BERT:at(2.4,0,-.2,{mode:'soak',y:-.1,mood:'scared'})},c:'mcu:BERT',dy:-.1,a:{BERT:'shiver'},f:{BERT:'scared'},to:null,lk:{BERT:[1,1.6,6]}});
B(2.6,{pushm:1,c:[-1.4,2.9,7.6,-1.5,1.6,-.2,34],p:{PIM:at(-2.5,.1,.95,{mood:'firm',mode:'soak',y:.3,act0:'pushd'})},lk:{MOSS:[-.6,2,6],PIM:[-.6,1.6,3]},fx:[['splash',.2],['bubble',.9],['splash',1.6]]});
L('MOSS',"I float.",{c:'mcu:MOSS',dy:-.2,lk:{MOSS:[-.6,2,6]},g:.3,d:.3});
L('GWEN',"I also float. It is on my badge.",{p:{PIM:up(-1.35,{mood:'worry'})},c:'mcu:GWEN',f:{GWEN:'proud'},to:'PIM'});
L('PIM',"We need somebody who sinks. Somebody heavy. Somebody covered in wool.",{c:'mcu:PIM',f:{PIM:'neutral'},to:null,lk:{PIM:[-1,1.8,3]},d:.3});
B(2.0,{mu:'stop',c:[[-1.6,3.2,2.6,-1.8,2.1,-5.6,40],[-2.4,3.1,1.2,-2.8,2.3,-5.6,38]],lk:{PIM:'VELVET',GWEN:'VELVET',BERT:'VELVET',MOSS:[-3,2,4],VELVET:[-3,2.6,3]},f:{VELVET:'neutral',PIM:'happy'},fx:[['creak',.4]]});
L('VELVET',"No.",{c:'cu:VELVET',f:{VELVET:'shock'},lk:{VELVET:[-3,2.6,3]},g:.2,d:.3});
L('PIM',"Three sweaters! Dry, they weigh nine pounds. Wet, they weigh eighty!",{mu:'plan2',c:'mcu:PIM',f:{PIM:'joy'},a:{PIM:'clap'},to:'VELVET'});
L('VELVET',"I am a cat, Pim.",{c:'mcu:VELVET',f:{VELVET:'worry'},to:'PIM',g:.3,d:.4});
B(1.8,{knk:3,mu:'stop',c:'cu:VELVET',f:{VELVET:'sad'},lk:{VELVET:[0,.8,0]},fx:[['knock1',.4]]});
L('VELVET',"I would like it written down that I hate this.",{c:'cu:VELVET',f:{VELVET:'firm'},to:'GWEN',g:.4,d:.3});
L('GWEN',"It is written down.",{c:'mcu:GWEN',a:{GWEN:'write'},f:{GWEN:'neutral'},to:null,lk:{GWEN:[.9,1.4,-3]},d:.4});
// helmet
scene('hall',{VELVET:at(-.8,5.5,.1,{mood:'scared',helm:1}),PIM:at(1.3,5.6,-.5,{mood:'worry'}),MOSS:at(-3.4,5.3,.6,{mood:'soft'})},{clock:5});
L('PIM',"You have air for four minutes.",{mu:'descent',c:[[.4,2.9,12,.0,2.3,5.4,32],[.3,2.8,11.2,.0,2.3,5.4,32]],a:{PIM:'holdUp'},to:'VELVET',lk:{VELVET:'PIM'},fx:[['clink',.1],['creak',.6]]});
L('VELVET',"And what happens after four minutes?",{c:'mcu:VELVET',f:{VELVET:'scared'},to:'PIM'});
L('PIM',"I have a plan for that. It's called, hurry.",{c:'mcu:PIM',f:{PIM:'worry'},to:'VELVET',g:.4,d:.3});
L('MOSS',"It's only a door.",{c:'mcu:MOSS',to:'VELVET',f:{MOSS:'soft'},g:.4,d:.5});
B(2.6,{c:[[0,3.6,12,-.4,1.9,2,36],[0,3.6,10.8,-.2,1.6,1,36]],p:{VELVET:at(-.4,1.6,0,{mood:'scared',helm:1,mode:'soak',y:-.1})},m:{VELVET:{x:-.2,z:1.0,y:-3.6,slide:1,keep:1,w:.7,d:2.0}},lk:{VELVET:[0,3.4,9],PIM:'VELVET',MOSS:'VELVET'},sinkb:1,fx:[['drip',.2],['bubble',1],['splash',1.2]]});

// ===== 9. DOWN
scene('deep',{VELVET:at(.6,1.2,-.1,{mood:'scared',helm:1,y:19,act0:'sink'})});
B(5.0,{mu:'descent',c:[[4.5,21.5,9,.6,20.2,1,38],[2.5,14.5,11,.6,15.6,1,40]],m:{VELVET:{x:.6,z:1.2,y:13.5,slide:1,keep:1,lin:1}},lk:{VELVET:[1,14,8]},lin:1,fx:[['deep',0],['bubble',.4],['bubble',2],['bubble',3.4]]});
L('NARR',"It is very quiet at the bottom of a pool.",{p:{VELVET:{y:12}},m:{VELVET:{x:.6,z:1.2,y:9,slide:1,keep:1,lin:1}},c:[[-1.2,13.4,7.4,.5,13.2,1,34],[-1.6,10.8,7.4,.5,10.4,1,34]],lin:1,lk:{VELVET:[-1,9,8]},f:{VELVET:'worry'},g:.3,d:.6,fx:[['deep',0],['bubble',1.5]]});
L('NARR',"There was the sock. Somebody's glasses. A birthday present. Two hundred years of things people dropped, and never came back for.",{p:{VELVET:{y:8}},m:{VELVET:{x:.6,z:1.2,y:0,slide:1,keep:1,d:7.4}},lin:1,c:[[4.4,3.4,6.6,2.2,.9,.4,36],[-2.0,2.6,8.4,.6,1.4,0,36]],lk:{VELVET:[1,.4,5]},f:{VELVET:'worry'},g:.3,d:.6,fx:[['deep',0],['bubble',2],['thud',7.3]]});
B(3.4,{c:[[2.4,2.2,7.8,-1.6,2.0,-1.4,36],[.8,2.1,5.2,-2.1,2.0,-1.5,34]],p:{VELVET:at(1.3,1.0,-.85,{mood:'worry',helm:1,act0:null})},lk:{VELVET:[-2.2,2,-1]},mu:'stop',fx:[['deep',0],['bubble',1]]});
L('NARR',"And there it was.",{hide:'VELVET',c:[[-.6,2.3,2.6,-2.2,2.2,-1.5,32],[-1.0,2.3,1.6,-2.2,2.3,-1.5,32]],lk:{VELVET:[-2.2,2,-1]},g:.2,d:.7,fx:[['deep',0]]});
B(2.6,{c:[1.4,2.4,8.0,-.6,1.9,-.4,34],m:{VELVET:{x:-.6,z:.1,ry:-1.0,d:1.3}},a:{VELVET:'knockL'},lk:{VELVET:[-2.6,2,1]},fx:[['deep',0],['knock',1.6]]});
L('PELLM',"Come in?",{c:'cu:VELVET',f:{VELVET:'shock'},lk:{VELVET:[-2.2,2,-1]},g:.9,d:.4,fx:[['deep',0]]});
L('PELLM',"No, sorry. That's you. I've never been on this side of it before.",{hide:'VELVET',c:[[-.9,2.3,2.4,-2.2,2.2,-1.5,32],[-1.0,2.3,2.0,-2.2,2.2,-1.5,32]],p:{VELVET:at(-.5,.5,-.9,{mood:'neutral',helm:1})},lk:{VELVET:[-2.2,2,-1]},d:.3,fx:[['deep',0]]});
L('VELVET',"Mister Pell? How long have you been waiting?",{mu:'promise',c:'mcu:VELVET',f:{VELVET:'worry'},lk:{VELVET:[-2.2,2,-1]},to:null,fx:[['deep',0]]});
L('PELLM',"Oh, not long. Please don't tell the young lady it was long. She would feel dreadful.",{c:[[1.6,2.4,7.4,-1,1.9,-.6,34],[1.2,2.4,6.4,-1.1,1.9,-.6,34]],lk:{VELVET:[-2.4,2,1.4]},f:{VELVET:'sad'},g:.4,d:.5,fx:[['deep',0]]});
L('VELVET',"Why did we never hear you?",{c:'mcu:VELVET',f:{VELVET:'neutral'},to:null,lk:{VELVET:[-2.2,2,-1]},fx:[['deep',0]]});
L('PELLM',"There was a great deal of noise upstairs. Machines. Then one day it stopped, and I thought I might try again.",{c:'cu:VELVET',f:{VELVET:'sad'},lk:{VELVET:[-2.2,1.6,-1]},g:.2,d:.7,fx:[['deep',0]]});
L('VELVET',"The noise was me.",{c:'cu:VELVET',f:{VELVET:'sad'},to:null,lk:{VELVET:[-.2,1,4]},g:.4,d:.7,fx:[['deep',0]]});
L('VELVET',"If I open this, all the warm goes. I will be cold again.",{c:'mcu:VELVET',f:{VELVET:'scared'},a:{VELVET:'shiver'},to:null,lk:{VELVET:[-2.2,2,-1]},d:.4,fx:[['deep',0]]});
L('PELLM',"Then please don't. I'm quite used to it. Really.",{hide:'VELVET',c:[[-1.0,2.3,2.4,-2.2,2.2,-1.5,30],[-1.0,2.3,1.6,-2.2,2.3,-1.5,30]],g:.6,d:1.0,fx:[['deep',0]]});
L('VELVET',"That is exactly what I used to say.",{mu:'stop',c:'cu:VELVET',f:{VELVET:'sad'},to:null,lk:{VELVET:[-2.2,2,-1]},g:.5,d:.9,fx:[['deep',0]]});
B(3.0,{handle:1,p:{VELVET:at(-.45,-.75,-.95,{mood:'firm',helm:1,act0:'reach'})},lin:1,c:[[-2.4,2.5,6.0,-1.2,2.0,-1.2,34],[-2.5,2.4,4.6,-1.3,2.0,-1.2,34]],f:{VELVET:'firm'},lk:{VELVET:[-2.2,1.6,.4]},fx:[['deep',0],['creak',.8],['clang',2.2]]});

scene('hall',{PIM:up(-1.35,{mood:'scared'}),GWEN:up(.9,{mood:'worry'}),BERT:up(3.0,{mood:'scared'}),MOSS:at(4.8,-1.2,-.2,{mode:'soak',y:-.35,mood:'soft'})},{clock:5.2});
L('PIM',"He's doing it! Eleven! Ten! Nine! Eight...",{mu:'tense',c:[[0,3.6,5.8,0,1.9,-4,40],[-.4,3.2,2.6,-.6,2,-5,40]],a:{PIM:'fret',BERT:'fret'},f:{PIM:'scared',BERT:'scared',GWEN:'shock'},to:null,lk:{PIM:[0,.8,0],GWEN:[0,.8,0],BERT:[0,.8,0]},sh:.012,fx:[['rumble',0]]});
B(2.6,{mu:'stop',c:[[0,3.4,4.6,0,1.8,-4.4,38],[0,3.4,4.4,0,1.8,-4.4,38]],a:{PIM:'cover',BERT:'cover'},f:{PIM:'scared',BERT:'scared'},lk:{GWEN:[0,.8,0]},fx:[['drip',1.5]]});
L('MOSS',"Still warm.",{c:'mcu:MOSS',dy:-.2,g:.3,d:.4,lk:{MOSS:[3,2,6]}});

// ===== 10. THE OTHER SIDE
scene('below',{PELL:at(-1.15,.6,.45,{mood:'worry'}),VELVET:at(1.45,.8,-.5,{mood:'shock',helm:1})},{lights:0});
B(3.4,{mu:'descent',c:[[-.2,2.3,8.6,.1,2.0,0,32],[-.1,2.2,7.4,.1,2.0,0,32]],lk:{PELL:'VELVET',VELVET:'PELL'},f:{PELL:'worry'},fadeIn:.8,fx:[['deep',0],['bubble',1]]});
L('PELL',"Good evening. I'm so sorry to have troubled you.",{c:'mcu:PELL',f:{PELL:'worry'},to:'VELVET',g:.3,fx:[['deep',0]]});
L('VELVET',"Why is it not draining? Pim said eleven seconds!",{c:'mcu:VELVET',f:{VELVET:'shock'},to:'PELL',fx:[['deep',0]]});
L('PELL',"Draining? But it's all water on this side too. I'm a fish.",{c:'mcu:PELL',f:{PELL:'neutral'},to:'VELVET',g:.4,d:.4,fx:[['deep',0]]});
B(1.7,{c:'cu:VELVET',f:{VELVET:'tired'},lk:{VELVET:[1,2.6,8]},an:-.1,fx:[['deep',0],['bubble',.5]]});
L('NARR',"Three hours of planning. And nobody had asked.",{c:'cu:VELVET',f:{VELVET:'tired'},lk:{VELVET:[1,2.6,8]},an:-.1,z:.92,d:.4,fx:[['deep',0]]});
L('PELL',"May I introduce the queue?",{c:'mcu:PELL',f:{PELL:'soft'},to:'VELVET',g:.2,d:.2,fx:[['deep',0]]});
L('VELVET',"The what?",{c:'mcu:VELVET',f:{VELVET:'neutral'},to:'PELL',g:.1,d:.2,fx:[['deep',0]]});
B(7.5,{mu:'awe',lights:[0,1],lin:1,c:[[.4,2.4,8,.2,2.2,0,36],[.2,5.0,12.6,.1,5.2,-14,50]],p:{PELL:at(-1.15,.6,2.6,{mood:'soft'}),VELVET:at(1.45,.8,3.0,{mood:'shock',helm:1})},lk:{PELL:[0,3,-9],VELVET:[0,3,-9]},fx:[['deep',0],['ding',.4],['tink',1.2],['tink',1.8],['tink',2.2]]});
L('WICK',"Is it moving? Is the queue moving?",{lights:1,p:{WICK:at(1.6,-.8,-.25,{mood:'worry'}),PELL:at(-1.15,.6,.45,{mood:'soft'}),VELVET:at(-3.6,1.0,.6,{mood:'shock',helm:1})},c:'mcu:WICK',f:{WICK:'happy'},a:{WICK:'fret'},to:'PELL',g:.2,d:.3,fx:[['deep',0]]});
L('PELL',"After I had waited a while, somebody stood behind me. And then somebody stood behind them.",{lights:1,p:{WICK:null,VELVET:at(1.45,.8,-.5,{mood:'shock',helm:1})},c:[[-.2,2.6,8.6,.1,2.1,0,34],[-.1,2.5,7.8,.1,2.1,0,34]],to:'VELVET',lk:{VELVET:'PELL'},fx:[['deep',0]]});
L('VELVET',"What are they waiting for?",{lights:1,c:'mcu:VELVET',f:{VELVET:'worry'},to:'PELL',fx:[['deep',0]]});
L('PELL',"I don't think they know. It just looked like a nice queue.",{lights:1,c:'mcu:PELL',f:{PELL:'soft'},to:'VELVET',g:.4,d:.4,fx:[['deep',0]]});
B(2.2,{lights:1,c:'ms:VELVET',a:{VELVET:'offer'},f:{VELVET:'neutral'},lk:{VELVET:[.6,1.8,3]},fx:[['deep',0],['tink',.6]]});
L('VELVET',"It is warm. Your lamps are warm.",{lights:1,c:'cu:VELVET',f:{VELVET:'worry'},to:'PELL',g:.3,d:.4,fx:[['deep',0]]});
L('PELL',"Yes. We hold them up against the door. It seemed so cold, up there.",{lights:1,c:'cu:PELL',f:{PELL:'soft'},to:'VELVET',g:.3,d:.8,fx:[['deep',0]]});
L('VELVET',"You are the warm.",{lights:1,mu:'stop',c:'cu:VELVET',f:{VELVET:'sad'},to:'PELL',g:.7,d:1.0,fx:[['deep',0]]});
L('NARR',"I had stolen it. I had pumped it up a hundred floors. And all that time, it was only somebody leaving a light on for us.",{lights:1,mu:'awe',c:[[1.6,2.7,7,.4,2.3,-2,36],[1.0,3.7,10.4,.2,4.4,-12,46]],p:{PELL:at(-1.15,.6,.9,{mood:'soft'})},lk:{VELVET:[0,3.4,-9],PELL:'VELVET'},g:.4,d:.8,fx:[['deep',0]]});
// air
B(1.8,{lights:1,mu:'tense',c:'cu:VELVET',f:{VELVET:'shock'},airout:1,lk:{VELVET:[1,2.6,8]},an:-.1,fx:[['deep',0],['alarmlow',.1],['bubble',.8]]});
L('VELVET',"Oh. That was four minutes.",{lights:1,c:'mcu:VELVET',airout:1,f:{VELVET:'scared'},to:null,lk:{VELVET:[1,2.6,8]},d:.2,fx:[['deep',0]]});
B(1.6,{lights:1,c:[-.1,2.4,8.2,.4,1.8,.4,34],a:{VELVET:'faint',PELL:'gasp'},f:{PELL:'shock'},lk:{PELL:'VELVET'},fx:[['deep',0],['thud',.8]]});
L('PELL',"Excuse me, everybody! I'm terribly sorry! Might we push in, just this once?",{lights:1,mu:'chase2',c:'ms:PELL',a:{PELL:'panic'},f:{PELL:'scared'},p:{VELVET:null},to:null,lk:{PELL:[2,2.4,-4]},fx:[['deep',0]]});
scene('deep',{VELVET:at(0,1.2,0,{mood:'sleep',helm:1,y:2,mode:'lie',ry:1.1})},{swarm:1});
B(4.8,{open:1,c:[[3.0,2.6,9.4,0,3.4,1,42],[2.0,13.2,10,0,15.4,1,44]],lin:1,m:{VELVET:{x:0,z:1.2,y:16.5,slide:1,keep:1,lin:1}},fx:[['deep',0],['rush',.2],['bubble',.5],['bubble',1.4],['bubble',2.4]]});

// ===== 11. ONE MOMENT
scene('hall',{PIM:up(-1.35,{mood:'worry'}),GWEN:up(.9,{mood:'worry'}),BERT:up(3.0,{mood:'scared'}),MOSS:at(4.9,-1.4,-.3,{mode:'soak',y:-.35,mood:'soft'})},{clock:5.6});
L('PIM',"It's been five minutes. Why is it glowing?",{glow:[0,.7],c:[[0,3.6,6.4,0,1.7,-4,40],[0,3.4,5.2,0,1.7,-4,40]],f:{PIM:'scared'},to:null,lk:{PIM:[0,.8,0],GWEN:[0,.8,0],BERT:[0,.8,0],MOSS:[0,1,1.4]},fx:[['rumble',0]]});
B(3.6,{glow:[.7,1],pops:1,mu:'awe',lin:1,p:{VELVETWET:at(-1.0,.9,.2,{mode:'soak',y:-1.9,mood:'sleep'}),PELL:at(.9,.9,-.2,{mode:'soak',y:-2.4,mood:'worry'})},m:{VELVETWET:{x:-1.0,z:.9,y:.05,slide:1,keep:1,w:.7,d:1.5},PELL:{x:.9,z:.9,y:-.05,slide:1,keep:1,w:.9,d:1.8}},c:[[0,4.4,12.4,0,1.6,-1,38],[0,3.6,9.6,0,1.7,-1,38]],a:{PIM:'cheer',BERT:'panic',GWEN:'gasp'},f:{PIM:'joy'},lk:{PIM:'VELVETWET',GWEN:'PELL',BERT:'PELL',MOSS:'VELVETWET',PELL:'VELVETWET'},fx:[['splash',.8],['splash',1.2],['cheer',1.4]]});
L('VELVET',"Pim. It was warm because of them. The whole time.",{as:'VELVETWET',glow:1,swim:1,p:{VELVETWET:{mood:'worry'}},c:'mcu:VELVETWET',f:{VELVETWET:'happy'},to:null,lk:{VELVETWET:[-1,2.4,6]},g:.4,d:.4});
L('BERT',"How many of them are there?",{glow:1,swim:1,c:[[0,5,13,0,1.6,-1,40],[0,4.6,12,0,1.6,-1,40]],a:{BERT:'point'},f:{BERT:'shock'},to:null,lk:{BERT:[0,1,1],PIM:[0,1,1],GWEN:[0,1,1]},fx:[['splash',.2]]});
L('GWEN',"None of these people have reservations.",{glow:1,swim:1,mu:'stop',c:'mcu:GWEN',f:{GWEN:'shock'},to:null,lk:{GWEN:[0,1,1]},g:.3});
L('WICK',"What's a reservation?",{glow:1,swim:1,p:{WICK:at(3.1,.6,-.2,{mode:'soak',y:0,mood:'worry'}),MOSS:at(5.1,-1.8,-.35,{mode:'soak',y:-.35,mood:'soft'})},c:'mcu:WICK',f:{WICK:'worry'},to:null,lk:{WICK:[1.6,2.4,6]},g:.3,d:.4});
B(2.0,{glow:1,swim:1,c:'cu:GWEN',twg:1,f:{GWEN:'worry'},lk:{GWEN:[0,1.6,0]},fx:[['creak',.3],['tick',1]]});
L('GWEN',"Walk-ins welcome.",{glow:1,swim:1,mu:'finale2',c:'mcu:GWEN',f:{GWEN:'joy'},to:null,lk:{GWEN:[0,1.6,1]},g:.2,d:.3});
B(2.4,{glow:1,swim:1,c:[[0,4.4,12.4,0,1.6,-1,38],[-.4,4,11.4,0,1.6,-1,38]],a:{PIM:'cheer',GWEN:'cheer',BERT:'cheer',WICK:'cheer'},f:{PIM:'joy',GWEN:'joy',BERT:'joy',WICK:'joy',PELL:'happy'},lk:{},fx:[['cheer',0],['splash',.3]]});
L('PELL',"Excuse me. The young lady. Is she still here?",{glow:1,swim:1,mu:'stop',c:'mcu:PELL',f:{PELL:'worry'},to:null,lk:{PELL:[-.6,2.2,6]},g:.4,d:.5});
L('PELL',"She said one moment.",{glow:1,swim:1,c:'cu:PELL',f:{PELL:'worry'},to:null,lk:{PELL:[-.6,2,6]},g:.3,d:1.0});
// Dolores arrives; nobody interrupts
B(5.6,{glow:1,swim:1,mu:'moment',p:{WICK:null,MOSS:at(4.9,-1.4,-.35,{mode:'soak',y:-.35,mood:'soft'}),DOLORES:at(-7.6,5.4,.5,{mood:'soft',act0:'tow'})},otw2:1,m:{DOLORES:{x:-3.6,z:5.5,lin:1,keep:1}},c:[[-3.4,2.8,13,-4.6,1.8,3.6,36],[-1.8,2.8,12.4,-2.4,1.7,3,36]],lin:1,lk:{PELL:'DOLORES',VELVETWET:'DOLORES',PIM:'DOLORES',GWEN:'DOLORES',BERT:'DOLORES',MOSS:'DOLORES',DOLORES:[-1,1.9,9]},f:{PIM:'neutral',GWEN:'neutral',BERT:'neutral',PELL:'neutral'},fx:[['slowsteps',.2]]});
B(2.2,{glow:1,swim:1,otw2:1,c:[[-1.6,3.0,-1.6,-1.4,2.2,-5.9,40],[-1.2,3.0,-1.9,-1.0,2.2,-5.9,40]],lk:{PIM:[-1,1.6,4],GWEN:[-1,1.6,4],BERT:[-1,1.6,4]},f:{PIM:'worry',GWEN:'worry',BERT:'sad'},a:{PIM:'hold'}});
L('PIM',"Dolores, do you want us to...",{glow:1,swim:1,otw2:1,c:'mcu:PIM',f:{PIM:'worry'},to:null,lk:{PIM:[-1,1.6,4]},g:.1,d:.02});
L('VELVET',"Let her finish.",{as:'VELVETWET',glow:1,swim:1,otw2:1,c:'cu:VELVETWET',f:{VELVETWET:'soft'},to:null,lk:{VELVETWET:'DOLORES'},g:.1,d:.7});
B(3.4,{glow:1,swim:1,otw2:1,p:{VELVETWET:at(-4.2,-.6,.4,{mode:'soak',y:.05,mood:'soft'}),PELL:at(.7,2.2,-.55,{mode:'soak',y:-.05,mood:'worry'}),DOLORES:at(-2.6,5.2,.5,{mood:'soft',act0:'tow'})},m:{DOLORES:{x:-1.35,z:4.75,lin:1,keep:1}},c:[[-.4,2.7,11.4,-.5,1.7,3.6,32],[-.4,2.5,10.0,-.4,1.7,3.6,32]],lk:{PELL:'DOLORES',DOLORES:[1.6,1.8,7]},fx:[['slowsteps',0]]});
L('DOLORES',"Sorry... to keep you... waiting.",{glow:1,swim:1,otw2:1,c:'mcu:DOLORES',f:{DOLORES:'sad'},to:'PELL',g:.7,d:1.0});
B(1.8,{glow:1,swim:1,otw2:1,an:.55,c:'cu:PELL',f:{PELL:'soft'},lk:{PELL:[-.8,1.9,7]}});
L('PELL',"Not at all. I've only just got here.",{glow:1,swim:1,otw2:1,an:.55,c:'cu:PELL',f:{PELL:'happy'},to:null,lk:{PELL:[-.8,1.9,7]},g:.2,d:1.0});
B(3.6,{glow:1,swim:1,givet:1,c:[[-.4,2.6,10.4,-.4,1.8,3.6,30],[-.4,2.5,9.2,-.4,1.8,3.6,30]],a:{DOLORES:'offer2'},f:{DOLORES:'happy',PELL:'happy'},lk:{PELL:'DOLORES',DOLORES:[1.4,1.8,6.4]},fx:[['towel',1.9]]});
B(2.6,{glow:1,swim:1,pt:1,c:'cu:DOLORES',f:{DOLORES:'happy'},lk:{DOLORES:'PELL'},tear:'DOLORES'});
L('DOLORES',"How... is... the water?",{glow:1,swim:1,pt:1,c:'mcu:DOLORES',f:{DOLORES:'happy'},to:'PELL',g:.2,d:.5});
L('PELL',"It's lovely and warm.",{glow:1,swim:1,pt:1,an:.55,c:'mcu:PELL',f:{PELL:'joy'},to:null,lk:{PELL:[-.8,1.9,7]},g:.4,d:.9});

// ===== 12. MORNING
scene('hall',{MOSS:at(1.6,.5,-.05,{mode:'soak',y:-.35,mood:'soft'}),VELVETWET:at(-1.5,.5,.1,{mode:'soak',y:.05,mood:'soft'}),PELL:at(4.0,-.9,-.35,{mode:'soak',y:-.05,mood:'soft'}),WICK:at(-4.0,-1.0,.35,{mode:'soak',y:0,mood:'happy'}),GWEN:up(2.4,{mood:'proud'}),PIM:up(-.4,{mood:'happy'}),BERT:up(-2.6,{mood:'happy'}),DOLORES:at(3.7,5.1,-.45,{mood:'soft'})},{day:1,clock:7,glow:.25,swim:1,pt:1});
L('GWEN',"Now serving number two!",{mu:'finale2',fadeIn:.6,c:[[0,6.4,15,0,2.2,-3,40],[0,4.6,12.6,0,1.9,-2,38]],a:{GWEN:'up',WICK:'cheer'},f:{GWEN:'joy',WICK:'joy'},to:null,g:.9,fx:[['birds',0],['ding',.5]]});
L('WICK',"It's moving! It's moving!",{c:'mcu:WICK',f:{WICK:'joy'},a:{WICK:'cheer'},to:null,lk:{WICK:[-3,2,6]}});
L('NARR',"I still hate water. I would like that remembered.",{c:'mcu:VELVETWET',f:{VELVETWET:'suspicious'},lk:{VELVETWET:[-1.4,2.4,9]},an:0,d:.3});
B(1.8,{c:'cu:VELVETWET',an:0,a:{VELVETWET:'melt'},f:{VELVETWET:'soft'},lk:{VELVETWET:null},fx:[['purr',0]]});
B(3.2,{mu:'stop',c:'ms:DOLORES',a:{DOLORES:'raise'},hr:[.8,1],f:{DOLORES:'neutral'},lk:{DOLORES:[3,2,7]},fx:[['creak',.2],['ding',2.4]]});
L('DOLORES',"I would like... to say... something.",{hr:[1,1],a:{DOLORES:'raise'},c:'mcu:DOLORES',f:{DOLORES:'neutral'},to:null,lk:{DOLORES:[3,2.2,8]},g:.4,d:.4});
L('VELVET',"Take your time.",{as:'VELVETWET',c:[[0,4.4,12.4,0,1.7,-1,38],[.2,4.2,11.8,.4,1.7,-1,38]],hr:[1,1],a:{DOLORES:'raise'},f:{VELVETWET:'soft'},lk:{MOSS:'DOLORES',VELVETWET:'DOLORES',PELL:'DOLORES',WICK:'DOLORES',GWEN:'DOLORES',PIM:'DOLORES',BERT:'DOLORES',DOLORES:[1,2,3]},to:null,d:.3});
B(3.0,{hr:[1,1],a:{DOLORES:'raise'},c:'cu:DOLORES',f:{DOLORES:'neutral'},lk:{DOLORES:[4.6,3.4,8]},fx:[['tick',.3],['tick',1.3],['tick',2.3]]});
L('DOLORES',"I... for... got.",{hr:[1,.6],a:{DOLORES:'raise'},c:'cu:DOLORES',f:{DOLORES:'happy'},to:null,lk:{DOLORES:[3,2.2,8]},g:.3,d:.8});
L('MOSS',"No rush.",{mu:'finale2',c:'mcu:MOSS',dy:-.2,f:{MOSS:'soft'},to:null,lk:{MOSS:[3,2,6]},g:.3,d:.7});
scene('deep',{},{});
L('NARR',"There is a door at the bottom of our swimming pool.",{open:1,mu:'moment',c:[[2.6,3.2,10,-1.4,2,-1,38],[1.2,2.6,7,-1.8,2,-1.2,36]],g:.6,d:.4,fx:[['deep',0],['bubble',1]]});
L('NARR',"We don't lock it.",{open:1,c:[[1.2,2.6,7,-1.8,2,-1.2,36],[-.6,2.3,3.4,-2.1,2.1,-1.4,34]],g:.4,d:2.0,fadeOut:1,fx:[['deep',0]]});
B(5.5,{end:1,mu:'finale2',c:[0,0,0,0,0,0]});
