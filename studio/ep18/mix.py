import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../town/sound.py')).read())
def blow():return whoosh(.55,5)*.9
def bub(t,n=5):
    for i in range(n):add(fx,t+i*.11+R.random()*.05,pop(500+R.random()*700),.22)
for i in ('dad','baby','dino','theo','shop','soap','hall','wood','gp','bab2','din2','me'):add(fx,max(0,S(i)-.15),whoosh(.24,12),.16)
for i in ('s1','s2','s3','s5'):add(fx,S(i)-.02,crowdm(1.05),.5);add(fx,S(i),pop(420),.35)
for t in (.5,1.8,6,17.6,28.6):add(fx,t,bird(3000+R.random()*600),.05);add(fx,t+.2,bird(3400),.04)
add(fx,S('s1')+.02,slide(500,1100,.4),.07)
add(fx,S('twin')-.1,ding(1568),.16);add(fx,S('twin')-.02,ding(1976),.12)
add(fx,S('mort')-.05,bonk(),.3);add(fx,S('dino')+.4,boom(1.2),.25);add(fx,S('dino2')+.55,slide(180,110,.6),.1)
add(fx,S('theo')+2.3,pop(260),.35);add(fx,S('theo')+2.45,crowdm(.7),.35)
add(fx,S('shop')-.05,ding(1760),.14);[add(fx,S('shop')+1.7+i*.35,pop(420+i*90),.35) for i in range(2)]
for i in range(6):add(fx,S('soap')+i*.27,brush(),.5)
add(fx,S('ate')+.22,pop(230),.6)
for i in range(3):add(fx,S('ate')+.4+i*.22,step(),.5)
bub(S('ate')+.6,5);bub(S('s2')+.05,10)
add(fx,S('new')+.05,(lambda n:n-lp(n,7))(R.normal(size=int(.8*SR)))*np.abs(np.sin(2*np.pi*11*tt(.8)))*.25,.35);add(fx,S('new')+.86,ding(1319),.16)
[add(fx,S('boy')+i*.07,ding(q),.12) for i,q in enumerate((784,988,1175,1568))];add(fx,S('boy')+.02,pop(620),.45)
for t in (S('wood')+.4,S('wood')+1.5,S('wood')+2.5,S('wish')+.6,S('wish')+1.5,S('night')+.5,S('night')+1.9):add(fx,t,cricket(),.05)
add(fx,S('wish')+.88,brush(),.4);add(fx,S('wish')+1.05,pizz(41),.2);add(fx,E('wish')+.08,blow(),.2)
add(fx,S('s3')-.02,boom(.8),.3)
for i in range(5):add(fx,S('night')+i*.42,step(),.25)
add(fx,E('night')+.05,ding(1760),.1)
add(fx,E('said')-.35,blow(),.22);add(fx,S('box')+.95,bonk(),.14);add(fx,S('box')+1.5,step(),.4)
add(fx,S('five')-.5,slide(240,420,.35),.05);[add(fx,S('five')-.1+i*.11,ding(q),.09) for i,q in enumerate((1175,1568,1976))]
add(fx,S('cup')+.6,pop(300),.25);add(fx,S('cup')+1.05,whoosh(.3,4),.3)
add(fx,E('go')+1.2,blow(),.28)
add(fx,E('w81')+.12,whoosh(.3,4),.22);add(fx,E('w81')+.3,ding(1568),.09)
add(fx,S('gp')+2.35,bonk(),.2);add(fx,S('gp')+2.5,whoosh(.6,30),.2)
add(fx,S('bab2')+.05,pop(640),.35);add(fx,S('bab2')+1.15,bonk(),.5);add(fx,S('bab2')+1.35,slide(420,200,.5),.08)
for i in range(9):add(fx,S('din2')+.1+i*.42,whoosh(.18,4),.13)
add(fx,S('sam2')-.05,ding(1319),.1);add(fx,S('lil')+.6,ding(1568),.08)
add(fx,S('me')+2.42,clang(260)[:9000]*.5,.35);add(fx,S('me')+2.4,bonk(),.75)
bounce(0,S('wood')-.35)
t=S('wood')-.05
k=0
while t<S('wish')+1.0:add(mu,t,pizz((48,55,60,63)[k%4]),.17);t+=.36;k+=1
bounce(S('s3')-.02,E('s3')+.1,.8,150)
q=[((57,60,64),76),((53,57,60),72),((48,55,64),79),((55,59,62),74)]
def soft(a,b,g=1,d=2.4):
    t=a;k=0
    while t<b-1.0:
        c,h=q[k%4]
        for j,n in enumerate(c):add(mu,t+j*.3,piano(n),.15*g)
        add(mu,t+1.2,piano(h),.13*g);add(mu,t+1.8,piano(h-2 if k%2 else h+3),.09*g)
        for n in c:add(mu,t,pad(n-12,2.6),.035*g)
        k+=1;t+=d
soft(S('night')-.3,S('said')-.6)
soft(S('box')-.1,S('five')-.6,.8)
for n,d in ((48,0),(55,.05),(64,.35),(67,.7)):add(mu,S('five')+.05+d,piano(n,3),.17)
soft(S('his')+.6,E('go')+.4,1.05)
# a breath of silence while he blows it out
for n,d in ((48,0),(55,.03),(64,.28),(67,.5),(72,.72),(76,.95)):add(mu,E('w81')+.1+d,piano(n,3),.18)
for n in (48,55,60,64):add(mu,E('w81')+.1,pad(n,2.2),.05)
bounce(S('gp')-.05,E('lit')+.1)
soft(S('sam2')-.1,E('lil')+1.0,1.0)
bounce(S('me')-.35,S('me')+2.4,1,130)
bounce(S('s5')-.05,T-.75,1,136)
for j,n in enumerate((60,64,67,72)):add(mu,T-.75+j*.08,pizz(n),.3)
finish()
