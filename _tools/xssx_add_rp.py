# -*- coding: utf-8 -*-
"""给 mn/xssx.html 补充 2026 秋复习要点：新增区块 + 对照表 + 筛选"""
import io, re, sys

P = 'mn/xssx.html'
s = io.open(P, encoding='utf-8').read()

# 幂等保护：已经加过就不再重复插入
if 'id="rp-css"' in s:
    print('already applied, skip')
    sys.exit(0)

CSS = '''
<style id="rp-css">
/* ── 2026 秋复习要点 ── */
.rp-filter{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:18px}
.rp-filter button{
  padding:8px 16px;border-radius:999px;cursor:pointer;font:700 14px var(--font-heading);
  border:1.5px solid rgba(255,255,255,.5);background:rgba(255,255,255,.14);color:#fff;
  transition:background .18s,color .18s,border-color .18s}
.rp-filter button:hover{background:rgba(255,255,255,.26)}
.rp-filter button.on{background:#fff;color:#8A1050;border-color:#fff}
.rp-filter .rp-hint{font:14px var(--font-kai);color:#EAF3D4}

.rp-board{margin:0 0 26px;padding:20px 22px;border:1px solid var(--gray-200);border-radius:10px;
  background:linear-gradient(180deg,#FFFDF2,#FDF6E9)}
.rp-board h3{margin:0 0 6px;font:700 19px var(--font-heading);color:#8A1050}
.rp-board p{margin:0 0 14px;font-size:15px;color:var(--gray-500)}
.rp-cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media (max-width:760px){.rp-cols{grid-template-columns:1fr}}
.rp-col h4{margin:0 0 8px;font:700 15px var(--font-heading);display:flex;align-items:center;gap:7px}
.rp-col ul{margin:0;padding-left:0;list-style:none}
.rp-col li{position:relative;padding:5px 0 5px 24px;font-size:15px;line-height:1.7;border-bottom:1px dashed rgba(0,0,0,.07)}
.rp-col li:last-child{border-bottom:0}
.rp-col li::before{position:absolute;left:0;top:5px;font-weight:700}
.rp-col.ok li::before{content:"✓";color:#5C7A10}
.rp-col.new li::before{content:"★";color:#E91379}
.rp-col li b{color:#8A1050}
.rp-col .rp-from{color:var(--gray-500);font-size:13px;margin-left:4px}

.rp-new{margin:26px 0;padding:20px 22px 18px;border:1px solid #F3C6DC;border-left:5px solid #E91379;
  border-radius:10px;background:linear-gradient(180deg,#FFF8FB,#FFF1F6)}
.rp-new .rp-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:10px}
.rp-new .rp-badge{display:inline-block;padding:3px 11px;border-radius:999px;
  background:#E91379;color:#fff;font:700 12.5px var(--font-heading);letter-spacing:.03em}
.rp-new .rp-src{font:13px var(--font-kai);color:#A8557F}
.rp-new h4{margin:14px 0 8px;font:700 17px var(--font-heading);color:#8A1050}
.rp-new h4:first-of-type{margin-top:4px}
.rp-new p{margin:8px 0}
.rp-new ol,.rp-new ul{margin:8px 0;padding-left:1.5em}
.rp-new li{margin:5px 0}
.rp-new strong{color:#8A1050}

#rpNewWrap{display:none}
.rp-clone{margin:0 0 22px}
.rp-clone .rp-clone-ch{display:inline-block;margin-bottom:6px;padding:2px 10px;border-radius:999px;
  background:#FDE9F2;color:#8A1050;font:700 12.5px var(--font-heading)}
body.rp-only main > *:not(#rpNewWrap){display:none}
body.rp-only #rpNewWrap{display:block}
body.rp-only .rp-clone{background:#fff}
@media print{.rp-filter{display:none!important}}
</style>
'''

FILTER = '''
<div class="rp-filter" role="group" aria-label="复习要点筛选">
  <button type="button" data-rp="all" class="on">全部内容</button>
  <button type="button" data-rp="new">只看新复习要点</button>
  <span class="rp-hint">2026 秋复习要点已逐条对照，★ 为本次新增</span>
</div>
'''

BOARD = '''
<section class="rp-board" id="rp-board">
  <h3>2026 秋复习要点对照</h3>
  <p>按老师给的复习要点逐条核对：标 ✓ 的正文已有讲解，标 ★ 的本次已补入（下方粉色区块），点顶部「只看新复习要点」可集中背新增部分。</p>
  <div class="rp-cols">
    <div class="rp-col ok">
      <h4>✓ 正文已覆盖（17 条）</h4>
      <ul>
        <li><b>导论</b>「两个结合」</li>
        <li><b>第一章</b>中国式现代化的中国特色（重点：走和平发展道路）</li>
        <li><b>第一章</b>中国式现代化与西方现代化的不同</li>
        <li><b>第三章</b>全面深化改革的总目标（两句话的辩证关系）</li>
        <li><b>第四章</b>新发展理念的科学内涵和实践要求</li>
        <li><b>第五章</b>全过程人民民主具有哪些优势</li>
        <li><b>第五章</b>基本政治制度（多党合作与政治协商、民族区域自治、基层群众自治）</li>
        <li><b>第六章</b>为什么说文化自信是最基本、最深沉、最持久的力量</li>
        <li><b>第六章</b>怎样确保牢牢掌握意识形态工作领导权</li>
        <li><b>第九章</b>「一国两制」的内涵及党解决台湾问题的方略</li>
        <li><b>第九章</b>发展与安全的关系</li>
        <li><b>第十章第二节</b>党对军队绝对领导是建军之本、强军之魂</li>
        <li><b>第十章第三节</b>国防和军队现代化新「三步走」战略安排</li>
        <li><b>第十章第八节</b>军事与政治的辩证关系</li>
        <li><b>第十章第八节</b>「以武止戈」的科学内涵</li>
        <li><b>第十一章</b>人类命运共同体的深刻内涵</li>
        <li><b>第十二章</b>中国共产党的领导是中国特色社会主义最本质的特征</li>
      </ul>
    </div>
    <div class="rp-col new">
      <h4>★ 本次新增（11 条）</h4>
      <ul>
        <li><b>第四章</b>构建新发展格局的战略意义<span class="rp-from">□</span></li>
        <li><b>第五章</b>坚持依法治国和以德治国相结合的理论依据和实践要求<span class="rp-from">□</span></li>
        <li><b>第六章</b>推动中华优秀传统文化创造性转化、创新性发展</li>
        <li><b>第十章第二节</b>军委主席负责制的内容、科学内涵与地位<span class="rp-from">□</span></li>
        <li><b>第十章第三节</b>强军目标的科学内涵与提出意义</li>
        <li><b>第十章第四节</b>为什么说能打仗、打胜仗是根本要求</li>
        <li><b>第十章第五节</b>什么是军事治理现代化，为什么要推进<span class="rp-from">□</span></li>
        <li><b>第十章第七节</b>巩固提高一体化国家战略体系和能力的意义与内容</li>
        <li><b>第十章第八节</b>如何在日常生活中培养斗争精神</li>
        <li><b>第十章第一节</b>习近平强军思想的时代背景与军事观方法论</li>
        <li><b>第十一章</b>习近平外交思想「十个坚持」<span class="rp-from">□</span></li>
      </ul>
    </div>
  </div>
</section>
'''

# 各章新增内容：chapter-id -> html
BLOCKS = {}

BLOCKS['chapter-05'] = '''
<div class="rp-new" data-ch="第四章 推动高质量发展">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第四章</span></div>
  <h4>构建新发展格局的战略意义</h4>
  <p>新发展格局，是以国内大循环为主体、国内国际双循环相互促进的发展格局。</p>
  <ol>
    <li><strong>把握发展主动权的先手棋。</strong>全球产业链供应链加速重构、外部环境不确定性上升，把发展立足点放在国内，才能在各种可以预见和难以预见的狂风暴雨中增强生存力、竞争力、发展力、持续力。</li>
    <li><strong>重塑国际合作和竞争新优势的必然选择。</strong>以国内大循环吸引全球资源要素，更好利用国内国际两个市场、两种资源，形成参与国际合作和竞争的新优势。</li>
    <li><strong>实现高质量发展的重大举措。</strong>打通生产、分配、流通、消费各环节，提升供给体系对国内需求的适配性，形成需求牵引供给、供给创造需求的更高水平动态平衡。</li>
    <li><strong>关系我国发展全局的重大战略任务。</strong>不是封闭的国内循环，而是开放的国内国际双循环，是把握未来发展主动权的战略性布局和先手棋。</li>
  </ol>
</div>
'''

BLOCKS['chapter-06'] = '''
<div class="rp-new" data-ch="第五章 坚持走中国特色社会主义政治发展道路">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第五章</span></div>
  <h4>坚持依法治国和以德治国相结合的理论依据与实践要求</h4>
  <p><strong>理论依据</strong></p>
  <ol>
    <li><strong>法律是成文的道德，道德是内心的法律。</strong>二者都是规范社会行为、维护社会秩序的重要手段，各有其作用范围与方式。</li>
    <li><strong>法治与德治相辅相成、相得益彰。</strong>法治体现道德理念，对道德建设有重要促进作用；道德滋养法治精神，为法治实施提供文化支撑。</li>
    <li><strong>国家治理需要法律和道德协同发力。</strong>只讲法治不讲德治，法治会失去道德根基；只讲德治不讲法治，德治会缺乏刚性约束。这是中国特色社会主义法治道路的鲜明特点。</li>
  </ol>
  <p><strong>实践要求</strong></p>
  <ol>
    <li>把道德要求贯彻到立法、执法、司法全过程，使法律法规更好体现道德理念和人文关怀，让人民群众在每一个司法案件中感受到公平正义。</li>
    <li>用法治手段解决道德领域突出问题，对失德败德行为依法予以惩戒，让败德者付出代价。</li>
    <li>提高全民法治意识和道德自觉，引导人们自觉履行法定义务、社会责任、家庭责任。</li>
    <li>发挥领导干部「关键少数」的示范作用，带头尊法学法守法用法，带头讲道德、守公德、严私德。</li>
  </ol>
</div>
'''

BLOCKS['chapter-07'] = '''
<div class="rp-new" data-ch="第六章 建设社会主义文化强国">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第六章</span></div>
  <h4>推动中华优秀传统文化创造性转化、创新性发展</h4>
  <p><strong>创造性转化</strong>：按照时代特点和要求，对那些至今仍有借鉴价值的内涵和表现形式加以改造，赋予新的时代内涵和现代表达形式，激活其生命力。</p>
  <p><strong>创新性发展</strong>：按照时代的新进步新进展，对中华优秀传统文化的内涵加以补充、拓展、完善，增强其影响力和感召力。</p>
  <p><strong>二者关系</strong>：创造性转化重在「改造形式、激活生命」，解决「怎么活起来」；创新性发展重在「补充内涵、增强感召」，解决「怎么强起来」。共同服务于「以古人之规矩，开自己之生面」，让中华优秀传统文化成为涵养社会主义核心价值观的重要源泉。</p>
</div>
'''

BLOCKS['chapter-11'] = '''
<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第一节</span></div>
  <h4>习近平强军思想的时代背景与军事观方法论</h4>
  <p><strong>时代背景</strong>：世界百年未有之大变局加速演进，我国安全环境发生深刻变化；中华民族伟大复兴进入关键期，国防和军队建设站在新的历史起点上，迫切需要党的军事指导理论创新发展。</p>
  <p><strong>军事观方法论「五个坚持」</strong>：坚持政治引领、坚持以武止戈、坚持积极进取、坚持统筹兼顾、坚持敢打必胜。</p>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第二节</span></div>
  <h4>军委主席负责制的科学内涵及其在党领导军队制度体系中的地位</h4>
  <p><strong>科学内涵</strong></p>
  <ol>
    <li>中央军事委员会实行主席负责制，军委主席对全军和武警部队实施集中统一领导。</li>
    <li>全军必须坚决听从党中央、中央军委和军委主席指挥，任何时候任何情况下都一切行动听指挥。</li>
    <li>军委主席领导指挥全国武装力量，军委其他成员协助军委主席工作；重大问题由军委主席决策，全军重大问题必须报军委主席审定。</li>
  </ol>
  <p><strong>在党领导军队制度体系中的地位</strong></p>
  <ol>
    <li>是党对军队绝对领导的<strong>根本制度</strong>和<strong>根本实现形式</strong>。</li>
    <li>是中国特色社会主义政治制度和军事制度的重大政治设计，居于党领导军队制度体系的<strong>最高层次</strong>。</li>
    <li>确保全军最高领导权和指挥权集中于党中央、中央军委和军委主席，是坚持党对军队绝对领导的核心要求，是党和国家长治久安的根本保障。</li>
  </ol>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第三节</span></div>
  <h4>强军目标的科学内涵与提出意义</h4>
  <p>党在新时代的强军目标：建设一支<strong>听党指挥、能打胜仗、作风优良</strong>的人民军队，把人民军队全面建成世界一流军队。</p>
  <ol>
    <li><strong>听党指挥是灵魂</strong>，决定军队建设的政治方向。</li>
    <li><strong>能打胜仗是核心</strong>，反映军队的根本职能和军队建设的根本指向。</li>
    <li><strong>作风优良是保证</strong>，关系军队的性质、宗旨、本色。</li>
  </ol>
  <p><strong>提出意义</strong>：回答了新时代建设一支什么样的军队、怎样建设军队的重大问题，为国防和军队建设提供了根本遵循，是党在新时代的强军目标。</p>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第四节</span></div>
  <h4>为什么说能打仗、打胜仗是党和人民对军队的根本要求</h4>
  <ol>
    <li>军队是为打仗而存在的，<strong>战斗力是军队建设唯一的根本的标准</strong>。</li>
    <li><strong>能战方能止战，准备打才可能不必打</strong>，越不能打越可能挨打，这是历史的辩证法。</li>
    <li>国家安全环境复杂严峻，必须时刻准备应对各种风险挑战，做到召之即来、来之能战、战之必胜。</li>
  </ol>
  <p><strong>要求</strong>：牢固树立战斗力标准，坚持一切建设和工作向打仗聚焦用劲；深入推进实战化军事训练；加快构建新型军事训练体系，提高训练实战化水平。</p>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第五节</span></div>
  <h4>什么是军事治理现代化，为什么要推进</h4>
  <p><strong>含义</strong>：以治理理念、治理体系、治理能力现代化为核心，通过完善军事制度体系、优化军事治理结构、提升军事治理效能，实现国防和军队建设管理的科学化、制度化、规范化。</p>
  <p><strong>为什么要推进</strong></p>
  <ol>
    <li>是推进国家治理体系和治理能力现代化的重要组成部分。</li>
    <li>是破解军队建设管理矛盾问题、提高国防资源使用效益的必然要求。</li>
    <li>是实现党在新时代的强军目标、全面建成世界一流军队的重要保障。</li>
    <li>是适应现代战争形态变化、提升备战打仗能力的现实需要。</li>
  </ol>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第七节</span></div>
  <h4>巩固提高一体化国家战略体系和能力</h4>
  <p><strong>重大意义</strong></p>
  <ol>
    <li>是应对复杂安全环境、赢得战略主动的重要支撑。</li>
    <li>是实现富国和强军相统一的重要途径，把国防和军队建设融入国家经济社会发展体系。</li>
    <li>有利于统筹经济建设和国防建设，实现国家战略能力最大化。</li>
  </ol>
  <p><strong>内容要求</strong></p>
  <ol>
    <li>加强战略引领，强化顶层设计，统筹国家安全和发展。</li>
    <li>加强军地战略规划统筹、政策制度衔接、资源要素共享。</li>
    <li>在科技、人才、基础设施、动员体系等重点领域协同发力，构建一体化的国家战略体系和能力。</li>
  </ol>
</div>

<div class="rp-new" data-ch="第十章 把人民军队全面建成世界一流军队">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十章第八节</span></div>
  <h4>如何在日常生活中培养斗争精神</h4>
  <ol>
    <li><strong>思想上敢于斗争。</strong>面对原则问题旗帜鲜明，面对错误言论敢于亮剑，不当「开明绅士」，不做「骑墙派」。</li>
    <li><strong>实践中磨砺。</strong>在困难矛盾面前迎难而上，在急难险重任务中经受锻炼，在复杂环境中增长才干。</li>
    <li><strong>能力上善于斗争。</strong>把握斗争方向、立场、原则，讲究斗争策略和艺术，做到有理有利有节。</li>
    <li><strong>作风上过硬。</strong>保持昂扬斗志，克服「软骨病」「恐惧症」，敢于胜利、善于胜利。</li>
  </ol>
</div>
'''

BLOCKS['chapter-12'] = '''
<div class="rp-new" data-ch="第十一章 中国特色大国外交和推动构建人类命运共同体">
  <div class="rp-head"><span class="rp-badge">★ 新复习要点</span><span class="rp-src">2026 秋复习要点 · 第十一章</span></div>
  <h4>习近平外交思想「十个坚持」</h4>
  <ol>
    <li>坚持党对外交工作的集中统一领导。</li>
    <li>坚持以实现中华民族伟大复兴为使命推进中国特色大国外交。</li>
    <li>坚持以维护世界和平、促进共同发展为宗旨推动构建人类命运共同体。</li>
    <li>坚持以中国特色社会主义为根本增强战略自信。</li>
    <li>坚持以共商共建共享为原则推动「一带一路」建设。</li>
    <li>坚持以相互尊重、合作共赢为基础走和平发展道路。</li>
    <li>坚持以深化外交布局为依托打造全球伙伴关系。</li>
    <li>坚持以公平正义为理念引领全球治理体系改革。</li>
    <li>坚持以国家核心利益为底线维护国家主权、安全、发展利益。</li>
    <li>坚持以对外工作优良传统和时代特征相结合为方向塑造中国外交独特风范。</li>
  </ol>
</div>
'''

JS = '''
<script id="rp-js">
(function(){
  var btns = document.querySelectorAll('[data-rp]');
  var wrap = document.getElementById('rpNewWrap');
  function build(){
    if (wrap.dataset.built) return;
    var out = [];
    document.querySelectorAll('.rp-new').forEach(function(n){
      var ch = n.getAttribute('data-ch') || '';
      out.push('<div class="rp-new rp-clone">' +
        '<div class="rp-clone-ch">' + ch + '</div>' + n.innerHTML + '</div>');
    });
    wrap.innerHTML = out.join('');
    wrap.dataset.built = '1';
  }
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      btns.forEach(function(x){ x.classList.toggle('on', x === b); });
      if (b.getAttribute('data-rp') === 'new') {
        build();
        document.body.classList.add('rp-only');
      } else {
        document.body.classList.remove('rp-only');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
</script>
'''

# 1) CSS：插到最后一个 </style> 前
idx = s.rfind('</style>')
s = s[:idx] + CSS + s[idx:]

# 2) 筛选条：插到 hero 结束 </div></header> 前
i = s.find('</header>')
assert i > 0
s = s[:i] + FILTER + s[i:]

# 3) main 开头插入对照表 + 汇总容器
i = s.find('<main>')
assert i > 0
s = s[:i + len('<main>')] + BOARD + '<div id="rpNewWrap"></div>' + s[i + len('<main>'):]

# 4) 各章插入新增块（插在该章最后一个 </section> 之前）
for cid, block in BLOCKS.items():
    start = s.find('<section class="chapter" id="%s"' % cid)
    assert start > 0, cid
    nxt = s.find('<section class="chapter"', start + 10)
    if nxt < 0:
        nxt = s.find('</main>')
    seg = s[start:nxt]
    # 找该段内最后一个 </section>
    j = seg.rfind('</section>')
    assert j > 0, cid
    pos = start + j
    s = s[:pos] + block + s[pos:]

# 5) JS
k = s.rfind('</body>')
s = s[:k] + JS + s[k:]

io.open(P, 'w', encoding='utf-8', newline='\n').write(s)
print('ok, rp-new blocks:', s.count('class="rp-new"'), 'size:', len(s))
