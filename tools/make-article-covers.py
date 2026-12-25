# -*- coding: utf-8 -*-
"""記事ごとのSNS共有画像（og:image・1200×630 WebP・タイトル入り）を作る。2026-12-26〜

  py tools/make-article-covers.py

- media/_articles/*.md の title と、柱×series のハブ名（build-media.js の HUBS）をバッジにして
  assets/article-cover/<slug>.webp を作る。作るのは C:/Users/user/content-expansion/tools/article-art/batch.py（游ゴシックが要るので手元で作る）。
- 前回と同じ内容の記事はスキップするので、新しい記事を足したら毎回これを流すだけでよい。
- 画像が無い記事は、build-media.js がハブ画像（cover-assets.json）の JPG を og:image に使う。
"""
import glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.environ.get('ARTICLE_ART', 'C:/Users/user/content-expansion/tools/article-art')
sys.path.insert(0, ART)
from md_covers import front  # noqa: E402

js = open(os.path.join(ROOT, 'build-media.js'), encoding='utf-8').read()
hubs = {(p, s): n for p, s, n in re.findall(r"pillar: '(\w+)', series: '([^']+)',\s*name: '([^']+)'", js)}
rows = []
for p in sorted(glob.glob(os.path.join(ROOT, 'media', '_articles', '*.md'))):
    fm = front(p)
    slug = fm.get('slug') or os.path.basename(p)[:-3]
    hub = hubs.get((fm.get('pillar'), fm.get('series')))
    if not fm.get('title') or not hub:
        print('skip', slug); continue
    rows.append(dict(site='eraberu', slug=slug, title=fm['title'], badge=hub[:16],
                     category=' '.join([hub, fm.get('series', ''), fm.get('target', '')]), extra=fm.get('tags', ''),
                     out=os.path.join(ROOT, 'assets', 'article-cover', slug + '.webp').replace('\\', '/')))
os.makedirs(os.path.join(ROOT, 'assets', 'article-cover'), exist_ok=True)
os.makedirs(os.path.join(ART, '.lists'), exist_ok=True)
lst = os.path.join(ART, '.lists', 'eraberu-article-cover.jsonl')
with open(lst, 'w', encoding='utf-8') as f:
    for r in rows:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')
print(len(rows), 'articles')
sys.exit(subprocess.call([sys.executable, os.path.join(ART, 'batch.py'), lst] + sys.argv[1:]))
