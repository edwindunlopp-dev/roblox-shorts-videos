"""TikTok posts at most ONE video a day (owner's decision, 2026-12-26), nothing before HOLD_UNTIL.
python3 tiktok.py          -> WAIT ..., NOTHING DUE, or a JSON list of candidates, newest first
python3 tiktok.py done epN -> marks it posted
Videos that are not picked within 3 days are simply never posted to TikTok. That is intended: no catching up."""
import json,os,re,subprocess,sys,datetime as d
from zoneinfo import ZoneInfo
Z=ZoneInfo('America/Denver');HOLD_UNTIL=d.datetime(2026,12,28,17,0,tzinfo=Z);MIN_GAP_HOURS=20;MAX_AGE_DAYS=3
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'log.json');log=json.load(open(f));now=d.datetime.now(Z)
if os.environ.get('FAKE_NOW'):now=d.datetime.fromisoformat(os.environ['FAKE_NOW'])  # tests only
def save(): open(f,'w').write('[\n'+',\n'.join(' '+json.dumps(e,ensure_ascii=False) for e in log)+'\n]\n')
if len(sys.argv)>2 and sys.argv[1]=='done':
    e=next(e for e in log if e['ep']==sys.argv[2]);e['tiktok_posted']=now.isoformat(timespec='minutes');save();print('marked',e['ep']);sys.exit()
if now<HOLD_UNTIL:print('WAIT: on a break until',HOLD_UNTIL.isoformat());sys.exit()
last=max((d.datetime.fromisoformat(e['tiktok_posted']) for e in log if e.get('tiktok_posted')),default=None)
if last and now-last<d.timedelta(hours=MIN_GAP_HOURS):print('WAIT: last TikTok post was',last.isoformat());sys.exit()
due=sorted((e for e in log if now-d.timedelta(days=MAX_AGE_DAYS)<=d.datetime.fromisoformat(e['publish_at'])<=now and not e.get('tiktok_posted')),key=lambda e:e['publish_at'],reverse=True)
def works(u): return bool(u) and subprocess.run(['curl','-sIL','-m','30','-o','/dev/null','-w','%{http_code}',u],capture_output=True,text=True).stdout=='200'
def cap(e): return re.sub(r'\s*#\w+','',e['title']).strip()+(' #inthistown #roblox #robloxstories #animation #storytime' if e['title'].lower().startswith('in this town') else ' #roblox #robloxstory #animation #storytime')
out=[{'ep':e['ep'],'video_id':e['video_id'],'youtube_publish_at':e['publish_at'],'caption':cap(e),'video_url':e['video_url']} for e in due if works(e.get('video_url',''))]
print(json.dumps(out,ensure_ascii=False,indent=1) if out else 'NOTHING DUE')
