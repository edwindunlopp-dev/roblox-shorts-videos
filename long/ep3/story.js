// EPISODE 3 - "He Drove 900 Miles to Fight a One-Star Review". A there-and-back road trip, led by Chef Odo (walrus) and Tilda (mole, dishwasher).
// Shape: he drives PAST four people who love his soup on the way out; on the way home he stops for each of them. Nobody notices Moss at table nine in the first dining shot.
// Extra flags: mile:N = road sign overlay, rev:{} = review card, board = counter on the kitchen wall, bio = road scenery, sp = road speed, hatq = hat height (1 = proud, 0 = flat).
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});
const F=[0,2.6,30];// looking ahead down the road
const T0=(o={})=>at(-.88,.05,0,{mode:'sit',y:1.12,mood:'neutral',look:F,act0:'drive',...o}),O0=(o={})=>at(.92,-.05,0,{mode:'sit',y:.72,mood:'firm',look:F,act0:'fold',...o});// their seats in the car
const rides=(dx,dz,a={},b={})=>{const t=T0(a),o=O0(b);t.x+=dx;t.z+=dz;o.x+=dx;o.z+=dz;return{TILDA:t,ODO:o}};

// ===== 1. ONE MORE
scene('kit',{ODO:at(-.3,-.5,.1,{mood:'worry'}),TILDA:at(4.3,-.6,-.35,{y:.5,mood:'soft',act0:'wash'})},{board:9999});
L('ODO',"One more. One more five-star review, and I will finally be happy.",{mu:'bistro',fadeIn:.3,g:.9,d:.3,c:[[.6,3.2,10.6,-.1,2.9,-1,34],[.2,3.1,7.0,-.3,2.95,-1,32]],lk:{ODO:[-2.6,4.9,.4],TILDA:[4.4,1,2]},a:{ODO:'fret'}});
L('TILDA',"Chef? All the bowls came back empty again.",{c:'ms:TILDA',an:-.25,to:'ODO',d:.15});
L('ODO',"Not now, Tilda.",{c:'mcu:ODO',f:{ODO:'worry'},lk:{ODO:[-2.6,4.9,.4]},g:.08,d:.35});
scene('dine',{PIG:at(-5.0,-1.5,.3,{mood:'joy',act0:'eat'}),RAB:at(-3.3,-1.6,-.2,{mood:'joy',act0:'eat'}),BEAR:at(.9,-1.7,.2,{mood:'soft',act0:'eat'}),DUCK:at(2.7,-1.7,-.25,{mood:'soft',act0:'eat'}),SHEEP:at(4.2,-.7,-.4,{mood:'soft',act0:'eat'}),MOSS:at(7.0,-3.0,-.5,{mood:'calm',act0:'eat',look:[6.4,1.4,0]})});
B(4.0,{c:[[-3.4,4.2,13,0,2.4,-2,38],[3.0,3.4,11.4,1.6,2.1,-2,38]],look0:1,fx:[['slurp',.3],['slurp',1.6],['clink',2.3],['slurp',2.9]]});
L('PIG',"I'm crying. It's soup, and I'm crying.",{c:'mcu:PIG',a:{PIG:'hold'},f:{PIG:'sad'},tear:'PIG',to:'RAB'});
L('RAB',"I named my son after this soup.",{c:'mcu:RAB',an:.4,f:{RAB:'proud'},to:'PIG'});
L('PIG',"You named him Soup?",{c:'mcu:PIG',f:{PIG:'neutral'},to:'RAB',g:.3});
L('RAB',"Leek.",{c:'cu:RAB',an:.45,f:{RAB:'soft'},to:'PIG',g:.45,d:.6});
B(1.8,{rev:{n:'Pig',av:'pig',s:5,x:'I cried. In a good way.',grow:1},fx:[['tap',.15],['tap',.35],['tap',.55],['tap',.75],['tap',.95],['ding',1.1]]});
scene('kit',{ODO:at(-.3,-.5,.1,{mood:'shock'}),TILDA:at(4.3,-.6,-.35,{y:.5,mood:'happy'})},{board:10000});
B(2.6,{flip:1,confetti:1,mu:'stop',c:[[.6,3.4,10.6,-.2,3,-1,36],[.3,3.3,9.4,-.3,3,-1,36]],a:{ODO:'cheer',TILDA:'clap'},f:{ODO:'joy',TILDA:'joy'},fx:[['ding',0],['fanfare',.25],['cheerbed',.4]]});
L('ODO',"Ten thousand! Ten thousand perfect reviews! I did it! I'm happy!",{c:'ms:ODO',a:{ODO:'cheer'},f:{ODO:'joy'},confetti:2,to:null});
L('TILDA',"How does it feel?",{c:'mcu:TILDA',f:{TILDA:'happy'},to:'ODO'});
L('ODO',"It's wonderful. It's like a warm...",{c:'mcu:ODO',f:{ODO:'happy'},lk:{ODO:[1,4,6]},d:0});
B(1.5,{c:'cu:ODO',f:{ODO:'neutral'},a:{ODO:'freeze'},lk:{ODO:[1,4,6]},fx:[['ping',.15]]});
L('ODO',"What was that?",{c:'cu:ODO',f:{ODO:'suspicious'},to:'TILDA',g:.1});
L('TILDA',"Nothing. Don't look at it.",{phone:'TILDA',a:{TILDA:'hold'},c:'mcu:TILDA',f:{TILDA:'scared'},to:'ODO'});
L('ODO',"Tilda. Is it a five?",{c:'mcu:ODO',f:{ODO:'worry'},to:'TILDA',g:.3});
L('TILDA',"It has... a star.",{phone:'TILDA',a:{TILDA:'hold'},c:'mcu:TILDA',f:{TILDA:'worry'},to:'ODO',g:.4,d:.4});
B(3.6,{rev:{n:'M.',av:'towel',s:1,x:'Soup.'},fx:[['thud',.1],['thud',1.0]]});
B(2.8,{c:[[-.1,3.7,4.6,-.3,3.6,-.5,34],[-.2,3.7,4.0,-.3,3.6,-.5,34]],f:{ODO:'sad'},hatq:[1,.12],lk:{ODO:[-.2,3,8]},fx:[['deflate',.3]]});
L('ODO',"Soup?",{c:'cu:ODO',hatq:[.12,.12],f:{ODO:'sad'},lk:{ODO:[-.2,2.6,8]},g:.4,d:.8});
B(3.0,{title:1,mu:'title',c:[0,3,10,0,2.6,0,36],fx:[['thud',0]]});

// ===== 2. THREE IN THE MORNING
scene('pantry',{ODO:at(-.9,-.9,-2.7,{mood:'suspicious',look:[-1,3,-3.6]})},{});
L('TILDA',"Chef? It's three in the morning. Have you been in the pantry all night?",{mu:'case',p:{TILDA:at(4.4,1.0,-1.0,{mood:'worry'})},c:[[2.4,3.4,11.4,.4,2.3,-1,36],[1.6,3.2,10.2,.2,2.3,-1,36]],m:{TILDA:{x:2.7,z:.9,ry:-1.0}},lk:{TILDA:'ODO'},fx:[['creak',0]]});
L('ODO',"Look at it, Tilda. Look at what they wrote.",{p:{ODO:at(-.6,-.5,.7,{mood:'suspicious'})},c:'ms:ODO',a:{ODO:'pointR'},to:'TILDA'});
L('TILDA',"They wrote soup.",{c:'mcu:TILDA',f:{TILDA:'neutral'},lk:{TILDA:[-1,3.4,-3.6]},g:.3});
L('ODO',"They wrote soup, period. With a period! Who does that to a person?",{c:[[-1.0,3.5,4.4,-1.0,3.4,-3.6,34],[-1.0,3.5,1.6,-1.0,3.45,-3.6,34]],p:{ODO:at(-3.0,-.4,.9,{mood:'suspicious'})}});
L('ODO',"Not nice soup. Not bad soup. Just soup. It's the coldest word I have ever read.",{c:'cu:ODO',f:{ODO:'worry'},to:'TILDA'});
L('TILDA',"Maybe they were in a hurry.",{c:'mcu:TILDA',to:'ODO'});
L('ODO',"To destroy me. Yes!",{c:'mcu:ODO',f:{ODO:'angry'},to:'TILDA',a:{ODO:'fret'}});
L('TILDA',"You have ten thousand good ones, Chef. Let me read you one.",{card:1,c:'ms:TILDA',a:{TILDA:'hold'},f:{TILDA:'soft'},to:'ODO',mu:'stop'});
L('TILDA',"Dear Chef. The night my eggs hatched, I was...",{card:1,c:'cu:TILDA',a:{TILDA:'hold'},f:{TILDA:'soft'},lk:{TILDA:[2.5,1.2,3]},d:0});
L('ODO',"Not now, Tilda!",{mu:'case',c:'mcu:ODO',f:{ODO:'angry'},g:0});
L('ODO',"The name is M. The picture is a towel. What kind of monster is a towel?",{c:[[-2.0,2.9,8.2,-1.9,2.7,-1,34],[-2.0,2.9,7.4,-1.9,2.7,-1,34]],a:{ODO:'pointR'},f:{ODO:'suspicious'},lk:{ODO:[1,3,3]}});
L('TILDA',"There is an address. It just says, the end of the road.",{c:'mcu:TILDA',phone:'TILDA',a:{TILDA:'hold'},lk:{TILDA:[2.4,1.4,3]},f:{TILDA:'neutral'}});
L('ODO',"How far?",{c:'cu:ODO',f:{ODO:'firm'},to:'TILDA',g:.4});
L('TILDA',"Nine hundred miles. But nobody would ever drive nine hundred...",{c:'mcu:TILDA',f:{TILDA:'worry'},to:'ODO',d:0});
L('ODO',"Get the car.",{mu:'stop',c:'cu:ODO',an:0,f:{ODO:'firm'},to:'TILDA',g:.05,d:.7,hatq:[.12,1],fx:[['inflate',.3]]});
L('ODO',"I'm going to find that monster, and I'm going to make them eat it again.",{c:[[-2.6,2.6,6.4,-2.9,3.1,-.4,32],[-2.6,2.5,5.2,-2.9,3.2,-.4,32]],f:{ODO:'firm'},lk:{ODO:[-1.6,3.6,8]},d:.5,fx:[['fanlow',.1]]});

// ===== 3. THE ROAD OUT
scene('road',{...rides(0,0)},{bio:'green',sp:7});
B(3.8,{mu:'road',mile:1,c:[[8.6,3.6,8.4,0,2.0,0,36],[3.2,3.2,9.6,0,2.2,0,36]],fx:[['engine',0],['honk',1.2]]});
L('TILDA',"Do you want to take the hat off, Chef? It's catching the wind.",{c:'two:TILDA,ODO',z:1.05,dy:.1,to:'ODO',a:{TILDA:'drive'},fx:[['engine',0]]});
L('ODO',"The hat stays. Without the hat, I'm just a walrus.",{c:'mcu:ODO',to:'TILDA',f:{ODO:'proud'},an:-.1,fx:[['engine',0]]});
L('TILDA',"Why does the soup get the good seat?",{c:[[-.12,3.6,1.7,0,2.45,-1.3,44],[-.12,3.35,1.15,0,2.4,-1.3,44]],lk:{TILDA:[0,3,-1],ODO:F},fx:[['engine',0]]});
L('ODO',"The soup has an appointment.",{c:'cu:ODO',f:{ODO:'smug'},an:-.1,lk:{ODO:F},fx:[['engine',0]],d:.4});
L('TILDA',"What if somebody gets hungry on the way?",{c:'mcu:TILDA',to:'ODO',a:{TILDA:'drive'},fx:[['engine',0]]});
L('ODO',"This soup has one customer. Nobody touches it. Not a spoon. Not a sniff.",{c:'mcu:ODO',f:{ODO:'firm'},a:{ODO:'fold'},to:'TILDA',an:-.1,fx:[['engine',0]]});
L('ODO',"And it must be hot. If it gets there cold, the monster wins.",{gau:1,c:[[-.26,3.0,.75,-.06,2.38,-.7,42],[-.24,2.85,.45,-.06,2.32,-.7,42]],fx:[['engine',0],['tick',.6],['tick',1.2]]});
B(2.0,{c:'cu:TILDA',squint:1,a:{TILDA:'drivelean'},f:{TILDA:'suspicious'},lk:{TILDA:F},fx:[['engine',0]]});
L('ODO',"Tilda. How well can you see?",{c:'mcu:ODO',f:{ODO:'worry'},to:'TILDA',an:-.1,fx:[['engine',0]]});
L('TILDA',"I'm a mole, Chef.",{c:'mcu:TILDA',a:{TILDA:'drive'},f:{TILDA:'soft'},lk:{TILDA:F},g:.35,d:.5,fx:[['engine',0]]});
B(2.2,{lin:1,swerve:1,c:[[0,4.4,13,0,2,0,38],[0,4.4,12.4,0,2,0,38]],a:{ODO:'panic'},f:{ODO:'shock'},fx:[['engine',0],['skid',.4],['honk',.7],['scream',.5]]});

// ===== 4. MILE 112, THE TOLL BOOTH
scene('toll',{...rides(-2.0,0,{},{}),DOT:at(2.9,-.3,-.5,{y:.75,mood:'neutral'})});
B(2.6,{mile:112,c:[[-5,4.4,13,.2,2.4,0,36],[-3.4,3.8,11.4,.4,2.4,0,36]],lk:{DOT:'ODO',ODO:'DOT',TILDA:'DOT'},fx:[['skid',0],['ding',.9]]});
L('DOT',"Two coins, please.",{c:'mcu:DOT',to:'ODO'});
L('DOT',"Wait. That hat. Are you Chef Odo? From the soup place?",{c:'cu:DOT',f:{DOT:'shock'},to:'ODO',g:.35});
L('ODO',"Is there a faster lane?",{c:'mcu:ODO',f:{ODO:'tired'},to:'DOT',z:1.1});
L('DOT',"The night my eggs hatched, all six of them, I couldn't cook, I couldn't sleep, and then my sister brought me your...",{chicks:1,c:[[2.0,3.3,6.6,2.7,2.75,0,34],[2.1,3.2,5.6,2.75,2.75,0,34]],f:{DOT:'joy'},a:{DOT:'clasp'},lk:{DOT:[0,3,6]},d:0,fx:[['chicks',.6]]});
L('ODO',"Madam. I am in the middle of a revenge.",{chicks:1,c:'mcu:ODO',f:{ODO:'firm'},to:'DOT',g:0,z:1.1});
B(1.7,{chicks:1,mu:'stop',c:'cu:DOT',f:{DOT:'worry'},lk:{DOT:'ODO'}});
L('DOT',"Oh. Is that the soup? It smells just like that night.",{chicks:1,c:'mcu:DOT',f:{DOT:'soft'},lk:{DOT:[-2,3,-1]}});
L('ODO',"It's taken.",{chicks:1,c:'cu:ODO',f:{ODO:'firm'},lk:{ODO:F},g:.3,d:.4});
B(3.4,{mu:'road',chicks:2,gate:1,lin:1,drive:[0,16,1.1],c:[[1.6,3.4,8.2,2.5,2.6,0,34],[1.7,3.3,7.4,2.6,2.6,0,34]],f:{DOT:'sad'},lk:{DOT:[-2,2.4,14]},fx:[['ding',.1],['engine',.6],['chicks',1.6]]});
scene('road',{...rides(0,0)},{bio:'green',sp:8});
L('TILDA',"She was about to say something nice.",{c:'mcu:TILDA',a:{TILDA:'drive'},f:{TILDA:'worry'},to:'ODO',fx:[['engine',0]]});
L('ODO',"I know what nice sounds like, Tilda. It's all the same. You only learn from the ones who hate you.",{c:'mcu:ODO',an:-.1,f:{ODO:'firm'},lk:{ODO:F},fx:[['engine',0]]});

// ===== 5. MILE 340, THE DESERT
scene('road',{...rides(0,0,{mood:'tired'},{mood:'tired',act0:null})},{bio:'desert',sp:6});
B(3.2,{mu:'desert',mile:340,hatq:[.5,.5],c:[[-9,3.0,8.6,0,2.0,0,38],[-5.4,2.9,9.6,0,2.2,0,38]],smoke:1,fx:[['engine',0],['hiss',.8]]});
scene('gas',{...rides(-3.0,-.4,{act0:null,mood:'tired'},{mood:'tired',act0:null}),CLEM:at(2.6,.7,-.55,{mood:'calm'})},{});
L('ODO',"Water for the engine! Quickly!",{smoke:1,hatq:[.5,.5],c:[[-1.8,3.5,12.4,-.3,2.3,0,36],[-1.2,3.4,11.4,-.2,2.3,0,36]],to:'CLEM',f:{ODO:'worry'},fx:[['hiss',0]]});
L('CLEM',"Can't help you. Haven't seen any water since March.",{c:'mcu:CLEM',to:'ODO',g:.7});
L('TILDA',"What do you drink?",{smoke:1,c:'mcu:TILDA',to:'CLEM',f:{TILDA:'worry'}});
L('CLEM',"I had a drink. In March.",{c:'cu:CLEM',to:'TILDA',g:.6,d:.4});
B(2.8,{smoke:1,c:[[-2.9,3.6,5.4,-3.0,2.9,-1.4,34],[-3.0,3.5,4.4,-3.0,2.9,-1.4,34]],lk:{TILDA:[-3,3,-1.5],ODO:[-3,3,-1.5]},fx:[['bubble',.4],['bubble',1.6]]});
L('ODO',"No.",{smoke:1,c:'cu:ODO',f:{ODO:'firm'},to:'TILDA',g:.2});
L('TILDA',"It's mostly water, Chef.",{smoke:1,c:'mcu:TILDA',to:'ODO',f:{TILDA:'neutral'}});
L('ODO',"It is mostly leek!",{smoke:1,c:'mcu:ODO',f:{ODO:'shock'},to:'TILDA',a:{ODO:'gaspy'}});
L('CLEM',"I know you. My brother and me hadn't talked in eleven years. Then we got the last table at your place, and there was only one...",{c:[[2.0,2.9,6.4,2.5,2.55,.7,32],[2.1,2.9,5.6,2.5,2.6,.7,32]],lk:{CLEM:[-1,3.4,8]},f:{CLEM:'soft'},d:0});
L('ODO',"Sir. Is there water, or is there not?",{smoke:1,c:'mcu:ODO',f:{ODO:'angry'},to:'CLEM',g:0});
B(1.8,{c:'cu:CLEM',f:{CLEM:'calm'},lk:{CLEM:'ODO'},mu:'stop',fx:[['windlow',0]]});
L('CLEM',"There's mine. Last bottle. I was saving it for something special.",{bottle:'CLEM',c:'ms:CLEM',a:{CLEM:'offer'},to:'ODO',g:.3,d:.3});
L('ODO',"Finally! Drive, Tilda!",{mu:'desert',bottle:'ODO',a:{ODO:'up'},f:{ODO:'happy'},hatq:[.5,1],c:'mcu:ODO',to:'TILDA'});
L('TILDA',"Thank you, sir! I'm sorry! Thank you!",{drive:[.4,15,1.4],lin:1,a:{TILDA:'wave'},f:{TILDA:'worry'},to:'CLEM',c:[[-1.0,3.4,12.4,-.6,2.2,0,38],[-.6,3.3,12.0,-.1,2.2,0,38]],fx:[['engine',.2]]});
L('CLEM',"...spoon.",{c:'mcu:CLEM',p:{TILDA:null,ODO:null},nocar:1,lk:{CLEM:[-3,2.2,9]},f:{CLEM:'tired'},g:1.0,d:.9,fx:[['windlow',0]]});

// ===== 5b. MILE 475, NIGHT. Why one word hurts
scene('road',{...rides(0,0,{mood:'soft',act0:null,look:[-2,9,12]},{mood:'worry',act0:null,look:[0,3,-1.4],ry:-.5})},{bio:'night',sp:0});
B(3.4,{mu:'night',mile:475,c:[[-3,7.4,13,0,7.6,-8,40],[-1.6,3.6,10.6,0,2.7,0,36]],fx:[['crickets',0],['crickets',1.7]]});
L('ODO',"Good evening. Are you the monster? No. Too friendly.",{c:'mcu:ODO',an:.2,f:{ODO:'firm'},lk:{ODO:[-.2,3,-1.4]},g:.3,fx:[['crickets',0]]});
L('TILDA',"Who are you talking to?",{c:'mcu:TILDA',f:{TILDA:'neutral'},to:'ODO'});
L('ODO',"The soup. We are rehearsing.",{c:'mcu:ODO',an:-.1,f:{ODO:'proud'},to:'TILDA',d:.5});
L('TILDA',"Chef? Why does this one bother you so much?",{c:'mcu:TILDA',f:{TILDA:'worry'},to:'ODO',g:.7,fx:[['crickets',0]]});
L('ODO',"When I was small, I cooked for my father, every Sunday. He never said much. Just one word.",{c:[[1.5,3.4,5.6,1.0,2.9,0,32],[1.4,3.4,4.7,.95,2.95,0,32]],f:{ODO:'sad'},lk:{ODO:[1.5,4.4,8]},g:.8,d:.3});
L('TILDA',"What word?",{c:'cu:TILDA',f:{TILDA:'soft'},to:'ODO',g:.3});
L('ODO',"Fine.",{c:'cu:ODO',an:-.1,f:{ODO:'sad'},lk:{ODO:[1.0,3.4,8]},g:.6,d:.7});
L('TILDA',"Fine is nice.",{c:'mcu:TILDA',f:{TILDA:'soft'},to:'ODO',g:.2});
L('ODO',"Is it? I've been trying to find out for thirty years.",{c:'mcu:ODO',an:-.1,f:{ODO:'worry'},lk:{ODO:[1.5,4.6,8]},g:.4,d:.8,fx:[['crickets',.6]]});
L('TILDA',"Was his bowl empty?",{c:'cu:TILDA',f:{TILDA:'neutral'},to:'ODO',g:.5,d:.4});
L('ODO',"What?",{c:'mcu:ODO',an:-.1,f:{ODO:'neutral'},to:'TILDA',g:.2});
L('TILDA',"When he said fine. Was the bowl empty?",{c:'mcu:TILDA',f:{TILDA:'soft'},to:'ODO',g:.2,d:.3});
B(2.4,{c:'cu:ODO',an:-.1,f:{ODO:'worry'},lk:{ODO:[1.0,3.4,8]},fx:[['crickets',.4]]});
L('ODO',"Go to sleep, Tilda.",{c:'two:TILDA,ODO',dy:.1,z:1.05,f:{ODO:'sad'},lk:{ODO:F},g:.3,d:.9});

// ===== 6. MILE 610, THE MONSTER OF THE MOUNTAIN
scene('road',{...rides(0,0,{mood:'scared'},{mood:'worry',act0:'shiver'})},{bio:'snow',sp:5});
L('TILDA',"Chef, I can't see the road!",{mu:'snow',mile:610,c:[[-4.6,3.6,11,0,2.2,0,36],[-3,3.4,9.8,0,2.2,0,36]],a:{TILDA:'drivelean'},to:null,fx:[['wind',0],['engine',0]]});
L('ODO',"Can you ever see the road?",{c:'mcu:ODO',an:-.1,to:'TILDA',fx:[['wind',0]]});
L('TILDA',"No. But this time I noticed.",{c:'mcu:TILDA',a:{TILDA:'drive'},f:{TILDA:'worry'},to:'ODO',g:.4,fx:[['wind',0]]});
B(1.6,{sp:0,stuck:1,sh:u=>u<.4?.1*(1-u/.4):0,c:[0,3.4,9.4,0,2.1,0,36],f:{ODO:'shock',TILDA:'shock'},a:{ODO:'gaspy',TILDA:'drive'},fx:[['thud',0],['wind',0],['tick',1.0]]});
L('ODO',"The soup! How hot is the soup?",{sp:0,stuck:1,c:'mcu:ODO',an:-.1,f:{ODO:'scared'},to:'TILDA',fx:[['wind',0]]});
L('TILDA',"It's going cold, Chef. So are we.",{sp:0,stuck:1,gau:2,c:[[-.26,3.0,.75,-.06,2.38,-.7,42],[-.24,2.85,.45,-.06,2.32,-.7,42]],fx:[['wind',0]]});
B(3.0,{sp:0,stuck:1,mu:'tense',p:{BRENDA:at(-1.0,-12,0,{mood:'angry',look:[0,3,8]})},m:{BRENDA:{x:-.35,z:-5.4,lin:1,ry:0}},c:[[0,2.7,9.0,.1,3.0,-2,38],[0,2.5,8.0,.1,3.3,-2,38]],f:{ODO:'scared',TILDA:'scared'},fx:[['wind',0],['stomp',.2],['stomp',1.1],['stomp',2.0]]});
B(1.3,{sp:0,stuck:1,p:{BRENDA:at(-.35,-3.7,0,{mood:'shock',act0:'loom',look:[0,3,8]})},c:[0,2.9,8.4,0,3.4,-2,40],a:{ODO:'gaspy',TILDA:'gaspy'},f:{ODO:'shock',TILDA:'shock'},sh:.04,fx:[['roar',0]]});
L('ODO',"Take the dishwasher! Leave the soup!",{sp:0,stuck:1,c:[[.1,3.5,8.2,.1,3.1,-1.5,34],[.1,3.5,7.6,.1,3.1,-1.5,34]],a:{ODO:'hugpot',TILDA:'gaspy'},f:{ODO:'scared',TILDA:'shock'},to:null,lk:{ODO:'BRENDA',TILDA:'ODO'}});
B(3.6,{sp:0,liftcar:3.85,lin:1,p:{BRENDA:at(0,0,-.9,{mood:'soft',act0:'lift',look:[-6,3,6]}),...rides(0,0,{y:1.12,mood:'shock',act0:'gaspy'},{y:.72,mood:'shock',act0:'gaspy'})},m:{},c:[[-1,3.6,14,0,3.4,0,40],[1.5,3.6,14,0,3.4,0,40]],mu:'snow',fx:[['wind',0],['stomp',.3],['stomp',1.2],['stomp',2.1],['stomp',3.0]]});

scene('cave',{BRENDA:at(2.9,-1.2,-.4,{mode:'sit',y:.1,mood:'worry'}),ODO:at(-2.9,-.4,.6,{mode:'sit',y:.5,mood:'scared',act0:'shiver'}),TILDA:at(-4.9,.2,.7,{mode:'sit',y:.6,mood:'worry'})},{});
L('BRENDA',"Sorry. I'm so sorry. I usually knock, but you didn't have a door.",{mu:'cozy',c:[[-1.2,4.2,13.4,-.4,2.4,-1,36],[-.8,3.9,12.2,-.3,2.4,-1,36]],to:'ODO',a:{BRENDA:'shy'},fx:[['fire',0]]});
L('ODO',"You're the monster of the mountain.",{c:'mcu:ODO',f:{ODO:'scared'},to:'BRENDA',fx:[['fire',0]]});
L('BRENDA',"Brenda.",{c:'mcu:BRENDA',f:{BRENDA:'soft'},a:{BRENDA:'wavelet'},to:'ODO',g:.4,d:.4,fx:[['fire',0]]});
L('BRENDA',"I put your soup by the fire. I didn't taste it. I only smelled it. It smells like being invited somewhere.",{c:[[1.2,3.3,8.6,1.5,2.4,-.8,36],[1.4,3.3,7.8,1.8,2.6,-.8,36]],f:{BRENDA:'soft'},lk:{BRENDA:[.4,1.2,.6]},g:.3,d:.4,fx:[['fire',0]]});
L('TILDA',"There are reviews of you, you know. Four thousand of them.",{phone:'TILDA',c:'mcu:TILDA',a:{TILDA:'hold'},f:{TILDA:'neutral'},to:'BRENDA',fx:[['fire',0]]});
L('TILDA',"Terrifying, one star. Too big, one star. It waved at us, one star.",{phone:'TILDA',c:'cu:TILDA',a:{TILDA:'hold'},f:{TILDA:'worry'},lk:{TILDA:[-4,1.8,4]},fx:[['fire',0]]});
L('BRENDA',"I was saying hello.",{c:'cu:BRENDA',f:{BRENDA:'sad'},to:'TILDA',g:.4,d:.5,fx:[['fire',0]]});
L('ODO',"Four thousand? I have one! One, and it's killing me! How do you sleep?",{c:'mcu:ODO',f:{ODO:'shock'},a:{ODO:'fret'},to:'BRENDA',fx:[['fire',0]]});
L('BRENDA',"Oh, I don't keep those. I keep this one.",{frame:'BRENDA',c:'ms:BRENDA',an:.1,a:{BRENDA:'hold'},f:{BRENDA:'happy'},to:'ODO',g:.3,fx:[['fire',0]]});
L('BRENDA',"She carried me all the way down. I never got to say thank you. Five stars.",{rev:{n:'A hiker',av:'boot',s:5,x:'She carried me all the way\ndown. I never got to say\nthank you.',wood:1},g:.4,d:.6,fx:[['fire',0]]});
L('BRENDA',"I say good night to it.",{frame:'BRENDA',c:'mcu:BRENDA',an:.05,a:{BRENDA:'hold'},f:{BRENDA:'soft'},lk:{BRENDA:[2.4,2.2,3]},g:.3,d:.4,fx:[['fire',0]]});
L('ODO',"But that's only one.",{c:'mcu:ODO',f:{ODO:'neutral'},to:'BRENDA',g:.4,fx:[['fire',0]]});
L('BRENDA',"I know. Isn't it lovely?",{frame:'BRENDA',c:'cu:BRENDA',an:.05,f:{BRENDA:'happy'},a:{BRENDA:'hold'},to:'ODO',g:.3,d:.5,fx:[['fire',0]]});
B(2.8,{c:'cu:ODO',f:{ODO:'worry'},lk:{ODO:[2,2.6,2]},fx:[['fire',0]]});
L('ODO',"No. No, no. It's different for me. I'm a professional.",{c:'mcu:ODO',f:{ODO:'firm'},to:'TILDA',fx:[['fire',0]]});
L('TILDA',"Chef. She could have one bowl.",{c:'mcu:TILDA',f:{TILDA:'worry'},to:'ODO',fx:[['fire',0]]});
L('ODO',"It has one customer!",{c:'mcu:ODO',f:{ODO:'angry'},a:{ODO:'fold'},to:'TILDA',d:.3,fx:[['fire',0]]});
scene('road',{BRENDA:at(3.6,-3.4,-.1,{mood:'soft',act0:'wave',look:[0,2.5,14]})},{bio:'snowday',sp:0,nocar:1});
B(3.4,{mu:'stop',c:[[0,3.2,9.8,1.8,2.6,-3,36],[0,3.5,13.4,1.6,2.4,-3,36]],lin:1,fx:[['windlow',0]]});

// ===== 7. MILE 880
scene('road',{...rides(0,0,{mood:'sad'},{mood:'worry'})},{bio:'coast',sp:6});
B(3.4,{mu:'quiet',mile:880,c:[[7.4,2.8,8.2,0,2.1,0,36],[6.2,2.8,9,0,2.1,0,36]],fx:[['engine',0],['gull',1.4]]});
L('ODO',"You're very quiet.",{c:'mcu:ODO',an:-.1,f:{ODO:'neutral'},to:'TILDA',fx:[['engine',0]]});
L('TILDA',"You weren't listening. So I stopped.",{c:'mcu:TILDA',a:{TILDA:'drive'},f:{TILDA:'sad'},lk:{TILDA:F},g:.6,d:.8,fx:[['engine',0]]});
B(1.8,{c:'cu:ODO',an:-.1,f:{ODO:'worry'},lk:{ODO:'TILDA'},fx:[['engine',0]]});
L('ODO',"How is the soup?",{c:'two:TILDA,ODO',dy:.1,z:1.05,f:{ODO:'neutral'},to:'TILDA',a:{TILDA:'drive'},fx:[['engine',0]]});
L('TILDA',"The soup is fine, Chef. Are you?",{c:'mcu:TILDA',a:{TILDA:'drive'},f:{TILDA:'worry'},to:'ODO',g:.3,d:.3,fx:[['engine',0]]});
L('ODO',"I will be. In twenty miles.",{c:'cu:ODO',an:-.1,f:{ODO:'firm'},lk:{ODO:F},g:.6,d:.7,fx:[['engine',0]]});

// ===== 8. THE END OF THE ROAD
scene('sea',{MOSS:at(-.8,-1.1,.05,{mode:'sit',y:.82,mood:'calm',look:[0,2.4,12]})},{});
B(3.4,{mu:'showdown',mile:900,lin:1,c:[[0,2.0,14,0,2.2,-2,36],[0,2.2,11,0,2.2,-2,34]],fx:[['waves',0],['gull',.7]]});
B(2.4,{p:{ODO:at(4.0,5.4,2.9,{mood:'firm',look:[-.8,2,-1]}),TILDA:at(5.6,5.9,2.8,{mood:'worry',look:[-.8,2,-1]})},m:{ODO:{x:3.2,z:2.9,ry:-2.3,lin:1}},pot:'ODO',a:{ODO:'carry'},c:[[.6,3.4,12.4,1.3,2.1,0,36],[.3,3.3,11.6,1.2,2.1,0,36]],fx:[['waves',0],['stompy',.1],['stompy',.9],['stompy',1.7]]});
B(1.5,{c:'cu:ODO',p:{ODO:at(2.9,1.0,-.75,{mood:'suspicious'}),TILDA:at(5.0,1.5,-.7,{mood:'worry'})},an:.1,lk:{ODO:'MOSS'},potstand:1,fx:[['waves',0]]});
B(1.7,{c:'cu:MOSS',an:.1,lk:{MOSS:'ODO'},potstand:1,fx:[['waves',0],['drip',.9]]});
L('ODO',"M.",{potstand:1,c:'mcu:ODO',f:{ODO:'firm'},to:'MOSS',g:.4,d:.3});
L('MOSS',"Moss.",{potstand:1,c:'mcu:MOSS',to:'ODO',g:.6,d:.3});
L('ODO',"Do you know who I am?",{potstand:1,c:'mcu:ODO',f:{ODO:'suspicious'},to:'MOSS'});
L('MOSS',"No.",{potstand:1,c:'cu:MOSS',to:'ODO',g:.6});
L('ODO',"I am the soup.",{potstand:1,c:'cu:ODO',f:{ODO:'firm'},to:'MOSS',g:.4,d:.5});
L('MOSS',"Hello, soup.",{potstand:1,c:'cu:MOSS',f:{MOSS:'soft'},to:'ODO',g:.7,d:.6});
L('ODO',"You wrote one word about me, and I have not slept for three days. Sit down!",{potstand:1,c:'ms:ODO',a:{ODO:'point'},f:{ODO:'angry'},to:'MOSS'});
L('MOSS',"I am.",{potstand:1,c:'mcu:MOSS',to:'ODO',g:.5,d:.3});
L('ODO',"Bowl! Spoon! Now eat it. Slowly. And tell me to my face.",{potstand:1,bowl:'MOSS',c:[[1.4,3.1,9.6,1.0,2.2,-.2,34],[1.2,3,8.8,.9,2.2,-.2,34]],p:{MOSS:{act0:'hold'}},a:{ODO:'point'},f:{ODO:'angry'},to:'MOSS',fx:[['clink',.2],['pour',.5]]});
B(4.2,{potstand:1,bowl:'MOSS',spoon:1,lin:1,mu:'showdown',c:[[-.7,2.9,5.0,-.75,2.65,-1,32],[-.7,2.85,3.6,-.75,2.7,-1,32]],a:{MOSS:'slowspoon'},lk:{MOSS:null},fx:[['tick',.2],['tick',1.2],['tick',2.2],['tick',3.2]]});
B(1.6,{potstand:1,bowl:'MOSS',c:'cu:ODO',f:{ODO:'scared'},twitch:'ODO',lk:{ODO:'MOSS'},fx:[['slurp',.2]]});
B(2.2,{potstand:1,bowl:'MOSS',mu:'stop',c:'cu:MOSS',a:{MOSS:'chew'},lk:{MOSS:[0,2.6,12]},fx:[['gull',.6],['gulp',1.5]]});
L('MOSS',"Good.",{potstand:1,bowl:'MOSS',c:'cu:MOSS',f:{MOSS:'soft'},to:'ODO',g:.5,d:.7});
L('ODO',"Good? Good?! Then why did you give me one star?!",{potstand:1,bowl:'MOSS',c:'mcu:ODO',f:{ODO:'angry'},a:{ODO:'fists'},to:'MOSS',sh:.012});
L('MOSS',"How many are there?",{potstand:1,bowl:'MOSS',c:'cu:MOSS',to:'ODO',g:.8,d:.3});
B(2.6,{potstand:1,bowl:'MOSS',c:[[-.2,3.0,8.8,1.6,2.4,0,34],[0,3.0,8.4,1.6,2.4,0,34]],f:{ODO:'shock',TILDA:'shock'},lk:{ODO:'MOSS',TILDA:'MOSS',MOSS:'ODO'},fx:[['wavebig',.2],['gull',1.6]]});
L('ODO',"Five.",{potstand:1,bowl:'MOSS',c:'cu:ODO',f:{ODO:'shock'},to:'MOSS',g:.2,d:.3});
L('MOSS',"Oh.",{potstand:1,bowl:'MOSS',c:'mcu:MOSS',to:'ODO',g:.5,d:.4});
L('ODO',"Everybody knows there are five! I drove nine hundred miles for this!",{potstand:1,bowl:'MOSS',c:'mcu:ODO',f:{ODO:'angry'},a:{ODO:'panic'},to:'MOSS',sh:.012});
L('MOSS',"Me too.",{potstand:1,bowl:'MOSS',c:'cu:MOSS',f:{MOSS:'calm'},to:'ODO',g:.5,d:.4});
L('ODO',"What?",{potstand:1,bowl:'MOSS',c:'cu:ODO',f:{ODO:'neutral'},to:'MOSS',g:.3,d:.3});
L('MOSS',"For the soup.",{potstand:1,bowl:'MOSS',mu:'heart',c:'mcu:MOSS',f:{MOSS:'soft'},to:'ODO',g:.5,d:1.0});
L('ODO',"You went nine hundred miles for my soup?",{potstand:1,bowl:'MOSS',c:'cu:ODO',f:{ODO:'worry'},to:'MOSS',g:.4});
L('MOSS',"And back.",{potstand:1,bowl:'MOSS',c:'cu:MOSS',to:'ODO',g:.4,d:.8});
L('ODO',"Then why did you only write, soup?",{potstand:1,bowl:'MOSS',c:'mcu:ODO',f:{ODO:'sad'},to:'MOSS',g:.2});
L('MOSS',"It's my favorite word.",{potstand:1,bowl:'MOSS',c:'mcu:MOSS',f:{MOSS:'soft'},to:'ODO',g:.5,d:.9});
B(3.0,{potstand:1,bowl:'MOSS',seesaw:1,c:[[.6,2.9,9.4,.6,2.0,-1,34],[.6,2.9,9.0,.6,2.0,-1,34]],p:{ODO:at(1.75,-1.0,-.05,{mode:'sit',y:.55,mood:'tired',act0:'glum',look:[1.4,1,8]}),TILDA:at(4.3,.1,-.6,{mood:'worry'})},fx:[['thud',.05],['creak',.35],['waves',0]]});
L('ODO',"Ten thousand people told me it was perfect. And I only heard you.",{potstand:1,bowl:'MOSS',seesaw:2,c:'mcu:ODO',dy:-.1,f:{ODO:'sad'},lk:{ODO:[1.4,1.6,8]},g:.3,d:.4});
L('MOSS',"What did they say?",{potstand:1,bowl:'MOSS',seesaw:2,c:'mcu:MOSS',to:'ODO',g:.4});
L('ODO',"They said... they said...",{potstand:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'worry'},lk:{ODO:[2,3.4,8]},g:.4,d:.9});
L('ODO',"I don't know. I never listened.",{potstand:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'sad'},lk:{ODO:[1.4,1.4,8]},d:.7});
L('TILDA',"I did.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'mcu:TILDA',a:{TILDA:'hold'},f:{TILDA:'soft'},to:'ODO',g:.4,d:.5});
L('TILDA',"I read you one every night, for six years. You always say, not now.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'ms:TILDA',a:{TILDA:'hold'},f:{TILDA:'worry'},to:'ODO',d:.4});
L('MOSS',"Now?",{potstand:1,bowl:'MOSS',cards:1,seesaw:2,c:'cu:MOSS',to:'ODO',g:.5,d:.5});
L('ODO',"Now.",{potstand:1,bowl:'MOSS',cards:1,seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'worry'},to:'TILDA',g:.5,d:.6});
L('TILDA',"The night my eggs hatched, I was all alone, and I was scared. Then your soup came. I ate it with six chicks asleep on my feet.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:[[4.2,2.6,5.8,4.2,2.1,.1,32],[4.2,2.6,4.9,4.2,2.1,.1,32]],a:{TILDA:'hold'},f:{TILDA:'soft'},lk:{TILDA:[3.9,1.4,4]},d:.2});
L('ODO',"The toll booth.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'shock'},to:'TILDA',g:.3,d:.4});
L('TILDA',"We hadn't talked in eleven years. There was only one spoon left, so we had to share it. Now he calls me every Sunday.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'mcu:TILDA',a:{TILDA:'hold'},f:{TILDA:'soft'},lk:{TILDA:[3.9,1.4,4]},d:.2});
L('ODO',"He gave us his water.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'sad'},to:null,lk:{ODO:[1.6,1.4,8]},g:.4,d:.5});
L('MOSS',"You drove past them.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:MOSS',f:{MOSS:'soft'},to:'ODO',g:.5,d:1.4});
B(3.0,{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'sad'},tear:'ODO',lk:{ODO:[1.4,1.4,8]},fx:[['waves',0]]});
L('TILDA',"There's one more. It's an old one. There's no name on it.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'mcu:TILDA',a:{TILDA:'hold'},f:{TILDA:'worry'},to:'ODO',g:.3,d:.3});
L('TILDA',"I wash the bowls. Every night, all of them come back empty. I think he should know that. Five stars.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:TILDA',a:{TILDA:'hold'},f:{TILDA:'soft'},lk:{TILDA:[3.9,1.4,4]},g:.3,d:.8});
B(2.4,{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:[[4.0,1.9,4.2,4.2,1.35,.5,28],[4.0,1.9,3.7,4.2,1.4,.5,28]],a:{TILDA:'hold'},lk:{TILDA:[4,.8,3]}});
L('ODO',"Tilda.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'worry'},to:'TILDA',tear:'ODO',g:.2,d:.4});
L('TILDA',"I was new.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'mcu:TILDA',a:{TILDA:'hold'},f:{TILDA:'sad'},to:'ODO',g:.3,d:.5});
L('ODO',"You told me every single night. I thought you were talking about bowls.",{potstand:1,cards:1,bowl:'MOSS',seesaw:2,c:'mcu:ODO',dy:-.1,f:{ODO:'sad'},to:'TILDA',g:.3,d:1.0});
L('MOSS',"Your turn.",{potstand:1,bowl:'OFFER',seesaw:2,c:[[.5,2.8,7.6,.5,2.2,-1,32],[.5,2.8,7.0,.5,2.2,-1,32]],a:{MOSS:'offerL'},p:{MOSS:{act0:null}},to:'ODO',lk:{ODO:[.5,1.8,.4]},g:.4,d:.5});
L('ODO',"I've never... I don't think I have ever sat down with it.",{potstand:1,bowl:'ODO',a:{ODO:'hold'},p:{ODO:{act0:'hold'}},seesaw:2,c:'mcu:ODO',dy:-.1,f:{ODO:'worry'},lk:{ODO:[1.7,1.8,4]},g:.3});
B(2.8,{potstand:1,bowl:'ODO',spoon:1,seesaw:2,mu:'stop',lin:1,a:{ODO:'slowspoon'},lk:{ODO:null,TILDA:'ODO',MOSS:'ODO'},c:[[1.6,3.0,4.6,1.75,2.7,-1,32],[1.6,3.0,4.0,1.75,2.75,-1,32]],fx:[['waves',0],['slurp',2.0]]});
L('MOSS',"Well?",{potstand:1,bowl:'ODO',seesaw:2,c:'mcu:MOSS',to:'ODO',g:.4,d:.4});
L('ODO',"Needs salt.",{potstand:1,bowl:'ODO',seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'neutral'},lk:{ODO:[1.4,2.6,8]},a:{ODO:'chew'},g:.9,d:.6});
L('MOSS',"Yes.",{potstand:1,bowl:'ODO',seesaw:2,c:'cu:MOSS',lk:{MOSS:[0,2.6,12]},g:.5,d:.8});
B(2.6,{potstand:1,bowl:'ODO',seesaw:2,mu:'home',c:[[.8,3.2,9.6,1.4,2.2,-.6,36],[.8,3.2,9.0,1.4,2.2,-.6,36]],a:{ODO:'laugh',TILDA:'laugh'},f:{ODO:'joy',TILDA:'joy',MOSS:'soft'},lk:{MOSS:'ODO'},fx:[['laugh',.1]]});
L('ODO',"How much soup is left?",{potstand:1,seesaw:2,c:'mcu:ODO',dy:-.1,p:{ODO:{act0:null}},f:{ODO:'happy'},to:'TILDA'});
L('TILDA',"Most of it. And it's always better on the second day.",{potstand:1,seesaw:2,c:'mcu:TILDA',f:{TILDA:'happy'},to:'ODO'});
L('ODO',"Get the car.",{potstand:1,seesaw:2,c:'cu:ODO',dy:-.2,f:{ODO:'joy'},to:'TILDA',g:.3,d:.3,fx:[['fanlow',.1]]});

// ===== 9. THE ROAD HOME
scene('road',{TILDA:T0({mood:'joy'}),ODO:O0({mood:'joy',act0:null}),MOSS:at(0,-1.5,0,{mode:'sit',y:2.0,mood:'soft',look:F})},{bio:'coast',sp:9,home:1});
B(3.2,{c:[[-7,3.6,9.4,0,2.6,0,36],[-3,3.4,10.6,0,2.6,0,36]],a:{ODO:'cheer'},fx:[['engine',0],['honk',.8],['gull',1.8]]});
L('MOSS',"I have the good seat.",{c:[[-2.7,4.7,3.5,.15,4.05,-1.5,38],[-2.5,4.7,3.0,.15,4.05,-1.5,38]],g:.3,d:.4,to:null,fx:[['engine',0]]});
scene('cave',{BRENDA:at(2.9,-1.2,-.4,{mode:'sit',y:.1,mood:'shock'}),ODO:at(-3.0,.5,1.0,{mood:'happy'}),TILDA:at(-4.7,1.3,1.0,{mood:'happy'}),MOSS:at(-6.6,.6,1.0,{mood:'soft'})},{});
L('BRENDA',"You came back! And you knocked!",{mile:610,c:[[-.8,4.2,13.6,-.8,2.4,-1,38],[-.6,4.0,12.4,-.6,2.4,-1,38]],a:{BRENDA:'clasp'},f:{BRENDA:'shock'},to:'ODO',fx:[['knock',0],['fire',0]],g:.7});
L('ODO',"There's no door. So I knocked on the mountain.",{c:'mcu:ODO',f:{ODO:'happy'},to:'BRENDA',fx:[['fire',0]]});
L('BRENDA',"Is that bowl for me? But it only has one customer.",{bowl:'ODO',c:'mcu:BRENDA',f:{BRENDA:'worry'},to:'ODO',fx:[['fire',0]]});
L('ODO',"I counted wrong.",{bowl:'ODO',a:{ODO:'offer2'},c:'ms:ODO',f:{ODO:'soft'},to:'BRENDA',g:.4,d:.4,fx:[['fire',0]]});
L('TILDA',"And I wrote you something. Kept the soup warm. Kept us warm. Five stars.",{rev:{n:'Tilda',av:'glove',s:5,x:'Kept the soup warm.\nKept us warm.'},g:.3,d:.3,fx:[['fire',0]]});
L('BRENDA',"That's two. I have two! That's twice as many!",{c:'mcu:BRENDA',f:{BRENDA:'joy'},a:{BRENDA:'cheer'},tear:'BRENDA',to:'TILDA',d:.4,fx:[['fire',0]]});
L('BRENDA',"Will you tell me what it's like? Your place, with all the people?",{bowl:'BRENDA',a:{BRENDA:'hold'},c:'ms:BRENDA',f:{BRENDA:'soft'},to:'ODO',g:.3,fx:[['fire',0]]});
L('ODO',"No.",{c:'mcu:ODO',f:{ODO:'neutral'},to:'BRENDA',g:.4,d:.5,fx:[['fire',0]]});
L('ODO',"You said it smells like being invited somewhere. Well. You're invited.",{c:'mcu:ODO',f:{ODO:'happy'},to:'BRENDA',g:.2,d:.3,fx:[['fire',0]]});
B(2.6,{c:'cu:BRENDA',f:{BRENDA:'worry'},tear:'BRENDA',lk:{BRENDA:'ODO'},fx:[['fire',0]]});
scene('gas',{CLEM:at(1.5,.9,-.3,{mood:'calm'}),ODO:at(-1.0,1.0,.4,{mood:'soft'}),TILDA:at(-3.0,1.4,.5,{mood:'happy'})},{home:1});
L('ODO',"I believe you were saying something. There was only one...",{mile:340,bowl:'ODO',a:{ODO:'hold'},c:[[.4,3.3,11.2,.1,2.3,.8,34],[.3,3.2,10.4,.1,2.3,.8,34]],to:'CLEM'});
L('CLEM',"...spoon.",{c:'mcu:CLEM',an:.02,f:{CLEM:'soft'},to:'ODO',g:.9,d:.5});
B(2.8,{jug:1,bowl:'CLEM',c:[[.6,3.1,9.0,.5,2.4,.9,34],[.5,3.1,8.4,.4,2.4,.9,34]],a:{CLEM:'hold',ODO:'offer'},spoon2:1,f:{ODO:'happy',CLEM:'happy'},lk:{ODO:'CLEM',CLEM:'ODO'},fx:[['clink',.4],['slurp',1.5]]});
scene('toll',{DOT:at(2.9,-.3,-.5,{y:.75,mood:'joy'}),ODO:at(.0,.8,.9,{mood:'happy'}),TILDA:at(-2.0,1.5,.8,{mood:'happy'})},{home:1,chicks:1});
L('ODO',"Tell me about the eggs. All six. I have time.",{mile:112,c:[[-.6,3.3,10.6,1.2,2.4,0,34],[-.4,3.2,9.8,1.3,2.4,0,34]],a:{ODO:'lean2'},to:'DOT',fx:[['chicks',1.2]]});
L('DOT',"Well! The first one was early, and so angry about it!",{c:'mcu:DOT',f:{DOT:'joy'},a:{DOT:'clasp'},to:'ODO',d:.3,fx:[['chicks',.4]]});

// ===== 10. THE DINING ROOM
scene('dine',{MOSS:at(-3.9,-1.3,.15,{mood:'soft'}),TILDA:at(-2.1,-1.2,.1,{y:.35,mood:'happy'}),ODO:at(-.1,-1.5,0,{mood:'joy',nohat:1}),DOT:at(1.8,-1.2,-.1,{y:.15,mood:'joy'}),CLEM:at(3.3,-1.5,-.15,{mood:'soft'}),BRENDA:at(5.7,-2.4,-.3,{mode:'sit',y:.0,mood:'joy'}),PIG:at(-5.9,-1.6,.3,{mood:'joy',act0:'eat'})},{party:1,home:1});
B(3.6,{chicks:3,mu:'party',c:[[-2,4.6,13.6,0,2.4,-1,38],[1,3.8,12.2,.2,2.3,-1,38]],a:{DOT:'eat',MOSS:'eat',BRENDA:'eat',CLEM:'eat'},fx:[['cheerbed',0],['clink',.8],['slurp',1.6]]});
L('RAB',"This is my son. He wanted to meet you. Say hello, Leek.",{chicks:3,p:{RAB:at(-3.2,2.4,1.7,{mood:'proud',look:[-.1,2.8,-1.5]}),LEEK:at(-1.9,2.7,1.8,{mood:'happy',look:[-.1,2.8,-1.5]})},c:[[1.6,3.1,9.0,-1.1,1.9,0,36],[1.3,3.0,8.4,-1.1,1.9,0,36]],to:null,lk:{ODO:'LEEK'},f:{ODO:'neutral'}});
L('ODO',"You named him Leek? That is the best review I ever got.",{chicks:3,p:{RAB:null,LEEK:null},c:'mcu:ODO',f:{ODO:'joy'},tear:'ODO',lk:{ODO:[-.3,1.6,5]},g:.4,d:.5});
L('PIG',"Excuse me. Where is the chef?",{chicks:3,p:{PIG:{act0:null}},c:'mcu:PIG',an:-.2,f:{PIG:'neutral'},to:'ODO'});
L('ODO',"No idea. I'm just a walrus.",{chicks:3,c:'mcu:ODO',f:{ODO:'happy'},to:'PIG',g:.4,d:.5});
B(1.6,{chicks:3,mu:'stop',c:[0,3.4,11.4,0,2.3,-1,38],a:{ODO:'freeze'},f:{ODO:'neutral',TILDA:'scared',DOT:'shock',PIG:'shock',CLEM:'neutral',BRENDA:'shock'},lk:{TILDA:'ODO',DOT:'ODO',PIG:'ODO',CLEM:'ODO',BRENDA:'ODO',MOSS:[0,2,8],ODO:[0,2,8]},fx:[['ping',.2]]});
L('TILDA',"Chef. It's from M. They changed the review.",{chicks:3,phone:'TILDA',a:{TILDA:'hold'},c:'mcu:TILDA',f:{TILDA:'scared'},to:'ODO',g:.3});
L('ODO',"Don't tell me.",{chicks:3,c:'cu:ODO',f:{ODO:'scared'},lk:{ODO:[0,2.6,8]},g:.4,d:.9});
L('ODO',"Tell me.",{chicks:3,c:'cu:ODO',f:{ODO:'worry'},to:'TILDA',g:.1,d:.4});
B(3.4,{rev:{n:'M.',av:'towel',s:2,x:'Good soup.'},fx:[['thud',.1],['thud',.7]]});
B(2.4,{chicks:3,c:'cu:ODO',f:{ODO:'neutral'},twitch:'ODO',lk:{ODO:[0,2.6,8]},fx:[['creak',.6]]});
L('ODO',"Two.",{chicks:3,c:'cu:ODO',f:{ODO:'neutral'},lk:{ODO:[0,2.6,8]},g:.2,d:1.1});
L('ODO',"That's twice as many!",{chicks:3,mu:'party',c:'ms:ODO',f:{ODO:'joy'},a:{ODO:'cheer'},to:'BRENDA',confetti:2,d:.2});
B(2.8,{chicks:3,confetti:1,c:[[0,3.6,11.8,0,2.4,-1,38],[0,4.2,13.4,0,2.6,-1,38]],a:{ODO:'cheer',TILDA:'cheer',DOT:'cheer',CLEM:'clap',BRENDA:'cheer',PIG:'cheer'},f:{ODO:'joy',TILDA:'joy',DOT:'joy',CLEM:'happy',BRENDA:'joy',PIG:'joy'},fx:[['cheer',0]]});
L('TILDA',"You do know it goes up to five.",{chicks:3,c:'two:MOSS,TILDA',dy:-.1,f:{TILDA:'suspicious'},to:'MOSS'});
L('MOSS',"Needed salt.",{chicks:3,c:'cu:MOSS',an:.05,lk:{MOSS:[-3,2.5,9]},g:.7,d:1.0});
B(5.5,{end:1,mu:'party',fx:[['thud',0]]});
