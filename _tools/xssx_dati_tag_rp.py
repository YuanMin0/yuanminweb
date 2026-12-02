# -*- coding: utf-8 -*-
"""把 2026 秋复习要点覆盖的全部大题都打上标记（不只是本次新增的 5 条）
   - 复习要点里原本就有的 25 道 -> 「复习要点」浅粉标记
   - 本次新增的 5 道          -> 「复习要点 · 新增」深粉标记
   - 筛选条改成 全部 / 只看复习要点 / 只看本次新增
"""
import io, re, sys

P = 'xssx-dati.html'
s = io.open(P, encoding='utf-8').read()
if 'id="rp-css-v2"' in s:
    print('already applied'); sys.exit(0)

# 复习要点里原本就有的（标题级对应）
COVER = ['d03', 'c1c', 'c1d', 'c3a', 'c4b', 'c5f', 'c5g',
         'c6a', 'c6b', 'c6c', 'c6e', 'c9b', 'c9d',
         'm06', 'm08', 'm10', 'm11', 'm12',
         'm24', 'm25', 'm27', 'm28', 'm29',
         'c11b', 'c12a']
NEW = ['rp1', 'rp2', 'rp3', 'rp4', 'rp5']

CSS_NEW = '''
<style id="rp-css-v2">
.rp-filter{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}
.rp-filter button{padding:8px 16px;border-radius:999px;cursor:pointer;font:700 14px var(--font-head,inherit);
  border:1.5px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:#fff;
  transition:background .18s,color .18s,border-color .18s}
.rp-filter button:hover{background:rgba(255,255,255,.26)}
.rp-filter button.on{background:#fff;color:#8A1050;border-color:#fff}
.rp-filter .rp-hint{font:14px var(--font-kai,inherit);color:#F3E6EE}

/* 复习要点覆盖（含新增） */
.qcard[data-rp]{border-left:5px solid #F2A9C9;background:linear-gradient(180deg,#FFFDFE,#FFF9FC)}
.qcard[data-rp] .qid{background:#F2A9C9;color:#fff}
.rp-tag{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;vertical-align:2px;
  background:#FDE9F2;color:#B0165F;border:1px solid #F2A9C9;font:700 11.5px var(--font-head,inherit)}
/* 本次新增：加深强调 */
.qcard[data-rpnew]{border-left-color:#E91379;background:linear-gradient(180deg,#FFF8FB,#FFF3F7)}
.qcard[data-rpnew] .qid{background:#E91379}
.rp-newtag{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;vertical-align:2px;
  background:#E91379;color:#fff;font:700 11.5px var(--font-head,inherit)}

#rpNewWrap{display:none}
#rpNewWrap .rp-clone-ch{display:inline-block;margin:0 0 8px;padding:2px 10px;border-radius:999px;
  background:#FDE9F2;color:#8A1050;font:700 12.5px var(--font-head,inherit)}
#rpNewWrap .rp-clone{margin-bottom:20px}
#rpNewWrap .rp-clone .qcard{display:block}
body.rp-only main > *:not(#rpNewWrap){display:none}
body.rp-only #rpNewWrap{display:block}
body.rp-only .sidebar{display:none}
body.rp-only .layout{grid-template-columns:minmax(0,1fr)!important}
@media print{.rp-filter{display:none!important}}
</style>
'''

FILTER_NEW = '''<div class="rp-filter" role="group" aria-label="复习要点筛选">
  <button type="button" data-rp="all" class="on">全部大题</button>
  <button type="button" data-rp="rp">只看复习要点</button>
  <button type="button" data-rp="new">只看本次新增</button>
  <span class="rp-hint">已按 2026 秋复习要点逐条对照：命中 <b>30</b> 道，其中本次新增 <b>5</b> 道</span>
</div>
'''

JS_NEW = '''
<script id="rp-js-v2">
(function(){
  var btns = [].slice.call(document.querySelectorAll('.rp-filter [data-rp]'));
  var wrap = document.getElementById('rpNewWrap');
  var CH = {
    daolun:'导论 · 马克思主义中国化时代化新的飞跃',
    c1:'第一章 · 新时代坚持和发展中国特色社会主义',
    c2:'第二章 · 坚持以人民为中心',
    c3:'第三章 · 全面深化改革 教育科技人才战略',
    c4:'第四章 · 推动高质量发展',
    c5:'第五章 · 中国特色社会主义政治发展道路',
    c6:'第六章 · 建设社会主义文化强国',
    c7:'第七章 · 保障和改善民生 加强社会建设',
    c8:'第八章 · 建设社会主义生态文明',
    c9:'第九章 · 总体国家安全观 推进祖国统一',
    c10:'第十章 · 习近平强军思想',
    c11:'第十一章 · 中国特色大国外交',
    c12:'第十二章 · 党的领导和全面从严治党'
  };
  function build(sel){
    wrap.innerHTML = '';                 /* 先清空，避免把克隆体再收集一次 */
    var list = [].slice.call(document.querySelectorAll('.qcard' + sel));
    wrap.innerHTML = list.map(function(n){
      var ch = CH[n.getAttribute('data-cat')] || '';
      return '<div class="rp-clone"><div class="rp-clone-ch">' + ch + '</div>' + n.outerHTML + '</div>';
    }).join('');
  }
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      btns.forEach(function(x){ x.classList.toggle('on', x === b); });
      var v = b.getAttribute('data-rp');
      if (v === 'all') {
        document.body.classList.remove('rp-only');
      } else {
        build(v === 'new' ? '[data-rpnew]' : '[data-rp]');
        document.body.classList.add('rp-only');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
</script>
'''

# --- 1) 给 25 道原有题加 data-rp + 标签 ---
miss = []
for cid in COVER:
    pat = re.compile(r'<article class="qcard" id="%s"([^>]*)>(.*?)</article>' % cid, re.S)
    m = pat.search(s)
    if not m:
        miss.append(cid); continue
    attrs, body = m.group(1), m.group(2)
    if 'data-rp="1"' in attrs:
        continue
    new_attrs = ' data-rp="1"' + attrs
    if '<span class="rp-tag">' not in body:
        body = body.replace('</h3>', '<span class="rp-tag">复习要点</span></h3>', 1)
    s = s[:m.start()] + '<article class="qcard" id="%s"%s>%s</article>' % (cid, new_attrs, body) + s[m.end():]

if miss:
    print('WARN 未找到:', miss)

# --- 2) 5 道新增：补 data-rp、标签改名 ---
for cid in NEW:
    pat = re.compile(r'<article class="qcard" id="%s"([^>]*)>(.*?)</article>' % cid, re.S)
    m = pat.search(s)
    if not m:
        print('WARN 新增未找到', cid); continue
    attrs, body = m.group(1), m.group(2)
    if 'data-rp="1"' not in attrs:
        attrs = ' data-rp="1"' + attrs
    body = body.replace('<span class="rp-newtag">新复习要点</span>',
                        '<span class="rp-newtag">复习要点 · 新增</span>')
    s = s[:m.start()] + '<article class="qcard" id="%s"%s>%s</article>' % (cid, attrs, body) + s[m.end():]

# --- 3) 换 CSS / 筛选条 / JS ---
s = re.sub(r'<style id="rp-css">.*?</style>', CSS_NEW.strip(), s, flags=re.S)
s = re.sub(r'<div class="rp-filter".*?</div>\s*(?=</header>)', FILTER_NEW, s, flags=re.S)
s = re.sub(r'<script id="rp-js">.*?</script>', JS_NEW.strip(), s, flags=re.S)

io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok  data-rp=%d  data-rpnew=%d  rp-tag=%d  rp-newtag=%d'
      % (s.count('data-rp="1"'), s.count('data-rpnew="1"'),
         s.count('class="rp-tag"'), s.count('class="rp-newtag"')))
