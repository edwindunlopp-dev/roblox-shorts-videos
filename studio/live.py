"""Live public/private check for every logged video whose publish time has passed (YouTube oEmbed: 200 = public)."""
import json,os,subprocess,datetime as d
from zoneinfo import ZoneInfo
now=d.datetime.now(ZoneInfo('America/Denver'));bad=0
for e in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'log.json'))):
    late=(now-d.datetime.fromisoformat(e['publish_at'])).total_seconds()/60
    if late<0:print('upcoming',e['publish_at'],e['title']);continue
    c=subprocess.run(['curl','-s','-m','20','-o','/dev/null','-w','%{http_code}',f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={e['video_id']}&format=json"],capture_output=True,text=True).stdout
    s='PUBLIC' if c=='200' else 'STUCK' if late>20 and c in('401','403','404') else f'unclear ({c})';bad+=s=='STUCK';print(s,e['video_id'],e['title'])
print('STOP: do not upload' if bad else 'OK')
