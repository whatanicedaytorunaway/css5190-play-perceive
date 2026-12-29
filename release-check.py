import json, gzip, re
from pathlib import Path
root=Path(__file__).parent
s=(root/'game-status.js').read_text()
statuses=json.loads(s[s.index('{'):s.rindex('}')+1])
expected={'assignment-01','limen','project-banana','lights-out','relay-run','second-look'}
assert set(statuses)==expected
for slug,g in statuses.items():
 if not all(g.get(k) is True for k in ('ready','tested','rightsCleared')):raise SystemExit(f'{slug}: build, browser test or rights clearance pending')
 p=root/'games'/slug
 if not (p/'index.html').is_file() or not (p/'Build').is_dir():raise SystemExit(f'{slug}: missing Unity Web output')
 for kind in ('wasm','framework.js','data'):
  payload=p/'Build'/f'{slug}.{kind}.unityweb'
  with gzip.open(payload) as fp: content=fp.read()
  if not content or (kind=='wasm' and not content.startswith(b'\x00asm')):raise SystemExit(f'{slug}: invalid {kind}')
  if re.search(rb'[/]users/[^/]+/',content.lower()):raise SystemExit(f'{slug}: private path detected')
 if not (p/'Build'/f'{slug}.loader.js').is_file():raise SystemExit('Missing Unity loader')
size=sum(p.stat().st_size for p in root.rglob('*') if p.is_file() and '.git' not in p.parts)
if size>1_000_000_000:raise SystemExit('Portfolio exceeds 1 GB Pages published site limit')
print('All six validated web builds present; total bytes',size)
