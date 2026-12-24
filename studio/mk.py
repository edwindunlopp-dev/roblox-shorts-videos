import sys
EP=sys.argv[1]
s=open('ep1/scene.js').read()
def cut(a,b): i=s.index(a);return s[i:s.index(b,i)]
head=s[:s.index('// sky + lava')].replace("0xffb98a,55,150","0xbfe6ff,60,170").replace("0xdff1ff,0xff9a5c,1.9","0xe8f5ff,0x9fd08a,2.0").replace("left:-13,right:13,top:13,bottom:-13","left:-15,right:15,top:15,bottom:-15")
kid=cut('// KID','const MAX=').replace("const soot=grp(hd);if","const ex=grp(hd);const soot=grp(hd);if").replace("mo,soot}}","mo,soot,ex}}")
rig=cut('const rk=','// CAPY').replace("k.soot.visible=false}","k.soot.visible=false;k.hd.scale.set(1,1,1);k.ex.position.set(0,0,0);k.ex.rotation.set(0,0,0);k.ex.visible=true;k.mo.scale.set(.8,.3,1)}")
part=cut('// particles','const smoke=');cam=cut('const look=','const CUE=')
capt=s[s.index('// captions'):]
new=open(EP+'/body.js').read();ui=open(EP+'/ui.js').read()
capt=capt.replace("const COL={MAX:'#ffd23f',CAPY:'#8dffb0',BOSS:'#ff9b6b'}","const COL={DZ:'#6f9bff',BIG:'#ffb06b',COPY:'#7df3ff',OUT:'#9dffb0',REAL:'#ffe9c4',PENNY:'#ff8f8a',DASH:'#6fb6ff',CHEF:'#a8f06a',HOUSE:'#ffd23f',LARRY:'#ffb3e6',NORI:'#5cf5d0',TUCK:'#ffd23f',VEX:'#d58bff',GUS:'#ffb648',MOON:'#fff3b8',JUNO:'#ff9be8',DOT:'#c6ff5a',BLAZE:'#ff8a3d',FINN:'#8fd8ff',ZAP:'#8fb4ff',DARK:'#ff5a6a',ZIP:'#7df3ff',MIA:'#ffd23f',HOST:'#ff5a6a',GUARD:'#7df3ff',KYLE:'#ff9a4d',BEN:'#7dff9a',LILY:'#ffb3f5'}").replace("x.drawImage(r.domElement,0,0);","x.drawImage(r.domElement,0,0);under(t);").replace("const f=t-(CUE.bonk);if(f>=0&&f<.07){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(0,0,W,H)}","over(t);")
capt=capt.replace("function draw(t)",ui+"\nfunction draw(t)")
capt=capt.replace("window.ready=document.fonts.load('80px LG')","window.ready=Promise.all([document.fonts.load('80px LG'),document.fonts.load('800 60px Montserrat')])")
open(EP+'/scene.js','w').write(head+kid+rig+part+cam+new+capt)
