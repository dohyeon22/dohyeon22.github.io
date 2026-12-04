import json, pathlib

data = json.loads(pathlib.Path('projects.json').read_text(encoding='utf-8'))
js = 'window.PORTFOLIO_SEED = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
pathlib.Path('data.js').write_text(js, encoding='utf-8')
print('data.js synced, projects:', len(data['projects']))
for p in data['projects']:
    shots = len(p.get('screenshots', []))
    print(f"  [{p['id']}] {p['title'][:30]} -> {shots} screenshots")
