"""Builds src/data/exercises.json from the free-exercise-db dataset (Unlicense / public domain).
Usage: python3 scripts/build-exercises.py path/to/exercises.json
Alternates are picked automatically (same muscle, no equipment, same push/pull) and
MUST be reviewed by a trainer before launch."""
import json, sys, hashlib

src = json.load(open(sys.argv[1]))
KEEP = {'strength', 'stretching', 'cardio', 'plyometrics'}
NO_GEAR = {None, 'body only', 'bands', 'exercise ball', 'foam roll', 'medicine ball'}
LEVEL = {'beginner': 'beginner', 'intermediate': 'intermediate', 'expert': 'advanced'}
RANK = {'beginner': 0, 'intermediate': 1, 'advanced': 2}

items = []
for x in src:
    if x['category'] not in KEEP or not x['primaryMuscles']:
        continue
    items.append({
        'id': x['id'], 'name': x['name'], 'muscle': x['primaryMuscles'][0],
        'gear': x['equipment'] or 'body only',
        'kind': 'none' if x['equipment'] in NO_GEAR else 'machine',
        'level': LEVEL[x['level']], 'category': x['category'],
        'force': x.get('force'), 'mechanic': x.get('mechanic'),
        'how': x['instructions'], 'images': x['images'],
    })

pool = [e for e in items if e['kind'] == 'none' and e['category'] == 'strength']
def score(m, a):
    s = 0
    if a['force'] == m['force']: s += 2
    if a['mechanic'] == m['mechanic']: s += 1
    if RANK[a['level']] <= RANK[m['level']]: s += 2
    if a['gear'] == 'body only': s += 1
    return s

for e in items:
    e['alternateId'] = None
    if e['kind'] != 'machine' or e['category'] != 'strength':
        continue
    cands = [a for a in pool if a['muscle'] == e['muscle']]
    if not cands:
        continue
    best = max(score(e, a) for a in cands)
    top = sorted([a for a in cands if score(e, a) == best], key=lambda a: a['id'])
    e['alternateId'] = top[int(hashlib.md5(e['id'].encode()).hexdigest(), 16) % len(top)]['id']

for e in items:
    for k in ('category', 'force', 'mechanic'):
        e.pop(k)
json.dump(items, open('src/data/exercises.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(len(items), 'exercises;', sum(1 for e in items if e['alternateId']), 'with alternates')
