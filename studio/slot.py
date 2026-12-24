"""Prints the next open publish slot (America/Denver) as ISO time. Slots already in log.json are taken."""
import json,datetime as d,os
from zoneinfo import ZoneInfo
Z=ZoneInfo('America/Denver');SLOTS=['07:00','10:00','12:30','14:00','15:30','17:00','18:30','20:00']
FIRST=d.datetime(2026,12,23,10,0,tzinfo=Z)
log=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'log.json')))
taken={d.datetime.fromisoformat(e['publish_at']) for e in log if e.get('publish_at')}
now=max(d.datetime.now(Z)+d.timedelta(minutes=45),FIRST);day=now.date();open_=[]
for i in range(30):
    for s in SLOTS:
        h,m=map(int,s.split(':'));t=d.datetime.combine(day+d.timedelta(i),d.time(h,m),Z)
        if t>=now and t not in taken:open_.append(t)
print(open_[0].isoformat())
print('scheduled ahead:',sum(t>d.datetime.now(Z) for t in taken))
last={}
for e in log:
    if e.get('series') and e['series']!='The Last Player':  # dropped by the owner
        t=d.datetime.fromisoformat(e['publish_at'])
        if e['series'] not in last or t>last[e['series']][0]:last[e['series']]=(t,e['part'])
for k,(t,p) in last.items():
    print(f'series "{k}": part {p+1}',('is allowed in this slot' if open_[0]>t else f'is NOT allowed yet: part {p} only publishes {t.isoformat()}. Make something else.'))
