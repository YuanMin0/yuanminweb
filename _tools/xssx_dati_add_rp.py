# -*- coding: utf-8 -*-
"""给 xssx-dati.html 补充 2026 秋复习要点里的 5 个缺失大题 + 只看新筛选"""
import io, re, sys

P = 'xssx-dati.html'
s = io.open(P, encoding='utf-8').read()
if 'id="rp-css"' in s:
    print('already applied, skip'); sys.exit(0)

CSS = '''
<style id="rp-css">
.rp-filter{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}
.rp-filter button{padding:8px 16px;border-radius:999px;cursor:pointer;font:700 14px var(--font-head,inherit);
  border:1.5px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:#fff;
  transition:background .18s,color .18s,border-color .18s}
.rp-filter button:hover{background:rgba(255,255,255,.26)}
.rp-filter button.on{background:#fff;color:#8A1050;border-color:#fff}
.rp-filter .rp-hint{font:14px var(--font-kai,inherit);color:#F3E6EE}

.qcard[data-rpnew]{border-left:5px solid #E91379;background:linear-gradient(180deg,#FFF8FB,#FFF4F8)}
.qcard[data-rpnew] .qid{background:#E91379;color:#fff}
.rp-newtag{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;
  background:#E91379;color:#fff;font:700 11.5px var(--font-head,inherit);vertical-align:2px}

#rpNewWrap{display:none}
#rpNewWrap .rp-clone-ch{display:inline-block;margin:0 0 8px;padding:2px 10px;border-radius:999px;
  background:#FDE9F2;color:#8A1050;font:700 12.5px var(--font-head,inherit)}
#rpNewWrap .rp-clone{margin-bottom:20px}
body.rp-only main > *:not(#rpNewWrap){display:none}
body.rp-only #rpNewWrap{display:block}
body.rp-only .sidebar{display:none}
body.rp-only .layout{grid-template-columns:minmax(0,1fr)}
@media print{.rp-filter{display:none!important}}
</style>
'''

FILTER = '''
<div class="rp-filter" role="group" aria-label="复习要点筛选">
  <button type="button" data-rp="all" class="on">全部大题</button>
  <button type="button" data-rp="new">只看新复习要点</button>
  <span class="rp-hint">按 2026 秋复习要点核对：本次补 5 条，其余已在正文</span>
</div>
'''

def card(cid, cat, typ, title, points, src, text):
    lis = ''.join('<li><b>%s</b>：%s</li>' % (a, b) for a, b in points)
    return (
        '<article class="qcard" id="%s" data-cat="%s" data-type="%s" data-rpnew="1" data-text="%s">\n'
        '  <header class="qhead">\n'
        '    <span class="qid">%s</span>\n'
        '    <h3>%s<span class="rp-newtag">新复习要点</span></h3>\n'
        '    <span class="qtype">%s</span>\n'
        '  </header>\n'
        '  <ul class="ans">%s</ul>\n'
        '  <div class="qfoot"><span class="src">%s</span></div>\n'
        '</article>\n'
    ) % (cid, cat, typ, text, cid.upper(), title, typ, lis, src)

CARDS = {}

CARDS['c4'] = card('rp1', 'c4', '简答', '构建新发展格局的战略意义', [
    ('把握发展主动权的先手棋', '全球产业链供应链加速重构、外部环境不确定性上升，把发展立足点放在国内，才能增强生存力、竞争力、发展力、持续力'),
    ('重塑国际合作和竞争新优势的必然选择', '以国内大循环吸引全球资源要素，更好利用国内国际两个市场、两种资源'),
    ('实现高质量发展的重大举措', '打通生产、分配、流通、消费各环节，提升供给体系对国内需求的适配性，形成需求牵引供给、供给创造需求的更高水平动态平衡'),
    ('关系我国发展全局的重大战略任务', '不是封闭的国内循环，而是开放的国内国际双循环，是把握未来发展主动权的战略性布局'),
], '2026 秋复习要点 · 第四章',
   '构建新发展格局的战略意义 新发展格局是以国内大循环为主体、国内国际双循环相互促进的发展格局。意义：一是把握发展主动权的先手棋；二是重塑国际合作和竞争新优势的必然选择；三是实现高质量发展的重大举措；四是关系我国发展全局的重大战略任务。')

CARDS['c5'] = card('rp2', 'c5', '论述', '坚持依法治国和以德治国相结合的理论依据与实践要求', [
    ('理论依据一', '法律是成文的道德，道德是内心的法律，二者都是规范社会行为、维护社会秩序的重要手段'),
    ('理论依据二', '法治与德治相辅相成、相得益彰：法治体现道德理念，对道德建设有促进作用；道德滋养法治精神，为法治实施提供文化支撑'),
    ('理论依据三', '国家治理需要法律和道德协同发力，这是中国特色社会主义法治道路的鲜明特点'),
    ('实践要求一', '把道德要求贯彻到立法、执法、司法全过程，使法律法规更好体现道德理念和人文关怀'),
    ('实践要求二', '用法治手段解决道德领域突出问题，对失德败德行为依法予以惩戒'),
    ('实践要求三', '提高全民法治意识和道德自觉，引导人们自觉履行法定义务、社会责任、家庭责任'),
    ('实践要求四', '发挥领导干部「关键少数」的示范作用，带头尊法学法守法用法，带头讲道德、守公德、严私德'),
], '2026 秋复习要点 · 第五章',
   '坚持依法治国和以德治国相结合的理论依据和实践要求 理论依据：法律是成文的道德，道德是内心的法律；法治与德治相辅相成、相得益彰；国家治理需要法律和道德协同发力。实践要求：把道德要求贯彻到立法执法司法全过程；用法治手段解决道德领域突出问题；提高全民法治意识和道德自觉；发挥领导干部关键少数示范作用。')

CARDS['c10a'] = card('rp3', 'c10', '简答', '军委主席负责制的科学内涵及其在党领导军队制度体系中的地位', [
    ('科学内涵一', '中央军事委员会实行主席负责制，军委主席对全军和武警部队实施集中统一领导'),
    ('科学内涵二', '全军必须坚决听从党中央、中央军委和军委主席指挥，任何时候任何情况下都一切行动听指挥'),
    ('科学内涵三', '军委主席领导指挥全国武装力量，军委其他成员协助军委主席工作，重大问题由军委主席决策'),
    ('地位一', '是党对军队绝对领导的根本制度和根本实现形式'),
    ('地位二', '是中国特色社会主义政治制度和军事制度的重大政治设计，居于党领导军队制度体系的最高层次'),
    ('地位三', '确保全军最高领导权和指挥权集中于党中央、中央军委和军委主席，是党和国家长治久安的根本保障'),
], '2026 秋复习要点 · 第十章第二节',
   '军委主席负责制的科学内涵及其地位 科学内涵：军委实行主席负责制，军委主席对全军和武警部队实施集中统一领导；全军坚决听从党中央中央军委和军委主席指挥；军委主席领导指挥全国武装力量，重大问题由军委主席决策。地位：是党对军队绝对领导的根本制度和根本实现形式，是重大政治设计，居于党领导军队制度体系最高层次，确保最高领导权和指挥权集中。')

CARDS['c10b'] = card('rp4', 'c10', '简答', '什么是军事治理现代化，为什么要推进军事治理现代化', [
    ('含义', '以治理理念、治理体系、治理能力现代化为核心，通过完善军事制度体系、优化军事治理结构、提升军事治理效能，实现国防和军队建设管理的科学化、制度化、规范化'),
    ('原因一', '是推进国家治理体系和治理能力现代化的重要组成部分'),
    ('原因二', '是破解军队建设管理矛盾问题、提高国防资源使用效益的必然要求'),
    ('原因三', '是实现党在新时代的强军目标、全面建成世界一流军队的重要保障'),
    ('原因四', '是适应现代战争形态变化、提升备战打仗能力的现实需要'),
], '2026 秋复习要点 · 第十章第五节',
   '什么是军事治理现代化为什么要推进 含义：以治理理念治理体系治理能力现代化为核心，完善军事制度体系、优化治理结构、提升治理效能，实现科学化制度化规范化。原因：是国家治理现代化的重要组成部分；破解建设管理矛盾、提高资源效益的必然要求；实现强军目标的重要保障；适应现代战争形态变化、提升备战打仗能力的现实需要。')

CARDS['c11'] = card('rp5', 'c11', '简答', '习近平外交思想「十个坚持」', [
    ('一', '坚持党对外交工作的集中统一领导'),
    ('二', '坚持以实现中华民族伟大复兴为使命推进中国特色大国外交'),
    ('三', '坚持以维护世界和平、促进共同发展为宗旨推动构建人类命运共同体'),
    ('四', '坚持以中国特色社会主义为根本增强战略自信'),
    ('五', '坚持以共商共建共享为原则推动「一带一路」建设'),
    ('六', '坚持以相互尊重、合作共赢为基础走和平发展道路'),
    ('七', '坚持以深化外交布局为依托打造全球伙伴关系'),
    ('八', '坚持以公平正义为理念引领全球治理体系改革'),
    ('九', '坚持以国家核心利益为底线维护国家主权、安全、发展利益'),
    ('十', '坚持以对外工作优良传统和时代特征相结合为方向塑造中国外交独特风范'),
], '2026 秋复习要点 · 第十一章',
   '习近平外交思想十个坚持 坚持党对外交工作的集中统一领导；坚持以实现中华民族伟大复兴为使命推进中国特色大国外交；坚持以维护世界和平促进共同发展为宗旨推动构建人类命运共同体；坚持以中国特色社会主义为根本增强战略自信；坚持以共商共建共享为原则推动一带一路建设；坚持以相互尊重合作共赢为基础走和平发展道路；坚持以深化外交布局为依托打造全球伙伴关系；坚持以公平正义为理念引领全球治理体系改革；坚持以国家核心利益为底线维护国家主权安全发展利益；坚持以对外工作优良传统和时代特征相结合为方向塑造中国外交独特风范。')

JS = '''
<script id="rp-js">
(function(){
  var btns = document.querySelectorAll('[data-rp]');
  var wrap = document.getElementById('rpNewWrap');
  var CH = { c4:'第四章 · 推动高质量发展', c5:'第五章 · 中国特色社会主义政治发展道路',
             c10:'第十章 · 把人民军队全面建成世界一流军队', c11:'第十一章 · 中国特色大国外交' };
  function build(){
    if (wrap.dataset.built) return;
    var out = [];
    document.querySelectorAll('.qcard[data-rpnew]').forEach(function(n){
      var ch = CH[n.getAttribute('data-cat')] || '';
      out.push('<div class="rp-clone"><div class="rp-clone-ch">' + ch + '</div>' + n.outerHTML + '</div>');
    });
    wrap.innerHTML = out.join('');
    wrap.dataset.built = '1';
  }
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      btns.forEach(function(x){ x.classList.toggle('on', x === b); });
      if (b.getAttribute('data-rp') === 'new') { build(); document.body.classList.add('rp-only'); }
      else { document.body.classList.remove('rp-only'); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
</script>
'''

s = s.replace('<span><b>88</b> 条</span>', '<span><b>93</b> 条</span>')

# 1) CSS
i = s.rfind('</style>')
s = s[:i] + CSS + s[i:]

# 2) 筛选条：hero-ctas 之后、</div></header> 之前
i = s.find('</header>')
assert i > 0
s = s[:i] + FILTER + s[i:]

# 3) main 开头加汇总容器
i = s.find('<main')
assert i > 0
j = s.find('>', i) + 1
s = s[:j] + '<div id="rpNewWrap"></div>' + s[j:]

# 4) 插入 qcard：按 data-cat 找最后一个 article 的 </article>
for key, block in [('c4', CARDS['c4']), ('c5', CARDS['c5']),
                   ('c10', CARDS['c10a'] + CARDS['c10b']), ('c11', CARDS['c11'])]:
    starts = [m.start() for m in re.finditer(r'<article class="qcard"[^>]*data-cat="%s"' % key, s)]
    assert starts, key
    last = starts[-1]
    end = s.find('</article>', last) + len('</article>')
    s = s[:end] + '\n' + block + s[end:]

# 5) JS
i = s.rfind('</body>')
s = s[:i] + JS + s[i:]

io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok, rpnew cards:', s.count('data-rpnew="1"'), 'size:', len(s))
