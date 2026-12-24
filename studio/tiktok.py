"""python3 tiktok.py          -> the oldest video that is due and not yet on TikTok, as JSON (or NOTHING DUE)
python3 tiktok.py done epN  -> marks it posted"""
import json,os,re,subprocess,sys,datetime as d
from zoneinfo import ZoneInfo
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'log.json');log=json.load(open(f));now=d.datetime.now(ZoneInfo('America/Denver'))
def save(): open(f,'w').write('[\n'+',\n'.join(' '+json.dumps(e,ensure_ascii=False) for e in log)+'\n]\n')
if len(sys.argv)>2 and sys.argv[1]=='done':
    e=next(e for e in log if e['ep']==sys.argv[2]);e['tiktok_posted']=now.isoformat(timespec='minutes');save();print('marked',e['ep']);sys.exit()
due=sorted((e for e in log if d.datetime.fromisoformat(e['publish_at'])<=now and not e.get('tiktok_posted')),key=lambda e:e['publish_at'])
if not due:print('NOTHING DUE');sys.exit()
e=due[0];u=e.get('video_url','')
ok=u and subprocess.run(['curl','-sIL','-m','30','-o','/dev/null','-w','%{http_code}',u],capture_output=True,text=True).stdout=='200'
cap=re.sub(r'\s*#\w+','',e['title']).strip()+(' #inthistown #roblox #robloxstories #animation #storytime' if e['title'].lower().startswith('in this town') else ' #roblox #robloxstory #animation #storytime')
print(json.dumps({'ep':e['ep'],'caption':cap,'video_url':u,'url_works':bool(ok),'more_waiting':len(due)-1},ensure_ascii=False))
