"""由 data/ertong.js 生成「考前大题速背」页（ertong-dati.html）。

只取主观题（term / short / essay），按章分组；名解给完整版+简化版，
简答给分点，论述给分点+案例，末尾统一标注来源与考频。
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'data' / 'ertong.js'
OUT = ROOT / 'ertong-dati.html'

TYPE_CN = {'term': '名词解释', 'short': '简答', 'essay': '论述'}
TYPE_ORDER = {'term': 0, 'short': 1, 'essay': 2}


def load():
    s = SRC.read_text(encoding='utf-8')
    return json.loads(s[s.find('{'):s.rfind('}') + 1])


def esc(t):
    return html.escape(str(t or ''), quote=False)


def inline(t):
    """保留 <b> 等少量标签，其余转义。"""
    t = str(t or '')
    t = re.sub(r'<(?!\/?b>)[^>]+>', '', t)
    return t.replace('&lt;', '&lt;').replace('<b>', '<b>').replace('</b>', '</b>')


def render_card(q, cid, idx):
    t = q['type']
    title = esc(q['stem'])
    body = []

    if t == 'term':
        body.append('<div class="ans-block"><span class="lab">完整版</span><p>%s</p></div>' % inline(q.get('explain')))
        if q.get('explainBrief'):
            body.append('<div class="ans-block brief"><span class="lab">简化版</span><p>%s</p></div>' % inline(q.get('explainBrief')))
    else:
        pts = q.get('answerPoints') or []
        lis = ''.join('<li>%s</li>' % inline(p) for p in pts)
        body.append('<ol class="ans">%s</ol>' % lis)
        if q.get('caseText'):
            body.append('<div class="case"><span class="lab">案例</span><p>%s</p></div>' % inline(q.get('caseText')))
        if q.get('explain'):
            body.append('<p class="tip">%s</p>' % inline(q.get('explain')))

    meta = []
    if q.get('freq'):
        meta.append('<span class="chip freq-%s">%s</span>' % ('high' if q['freq'] == '高频' else 'mid', esc(q['freq'])))
    if q.get('source'):
        meta.append('<span class="src">%s</span>' % esc(q['source']))

    return '''
  <article class="qcard t-%s" id="%s">
    <header class="qhead">
      <span class="qid">%s</span>
      <h3>%s</h3>
      <span class="qtype">%s</span>
    </header>
    <div class="qbody">%s</div>
    <footer class="qfoot">%s</footer>
  </article>''' % (t, cid, cid.split('-')[-1], title, TYPE_CN[t], ''.join(body), ''.join(meta))


def main():
    j = load()
    chapters = []
    for ch in j['chapters']:
        items = []
        for k in ch['knowledge']:
            for q in k.get('quiz', []):
                if q['type'] in TYPE_CN:
                    items.append((k['title'], q))
        if items:
            chapters.append((ch['title'], items))

    total = sum(len(x[1]) for x in chapters)
    cnt = {t: sum(1 for _, items in chapters for _, q in items if q['type'] == t) for t in TYPE_CN}

    # 目录与正文
    nav, secs = [], []
    for ci, (title, items) in enumerate(chapters, 1):
        anchor = 'c%d' % ci
        nav.append('<a class="nav-ch" href="#%s"><span>%s</span><em>%d</em></a>' % (anchor, esc(title), len(items)))
        cards = []
        for qi, (kt, q) in enumerate(items, 1):
            cid = 'q%d-%02d' % (ci, qi)
            cards.append(render_card(q, cid, qi))
        m = re.match(r'第(\d+)章', title)
        no = m.group(1) if m else str(ci)
        secs.append('''
<section class="chapter" id="%s">
  <div class="ch-head"><span class="ch-no">%s</span><h2>%s</h2><span class="ch-n">%d 条</span></div>
  %s
</section>''' % (anchor, no, esc(title), len(items), ''.join(cards)))

    css = '''
:root{--paper:#FAF6EC;--ink:#2E2A24;--ink2:#5A5347;--ink3:#8C8579;--line:#E4DCCB;
  --blue:#5B84A8;--deep:#3E5F7D;--violet:#8E7BA8;--red:#C0554A;--gold:#D9A75E;--green:#8FA96B;
  --font-head:"Noto Serif SC","Songti SC",serif;--font-kai:"Kaiti SC","KaiTi",serif;}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);
  font:16px/1.85 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
a{color:var(--deep);text-decoration:none}
.hero{background:linear-gradient(135deg,#5B84A8,#3E5F7D);color:#fff;padding:64px 0 52px}
.hero-inner{width:min(1180px,calc(100% - 40px));margin:0 auto}
.hero h1{margin:0;font:700 clamp(2rem,3.6vw,3rem)/1.3 var(--font-head)}
.hero .lede{max-width:820px;margin:16px 0 0;color:#E8F0F7;font-size:15.5px}
.hero-meta{display:flex;flex-wrap:wrap;gap:10px 24px;margin-top:18px;color:#D6E4F0;font:14.5px var(--font-kai)}
.hero-meta b{color:#FFF3D6}
.hero-ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
.hero-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;
  background:var(--gold);color:#3A2A12;font:700 14.5px var(--font-head)}
.hero-cta.ghost{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.32)}
.hero-cta em{font:400 12.5px var(--font-kai);font-style:normal;opacity:.8}
.layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:32px;
  width:min(1180px,calc(100% - 40px));margin:36px auto 72px;align-items:start}
.sidebar{position:sticky;top:18px;background:#fff;border:1px solid var(--line);border-radius:14px;
  padding:16px 14px;box-shadow:0 6px 20px rgba(70,60,40,.06);max-height:calc(100vh - 36px);overflow:auto}
.sidebar h2{margin:0 0 10px;padding-bottom:10px;border-bottom:1px solid var(--line);
  font:700 15px var(--font-head);color:var(--ink)}
.nav-ch{display:flex;justify-content:space-between;gap:8px;padding:7px 8px;border-radius:8px;
  color:var(--ink2);font-size:13.5px;line-height:1.5}
.nav-ch:hover{background:#F3EEE1;color:var(--deep)}
.nav-ch em{font-style:normal;color:var(--ink3);font-size:12px}
.nav-note{margin:12px 4px 0;color:var(--ink3);font-size:12px;line-height:1.7}
.chapter{margin-bottom:44px;scroll-margin-top:18px}
.ch-head{display:flex;align-items:baseline;gap:12px;margin:0 0 18px;padding-bottom:12px;
  border-bottom:2px solid var(--line)}
.ch-no{font:700 13px var(--font-head);color:#fff;background:var(--blue);border-radius:6px;padding:2px 8px}
.ch-head h2{margin:0;font:700 22px var(--font-head);color:var(--deep)}
.ch-n{margin-left:auto;color:var(--ink3);font-size:13px}
.qcard{background:#fff;border:1px solid var(--line);border-left:4px solid var(--blue);
  border-radius:12px;padding:18px 20px;margin-bottom:16px;box-shadow:0 3px 12px rgba(70,60,40,.05)}
.qcard.t-term{border-left-color:var(--violet)}
.qcard.t-essay{border-left-color:var(--red)}
.qhead{display:flex;align-items:flex-start;gap:10px;margin-bottom:10px}
.qid{flex:none;font:700 11.5px var(--font-head);color:var(--deep);background:#EDF2F7;
  border-radius:5px;padding:2px 7px;margin-top:3px}
.qhead h3{margin:0;font:700 17px/1.6 var(--font-head);color:var(--ink);flex:1}
.qtype{flex:none;font:700 11.5px var(--font-head);color:#fff;background:var(--blue);
  border-radius:5px;padding:2px 8px;margin-top:3px}
.t-term .qtype{background:var(--violet)}
.t-essay .qtype{background:var(--red)}
.ans-block{margin:0 0 10px}
.ans-block .lab,.case .lab{display:inline-block;font:700 11.5px var(--font-head);color:var(--deep);
  background:#EDF2F7;border-radius:5px;padding:1px 7px;margin-bottom:4px}
.ans-block p{margin:0;color:var(--ink2);font-size:14.5px;line-height:1.9}
.ans-block.brief p{color:var(--ink3)}
ol.ans{margin:6px 0 10px;padding-left:22px}
ol.ans li{margin:5px 0;color:var(--ink2);font-size:14.5px;line-height:1.85}
ol.ans li b{color:var(--deep)}
.case{background:#FBF3EC;border:1px dashed #E0C6B4;border-radius:9px;padding:10px 13px;margin:10px 0}
.case p{margin:0;font-size:14px;color:#7A5546;line-height:1.85}
.tip{margin:8px 0 0;color:var(--ink3);font-size:13px;line-height:1.8}
.qfoot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;padding-top:10px;
  border-top:1px dashed var(--line)}
.chip{font:700 11px var(--font-head);border-radius:4px;padding:1px 6px}
.freq-high{background:#F7E3E0;color:#A2443B}
.freq-mid{background:#F5EEDC;color:#8A6A2F}
.src{color:var(--ink3);font-size:11.5px}
.footer{border-top:1px solid var(--line);padding:26px 0 40px;text-align:center;color:var(--ink3);font-size:13px}
@media (max-width:900px){.layout{grid-template-columns:1fr}.sidebar{position:static;max-height:none}}
'''

    print_css = '''
/* ===== 打印：封面 / 水印 / 页脚 ===== */
.pdf-cover,.pdf-wm,.pdf-src{display:none}
@media print{
  @page{size:A4;margin:14mm 12mm 16mm}
  body{background:#fff}
  .sidebar,.hero-ctas{display:none!important}
  .pdf-cover{display:flex;flex-direction:column;align-items:center;justify-content:center;
    height:262mm;page-break-after:always;break-after:page;text-align:center;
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
  .qcard{break-inside:avoid;page-break-inside:avoid;box-shadow:none}
}
'''

    page = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>儿童少年卫生学 · 考前大题速背 | MediLearn</title>
<meta name="description" content="儿童少年卫生学考前大题速背：名词解释、简答、论述共 %(total)d 条，按章编排，含来源与考频。">
<style>%(css)s%(print)s</style>
</head>
<body>
<script>window.DOCNAV={subject:"儿童少年卫生学",subjectId:"ertong",page:"考前大题速背",base:"",active:"mn"};</script>
<script src="js/docnav.js"></script>

<header class="hero"><div class="hero-inner">
  <h1>儿童少年卫生学 · 考前大题速背</h1>
  <p class="lede">按章整理主观题：名词解释给「完整版 + 简化版」，简答与论述给分点，论述附案例。每条标注课件来源与考频，可直接背、按条核对。</p>
  <div class="hero-meta"><span><b>%(total)d</b> 条</span><span>名词解释 <b>%(term)d</b></span><span>简答 <b>%(short)d</b></span><span>论述 <b>%(essay)d</b></span><span>覆盖 <b>%(ch)d</b> 章</span></div>
  <div class="hero-ctas">
    <a class="hero-cta" href="drill.html?s=ertong">✎ 刷题<em>234 题 · 即时判分</em></a>
    <a class="hero-cta ghost" href="mn/ertong.html">📖 考前速记<em>61 个知识点</em></a>
    <button class="hero-cta ghost" type="button" onclick="window.print()">⇩ 导出 PDF<em>A4 · 打印排版</em></button>
  </div>
</div></header>

<div class="layout">
  <aside class="sidebar"><h2>章节目录</h2>%(nav)s<p class="nav-note">第1、2章以选择题为主，无大题；第3、5章为讨论课。</p></aside>
  <main>%(secs)s</main>
</div>

<footer class="footer"><p>来源：MediLearn 医学学习站 · 儿童少年卫生学 · 2026 秋课件　｜　整理：MediLearn</p></footer>

<div class="pdf-cover" aria-hidden="true">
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
</body>
</html>
''' % {
        'css': css, 'print': print_css, 'total': total,
        'term': cnt['term'], 'short': cnt['short'], 'essay': cnt['essay'],
        'ch': len(chapters), 'nav': ''.join(nav), 'secs': ''.join(secs),
    }

    OUT.write_text(page, encoding='utf-8', newline='\n')
    print('生成', OUT.name, '｜', total, '条 ｜', len(chapters), '章')


if __name__ == '__main__':
    main()
