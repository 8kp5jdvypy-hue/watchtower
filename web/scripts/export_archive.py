# Exports the site archive (web/src/lib/archive.json) from Perch's journal.
#   python3 -I web/scripts/export_archive.py data/journal.db 2026-08-05 web/src/lib/archive.json
# Read only. Writes overall tier stats plus every detection of one session.

import sqlite3, json, sys, re
from datetime import datetime, timezone
from zoneinfo import ZoneInfo
db = sqlite3.connect('file:' + sys.argv[1] + '?mode=ro', uri=True)
ET = ZoneInfo('America/New_York')
def et(ts): return datetime.fromisoformat(ts).astimezone(ET)
marks = {}
for did, off, p in db.execute("select detection_id, offset_min, price from marks"):
    marks.setdefault(did, {})[off] = p
rows = db.execute("select id, ts_utc, symbol, headlines, score, tier, close, atr14, trend, alerted, primary_kind, suppress_category from detections order by ts_utc").fetchall()
def outcome(r):
    did, close, trend = r[0], r[6], r[8]
    m = marks.get(did, {}).get(30)
    if m is None or not close or trend not in ('up','down'): return None
    pct = (m - close) / close * 100
    return round(pct, 3), (pct > 0) == (trend == 'up')
# overall stats
stats = {'detections': len(rows), 'sessions': len({et(r[1]).date() for r in rows}), 'symbols': len({r[2] for r in rows})}
by = {}
for r in rows:
    o = outcome(r)
    if o is None: continue
    k = 'alerted' if r[9] else r[5]
    b = by.setdefault(k, [0, 0]); b[0] += 1; b[1] += o[1]
stats['by_tier'] = {k: {'n': v[0], 'continued': v[1], 'rate': round(v[1]/v[0]*100, 1)} for k, v in by.items()}
# chosen day
day = sys.argv[2]
out = []
for r in rows:
    t = et(r[1])
    if t.date().isoformat() != day: continue
    o = outcome(r)
    parts = r[3].split('; '); first = next((p for p in parts if ' bar range ' in p), parts[0])
    out.append({'t': t.strftime('%H:%M'), 'm': t.hour*60+t.minute, 'sym': r[2], 'h': first, 'nh': len(r[3].split('; ')), 'score': round(r[4], 2), 'tier': 'alert' if r[9] else r[5], 'trend': r[8], 'kind': r[10], 'sup': r[11], 'ret': o[0] if o else None, 'held': o[1] if o else None})
stats['day'] = day
stats['day_counts'] = {k: sum(1 for x in out if x['tier']==k) for k in ('alert','high','medium','log')}
json.dump({'stats': stats, 'day': out}, open(sys.argv[3], 'w'), separators=(',', ':'))
print(json.dumps(stats, indent=1)); print(len(out)); print([x for x in out if x['tier']=='alert'])
print(min(x['score'] for x in out), max(x['score'] for x in out), sorted({x['sym'] for x in out}))
