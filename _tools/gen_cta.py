"""把 40 个速记页的英雄区按钮组统一成 organ3 的样式。

规则：
  刷题      —— 全部科目（choice 数取自 _meta.js）
  模拟卷    —— 仅存在 exam*/index.html 的科目
  考前大题速背 —— 存在 <sid>-dati.html 的科目
  导出 PDF  —— 存在 pdf/<sid>.pdf 的科目

缺 CSS 的页面会补上 .hero-cta 那一套规则。
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MN = ROOT / 'mn'

CSS = """
    /* 英雄区按钮组（与器官速记页同一套） */
    .hero-ctas{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px;margin-top:16px;max-width:100%}
    .hero-cta{display:inline-flex;align-items:center;gap:9px;padding:10px 22px;color:#3A2A12;
      background:linear-gradient(180deg,#F4D79F,#D9A75E);border:1px solid #FFEBC8;border-radius:999px;
      box-shadow:0 12px 26px -14px rgba(0,0,0,.55);font:700 15px var(--font-heading,sans-serif);
      text-decoration:none;letter-spacing:.02em;
      transition:filter .25s ease,transform .34s cubic-bezier(.16,1,.3,1)}
    .hero-cta:hover{filter:brightness(1.06);transform:translateY(-2px)}
    .hero-cta:focus-visible{outline:3px solid #FFEBC8;outline-offset:3px}
    .hero-cta-ico{font-size:15px;line-height:1}
    .hero-cta em{font:400 13px var(--font-kai,serif);font-style:normal;color:#6B4A1E}
    .hero-cta-exam{background:linear-gradient(180deg,#FFFFFF,#E4EDF7);color:#1E3A5F;border-color:#FFFFFF}
    .hero-cta-exam em{color:#4A6684}
    .hero-cta-dati{background:linear-gradient(180deg,#C9695E,#B34C41);color:#FFF6EE;border-color:#E8A99F}
    .hero-cta-dati em{color:#FFE0D8}
    .hero-cta-pdf{background:linear-gradient(180deg,#FFFFFF,#E4EDF7);color:#1E3A5F;border-color:#FFFFFF}
    .hero-cta-pdf em{color:#4A6684}
    .hero-cta-key{background:linear-gradient(180deg,#FFE27A,#F0B429);color:#4A2E00;border-color:#FFF0B8}
    .hero-cta-key em{color:#6B4A1E}
    .hero-cta-tip{flex:1 1 100%;margin-top:2px;color:#EAF3D0;font:14px/1.7 var(--font-kai,serif)}
    @media (max-width:640px){.hero-cta{padding:9px 16px;font-size:14px}.hero-cta em{font-size:12px}
      .hero-cta-tip{font-size:13px}}
    @media print{.hero-ctas{display:none!important}}
"""


def block_end(s, start, tag='div'):
    """从 <div 起始位置找配对的 </div> 结束下标"""
    i = start
    depth = 0
    pat = re.compile(r'<(/?)%s\b' % tag)
    while True:
        m = pat.search(s, i)
        if not m:
            return -1
        if m.group(1):
            depth -= 1
            if depth == 0:
                return s.index('>', m.end()) + 1
        else:
            depth += 1
        i = m.end()


def build_ctas(sid, name, choice, has_exam, dati_n, has_pdf, has_key=False):
    parts = ['<div class="hero-ctas">']
    parts.append(
        '<a class="hero-cta" href="../drill.html?s=%s">'
        '<span class="hero-cta-ico" aria-hidden="true">✎</span>刷题<em>%d 题 · 即时判分</em></a>'
        % (sid, choice))
    if has_exam:
        parts.append(
            '<a class="hero-cta hero-cta-exam" href="../exam5/index.html">'
            '<span class="hero-cta-ico" aria-hidden="true">🎯</span>模拟卷<em>3 套 · 含答案与解析</em></a>')
    if dati_n:
        parts.append(
            '<a class="hero-cta hero-cta-dati" href="../%s-dati.html" title="考前大题速背：%d 条主观题，含考频与来源">'
            '<span class="hero-cta-ico" aria-hidden="true">📝</span>考前大题速背<em>%d 条</em></a>'
            % (sid, dati_n, dati_n))
    if has_key:
        parts.append(
            '<a class="hero-cta hero-cta-key" href="../pdf/%s-kaoqian.pdf" '
            'download="%s-考前划重点速记版.pdf" '
            'title="考前划重点速记版（彩色）：结合老师划重点录音整理">'
            '<span class="hero-cta-ico" aria-hidden="true">📌</span>划重点<em>22 页彩色</em></a>'
            % (sid, name))
    if has_pdf:
        parts.append(
            '<a class="hero-cta hero-cta-pdf" href="../pdf/%s.pdf" download="%s-考前速记.pdf" '
            'title="导出为 PDF（A4，含知识点与图示）">'
            '<span class="hero-cta-ico" aria-hidden="true">⇩</span>导出 PDF</a>' % (sid, name))
    if sid == 'organ3':
        parts.append('<span class="hero-cta-tip">3 套全真卷：选择 40 道 · 名解 6 道 · 论述 3 道，'
                     '点开即可作答，交卷后对照答案与解析</span>')
    parts.append('</div>')
    return ''.join(parts)


def main():
    meta = json.loads((ROOT / 'data' / '_meta.js').read_text(encoding='utf-8')
                      .split('=', 1)[1].strip().rstrip(';'))
    metas = {m['id']: m for m in meta}

    changed, added_css = [], []
    for f in sorted(MN.glob('*.html')):
        sid = f.stem
        if sid == 'index' or sid not in metas:
            continue
        m = metas[sid]
        s = f.read_text(encoding='utf-8')

        choice = int((m.get('_count') or {}).get('choice') or 0)
        has_exam = sid == 'organ3'
        has_pdf = (ROOT / 'pdf' / (sid + '.pdf')).exists()
        has_key = (ROOT / 'pdf' / (sid + '-kaoqian.pdf')).exists()
        dati = ROOT / (sid + '-dati.html')
        dati_n = 0
        if dati.exists():
            dati_n = dati.read_text(encoding='utf-8').count('<article class="qcard')
        if not choice:
            continue

        ctas = build_ctas(sid, m['name'], choice, has_exam, dati_n, has_pdf, has_key)

        # 1) 替换已有的按钮组（hero-ctas 或 mn-ctas）
        replaced = False
        for cls in ('hero-ctas', 'mn-ctas'):
            i = s.find('<div class="%s">' % cls)
            if i < 0:
                i = s.find('<div class="%s ' % cls)
            if i < 0:
                continue
            j = block_end(s, i)
            if j < 0:
                continue
            s = s[:i] + ctas + s[j:]
            replaced = True
            break

        # 2) 没有就插在 hero-meta 之后
        if not replaced:
            i = s.find('<div class="hero-meta">')
            if i < 0:
                print('  跳过（无 hero-meta）', f.name)
                continue
            j = block_end(s, i)
            s = s[:j] + '\n' + ctas + s[j:]
            changed.append(f.name)

        # 3) 补 CSS
        if '.hero-cta{' not in s:
            k = s.find('</style>')
            s = s[:k] + CSS + s[k:]
            added_css.append(f.name)

        f.write_text(s, encoding='utf-8', newline='\n')

    print('插入按钮组 %d 个页面' % len(changed))
    print('补 CSS %d 个页面' % len(added_css))
    if added_css:
        print('  ', '、'.join(x[:-5] for x in added_css))


if __name__ == '__main__':
    main()
