"""python3 slot.py -> next episode number and the next open publish time for a long video (11:00 and 19:00 Mountain, every day).
A slot is open if log.json has nothing there and it is at least 90 minutes away. Run it again right before uploading."""
import json,os,datetime as d
from zoneinfo import ZoneInfo
Z=ZoneInfo('America/Denver');now=d.datetime.now(Z);L=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'log.json')))
used={d.datetime.fromisoformat(e['publish_at']).astimezone(Z) for e in L};day=now.date();out=None
while not out:
    for h in(11,19):
        t=d.datetime(day.year,day.month,day.day,h,tzinfo=Z)
        if t not in used and t-now>d.timedelta(minutes=90):out=t;break
    day+=d.timedelta(days=1)
nums=[int(e['ep'][2:]) for e in L]+[int(n[2:]) for n in os.listdir(os.path.dirname(os.path.abspath(__file__))) if n.startswith('ep') and n[2:].isdigit()]
print(json.dumps({'publish_at':out.isoformat(),'next_new_episode':f'ep{max(nums)+1}','already_scheduled_ahead':sum(t>now for t in used)}))
