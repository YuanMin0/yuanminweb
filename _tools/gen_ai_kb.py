# -*- coding: utf-8 -*-
"""从 fitness/data/principles.json 生成 api/kb.js（AI 知识库：蒸馏自教材/文献的 157 条健身原理）
用法：python _tools/gen_ai_kb.py  （在 medilearn/ 目录下运行）
"""
import io, json, os

SRC = 'fitness/data/principles.json'
OUT = 'api/kb.js'

with io.open(SRC, 'r', encoding='utf-8') as f:
    items = json.load(f)

rows = []
for x in items:
    src = (x.get('chapter') or '').strip()
    if x.get('page'):
        src = (src + ' ' + x['page']).strip()
    row = {
        'id': x.get('id', ''),
        't': x.get('title', ''),
        'c': x.get('cat', ''),
        's': x.get('summary', ''),
        'p': '；'.join(x.get('points') or []),
        'a': x.get('apply', ''),
        'src': src,
    }
    rows.append(row)

body = ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows)
out = (
    '/* 自动生成：由 _tools/gen_ai_kb.py 从 fitness/data/principles.json 生成，请勿手改。\n'
    '   字段：id 标识 / t 标题 / c 分类(training|nutrition|running) / s 摘要 / p 要点 / a 在本系统的应用 / src 出处 */\n'
    'export const AI_KB = [\n' + body + '\n];\n'
)
with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(out)
print('kb.js written:', OUT, len(out), 'chars,', len(rows), 'items')
