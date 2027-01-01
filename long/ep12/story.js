// EPISODE 12 - "This Capybara Is on Trial for Being Too Short". A courtroom comedy and a fair-play puzzle, led by newcomer Nettie Bray (donkey, defence, forty-six cases, none won).
// THE ANSWER: the town called UNFAIR is a funfair that lost its F in a snowstorm ninety years ago. Its laws are the safety signs. The F hangs in court as the Letter of the Law. It is also the fuse.
// Fair play: the gap and two bolts before the U are in the first wide shot; the court has poles and wooden horses, the cell is a ghost train car, the bakery is teacups, Bray's office sways.
// BRAY is only tall enough while her ears are up (ears 1 = up, 0 = down). When she loses heart she is too short to be a lawyer.
// lit 0 = the grey town, 1 = the lights. BRAYV = Bray telling us how it began.
const I=[];let cur=null;export const scene=(set,p,o={})=>{cur={set,p,o}};
const push=q=>{if(cur){q.set=cur.set;q.reset=cur.p;q.sc0={...cur.o};Object.assign(q,{...cur.o,...q});cur=null}I.push(q)};
const L=(w,x,o={})=>push({w,x,d:.3,...o}),B=(d,o={})=>push({d,...o});export default I;
const at=(x,z,ry=0,o={})=>({x,z,ry,...o});const PI=Math.PI;

// ===== 0. THE LINE
const GM=(o={})=>at(1.9,.5,0,{mood:'calm',...o}),GS=(o={})=>at(-.7,.9,.45,{mood:'firm',...o}),GB=(o={})=>at(-3.6,1.2,.6,{mood:'neutral',...o});
scene('gate',{MOSS:GM(),STILL:GS(),BERT:GB()},{bar:3.62});
B(3.0,{mu:'line12',fadeIn:.25,bar:[6.4,3.62],c:[[3.2,5.4,7.6,3.0,4.9,0,36],[2.9,3.4,8.6,2.9,3.0,0,36]],lin:1,lk:{MOSS:[1.9,2.3,8],STILL:[2,5,0],BERT:[2,5,0]},fx:[['ratchet11',.2],['ratchet11',1.4],['bonk',2.7]]});
L('STILL',"Too short.",{mu:'stop',c:'mcu:STILL',to:'MOSS',g:.35,d:.25});
L('MOSS',"For what?",{c:'cu:MOSS',to:'STILL',g:.35,d:.3});
L('STILL',"For EVERYTHING.",{c:'cu:STILL',to:'MOSS',f:{STILL:'angry'},g:.2,d:.1});
B(1.5,{c:[[0,3.4,12.5,-.2,2.6,0,38],[0,4.6,17.5,-.2,4.6,0,42]],a:{STILL:'whistle12',BERT:'gasp'},f:{BERT:'shock'},sh:.01,fx:[['whistle8big',.05]]});
B(3.0,{title:1,mu:'title12',c:[0,3,10,0,2,0,36]});

// ===== 1. THE CELL
const CM=(o={})=>at(1.5,-.15,-.05,{y:.35,mood:'calm',...o}),CB=(o={})=>at(-1.5,.9,.45,{mood:'firm',...o}),CS=(o={})=>at(-4.1,.5,.5,{mood:'neutral',...o});
scene('cell',{MOSS:CM(),STILL:CS({x:4.6,z:.5,ry:-.5})},{ears:1});
B(1.9,{mu:'cell12',c:[[.6,4.2,13.4,.6,2.6,-2,38],[.9,3.1,10.6,1.0,2.2,-1,36]],lk:{MOSS:[1.6,2,9]},fx:[['drip',.3],['drip',1.4]]});
L('BRAY',"Don't say a WORD!",{p:{BRAY:at(-7.5,1.2,1.3)},m:{BRAY:{x:-1.5,z:.9,ry:.45,run:1,d:.9}},c:[[-.6,2.9,10.4,-.4,2.1,0,37],[-.3,2.8,9.6,-.1,2.1,0,36]],to:'MOSS',g:.3,fx:[['door',0],['skid',.8]]});
L('MOSS',"Okay.",{c:'cu:MOSS',to:'BRAY',g:.3,d:.2});
L('BRAY',"THAT was a word.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'worry'},g:.15});
L('BRAY',"I'm Miss Bray. I'm your lawyer. I've had forty-six cases in this town.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'proud'},g:.1});
L('MOSS',"Did you win?",{c:'mcu:MOSS',to:'BRAY',g:.15});
L('BRAY',"I said I've HAD them.",{c:'cu:BRAY',lk:{BRAY:[-.2,2.2,7]},f:{BRAY:'worry'},ears:[1,.86],g:.35,d:.25});
L('BRAY',"The charge is being too short. In a public place. In DAYLIGHT. Did anybody see you?",{ears:1,c:'mcu:BRAY',to:'MOSS',a:{BRAY:'read12'},f:{BRAY:'firm'},g:.1});
L('MOSS',"Not at first.",{c:'mcu:MOSS',to:'BRAY',g:.25,d:.25});
L('BRAY',"It's the LAW, Mr Moss! It's on the wall! You must be THIS tall!",{c:[[.1,3.1,8.6,-1.1,2.6,.5,35],[.1,3.1,8.2,-1.1,2.6,.5,35]],to:'MOSS',a:{BRAY:'up'},f:{BRAY:'neutral'},g:.05});
L('MOSS',"To do what?",{c:'cu:MOSS',to:'BRAY',g:.35,d:.2});
L('BRAY',"Well, to...",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'neutral'},g:.15,d:.55,mu:'stop'});
L('BRAY',"Nobody's ever asked.",{c:'cu:BRAY',lk:{BRAY:[-.3,2.5,7]},f:{BRAY:'suspicious'},g:.1,d:.3});
L('MOSS',"You're short.",{mu:'cell12',c:'mcu:MOSS',to:'BRAY',g:.15,d:.05});
L('BRAY',"I am NOT short! I've got EARS!",{c:[[.3,3.2,8.2,-1.0,2.6,.5,35],[.3,3.2,7.8,-1.0,2.6,.5,35]],to:'MOSS',a:{BRAY:'hips'},f:{BRAY:'angry'},g:.03});
L('STILL',"Just over, miss. As long as they stay up.",{p:{STILL:at(-3.3,.75,.9)},meas:'BRAY',c:[[-2.6,3.3,8.8,-2.3,2.7,.5,35],[-2.6,3.3,8.4,-2.3,2.7,.5,35]],to:'BRAY',f:{BRAY:'worry'},g:.15});
L('BRAY',"They stay up when I'm confident.",{meas:'BRAY',c:'cu:BRAY',dy:.35,z:1.3,lk:{BRAY:[-.9,2.2,7]},f:{BRAY:'worry'},ears:[1,.8],g:.15,d:.4,fx:[['creak',.9]]});
L('MOSS',"Where am I?",{ears:1,p:{STILL:CS({x:4.6,z:.5,ry:-.5})},c:'mcu:MOSS',lk:{MOSS:[.6,2.3,8]},g:.2});
L('BRAY',"Unfair.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'neutral'},g:.1,d:.1});
L('MOSS',"It is a bit.",{c:'cu:MOSS',to:'BRAY',g:.3,d:.25});
L('BRAY',"No, that's the NAME. It's on the sign.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'tired'},g:.1});

// ===== 1b. HOW IT BEGAN
scene('gate',{},{bar:5,nopost:1});
B(2.1,{mu:'stop',c:[[0,5.6,19.5,0,6.6,0,42],[0,6.0,16.6,0,7.6,0,42]],fx:[['windlow',0],['creak',.5]]});
L('BRAYV',"Ninety years ago, our grandparents came over that hill in the snow.",{off:1,mu:'snow12',snow:1,walkers:1,c:[[0,3.6,17.5,0,4.6,0,42],[0,3.8,15.6,0,5.0,0,42]],g:.3,fx:[['wind',0]]});
scene('sq',{},{tod:'night',snow:1,empty:1});
L('BRAYV',"And here it was. A whole town. Empty. In the dark.",{off:1,c:[[-2,4.2,17,0,5.6,-8,46],[2,4.4,15,0,6.0,-8,46]],lin:1,g:.25,fx:[['wind',0]]});
L('BRAYV',"There was nobody left to tell us how it worked. But whoever built it had written down all the LAWS.",{off:1,c:[[-5.9,3.2,5.6,-6.1,2.9,-4,38],[-6.1,3.0,1.6,-6.2,2.9,-4,38]],lin:1,g:.2,fx:[['wind',0]]});
scene('sq',{},{tod:'day',crowd:'arms12'});
L('BRAYV',"Keep your arms in.",{off:1,mu:'town12',sgn:'KEEP YOUR|ARMS IN',c:[[-.4,3.0,10.4,0,3.1,-2,40],[.4,3.0,9.8,0,3.1,-2,40]],g:.35,d:.45});
L('BRAYV',"Hold on tight.",{off:1,sgn:'HOLD ON|TIGHT',crowd:'hold12',c:[[.6,2.9,10.2,0,3.1,-2,40],[-.2,2.9,9.6,0,3.1,-2,40]],g:.3,d:.5});
scene('sq',{GWEN:at(1.9,.2,-.35,{mood:'neutral'}),BERT:at(-.9,.6,.5,{mood:'angry'})},{tod:'day',crowd:'arms12',sgn:'THE MANAGEMENT|ACCEPTS NO|RESPONSIBILITY',hole:1});
L('BERT',"There's a great big HOLE in the road!",{c:[[.3,3.2,11.2,.4,2.9,0,40],[.3,3.1,10.6,.4,2.9,0,40]],to:'GWEN',a:{BERT:'pointL'},g:.25});
L('GWEN',"The management accepts no responsibility.",{c:'mcu:GWEN',to:'BERT',g:.15});
L('BERT',"Who's the MANAGEMENT?",{c:'mcu:BERT',to:'GWEN',f:{BERT:'suspicious'},g:.1});
L('GWEN',"We don't know. We're frightened of them.",{c:'cu:GWEN',lk:{GWEN:[1.2,2.6,7]},f:{GWEN:'worry'},g:.3,d:.35});
scene('bake',{TROT:at(1.6,-1.1,-.1,{y:.95,mood:'neutral'}),BERT:at(-1.2,1.0,.55,{mood:'neutral'})},{queue:1});
L('BRAYV',"And the one about hurrying.",{off:1,c:[[-1.0,3.6,13.6,-.4,2.6,-1,38],[-.9,3.4,12.2,-.2,2.5,-1,38]],lk:{TROT:[1.4,2,1]},g:.2});
L('BERT',"Excuse me. Is there any chance of a bun TODAY?",{c:'mcu:BERT',to:'TROT',f:{BERT:'tired'},g:.2});
L('TROT',"There's a SIGN, love.",{c:'mcu:TROT',to:'BERT',a:{TROT:'pointR11'},g:.15});
B(1.9,{c:[[3.5,3.9,4.6,4.4,4.0,-3.2,34],[3.7,3.9,4.1,4.5,4.0,-3.2,34]],fx:[['creak',.1]]});
L('BERT',"Ah?",{c:'cu:BERT',to:'TROT',f:{BERT:'worry'},mu:'stop',g:.35,d:.2});
L('TROT',"LOUDER.",{c:'cu:TROT',to:'BERT',f:{TROT:'suspicious'},g:.1});
B(1.3,{c:'cu:BERT',a:{BERT:'scream12'},f:{BERT:'shock'},sh:.03,fx:[['scream',0]]});
L('TROT',"Coming right UP!",{mu:'town12',zip:1,c:[[.2,3.0,9.4,.5,2.1,-1,36],[.2,2.9,9.0,.5,2.1,-1,36]],to:'BERT',f:{TROT:'joy'},g:.02,fx:[['zip',0],['ding',.5]]});

scene('cell',{MOSS:CM(),BRAY:CB({mood:'neutral'}),STILL:at(4.5,.5,-.5,{mood:'neutral'})},{ears:1});
L('MOSS',"Why's it got wheels?",{mu:'cell12',c:[[1.4,2.2,8.6,1.4,1.4,0,34],[1.4,2.1,8.0,1.4,1.4,0,34]],lk:{MOSS:'STILL'},g:.3});
L('STILL',"It's a cell, sir. They've always had wheels.",{c:'mcu:STILL',to:'MOSS',g:.1});
L('MOSS',"And the bar?",{c:'mcu:MOSS',to:'STILL',g:.1});
L('STILL',"Keeps them in.",{c:'mcu:STILL',to:'MOSS',f:{STILL:'proud'},g:.1,d:.1});
L('MOSS',"Who's that?",{c:[[1.0,3.3,8.8,.6,3.4,-4,36],[.9,3.6,7.0,.4,3.9,-4,36]],lk:{MOSS:[.2,4,-6]},g:.3,d:.35});
L('STILL',"That's the back door. We don't use it.",{c:'cu:STILL',lk:{STILL:[3.4,2.6,7]},f:{STILL:'worry'},g:.2,d:.2});
L('BRAY',"Listen. If we lose, it's ninety-nine years. On TIPTOE.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'worry'},g:.1});
B(1.5,{mu:'stop',c:'mcu:MOSS',lk:{MOSS:[1.4,.2,1.6]},f:{MOSS:'calm'}});
L('MOSS',"No.",{c:'cu:MOSS',to:'BRAY',g:.1,d:.35});

// ===== 2. COURT, DAY ONE
const JM=(o={})=>at(-3.35,.5,.2,{mood:'calm',...o}),JB=(o={})=>at(-1.25,1.0,.25,{mood:'firm',...o}),JS=(o={})=>at(2.5,.7,-.25,{mood:'proud',...o}),JG=(o={})=>at(5.3,-.5,-.4,{mood:'neutral',...o}),JC=(o={})=>at(-6.1,1.15,.35,{mood:'firm',...o}),JJ=(o={})=>at(0,-3.45,0,{y:2.5,mood:'neutral',...o});
scene('court',{MOSS:JM(),BRAY:JB(),STAN:JS(),GWEN:JG(),STILL:JC(),JUDGE:JJ({y:-.6})},{ears:1,crowd:'stand'});
L('STILL',"Arms IN!",{mu:'court12',c:[[-3.5,5.6,17,0,4.6,-3,44],[-.6,4.4,14.2,0,3.8,-2,43]],crowd:'arms12',g:1.1,d:.2,fx:[['stomp',1.0]]});
L('STILL',"The JUDGE will rise!",{crowd:'arms12',c:'mcu:STILL',lk:{STILL:[0,4,-2]},g:.1});
B(2.6,{mu:'stop',crowd:'arms12',winch:[-.6,2.5],c:[[0,3.9,6.4,0,3.6,-3,36],[0,4.0,5.8,0,3.9,-3,36]],hide:['MOSS','BRAY','STAN'],lk:{JUDGE:[0,4,8]},fx:[['ratchet11',.1],['ratchet11',1.2],['clunk',2.2]]});
L('JUDGE',"GUILTY!",{p:{JUDGE:JJ()},c:'mcu:JUDGE',hide:['BRAY'],lk:{JUDGE:[0,3.4,8]},a:{JUDGE:'gavel12'},f:{JUDGE:'joy'},g:.1,d:.1,fx:[['stamp',.25]]});
L('GWEN',"We haven't started, m'lady.",{mu:'court12',c:'mcu:GWEN',to:'JUDGE',g:.2});
L('JUDGE',"I like to get AHEAD. Who's the tallest?",{c:'mcu:JUDGE',hide:['BRAY'],lk:{JUDGE:[1,2.4,6]},g:.15});
L('STAN',"I am, m'lady.",{c:[[2.3,2.4,9.2,2.5,3.1,0,36],[2.3,2.3,8.6,2.5,3.3,0,36]],lk:{STAN:[.6,4.4,5]},f:{STAN:'smug'},g:.1});
L('JUDGE',"Then you go first.",{c:'cu:JUDGE',hide:['BRAY'],to:'STAN',f:{JUDGE:'happy'},g:.1});
L('STAN',"Sir Rupert STANDISH. I have never lost a case. And I have never, in my LIFE, needed a ladder.",{c:'mcu:STAN',lk:{STAN:[1.0,4.2,8]},f:{STAN:'proud'},g:.15,d:.1,crowd:'arms12'});
L('BRAY',"Nettie Bray, for the defence! I'm also here!",{c:'mcu:BRAY',to:'STAN',f:{BRAY:'firm'},g:.05});
L('STAN',"Where? Oh. Down THERE.",{c:[[.6,2.9,10.0,.6,2.6,0,35],[.6,2.8,9.4,.6,2.6,0,35]],to:'BRAY',lk:{BRAY:'STAN'},a:{STAN:'peer12'},f:{STAN:'smug'},g:.3,d:.15});
L('GWEN',"Charge one. Being short. Charge two. Waving.",{c:'mcu:GWEN',lk:{GWEN:[4.6,1.8,4]},a:{GWEN:'read12'},g:.1});
L('MOSS',"I said hello.",{c:'mcu:MOSS',to:'GWEN',g:.2});
L('GWEN',"With your ARM.",{c:'cu:GWEN',to:'MOSS',f:{GWEN:'worry'},g:.15,d:.15,fx:[['gasp',.3]]});
L('GWEN',"Charge three. He wanted a bun, and he waited QUIETLY.",{c:'mcu:GWEN',to:'MOSS',a:{GWEN:'read12'},f:{GWEN:'suspicious'},g:.1});
B(1.0,{crowd:'gasp',c:[[-1,3.6,13.8,-.5,3.0,-2,41],[-1,3.6,13.2,-.5,3.0,-2,41]],f:{STAN:'shock',STILL:'shock'},fx:[['gasp',0]]});
L('JUDGE',"How does he plead?",{c:'mcu:JUDGE',hide:['BRAY'],to:'MOSS',f:{JUDGE:'firm'},g:.1});
L('MOSS',"Hungry.",{c:'cu:MOSS',to:'JUDGE',g:.45,d:.2});
L('JUDGE',"GUILTY!",{c:'cu:JUDGE',hide:['BRAY'],a:{JUDGE:'gavel12'},f:{JUDGE:'joy'},to:'MOSS',g:.05,fx:[['stamp',.2]]});
L('GWEN',"Not yet, m'lady.",{c:'cu:GWEN',to:'JUDGE',f:{GWEN:'tired'},g:.15,d:.15});
L('STAN',"Constable. What did you see?",{c:'mcu:STAN',to:'STILL',f:{STAN:'firm'},g:.1});
L('STILL',"The top of his head, sir.",{c:'mcu:STILL',to:'STAN',f:{STILL:'worry'},g:.2,d:.1});
L('STAN',"From ABOVE?",{c:'cu:STAN',to:'STILL',f:{STAN:'shock'},g:.05});
L('STILL',"From above. There was a TOWEL on it.",{c:'cu:STILL',to:'STAN',f:{STILL:'sad'},g:.2,d:.05,fx:[['gasp',1.9]]});
L('BRAY',"Objection! Perhaps he's just a long way AWAY!",{c:'mcu:BRAY',to:'JUDGE',a:{BRAY:'up'},f:{BRAY:'firm'},g:.03});
L('STAN',"He is right THERE.",{c:'mcu:STAN',to:'BRAY',f:{STAN:'tired'},a:{STAN:'pointL'},g:.2});
L('BRAY',"Things that are far away look SMALL! It's SCIENCE!",{c:'cu:BRAY',to:'STAN',f:{BRAY:'joy'},g:.03});
L('JUDGE',"Young man. Are you far away?",{mu:'stop',c:'mcu:JUDGE',hide:['BRAY'],to:'MOSS',f:{JUDGE:'suspicious'},g:.25});
L('MOSS',"No.",{c:'two:MOSS,BRAY',lk:{MOSS:'JUDGE',BRAY:[-.6,2.4,8]},f:{BRAY:'worry'},ears:[1,.72],g:.6,d:.6,fx:[['creak',1.0]]});
L('BRAY',"Then I call his NEIGHBOUR!",{mu:'court12',ears:.8,c:'mcu:BRAY',to:'JUDGE',f:{BRAY:'firm'},g:.1});
L('BERT',"I've known him eleven years. And I've never ONCE seen him look down on anybody.",{p:{BERT:at(.5,1.9,-.1,{mood:'proud'})},c:'mcu:BERT',lk:{BERT:[1.4,2.4,8]},f:{BERT:'proud'},g:.2});
L('STAN',"COULD he?",{c:'mcu:STAN',to:'BERT',f:{STAN:'smug'},g:.15,d:.1});
L('BERT',"Well. No.",{c:'cu:BERT',to:'STAN',f:{BERT:'worry'},g:.45,d:.25});
L('STAN',"Is that your HAT, sir?",{c:[[1.6,2.9,9.4,1.5,2.6,0,35],[1.6,2.9,9.0,1.5,2.6,0,35]],to:'BERT',lk:{BERT:'STAN'},a:{STAN:'peer12'},f:{STAN:'suspicious',BERT:'scared'},g:.1});
L('BERT',"It's my HEAD.",{c:'mcu:BERT',to:'STAN',f:{BERT:'scared'},g:.3,d:.35});
L('STAN',"M'lady. Look at the FOUNDERS of this court.",{p:{BERT:null},mu:'pomp12',ears:.8,c:[[-3.0,3.4,9.0,-3.4,3.6,-3,40],[-1.6,3.5,7.2,-4.0,3.9,-4,38]],hide:['MOSS','BRAY','STILL'],to:'JUDGE',g:.3});
L('STAN',"My great-grandfather. Ninety years he has stood there. And he has NEVER come down.",{c:[[3.4,2.9,3.4,4.9,2.9,-3.2,40],[3.7,3.3,1.9,4.9,3.5,-3.2,40]],hide:['GWEN','STAN'],g:.1,d:.1});
L('MOSS',"He's got a pole through him.",{c:'mcu:MOSS',lk:{MOSS:[3,4,-2]},g:.25});
L('STAN',"It was a hard TIME.",{c:'cu:STAN',to:'MOSS',f:{STAN:'sad'},g:.25,d:.25});
L('BRAY',"There's a donkey at the back.",{c:[[-3.5,3.3,2.6,-4.1,3.5,-6.3,38],[-3.6,3.3,.8,-4.1,3.6,-6.3,38]],hide:['MOSS','BRAY','STILL','STAN'],g:.15,d:.1});
L('STAN',"We do not discuss the donkey.",{c:'mcu:STAN',to:'BRAY',f:{STAN:'firm'},g:.15,d:.15});
L('STAN',"And above us all, the Letter of the LAW!",{c:[[0,2.6,9.0,0,5.4,-4,42],[0,3.0,7.4,0,6.6,-4,42]],hide:['BRAY','MOSS','STAN'],a:{JUDGE:'up'},g:.1,d:.3});
L('MOSS',"It's an F.",{mu:'stop',c:'cu:MOSS',lk:{MOSS:[1.5,5,1]},g:.3,d:.15});
L('JUDGE',"Yes. It fell on my grandfather, the night we got here. We don't know what it stands for.",{c:'mcu:JUDGE',hide:['BRAY'],to:'MOSS',f:{JUDGE:'worry'},g:.15});
L('STAN',"But it is very TALL.",{c:'cu:STAN',lk:{STAN:[1.3,4.6,6]},f:{STAN:'proud'},g:.25,d:.3});

// ears
L('STAN',"Tell me, Miss Bray. How many cases have you WON?",{mu:'low12',ears:.8,c:[[.4,2.8,9.6,.6,2.5,0,34],[.4,2.7,8.8,.6,2.5,0,34]],to:'BRAY',lk:{BRAY:'STAN'},a:{STAN:'peer12'},f:{STAN:'smug',BRAY:'worry'},g:.3});
L('BRAY',"I'd have to look that up.",{c:'mcu:BRAY',dy:.15,z:1.15,lk:{BRAY:[-.6,2.0,7]},f:{BRAY:'worry'},ears:[.8,.45],g:.3,d:.2,fx:[['creak',.5]]});
L('STAN',"We can't hear you. From up HERE.",{c:'cu:STAN',to:'BRAY',f:{STAN:'smug'},g:.15});
L('BRAY',"Not one.",{c:'mcu:BRAY',dy:.15,z:1.15,lk:{BRAY:[-.8,1.4,5]},f:{BRAY:'sad'},ears:[.45,.0],g:.55,d:.55,fx:[['slidedown',.5]]});
L('STILL',"She's under the line, m'lady.",{ears:0,meas:'BRAY',p:{STILL:at(-3.05,.85,.9,{mood:'worry'}),MOSS:JM({x:-4.9,z:.3})},c:[[-1.7,3.0,8.6,-1.7,2.4,.5,35],[-1.7,2.9,8.2,-1.7,2.4,.5,35]],to:'JUDGE',lk:{BRAY:[-1,.8,5]},f:{BRAY:'sad'},g:.3,d:.2});
L('BRAY',"They'll come up! Just give me a minute!",{c:'cu:BRAY',a:{BRAY:'earpull12'},lk:{BRAY:[-.5,3,7]},f:{BRAY:'scared'},g:.05,d:.1});
L('STAN',"I'm so sorry. You're not TALL enough to be a lawyer.",{c:'mcu:STAN',to:'BRAY',f:{STAN:'soft'},g:.2});
L('JUDGE',"Oh, dear. Well, we'll finish it tomorrow. GUILTY!",{c:'mcu:JUDGE',hide:['BRAY','STILL'],lk:{JUDGE:[-.4,2.6,6]},f:{JUDGE:'sad'},g:.2});
L('GWEN',"TOMORROW, m'lady.",{c:'cu:GWEN',to:'JUDGE',f:{GWEN:'sad'},g:.1,d:.2});
scene('court',{MOSS:JM({x:-3.5,z:.2,ry:.35}),BRAY:JB({x:-.6,z:1.0,ry:.05,mood:'sad',act0:'slump'})},{ears:0,dim:1,crowd:'none'});
B(2.6,{mu:'low12',c:[[0,6.0,16,0,4.0,-3,42],[0,5.0,13.4,0,3.2,-2,42]],lk:{MOSS:'BRAY',BRAY:[-.6,.4,4]},fx:[['clunk',.1]]});
L('MOSS',"You were loud.",{c:'mcu:MOSS',to:'BRAY',g:.3,d:.2});
L('BRAY',"Was I?",{c:'cu:BRAY',to:'MOSS',f:{BRAY:'sad'},a:{BRAY:'none9'},g:.3,d:.1});
L('MOSS',"I liked it.",{c:'cu:MOSS',to:'BRAY',f:{MOSS:'soft'},g:.3,d:.5});

// ===== 2b. THIS WAY ROUND
const WB=(o={})=>at(-1.6,1.4,.2,{mood:'sad',...o}),WM=(o={})=>at(.9,1.5,-.1,{mood:'calm',...o}),WS=(o={})=>at(3.3,1.3,-.35,{mood:'firm',...o});
scene('sq',{BRAY:WB(),MOSS:WM(),STILL:WS()},{tod:'aft',ears:.05,crowd:'arms12',sgn:'THIS WAY|ROUND',arrow:1});
L('STILL',"Prisoner gets one walk. THIS way round. It's on the wall.",{mu:'walk12',c:[[.6,3.3,13.0,.8,2.7,0,39],[.7,3.0,11.6,.9,2.5,0,38]],to:'MOSS',a:{STILL:'pointL12'},g:.5});
L('MOSS',"The bakery's there.",{c:'mcu:MOSS',lk:{MOSS:[6,2.6,1]},g:.2,d:.1});
L('STILL',"Yes, sir. It's about forty minutes.",{c:'mcu:STILL',to:'MOSS',g:.25,d:.2});
B(2.6,{c:[[.5,4.0,16,.5,3.0,-3,42],[.5,4.0,15.6,.3,3.0,-3,42]],p:{MOSS:at(1.4,2.2,-1.4),BRAY:at(3.6,1.9,-1.4),STILL:at(5.6,2.2,-1.4)},m:{MOSS:{x:-4.0,z:2.2,lin:1},BRAY:{x:-1.4,z:1.9,lin:1},STILL:{x:1.0,z:2.2,lin:1}},fx:[['slowsteps',0]]});
scene('sq',{BRAY:at(-5.9,-.4,.5,{mood:'sad'}),MOSS:at(-3.9,-.2,-.1),STILL:at(-1.7,1.0,-.5,{mood:'neutral'})},{tod:'aft',ears:.05,crowd:'none'});
L('MOSS',"What time is it?",{c:[[-3.9,3.6,10.0,-4.0,3.2,-2,42],[-3.9,3.6,9.6,-4.0,3.3,-2,42]],lk:{MOSS:[-5.2,6.5,-4.5],BRAY:[-5.5,1,4]},g:.3});
L('STILL',"Zero.",{c:'mcu:STILL',lk:{STILL:[-5,5,-4]},g:.3,d:.15});
L('MOSS',"Zero?",{c:'cu:MOSS',to:'STILL',g:.15,d:.1});
L('STILL',"It's always zero. It did go up to a hundred once. Somebody dropped a piano.",{c:'mcu:STILL',to:'MOSS',f:{STILL:'neutral'},g:.15,d:.35});
scene('sq',{GWEN:at(4.9,.9,-.35,{mood:'neutral'}),BRAY:at(.3,1.0,.4,{mood:'sad'}),MOSS:at(2.6,-.6,.15),STILL:at(-1.9,.4,.5)},{tod:'aft',ears:.05,crowd:'none',mats:1});
L('BRAY',"What's all THIS?",{c:[[3.4,3.2,10.8,3.6,2.5,-2,40],[3.4,3.1,10.2,3.6,2.5,-2,40]],to:'GWEN',lk:{BRAY:[5.2,1,-3]},g:.3});
L('GWEN',"Doormats. Four hundred. They were here when we came.",{c:'mcu:GWEN',to:'BRAY',g:.1});
L('MOSS',"And that?",{c:'mcu:MOSS',lk:{MOSS:[8,7,-6]},g:.2});
L('GWEN',"That's the gutter.",{c:[[4.0,2.4,7.0,7.2,5.6,-6,46],[4.0,2.6,6.4,7.2,6.4,-6,46]],hide:['GWEN','MOSS','BRAY','STILL'],g:.35,d:.3});
L('MOSS',"Big gutter.",{c:'cu:MOSS',to:'GWEN',g:.25});
L('GWEN',"We don't get much rain.",{c:'cu:GWEN',to:'MOSS',g:.25,d:.2});
L('BRAY',"Has anybody ever been IN it?",{c:'mcu:BRAY',to:'GWEN',f:{BRAY:'suspicious'},ears:[.05,.2],g:.1});
L('GWEN',"One man fell in at the top. He was at the bottom before we could stop him.",{c:'mcu:GWEN',to:'BRAY',f:{GWEN:'worry'},g:.15});
L('BRAY',"Was he HURT?",{c:'cu:BRAY',to:'GWEN',f:{BRAY:'shock'},ears:.1,g:.05});
L('GWEN',"No. He said 'whee'.",{mu:'stop',c:'cu:GWEN',to:'BRAY',f:{GWEN:'neutral'},g:.5,d:.3});
L('STILL',"He was fined.",{c:'mcu:STILL',to:'BRAY',f:{STILL:'sad'},g:.2,d:.45});
scene('bake',{TROT:at(1.6,-1.1,-.1,{y:.95,mood:'soft'}),MOSS:at(-.9,1.0,.5),BRAY:at(-3.2,1.1,.5,{mood:'sad'})},{ears:.1});
L('TROT',"Ooh, is that the SHORT one? Poor love.",{mu:'walk12',c:[[-.6,3.3,12.0,-.2,2.3,-1,38],[-.5,3.1,11.0,-.1,2.2,-1,38]],to:'MOSS',g:.3});
L('MOSS',"One bun, please.",{c:'mcu:MOSS',to:'TROT',g:.15});
L('TROT',"You'll have to scream, love.",{c:'mcu:TROT',to:'MOSS',f:{TROT:'worry'},g:.1,d:.1});
B(1.3,{mu:'stop',c:'mcu:MOSS',lk:{MOSS:'TROT'}});
L('MOSS',"Ah.",{c:'cu:MOSS',to:'TROT',g:.25,d:.45});
L('TROT',"I'll be about an hour.",{c:'cu:TROT',to:'MOSS',f:{TROT:'neutral'},g:.3,d:.35});
L('BRAY',"Mrs Trott, why is your shop a CUP?",{mu:'walk12',c:'mcu:BRAY',to:'TROT',f:{BRAY:'suspicious'},g:.2});
L('TROT',"It was a cup when we GOT it.",{c:'mcu:TROT',to:'BRAY',f:{TROT:'proud'},g:.15});
L('BRAY',"And the wheel, in the middle? What's THAT for?",{c:[[-.8,3.5,11.2,-.5,2.3,-.5,37],[-.7,3.4,10.6,-.4,2.3,-.5,37]],to:'TROT',g:.1});
L('TROT',"Tea towels.",{c:'cu:TROT',lk:{TROT:[2.4,2.4,7]},f:{TROT:'smug'},g:.3,d:.3});
L('BRAY',"It's like living in somebody else's house. Nobody knows where anything GOES.",{mu:'stop',c:'mcu:BRAY',lk:{BRAY:[-2.2,2.0,7]},f:{BRAY:'tired'},ears:.05,g:.3,d:.4});

// ===== 3. THE OFFICE
const OB=(o={})=>at(-1.35,.1,.3,{mood:'sad',...o}),OM=(o={})=>at(1.45,.0,-.2,{mode:'sit',mood:'calm',...o});
scene('cabin',{BRAY:OB(),MOSS:OM()},{ears:.05});
L('BRAY',"This is my office. It's cheap, because it sways.",{mu:'night12',c:[[-.4,3.2,12.6,0,2.4,-1,38],[-.2,2.9,10.2,0,2.1,0,37]],lk:{BRAY:[-.4,2.0,7]},g:1.0,fx:[['creak',.3]]});
L('MOSS',"Nice.",{c:'mcu:MOSS',lk:{MOSS:[3,3,-4]},g:.25,d:.25,fx:[['creak',.4]]});
L('BRAY',"Forty-seven. I've lost forty-seven.",{c:'mcu:BRAY',lk:{BRAY:[-1.0,1.4,4]},f:{BRAY:'sad'},g:.2,d:.2});
L('BRAY',"Do you know, I measure myself every morning? Before I've even had my tea.",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'worry'},g:.3});
L('MOSS',"Why?",{c:'cu:MOSS',to:'BRAY',g:.3,d:.1});
L('BRAY',"To see if I can go OUT.",{c:'cu:BRAY',lk:{BRAY:[-.7,1.9,6]},f:{BRAY:'sad'},g:.4,d:.5});
L('MOSS',"I don't.",{c:'mcu:MOSS',to:'BRAY',g:.3,d:.15});
L('BRAY',"I know. How do you DO that?",{c:'mcu:BRAY',to:'MOSS',f:{BRAY:'neutral'},g:.25});
L('MOSS',"I just go out.",{c:'cu:MOSS',to:'BRAY',f:{MOSS:'soft'},g:.4,d:.7});
B(2.4,{c:[[-.2,2.8,9.6,-.2,1.9,0,35],[-.3,2.2,8.4,-.3,1.3,0,35]],p:{BRAY:OB({mode:'sit',y:.02,mood:'tired'})},a:{BRAY:'flop12'},lk:{BRAY:[-.8,1,5],MOSS:'BRAY'},fx:[['sigh',.1],['thud',.8]]});
L('BRAY',"It's quite nice, down here.",{c:'mcu:BRAY',lk:{BRAY:[-.9,1.4,6]},f:{BRAY:'tired'},g:.35,d:.2});
L('BRAY',"There's WRITING.",{mu:'stop',c:'cu:BRAY',lk:{BRAY:[-4,1.0,2.4]},f:{BRAY:'suspicious'},ears:[.05,.3],g:.5,d:.2});
B(2.6,{plate:[0,1],c:[[-2.2,1.35,3.0,-3.6,.95,-.9,34],[-2.5,1.3,1.9,-3.6,1.0,-.9,34]],lk:{BRAY:[-3.7,.8,-.9]},hide:['BRAY','MOSS'],fx:[['brush12',.2],['brush12',.9],['brush12',1.5]]});
L('BRAY',"'Enjoy the ride.'",{plate:1,ears:.3,c:'mcu:BRAY',lk:{BRAY:[-4,1.0,2.4]},f:{BRAY:'suspicious'},g:.15,d:.3});
L('BRAY',"What ride?",{plate:1,c:'cu:BRAY',to:'MOSS',f:{BRAY:'neutral'},g:.2,d:.35});
L('BRAY',"Hold on tight... on the RIDE. Keep your arms in... on the RIDE!",{mu:'solve12',plate:1,ears:[.3,.65],c:'mcu:BRAY',lk:{BRAY:[-.5,2.0,7]},f:{BRAY:'shock'},g:.3});
L('BRAY',"Scream if you want to go FASTER!",{plate:1,ears:[.65,.85],c:'cu:BRAY',to:'MOSS',f:{BRAY:'joy'},g:.1});
L('BRAY',"You must be THIS tall... to RIDE!",{plate:1,p:{BRAY:OB({mood:'joy'})},ears:[.85,1.12],c:[[-.9,3.0,8.8,-.9,2.3,0,35],[-.9,3.1,8.2,-.9,2.6,0,35]],a:{BRAY:'up'},lk:{BRAY:[-.6,2.8,8],MOSS:'BRAY'},g:.1,d:.1,fx:[['boing8',1.2]]});
L('BRAY',"Mr Moss! It isn't the LAW! It's INSTRUCTIONS!",{plate:1,ears:1.12,c:'cu:BRAY',dy:.2,z:1.2,to:'MOSS',f:{BRAY:'joy'},g:.05});
L('MOSS',"For what?",{plate:1,ears:1.12,c:'mcu:MOSS',to:'BRAY',g:.3,d:.1});
L('BRAY',"I don't KNOW! For all of THAT!",{plate:1,ears:1.12,view:1,c:[[0,3.6,6.2,0,3.0,-6,44],[0,4.2,2.6,0,2.6,-10,46]],p:{BRAY:at(-1.5,-1.0,2.9,{mood:'joy'})},a:{BRAY:'up'},hide:['MOSS'],g:.05,d:.5});
L('BRAY',"There's a gap. On the gate. In front of the U.",{mu:'hush12',plate:1,ears:1.1,p:{BRAY:OB({mood:'suspicious'})},c:'mcu:BRAY',dy:.15,z:1.1,lk:{BRAY:[-.2,3.0,7]},g:.3});
scene('gate',{},{bar:5,nopost:1,tod:'night'});
B(1.8,{moon:1,c:[[-5.0,6.6,8.4,-4.6,9.2,0,36],[-5.2,7.6,6.0,-5.0,9.3,0,36]],fx:[['windlow',0]]});
scene('cabin',{BRAY:OB({mood:'suspicious'}),MOSS:OM()},{ears:1,plate:1});
L('BRAY',"Now, what's that tall. And red. And goes at the FRONT of things?",{c:'cu:BRAY',lk:{BRAY:[-.5,2.6,7]},f:{BRAY:'suspicious'},g:.15,d:.25});
L('BRAY',"OH.",{mu:'stop',c:'cu:BRAY',dy:.25,z:1.3,lk:{BRAY:[-.5,2.6,7]},f:{BRAY:'shock'},ears:[1,1.2],g:.25,d:.5,fx:[['ding',.15]]});

// ===== 3b. UP HERE
scene('court',{STAN:at(3.1,.5,.35,{mood:'tired'})},{dim:1,crowd:'none',ears:1});
L('STAN',"Goodnight, Grandfather.",{mu:'up12',c:[[-.8,4.8,12.0,2.9,3.8,-1.5,42],[.0,4.1,9.2,3.4,3.7,-1.5,42]],lk:{STAN:[5.2,4.6,-3.2]},g:.7});
B(1.4,{c:'mcu:STAN',bonk12:1,a:{STAN:'bonk12'},lk:{STAN:[3.6,4.2,8]},f:{STAN:'neutral'},fx:[['bonk',.5]]});
L('STAN',"Ow. That's four, today.",{c:'cu:STAN',lk:{STAN:[3.4,3.2,7]},f:{STAN:'sad'},g:.1,d:.25});
L('STAN',"Nobody ever asks what it's like up here. It's mostly lampshades.",{c:'mcu:STAN',lk:{STAN:[4.4,3.6,6]},f:{STAN:'tired'},g:.3,d:.4});
L('STAN',"And what do YOU stand for?",{c:[[1.7,3.4,7.8,.8,5.2,-3,42],[1.5,3.6,7.0,.5,5.8,-3.4,42]],lk:{STAN:[0,7,-4]},f:{STAN:'suspicious'},g:.3,d:.8});

// ===== 3c. TIPTOE
scene('cell',{MOSS:CM(),STILL:at(-1.7,.8,.5,{mood:'happy'})},{});
L('STILL',"Good morning, sir. I thought we'd practise. For the ninety-nine years.",{mu:'cell12',c:[[.0,3.1,10.0,.1,2.2,0,36],[.1,3.0,9.4,.2,2.2,0,36]],to:'MOSS',g:.4});
L('STILL',"Up on your toes. Nice and high.",{c:'mcu:STILL',to:'MOSS',a:{STILL:'tip12'},g:.15});
B(1.8,{mu:'stop',c:'mcu:MOSS',lk:{MOSS:'STILL'},f:{MOSS:'calm'},fx:[['drip',.9]]});
L('STILL',"Are you DOING it, sir?",{c:'mcu:STILL',lk:{STILL:[1.4,.5,1.5]},f:{STILL:'worry'},g:.1});
L('MOSS',"Yes.",{c:'cu:MOSS',to:'STILL',g:.4,d:.4});

// ===== 4. COURT, DAY TWO
scene('court',{MOSS:JM(),STAN:JS(),GWEN:JG(),STILL:JC(),JUDGE:JJ()},{ears:1.15,crowd:'stand'});
L('JUDGE',"GUILTY!",{mu:'court12',c:[[0,4.3,14.6,0,3.7,-2,42],[0,4.1,13.0,0,3.7,-2,42]],a:{JUDGE:'gavel12'},f:{JUDGE:'joy'},g:.5,fx:[['stamp',.7]]});
L('BRAY',"WAIT!",{mu:'stop',p:{BRAY:at(-9.5,2.0,1.4,{mood:'firm'})},m:{BRAY:{x:-1.25,z:1.2,ry:.2,run:1,d:.9}},c:[[-2.2,3.0,11.4,-2.2,2.4,0,38],[-1.8,3.0,10.6,-1.8,2.4,0,38]],to:'JUDGE',g:.5,d:.1,fx:[['door',0]]});
L('STAN',"You are NOT a lawyer, Miss Bray! You're too...",{c:'mcu:STAN',to:'BRAY',f:{STAN:'angry'},g:.05,d:.05});
L('STILL',"She's WELL over, sir.",{meas:'BRAY',p:{STILL:at(-2.7,.85,.8,{mood:'shock'}),MOSS:JM({x:-4.9,z:.3}),BRAY:JB()},c:[[-1.8,3.4,8.8,-1.8,2.8,.5,36],[-1.8,3.4,8.4,-1.8,2.8,.5,36]],to:'STAN',lk:{BRAY:'STAN'},f:{BRAY:'proud'},a:{BRAY:'hips'},g:.3,d:.2});
L('BRAY',"Am I? I didn't even CHECK.",{p:{STILL:JC(),MOSS:JM()},c:'cu:BRAY',dy:.15,z:1.2,to:'STILL',f:{BRAY:'joy'},g:.15});
L('BRAY',"M'lady. I know what the F stands for.",{p:{STILL:JC(),MOSS:JM()},c:'mcu:BRAY',dy:.1,z:1.1,to:'JUDGE',f:{BRAY:'firm'},g:.15,d:.2});
B(1.4,{crowd:'gasp',c:[[-1,3.6,13.8,0,3.2,-2,41],[-1,3.6,13.2,0,3.2,-2,41]],f:{STAN:'shock',JUDGE:'shock',GWEN:'shock',STILL:'shock'},lk:{STAN:'BRAY',JUDGE:'BRAY',GWEN:'BRAY',STILL:'BRAY'},fx:[['gasp',0]]});
L('STAN',"That is the LETTER of the LAW!",{c:'cu:STAN',to:'BRAY',f:{STAN:'angry'},g:.05});
L('BRAY',"It isn't the law. It's INSTRUCTIONS. Somebody built this place to DO something. And they left us notes.",{mu:'solve12',c:'mcu:BRAY',dy:.1,z:1.1,lk:{BRAY:'JUDGE'},f:{BRAY:'firm'},g:.1});
L('BRAY',"And we've done what they say for ninety years. And nobody EVER asked what for.",{c:'cu:BRAY',lk:{BRAY:[.4,2.8,7]},f:{BRAY:'neutral'},g:.1});
L('MOSS',"I asked.",{c:'mcu:MOSS',to:'BRAY',g:.15});
L('BRAY',"HE asked!",{c:'two:MOSS,BRAY',to:'JUDGE',a:{BRAY:'pointL'},f:{BRAY:'joy'},lk:{MOSS:'JUDGE'},g:.03,d:.1});
L('STAN',"It's perfectly SIMPLE! You must be this TALL!",{c:'mcu:STAN',to:'BRAY',f:{STAN:'angry'},g:.03});
L('BRAY',"To do WHAT, Sir Rupert?",{mu:'stop',c:'cu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'firm'},g:.15,d:.3});
L('STAN',"To... be RIGHT.",{c:'cu:STAN',lk:{STAN:[1.6,4.0,7]},f:{STAN:'worry'},g:.6,d:.3});
L('BRAY',"You're not right. You're just TALL.",{c:'mcu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'neutral'},g:.25,d:.3});
B(1.5,{crowd:'mute8',c:'mcu:STAN',lk:{STAN:[1.6,2.6,5]},f:{STAN:'sad'},a:{STAN:'droop12'},fx:[['cough10',.5]]});
L('STAN',"JUST tall?",{crowd:'mute8',c:'mcu:STAN',lk:{STAN:[.6,2.9,5]},f:{STAN:'sad'},g:.2,d:.35});
L('JUDGE',"I'm ninety-four. They wind me up and down every day like a CLOCK. I should like to know what it's for.",{crowd:'stand',c:'mcu:JUDGE',hide:['BRAY'],lk:{JUDGE:[0,2.8,7]},f:{JUDGE:'firm'},g:.3});
L('BRAY',"Then we need it down. And I can't reach it.",{mu:'up12',c:[[-.6,3.0,10.4,.4,3.0,0,40],[-.5,3.0,9.8,.4,3.0,0,40]],lk:{BRAY:'STAN',JUDGE:'STAN',MOSS:'STAN',STAN:[-2.5,5.8,-4],GWEN:'STAN'},g:.3});
L('BRAY',"There's only one person in this room who can.",{c:'cu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'soft'},g:.25,d:.3});
B(1.9,{c:'mcu:STAN',lk:{STAN:[-2.5,5.8,-4]},f:{STAN:'worry'}});
B(2.8,{p:{STAN:at(-3.1,-2.5,.2,{mood:'firm'}),JUDGE:JJ({x:.5})},fdown:[0,1],c:[[-.9,3.6,9.4,-1.7,4.3,-3,44],[-.9,3.8,8.8,-1.8,4.3,-3,44]],a:{STAN:'lift12'},lk:{STAN:[-2.6,6.6,-3],BRAY:'STAN',JUDGE:'STAN',MOSS:'STAN',GWEN:'STAN',STILL:'STAN'},hide:['BRAY','MOSS'],fx:[['creak',.5],['clunk',1.5]]});
L('STAN',"It's much LIGHTER than I thought.",{mu:'march12',fdown:1,hide:['MOSS','BRAY','STILL'],c:'mcu:STAN',lk:{STAN:[-2.2,3.0,4]},f:{STAN:'soft'},a:{STAN:'hug12'},g:.25,d:.5});

// ===== 5. THE GAP
const FX_=-5.4;
scene('gate',{BRAY:at(-4.2,2.2,-.1,{mood:'firm'}),STAN:at(-6.6,2.0,.15,{mood:'firm'}),MOSS:at(-1.7,2.4,-.35,{mood:'calm'}),JUDGE:at(.2,1.9,-.5,{mood:'joy'}),STILL:at(1.8,2.2,-.6,{mood:'neutral'}),GWEN:at(3.8,1.9,-.7,{mood:'neutral'}),BERT:at(5.4,2.6,-.8,{mood:'neutral'})},{ears:1.1,tod:'gold',nopost:1,bar:5,fbig:'carry',crowd:'stand'});
B(2.8,{mu:'march12',c:[[3.5,4.4,19,0,5.0,0,44],[-1.5,4.2,16.5,-1,5.4,0,44]],lk:{BRAY:[-5.4,9,0],STAN:[-5.4,9,0],MOSS:[-5.4,9,0],JUDGE:[-5.4,9,0],STILL:[-5.4,9,0],GWEN:[-5.4,9,0],BERT:[-5.4,9,0]},fx:[['steps',0]]});
L('STILL',"It's too high. Nobody's tall enough.",{mu:'hush12',c:'mcu:STILL',lk:{STILL:[-5.4,9,0]},f:{STILL:'worry'},g:.1});
L('STAN',"Stand ASIDE. I have never failed to reach ANYTHING.",{c:'mcu:STAN',lk:{STAN:[-5.6,4.4,8]},f:{STAN:'proud'},g:.1});
B(2.4,{p:{STAN:at(-5.4,1.0,0,{mood:'firm'})},c:[[-4.4,4.0,16.4,-4.0,5.9,0,44],[-4.4,4.0,15.8,-4.0,6.1,0,44]],a:{STAN:'tiptoe12'},lk:{STAN:[-5.4,11,1],BRAY:'STAN',MOSS:'STAN'},fx:[['creak',.3],['creak',1.3]]});
L('STAN',"I'm too short.",{mu:'stop',c:'cu:STAN',lk:{STAN:[-4.9,3.4,8]},f:{STAN:'shock'},g:.5,d:.5});
L('BRAY',"We ALL are. On our own.",{c:'mcu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'soft'},g:.25,d:.4});
B(1.7,{c:[[-2.6,3.0,10.6,-3.0,2.4,1,38],[-2.4,2.9,9.8,-2.8,2.3,1,38]],lk:{BRAY:'MOSS',STAN:'MOSS',JUDGE:'MOSS',STILL:'MOSS',MOSS:[-1.8,2.3,9]},f:{BRAY:'suspicious'}});
L('MOSS',"Okay.",{c:'cu:MOSS',lk:{MOSS:[-1.9,2.3,9]},g:.35,d:.35});
L('STAN',"You want me to sit on a CAPYBARA?",{mu:'tower12',c:'mcu:STAN',to:'MOSS',f:{STAN:'shock'},g:.15});
L('BRAY',"And then I'll stand on YOU.",{c:'mcu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'joy'},g:.1});
L('STAN',"On my SHOULDERS? You'll be taller than ME!",{c:'cu:STAN',to:'BRAY',f:{STAN:'scared'},g:.1});
L('BRAY',"Only for a minute.",{c:'cu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'soft'},g:.2,d:.3});
const TW={MOSS:at(FX_,1.3,0,{mood:'calm'}),STAN:at(FX_,1.0,0,{mode:'sit',y:2.35,mood:'worry'}),BRAY:at(FX_,.85,0,{y:5.55,mood:'firm'}),JUDGE:at(-2.2,2.0,-.6,{mood:'joy'}),STILL:at(-.6,2.4,-.6,{mood:'worry'}),GWEN:at(1.2,2.0,-.7,{mood:'neutral'}),BERT:at(2.9,2.6,-.8,{mood:'worry'})};
L('STAN',"Are you all right down there?",{p:TW,fbig:'tower',tower:1,c:[[-4.2,5.0,17.5,-3.6,5.2,0,42],[-4.4,5.0,16.0,-4.0,5.3,0,42]],lk:{STAN:[-4.6,2,6],BRAY:[-5.4,10,0],JUDGE:'BRAY',STILL:'BRAY',GWEN:'BRAY',BERT:'BRAY',MOSS:[-5,2.3,9]},g:.6,fx:[['creak',.2]]});
L('MOSS',"Fine.",{c:'mcu:MOSS',lk:{MOSS:[-5.2,2.3,9]},g:.2,d:.1,tower:1,fbig:'tower'});
L('BRAY',"LEFT a bit!",{tower:1,fbig:'tower',c:[[-5.0,7.0,7.8,-5.2,8.1,.6,40],[-5.0,7.0,7.2,-5.2,8.1,.6,40]],lk:{BRAY:[-5.4,10,0]},g:.05});
B(1.5,{tower:2,fbig:'tower',c:[[-4.6,4.4,15.5,-4.8,4.8,0,42],[-4.6,4.4,15.0,-4.9,4.8,0,42]],lk:{STAN:[-5,2,7],BRAY:[-5.4,10,0],MOSS:[-5.2,2.3,9]},f:{STAN:'scared',BRAY:'shock'},fx:[['steps2',.1],['creak',.3],['creak',.9]]});
L('STAN',"Your hoof is in my EYE, Miss Bray.",{tower:1,fbig:'tower',c:[[-4.9,5.2,7.6,-5.3,5.3,1,36],[-4.9,5.2,7.2,-5.3,5.3,1,36]],f:{STAN:'tired'},lk:{STAN:[-4.9,5.0,8]},g:.1});
L('BRAY',"I'm one inch SHORT!",{tower:1,fbig:'near',c:[[-5.0,7.4,7.0,-5.2,8.5,.6,40],[-5.0,7.5,6.4,-5.2,8.6,.6,40]],lk:{BRAY:[-5.4,11,1]},f:{BRAY:'scared'},a:{BRAY:'reach12'},ears:1,g:.15,fx:[['creak',.1]]});
L('STAN',"Miss Bray. You have EARS.",{mu:'stop',tower:1,fbig:'near',c:'cu:STAN',lk:{STAN:[-5.1,7.4,6]},f:{STAN:'soft'},g:.35,d:.35});
B(2.4,{mu:'rise12',tower:1,fbig:'push',ears:[.9,1.45],c:[[-5.0,7.6,6.6,-5.3,8.7,.4,40],[-5.1,8.2,5.4,-5.4,9.1,.4,40]],lk:{BRAY:[-5.3,8.4,8]},f:{BRAY:'firm'},a:{BRAY:'reach12'},fx:[['creak',.1],['creak',1.0],['clunk',2.1]]});
B(2.0,{mu:'stop',tower:1,fbig:'on',word:0,c:[[0,5.2,19.0,0,7.0,0,44],[0,5.4,18.0,0,7.6,0,44]],lk:{BRAY:[0,10,2]},fx:[['crickets',.2]]});
B(3.0,{tower:1,fbig:'on',word:[0,7.9],mu:'word12',c:[[0,7.4,14.6,0,9.0,0,46],[0,7.6,13.4,0,9.1,0,46]],fx:[['bong12',.1],['bong12',.42],['bong12',.74],['bong12',1.06],['bong12',1.38],['bong12',1.7],['bong12',2.02]]});
L('GWEN',"Funfair.",{word:8,fbig:'on',mu:'stop',p:{STAN:at(-4.2,1.9,.1,{mood:'shock'}),BRAY:at(-2.2,2.2,.1,{mood:'shock'}),MOSS:at(-6.5,2.0,.2,{mood:'calm'}),JUDGE:at(-.4,2.3,-.1,{mood:'shock'}),STILL:at(1.3,2.0,-.2),GWEN:at(3.3,1.9,-.3),BERT:at(5.1,2.5,-.5)},c:'mcu:GWEN',lk:{GWEN:[1,9,1]},g:.15,d:.15});
L('JUDGE',"What's a FUNFAIR?",{word:8,fbig:'on',c:'mcu:JUDGE',lk:{JUDGE:[0,9,1]},f:{JUDGE:'suspicious'},g:.15,d:.2});
B(1.6,{word:8,fbig:'on',c:[[0,3.2,13.8,0,2.9,0,42],[0,3.2,13.2,0,2.9,0,42]],sh:.015,f:{BRAY:'shock',STAN:'scared',STILL:'scared',BERT:'scared',GWEN:'neutral'},lk:{BRAY:[1,3,-9],STAN:[1,3,-9],JUDGE:[1,3,-9],STILL:[1,3,-9],GWEN:[1,3,-9],BERT:[1,3,-9]},fx:[['clunk',.05],['rumble',.3]]});

// ===== 6. THE LIGHTS
scene('sq',{},{tod:'dusk',crowd:'lookup',lit:1});
B(6.4,{mu:'fair12',lit:[0,1.05],lrt:[.1,2.6],c:[[0,2.8,15.5,0,4.4,-8,46],[0,6.2,21,0,6.6,-9,50]],fx:[['clunk',.2],['cheer',2.9]]});
scene('sq',{JUDGE:at(-2.4,1.5,.3,{mood:'shock'}),BRAY:at(-.5,1.7,.1,{mood:'joy'}),MOSS:at(1.6,1.6,-.15,{mood:'calm'}),STAN:at(4.0,1.0,-.4,{mood:'shock'})},{tod:'dusk',lit:1,ears:1.15,crowd:'cheer'});
L('JUDGE',"It was only switched OFF!",{c:[[.6,3.3,12.4,.7,2.9,0,41],[.6,3.2,11.8,.7,2.9,0,41]],lk:{JUDGE:'BRAY',BRAY:[2,7,-8],MOSS:[3,7,-8],STAN:[-3,7,-8]},g:.3});
L('MOSS',"Looks fun.",{c:'mcu:MOSS',lk:{MOSS:[3.6,4.6,3]},g:.2,d:.15});
L('BRAY',"What's FUN?",{c:'mcu:BRAY',dy:.1,z:1.1,to:'MOSS',f:{BRAY:'neutral'},g:.15});
L('JUDGE',"I think it's THAT. Come ON!",{c:'mcu:JUDGE',lk:{JUDGE:[1,5,4]},a:{JUDGE:'pointR11'},f:{JUDGE:'joy'},g:.15,d:.15});
scene('cell',{STILL:at(1.5,-.15,0,{y:.85,mood:'scared'})},{lit:1,ride:1});
L('STILL',"The CELL'S leaving! I'm being ARRESTED!",{c:[[1.9,3.0,8.0,1.5,2.5,0,38],[1.7,2.9,7.4,1.5,2.5,0,38]],lk:{STILL:[1.2,2.8,7]},a:{STILL:'grip12'},sh:.02,g:.15,fx:[['rumble',0]]});
B(1.9,{c:[[1.5,2.8,8.8,1.3,2.9,-1,42],[1.5,2.8,8.2,1.3,2.9,-1,42]],boo:1,lk:{STILL:[-2,3,2]},a:{STILL:'scream12'},f:{STILL:'shock'},sh:.02,fx:[['scream',.35]]});
L('STILL',"AGAIN!",{boo:2,c:'mcu:STILL',lk:{STILL:[1.3,2.9,8]},a:{STILL:'none9'},f:{STILL:'joy'},g:.25,d:.25});
scene('bake',{TROT:at(.85,-1.2,.1,{y:.95,mood:'shock'}),GWEN:at(2.3,-1.0,-.1,{y:.8,mood:'neutral'})},{lit:1,ride:1});
L('TROT',"It's going ROUND! My BUNS!",{c:[[1.6,3.9,9.6,1.6,2.4,-.5,36],[1.6,3.7,9.0,1.6,2.4,-.5,36]],lk:{TROT:[1.4,3,8],GWEN:[1.4,2.2,6]},a:{TROT:'panic'},g:.05,d:.05,fx:[['whoosh',0]]});
L('GWEN',"Scream.",{c:'cu:GWEN',lk:{GWEN:[1.6,2.7,8]},g:.3,d:.35});
B(1.5,{c:[[1.6,3.9,9.2,1.6,2.4,-.5,36],[1.6,3.6,8.6,1.6,2.4,-.5,36]],fast:1,f:{TROT:'joy',GWEN:'joy'},a:{TROT:'cheer',GWEN:'grip12'},lk:{TROT:[1.4,3,8],GWEN:[1.5,2.6,8]},sh:.02,fx:[['cheer',0]]});
scene('sq',{GWEN:at(2.5,-.2,.5,{mood:'neutral'}),BERT:at(7.2,-6,0,{mood:'joy'})},{tod:'dusk',lit:1,slide:'BERT',crowd:'cheer'});
L('BERT',"Wheeeeeeeee!",{crowd:'none',c:[[5.4,5.6,7.4,7.0,7.4,-6,52],[4.9,2.8,7.0,6.8,2.6,-5,50]],a:{BERT:'slide12'},lk:{GWEN:'BERT'},g:.15,d:1.3,fx:[['slidedown',.1],['thud',2.2]]});
L('GWEN',"He said 'whee'.",{slide:0,p:{BERT:at(6.2,.6,-.35,{mood:'joy'}),STILL:at(2.0,-.1,.4,{mood:'happy'})},c:'mcu:GWEN',to:'STILL',g:.25});
L('STILL',"I HEARD him.",{slide:0,c:'mcu:STILL',to:'GWEN',f:{STILL:'smug'},g:.3,d:.2});
B(1.7,{slide:0,clk:1,c:[[-3.6,3.0,8.4,-4.8,4.4,-4.5,46],[-3.4,3.0,8.4,-4.8,6.2,-4.5,46]],fx:[['whoosh',.3],['bong12',1.0]]});
scene('sq',{},{tod:'dusk',lit:1,crowd:'cheer'});
B(3.2,{c:[[4,4.0,12,1.5,8.6,-22,50],[-3,5.0,10,-.5,10.5,-22,48]],lin:1,fx:[['cheer',.4]]});
scene('court',{STAN:at(1.4,2.0,-.35,{mood:'soft'}),BRAY:at(-1.3,2.0,.35,{mood:'joy'}),JUDGE:at(-5.0,-1.6,.3,{mode:'sit',y:2.4,mood:'joy'})},{lit:1,ride:1,ears:1.1,pole:'BRAY'});
L('JUDGE',"GUILTY! GUILTY! Oh, it's LOVELY!",{mu:'fair12b',c:[[-1.5,4.9,3.6,-4.8,4.7,-1.7,40],[-1.8,4.9,3.2,-4.8,4.7,-1.7,40]],hide:['BRAY','STAN'],lk:{JUDGE:[-1.6,5,5]},a:{JUDGE:'cheer'},g:.3});
L('STAN',"May I?",{c:'two:BRAY,STAN',to:'BRAY',lk:{BRAY:'STAN'},f:{BRAY:'neutral'},g:.3,d:.1});
L('BRAY',"Ah. I'm so sorry, Sir Rupert. You're too TALL.",{c:'mcu:BRAY',dy:.1,z:1.1,to:'STAN',f:{BRAY:'smug'},g:.2,d:.1});
L('STAN',"Oh. Yes. Quite right. I see. Well. The rules are the...",{mu:'hush12',c:'mcu:STAN',lk:{STAN:[1.0,2.8,6]},f:{STAN:'sad'},a:{STAN:'droop12'},g:.35,d:.05});
L('BRAY',"Get ON.",{c:'cu:BRAY',to:'STAN',f:{BRAY:'soft'},g:.1,d:.25});
scene('court',{STAN:at(4.7,-1.3,0,{mode:'sit',y:2.4,mood:'shock'}),BRAY:at(-2.1,-.6,0,{mode:'sit',y:2.1,mood:'joy'})},{lit:1,ride:1,ears:1.15,donk:1});
L('STAN',"GRANDFATHER! You've come DOWN!",{mu:'fair12',c:[[4.4,5.0,7.6,4.7,4.7,-1.3,40],[4.4,5.0,7.2,4.7,4.7,-1.3,40]],lk:{STAN:[4.6,2.6,3]},g:.4,d:.1,fx:[['whoosh',0]]});
L('STAN',"And UP! And DOWN! And UP!",{c:[[4.9,4.6,8.4,4.7,4.5,-1.3,40],[4.9,4.6,8.0,4.7,4.5,-1.3,40]],lk:{STAN:[4.6,5,8]},a:{STAN:'cheer'},f:{STAN:'joy'},g:.05});
B(2.6,{c:[[1.4,5.2,4.6,-1.9,4.9,-.7,42],[1.0,5.2,4.3,-1.9,4.9,-.7,42]],lk:{BRAY:[1.2,5,5]},a:{BRAY:'donk12'},f:{BRAY:'joy'},fx:[['giggle6',.4]]});

// ===== 7. THE VERDICT
const VM=(o={})=>at(-1.5,1.6,.15,{mood:'calm',...o});
scene('gate',{MOSS:VM(),BRAY:at(-3.5,1.5,.35,{mood:'worry'}),JUDGE:at(1.2,1.5,-.35,{mood:'firm'}),STILL:at(-5.4,1.5,.5,{mood:'neutral'}),GWEN:at(3.1,1.4,-.45,{mood:'neutral'}),STAN:at(5.2,1.0,-.55,{mood:'happy'})},{tod:'dusk',word:8,fbig:'on',lit:1,nopost:1,bar:5,ears:1,crowd:'stand',nowig:0});
L('JUDGE',"Moss the capybara. On the charge of being too SHORT.",{mu:'hush12',c:[[0,3.9,17.0,0,4.9,0,43],[-.2,3.1,12.4,-.2,2.7,0,40]],to:'MOSS',g:.9});
L('GWEN',"Guilty?",{c:'cu:GWEN',to:'JUDGE',g:.2});
L('JUDGE',"I haven't DECIDED yet!",{c:'mcu:JUDGE',to:'GWEN',f:{JUDGE:'angry'},g:.1,d:.15});
L('JUDGE',"Too short for WHAT?",{c:'cu:JUDGE',to:'MOSS',f:{JUDGE:'suspicious'},g:.35,d:.3});
B(1.5,{c:[[0,3.0,13.0,0,2.6,0,40],[0,3.0,12.6,0,2.6,0,40]],lk:{STAN:'GWEN',GWEN:'STAN',STILL:'BRAY',BRAY:'JUDGE',JUDGE:'STAN'},a:{STAN:'shrug',GWEN:'shrug',STILL:'shrug'}});
L('JUDGE',"NOT guilty!",{mu:'burst12',hats:1,crowd:'cheer',nowig:1,c:[[0,3.4,14.6,0,3.6,0,42],[0,3.8,16.4,0,4.6,0,44]],a:{JUDGE:'cheer',STILL:'cheer',GWEN:'cheer',STAN:'clap'},f:{STILL:'joy',GWEN:'joy',STAN:'joy',JUDGE:'joy',BRAY:'shock'},to:'MOSS',g:.1,d:1.1,fx:[['cheer',.7]]});
L('BRAY',"Did I WIN?",{nowig:1,hats:2,crowd:'cheer',c:'cu:BRAY',dy:.25,z:1.3,lk:{BRAY:[-3.0,2.8,8]},f:{BRAY:'shock'},ears:[.7,1.45],g:.1,d:.35,fx:[['boing8',.2]]});
L('MOSS',"You were loud.",{nowig:1,hats:2,crowd:'cheer',ears:1.2,c:'two:BRAY,MOSS',to:'BRAY',lk:{BRAY:'MOSS'},f:{MOSS:'soft',BRAY:'joy'},g:.3,d:.6});

L('STAN',"Miss Bray? Might I try something?",{mu:'hush12',nowig:1,hats:2,crowd:'stand',p:{MOSS:at(-5.0,1.9,.3),STAN:at(.3,1.35,-.4,{mood:'soft'}),BRAY:at(-1.9,1.5,.35,{mood:'neutral'}),JUDGE:at(2.6,1.5,-.35,{mood:'happy'}),STILL:null,GWEN:at(4.4,1.4,-.45,{mood:'happy'})},c:[[-.7,3.1,10.0,-.7,2.8,0,37],[-.7,3.0,9.6,-.7,2.8,0,37]],to:'BRAY',g:.3});
B(2.0,{nowig:1,hats:2,crowd:'stand',p:{STAN:at(.3,1.35,-.4,{mood:'neutral',act0:'kneel12'})},c:[[-.7,2.9,9.6,-.7,2.4,0,36],[-.7,2.4,8.8,-.7,1.8,0,36]],a:{STAN:'kneeling12'},lk:{STAN:'BRAY',BRAY:'STAN'},fx:[['creak',.3],['creak',1.0]]});
L('STAN',"So this is what it's like, down here.",{nowig:1,hats:2,crowd:'stand',c:'mcu:STAN',dy:-1.35,lk:{STAN:[-1.6,1.9,5]},f:{STAN:'soft'},g:.3});
L('BRAY',"What do you think?",{nowig:1,hats:2,crowd:'stand',c:'cu:BRAY',an:-.45,dy:.05,lk:{BRAY:[-.6,2.2,5]},f:{BRAY:'soft'},g:.2});
L('STAN',"No LAMPSHADES.",{nowig:1,hats:2,crowd:'stand',c:'mcu:STAN',dy:-1.35,lk:{STAN:[-1.4,2.0,6]},f:{STAN:'joy'},g:.5,d:.7});

// ===== 8. FAIR
scene('dodge',{MOSS:at(1.9,.9,-.1,{mood:'calm',act0:'bun12'}),STILL:at(-.6,1.1,.45,{mood:'happy'})},{lit:1,bar:3.62,bun:1,nowig:1,ears:1.2,cars:1});
B(2.6,{mu:'dodge12',bar:[5.8,3.62],c:[[.5,3.9,14.5,.5,3.1,-2,42],[1.0,3.1,9.4,1.0,2.7,0,38]],lk:{MOSS:[1.9,2.2,8],STILL:[1.9,4,0]},fx:[['ratchet11',.9],['bonk',2.3]]});
L('STILL',"Too short.",{mu:'stop',c:'mcu:STILL',to:'MOSS',f:{STILL:'sad'},g:.3,d:.2});
L('MOSS',"For what?",{c:'cu:MOSS',to:'STILL',g:.35,d:.2});
L('STILL',"For the dodgems.",{c:'mcu:STILL',to:'MOSS',f:{STILL:'neutral'},g:.2,d:.15});
B(1.9,{c:[[2.2,3.4,9.2,1.9,3.0,0,36],[2.2,3.4,8.8,1.9,3.0,0,36]],lk:{MOSS:[3.0,4.3,1.0],STILL:'MOSS'},a:{MOSS:'none9'}});
L('MOSS',"Fair.",{c:'cu:MOSS',an:.07,z:1.12,lk:{MOSS:[2.3,2.3,8]},f:{MOSS:'soft'},a:{MOSS:'munch12'},g:.5,d:.9,fx:[['crunch',1.1]]});
B(10,{end:1,mu:'end12',c:[0,3,10,0,2,0,36]});
