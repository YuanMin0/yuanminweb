# -*- coding: utf-8 -*-
"""速记页：把 2026 秋复习要点覆盖的知识块全部标上（不只是本次补写的）"""
import io, re, sys

P = 'mn/xssx.html'
s = io.open(P, encoding='utf-8').read()
if 'id="rp-css-v2"' in s:
    print('already applied'); sys.exit(0)

# 复习要点覆盖的知识块（导论/1/3/4/5/6/9/10/11/12 章）
COVER = ['section-01-01', 'section-02-01', 'section-02-02',
         'section-04-01', 'section-04-02', 'section-05-01',
         'section-06-01', 'section-06-02', 'section-07-01',
         'section-10-01', 'section-10-02',
         'section-11-01', 'section-11-02', 'section-11-03', 'section-11-04',
         'section-12-01', 'section-13-01']
# 其中本次有补写内容的块
WITH_NEW = ['section-05-01', 'section-06-02', 'section-07-01', 'section-11-04', 'section-12-01']

CSS = '''
<style id="rp-css-v2">
.rp-filter .rp-hint b{color:#fff}
.kb-tag{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;vertical-align:3px;
  background:#FDE9F2;color:#B0165F;border:1px solid #F2A9C9;
  font:700 11px var(--font-heading,inherit);letter-spacing:.2px}
.kb-tag.new{background:#E91379;color:#fff;border-color:#E91379}
.knowledge-block[data-rp]{border-left:3px solid #F6C9DC;padding-left:14px}
.knowledge-block[data-rpnew]{border-left-color:#E91379}
#rpNewWrap .rp-clone-ch{display:inline-block;margin:0 0 8px;padding:2px 10px;border-radius:999px;
  background:#FDE9F2;color:#8A1050;font:700 12.5px var(--font-heading,inherit)}
#rpNewWrap .rp-clone{margin-bottom:26px}
body.rp-only main > *:not(#rpNewWrap){display:none}
body.rp-only #rpNewWrap{display:block}
body.rp-only .sidebar{display:none}
body.rp-only .layout{grid-template-columns:minmax(0,1fr)!important}
@media (max-width:760px){
  .knowledge-block[data-rp]{padding-left:10px}
  .kb-tag{display:block;margin:6px 0 0;width:fit-content}
}
@media print{.rp-filter{display:none!important}}
</style>
'''

JS = '''
<script id="rp-js-v2">
(function(){
  var btns = [].slice.call(document.querySelectorAll('.rp-filter [data-rp]'));
  var wrap = document.getElementById('rpNewWrap');
  var CH = {};
  document.querySelectorAll('section.chapter').forEach(function(sec){
    var h2 = sec.querySelector('h2');
    var name = h2 ? h2.textContent.trim() : '';
    sec.querySelectorAll('article.knowledge-block').forEach(function(b){
      CH[b.id] = name;
    });
  });
  function build(mode){
    wrap.innerHTML = '';
    var html;
    if (mode === 'new') {
      /* 只看本次补写的段落 */
      html = [].slice.call(document.querySelectorAll('.rp-new')).map(function(n){
        return '<div class="rp-new rp-clone"><div class="rp-clone-ch">' +
          (n.getAttribute('data-ch') || '') + '</div>' + n.innerHTML + '</div>';
      }).join('');
    } else {
      /* 只看复习要点覆盖的整块知识点 */
      html = [].slice.call(document.querySelectorAll('.knowledge-block[data-rp]')).map(function(n){
        return '<div class="rp-clone"><div class="rp-clone-ch">' + (CH[n.id] || '') + '</div>' +
          n.outerHTML + '</div>';
      }).join('');
    }
    wrap.innerHTML = html;
  }
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      btns.forEach(function(x){ x.classList.toggle('on', x === b); });
      var v = b.getAttribute('data-rp');
      if (v === 'all') {
        document.body.classList.remove('rp-only');
      } else {
        build(v);
        document.body.classList.add('rp-only');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
</script>
'''

miss = []
for bid in COVER:
    pat = re.compile(r'<article class="knowledge-block" id="%s"([^>]*)>(.*?)</article>' % bid, re.S)
    m = pat.search(s)
    if not m:
        miss.append(bid); continue
    attrs, body = m.group(1), m.group(2)
    isnew = bid in WITH_NEW
    tag = '<span class="kb-tag new">复习要点 · 新增</span>' if isnew else '<span class="kb-tag">复习要点</span>'
    if 'data-rp="1"' not in attrs:
        attrs = ' data-rp="1"' + attrs
    if isnew and 'data-rpnew="1"' not in attrs:
        attrs = ' data-rpnew="1"' + attrs
    if 'class="kb-tag' not in body:
        body = body.replace('</h3>', tag + '</h3>', 1)
    s = s[:m.start()] + '<article class="knowledge-block" id="%s"%s>%s</article>' % (bid, attrs, body) + s[m.end():]

if miss:
    print('WARN 未找到:', miss)

# 换 CSS / JS
s = re.sub(r'<style id="rp-css">.*?</style>', CSS.strip(), s, flags=re.S)
s = re.sub(r'<script id="rp-js">.*?</script>', JS.strip(), s, flags=re.S)

# 筛选条：加「只看复习要点」
s = s.replace(
    '<button type="button" data-rp="all" class="on">全部内容</button>\n  <button type="button" data-rp="new">只看新复习要点</button>',
    '<button type="button" data-rp="all" class="on">全部内容</button>\n'
    '  <button type="button" data-rp="rp">只看复习要点</button>\n'
    '  <button type="button" data-rp="new">只看本次补写</button>')

io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok  blocks=%d  new=%d  tags=%d/%d'
      % (s.count('data-rp="1"'), s.count('data-rpnew="1"'),
         s.count('class="kb-tag"'), s.count('class="kb-tag new"')))
