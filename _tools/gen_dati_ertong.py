"""以 organ3-dati.html 为模板，生成儿童少年卫生学的「考前大题速背」页。

只替换文字内容（英雄区、侧栏目录、正文卡片、说明区），
CSS 与交互脚本全部沿用器官系统基础IV 的版本。
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TPL = ROOT / 'organ3-dati.html'
SRC = ROOT / 'data' / 'ertong.js'
OUT = ROOT / 'ertong-dati.html'

TYPE_CN = {'term': '名解', 'short': '简答', 'essay': '论述'}
CH_EN = {
    4: 'Puberty Growth', 6: 'Growth Determinants', 7: 'Health Status',
    8: 'Mental Health', 9: 'Risk Behaviors', 10: 'School Health Service',
}


def esc(t):
    return html.escape(str(t or ''), quote=False)


def clean(t):
    return re.sub(r'<[^>]+>', '', str(t or '')).strip()


def load():
    s = SRC.read_text(encoding='utf-8')
    return json.loads(s[s.find('{'):s.rfind('}') + 1])


def card(cid, cat, q):
    t = q['type']
    title = esc(clean(q['stem']))
    freq = q.get('freq') or ''
    fclass = {'高频': 'hot', '中频': 'mid', '低频': 'low'}.get(freq, 'none')
    ftxt = freq or '未标考频'
    src = esc(clean(q.get('source', '')))

    lis = []
    if t == 'term':
        if q.get('explain'):
            lis.append('<li><b>完整版</b>：%s</li>' % esc(clean(q['explain'])))
        if q.get('explainBrief'):
            lis.append('<li><b>简化版</b>：%s</li>' % esc(clean(q['explainBrief'])))
    else:
        for p in (q.get('answerPoints') or []):
            lis.append('<li>%s</li>' % esc(clean(p)))
        if q.get('caseText'):
            lis.append('<li><b>案例</b>：%s</li>' % esc(clean(q['caseText'])))
        if q.get('explain'):
            lis.append('<li><b>答题提示</b>：%s</li>' % esc(clean(q['explain'])))

    return '''
  <article class="qcard" id="%(cid)s" data-cat="%(cat)s" data-freq="%(fnum)d" data-type="%(type)s" data-text="%(flat)s">
  <header class="qhead">
    <span class="qid">%(qid)s</span>
    <h3>%(title)s</h3>
    <span class="qtype">%(type)s</span>
    <span class="freq %(fclass)s" title="考频：%(ftxt)s">%(ftxt)s</span>
  </header>
  <ul class="ans">%(lis)s</ul>
  <div class="qfoot"><span class="src">%(src)s</span></div>
</article>''' % {
        'cid': cid, 'cat': cat, 'fnum': {'高频': 4, '中频': 2, '低频': 1}.get(freq, 0),
        'type': TYPE_CN[t], 'flat': esc(title), 'qid': cid.upper(),
        'title': title, 'fclass': fclass, 'ftxt': ftxt,
        'lis': ''.join(lis), 'src': src,
    }


def main():
    j = load()
    groups, all_ch = [], []
    for ch in j['chapters']:
        items = [q for k in ch['knowledge'] for q in k.get('quiz', []) if q['type'] in TYPE_CN]
        m = re.match(r'第(\d+)章\s*(.*)', ch['title'])
        no = int(m.group(1)) if m else 0
        name = m.group(2) if m else ch['title']
        all_ch.append((no, name, len(items)))
        if items:
            groups.append((no, name, items))
    have = {x[0] for x in all_ch}
    for _no in (3, 5):
        if _no not in have:
            all_ch.append((_no, '讨论课', 0))
    all_ch.sort(key=lambda x: x[0])

    total = sum(len(g[2]) for g in groups)
    cnt = {t: sum(1 for g in groups for q in g[2] if q['type'] == t) for t in TYPE_CN}

    tpl = TPL.read_text(encoding='utf-8')

    hero = '''<header class="hero"><div class="hero-inner">
  <p class="eyebrow">CHILD &amp; ADOLESCENT HYGIENE · 2026 秋</p>
  <h1>考前大题速背</h1>
  <p class="lede">按 <b>8 章</b> 编排，只收主观题：<b>名词解释</b>给完整版与简化版，<b>简答</b>按点作答，<b>论述</b>补案例与答题提示。每条标注课件来源与考频，可直接背、按条核对。</p>
  <div class="hero-meta">
    <span><b>%(total)d</b> 条</span><span>名解 <b>%(term)d</b></span><span>简答 <b>%(short)d</b></span><span>论述 <b>%(essay)d</b></span><span>大题 <b>%(ch)d</b> / %(allch)d 章</span>
  </div>
  <div class="hero-ctas">
    <a class="hero-cta" href="mn/ertong.html">📖 考前速记<em>知识点版</em></a>
    <a class="hero-cta ghost" href="drill.html?s=ertong">✎ 刷题<em>234 题</em></a>
    <a class="hero-cta ghost" href="quiz.html?s=ertong">🎯 主观题自测<em>先答后看</em></a>
    <button class="hero-cta ghost" type="button" onclick="window.print()" title="按 A4 排版导出，含封面与水印">⇩ 导出 PDF<em>A4 · 打印版</em></button>
  </div>
</div></header>''' % {
        'total': total, 'term': cnt['term'], 'short': cnt['short'],
        'essay': cnt['essay'], 'ch': len(groups), 'allch': len(all_ch),
    }

    def nav_item(no, name, n):
        if n:
            return ('<a class="nav-cat" href="#cat-c%d" data-cat="c%d" title="第%d章 %s"><i class="nc-ico" aria-hidden="true">%d</i><span>第%d章 %s</span><em>%d</em></a>'
                    % (no, no, no, esc(name), no, no, esc(name), n))
        return ('<span class="nav-cat nav-off" title="第%d章 %s：以选择题为主，无大题"><i class="nc-ico" aria-hidden="true">%d</i><span>第%d章 %s</span><em>—</em></span>'
                % (no, esc(name), no, no, esc(name)))
    nav = ''.join(nav_item(no, name, n) for no, name, n in all_ch)
    sidebar = '''<aside class="sidebar"><div class="side-inner">
  <div class="side-head">
    <p class="side-title">章节目录</p>
    <button class="side-collapse" id="sideCollapse" type="button" title="收起目录" aria-label="收起目录">«</button>
  </div>
  <input class="side-search" id="sideQ" type="search" placeholder="搜索题目 / 关键词…" aria-label="搜索题目">
  <p id="searchHint" style="margin:-4px 0 8px;font:12px var(--font-kai);color:var(--sub)"></p>
  %(nav)s
  <div class="nav-legend">
    <div><i style="background:#C0554A"></i>高频</div>
    <div><i style="background:#D9A75E"></i>中频</div>
    <div><i style="background:#8FA96B"></i>低频</div>
    <div><i style="background:#E0D6C0"></i>未标</div>
  </div>
  <p style="margin:14px 6px 0;font:12px/1.7 var(--font-kai);color:var(--sub)">第 1、2 章以选择题为主，无大题；第 3、5 章为讨论课。</p>
</div></aside>''' % {'nav': nav}

    brief = '''<section class="exam-brief" id="exam">
    <div class="eb-head"><span class="eb-icon" aria-hidden="true">📋</span><h2>怎么用这一页</h2>
      <span class="eb-src">来源：2026 秋课件 + 题库主观题</span></div>
    <div class="eb-grid">
      <div class="eb-cell"><b>覆盖范围</b><p>第4章 13 条、第6章 10 条、第7章 10 条、第8章 13 条、第9章 9 条、第10章 11 条，共 66 条。</p></div>
      <div class="eb-cell"><b>名词解释</b><p>先背简化版抓骨架，再补完整版的限定词，两版都在同一条里。</p></div>
      <div class="eb-cell"><b>简答与论述</b><p>按点作答，加粗处是采分关键词；论述补一条案例，结尾回扣题干。</p></div>
      <div class="eb-cell"><b>考频标记</b><p>红为高频、金为中频、绿为低频；未标的是课件新增、暂无往年统计。</p></div>
    </div>
  </section>'''

    secs = []
    for no, name, items in groups:
        cards = ''.join(card('c%d-%02d' % (no, i), 'c%d' % no, q) for i, q in enumerate(items, 1))
        secs.append('''<section class="cat" id="cat-c%d">
  <header class="cat-head">
    <div><p class="cat-en">%s</p><h2>第%d章 %s</h2></div>
    <p class="cat-desc">共 %d 条主观题：名解 %d · 简答 %d · 论述 %d。</p>
  </header>
  %s
</section>''' % (no, CH_EN.get(no, ''), no, esc(name), len(items),
                 sum(1 for q in items if q['type'] == 'term'),
                 sum(1 for q in items if q['type'] == 'short'),
                 sum(1 for q in items if q['type'] == 'essay'), cards))


    # ---------- 打印封面 / 水印 / 页脚 ----------
    print_css = """
/* 长页面性能：屏幕外的卡片跳过布局与绘制，滚动时再渲染 */
.cat{content-visibility:auto;contain-intrinsic-size:auto 420px}
.qcard{content-visibility:auto;contain-intrinsic-size:auto 260px}

/* 打印导出：题目标题统一红色，便于与正文区分 */
@media print{
  .qcard h3, .qhead h3, .cat-head h2, .chapter-header h2 { color:#C0392B !important; }
  .qcard .qid, .qcard .qtype { color:#C0392B !important; }
}

/* ===== 打印：封面 / 水印 / 来源页脚 ===== */
.pdf-cover,.pdf-wm,.pdf-src{display:none}
@media print{
  .pdf-cover{display:flex;flex-direction:column;align-items:center;justify-content:center;
    height:246mm;page-break-after:always;break-after:page;text-align:center;
    position:relative;z-index:10001;background:#fff}
  .pdf-cover img{width:44mm;height:44mm;margin-bottom:12mm}
  .pdf-cover .pc-title{font:700 20pt/1.5 "SimHei","Microsoft YaHei",sans-serif;color:#111;margin-bottom:4mm}
  .pdf-cover .pc-kind{font:400 12pt/1.6 "SimSun",serif;color:#5A5347;margin:0 0 8mm}
  .pdf-cover .pc-rule{width:52mm;border-top:.6pt solid #C9BFA9;margin:0 0 8mm}
  .pdf-cover .pc-src{font:8.5pt/1.9 "SimSun",serif;color:#6B6255;margin:0}
  .pdf-cover .pc-dim{color:#9A9284;margin-top:3mm}
  .pdf-wm{display:block;position:fixed;left:0;right:0;top:0;bottom:0;z-index:9998;pointer-events:none;
    opacity:.055;background-repeat:repeat;
    background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='260'%3E%3Ctext x='210' y='130' font-family='Arial' font-size='17' fill='%23151515' text-anchor='middle' transform='rotate(-28 210 130)'%3EMediLearn%20%C2%B7%20yuanminstudy%3C/text%3E%3C/svg%3E")}
  .pdf-src{display:block;position:fixed;left:0;right:0;bottom:5mm;z-index:9999;text-align:center;
    font:7.4pt/1.6 "SimSun",serif;color:#8C8579}
  /* 打印时冻结入场动画，避免文字停在半透明状态 */
  .hero,.hero *{animation:none!important;opacity:1!important;transform:none!important;visibility:visible!important}
  .hero p,.hero .lede,.hero .hero-meta,.hero .hero-meta b,.hero .lede b,.hero .eyebrow{color:#222!important}
  .hero h1{color:#000!important}
}
"""
    cover_html = '''<div class="pdf-cover" aria-hidden="true">
  <img src="icons/icon-512.png" alt="">
  <div class="pc-title">儿童少年卫生学</div>
  <p class="pc-kind">考前大题速背 · 2026 秋</p>
  <div class="pc-rule"></div>
  <p class="pc-src">来源：MediLearn 医学学习站 · 儿童少年卫生学 · 2026 秋课件</p>
  <p class="pc-src">整理：MediLearn　导出日期：<span class="pc-date"></span></p>
  <p class="pc-src pc-dim">本资料由 MediLearn 整理 · 仅供个人学习</p>
</div>
<div class="pdf-wm" aria-hidden="true"></div>
<div class="pdf-src" aria-hidden="true">
  <div>来源：MediLearn 医学学习站 · 儿童少年卫生学 · 2026 秋课件</div>
  <div>整理：MediLearn　导出日期：<span class="pc-date"></span></div>
</div>
<script>document.querySelectorAll('.pc-date').forEach(function(e){var d=new Date();e.textContent=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');});</script>
'''

    i_hero = tpl.index('<header class="hero">')
    i_hero_end = tpl.index('</header>', i_hero) + len('</header>')
    i_layout = tpl.index('<div class="layout">')
    i_aside = tpl.index('<aside class="sidebar">')
    i_aside_end = tpl.index('</aside>') + len('</aside>')
    i_main = tpl.index('<main>')
    i_main_end = tpl.index('</main>') + len('</main>')

    out = (tpl[:i_hero] + hero + tpl[i_hero_end:i_layout]
           + tpl[i_layout:i_aside] + sidebar + tpl[i_aside_end:i_main]
           + '<main>\n' + brief + '\n' + '\n'.join(secs) + '\n' + tpl[i_main_end:])

    out = re.sub(r'<title>[^<]*</title>',
                 '<title>儿童少年卫生学 · 考前大题速背 | MediLearn</title>', out, count=1)
    out = out.replace('<a href="subject.html?s=organ3">器官系统基础IV</a>',
                      '<a href="subject.html?s=ertong">儿童少年卫生学</a>')
    out = re.sub(r'<meta name="description" content="[^"]*">',
                 '<meta name="description" content="儿童少年卫生学考前大题速背：名词解释 %d 条、简答 %d 条、论述 %d 条，按章编排，含课件来源与考频。">'
                 % (cnt['term'], cnt['short'], cnt['essay']), out, count=1)
    out = out.replace('window.DOCNAV={subject:"器官系统基础IV",subjectId:"organ3",page:"考前大题速背",base:"",active:"mn"',
                      'window.DOCNAV={subject:"儿童少年卫生学",subjectId:"ertong",page:"考前大题速背",base:"",active:"mn"')

    out = out.replace('</style>', print_css + '</style>', 1)
    out = out.replace('<body>', '<body>\n' + cover_html, 1)

    OUT.write_text(out, encoding='utf-8', newline='\n')
    print('生成', OUT.name, '｜', total, '条 ｜', len(groups), '章')


if __name__ == '__main__':
    main()
