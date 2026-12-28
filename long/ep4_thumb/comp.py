# joins the rendered stills into three 1280x720 thumbnails
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import glob
a,b,c=[Image.open(f).convert('RGB') for f in sorted(glob.glob('ep4_thumb/st/*.jpg'))]
pop=lambda i:ImageEnhance.Contrast(ImageEnhance.Color(i).enhance(1.12)).enhance(1.06)
out=lambda i,n:pop(i.resize((1280,720),Image.LANCZOS)).save(f'ep4_thumb/thumb{n}.jpg',quality=92)
out(a,1)
# 2: the video call: calm capybara, screaming commander on the screen
b2=b.copy();w,h=820,640;r=c.crop((330,20,330+1240,20+968)).resize((w,h),Image.LANCZOS);fr=Image.new('RGBA',(w+90,h+90),(0,0,0,0));d=ImageDraw.Draw(fr);d.rounded_rectangle((0,0,w+89,h+89),70,fill=(246,241,228,255));d.rounded_rectangle((34,34,w+55,h+55),44,fill=(20,34,42,255));m=Image.new('L',(w,h),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),30,fill=255);fr.paste(r,(45,45),m);fr=fr.rotate(-4,expand=True,resample=Image.BICUBIC);sh=Image.new('RGBA',b2.size,(0,0,0,0));sh.paste((0,0,0,150),(1010+18,170+26),fr.split()[3]);b2=Image.alpha_composite(b2.convert('RGBA'),sh.filter(ImageFilter.GaussianBlur(22)));b2.alpha_composite(fr,(1010,170));out(b2.convert('RGB'),2)
# 3: diagonal split
m=Image.new('L',b.size,0);ImageDraw.Draw(m).polygon([(0,0),(1080,0),(840,1080),(0,1080)],fill=255);L=Image.new('RGB',b.size);L.paste(c.crop((420,0,1920,1080)),(-130,0));R=Image.new('RGB',b.size);R.paste(b.crop((60,0,1580,1080)),(720,0));R.paste(L,(0,0),m);ImageDraw.Draw(R).line([(1080,-10),(840,1090)],fill=(255,250,240),width=22);out(R,3)
