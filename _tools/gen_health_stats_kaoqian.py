# -*- coding: utf-8 -*-
"""生成《卫生统计学》考前划重点背诵页 health-stats-kaoqian.html
底稿：health-stats-dati.html 的样式与交互；内容：12·31 老师划重点录音 + 知识点全册。
用法：python _tools/gen_health_stats_kaoqian.py
"""
import io, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATI = os.path.join(ROOT, "health-stats-dati.html")
OUT = os.path.join(ROOT, "health-stats-kaoqian.html")

EXTRA_CSS = """
<style id="kaoqian-css">
/* ===== 考前划重点背诵版 · 专用样式 ===== */
.memo{margin:12px 0 10px;padding:10px 14px;border-radius:10px;background:#FEF9C3;border:1px solid #FDE047;color:#713F12;font:700 15.5px/1.75 var(--font-head);letter-spacing:.02em}
.memo .memo-t{display:inline-block;margin-right:8px;padding:1px 8px;border-radius:6px;background:#F59E0B;color:#fff;font:700 11.5px/1.7 var(--font-head);vertical-align:1px}
.teacher{margin:10px 0;padding:9px 13px;border-radius:9px;background:#EFF6FF;border-left:4px solid #2563EB;color:#1E3A8A;font:14.5px/1.75 var(--font-body)}
.teacher b{color:#1D4ED8;font-family:var(--font-head)}
.warnbox{margin:10px 0;padding:9px 13px;border-radius:9px;background:#FFFBEB;border-left:4px solid #D97706;color:#78350F;font:14.5px/1.75 var(--font-body)}
.warnbox b{color:#B45309;font-family:var(--font-head)}
.ka-tbl{width:100%;border-collapse:collapse;margin:10px 0;font:14.5px/1.65 var(--font-body)}
.ka-tbl th{background:var(--blueL);color:var(--blueD);font:700 13px var(--font-head);text-align:left;padding:7px 10px;border:1px solid var(--line)}
.ka-tbl td{padding:6px 10px;border:1px solid var(--line);vertical-align:top}
.ka-tbl tr:nth-child(even) td{background:var(--paper2)}
.ka-tbl td b{font-family:var(--font-head)}
.formula-box{margin:10px 0;padding:12px 16px;border:1px dashed var(--line);border-radius:9px;background:var(--paper2);color:var(--ink);overflow-x:auto}
.formula-box b{color:var(--red);font-family:inherit}
.formula-box .fx{display:block;padding:3px 0}
.formula-box .fx .katex-display{margin:.45em 0}
.formula-box .fx .katex{font-size:1.06em}
/* KaTeX 数学公式：行内与表格 */
.katex{font-size:1.04em}
.ka-tbl .katex{font-size:1em}
.ka-tbl td .katex-display{margin:.3em 0}
.katex-display>.katex{white-space:normal}
.rec-ico{display:inline-block;margin-right:4px}
@media (max-width:760px){.memo{font-size:14.5px}.ka-tbl{font-size:13.5px}.formula-box .fx .katex{font-size:.98em}.katex{font-size:1em}}
html[data-theme="dark"] .memo{background:#2e2513;border-color:#5a4620;color:#f6dfae}
html[data-theme="dark"] .memo .memo-t{background:#B45309}
html[data-theme="dark"] .teacher{background:#16243d;border-left-color:#60a5fa;color:#bfdbfe}
html[data-theme="dark"] .teacher b{color:#93c5fd}
html[data-theme="dark"] .warnbox{background:#2e2513;border-left-color:#f59e0b;color:#fde68a}
html[data-theme="dark"] .warnbox b{color:#fcd34d}
html[data-theme="dark"] .ka-tbl th{background:#1b2740;color:#a9c6dc}
html[data-theme="dark"] .ka-tbl tr:nth-child(even) td{background:#141d30}
html[data-theme="dark"] .formula-box{background:#121a2b}
</style>
"""


def memo(t):
    return '<div class="memo"><span class="memo-t">口诀</span>%s</div>' % t


def teacher(t):
    return '<div class="teacher"><b>🎧 录音划重点</b>：%s</div>' % t


def warn(t):
    return '<div class="warnbox"><b>⚠ 易错</b>：%s</div>' % t


def formula(lines):
    """lines: raw TeX strings, rendered by KaTeX auto-render as display math."""
    return '<div class="formula-box">%s</div>' % "".join('<div class="fx">\\[%s\\]</div>' % l for l in lines)


def pts(items):
    return '<ul class="ans">%s</ul>' % "".join("<li>%s</li>" % x for x in items)


def table(headers, rows):
    h = "".join("<th>%s</th>" % x for x in headers)
    b = "".join("<tr>%s</tr>" % "".join("<td>%s</td>" % c for c in r) for r in rows)
    return '<table class="ka-tbl"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (h, b)


def card(cid, title, typ, freq_cls, freq_txt, body, *rest, exam="", ex=""):
    src = rest[-1] if rest else ""
    if len(rest) > 1:
        body = body + "".join(rest[:-1])
    plain = re.sub(r"<[^>]+>", " ", body)
    plain = re.sub(r"\s+", " ", plain).strip().replace('"', "&quot;")
    cat = cid.split("-")[0]
    ex_btn = ""
    ex_html = ""
    if ex:
        ex_id = "ex-" + cid
        ex_btn = ('<button class="ex-btn" type="button" aria-expanded="false" aria-controls="%s">'
                  '<span class="bulb">💡</span>点击查看通俗解释</button>' % ex_id)
        ex_html = '\n  <div class="ex" id="%s"><div class="ex-inner">%s</div></div>' % (ex_id, ex)
    return ('<article class="qcard" id="%s" data-cat="%s" data-text="%s %s">\n'
            '  <header class="qhead"><span class="qid">%s</span><h3>%s</h3>'
            '<span class="qtype">%s</span>%s<span class="freq %s">%s</span></header>\n'
            '%s\n  <div class="qfoot">%s<span class="src">%s</span></div>%s\n</article>\n'
            % (cid, cat, title, plain, cid.upper(), title, typ, exam, freq_cls, freq_txt, body, ex_btn, src, ex_html))


# ---------------- 卡片内容 ----------------
CATS = []


def cat(cid, title, desc, cards_html, en="", exam=""):
    CATS.append((cid, title, desc, cards_html, en, exam))


cat("k1", "考试情报 &amp; 资料类型", "录音第一手情报：怎么考、考什么、什么不考；以及做题第一步「资料类型判断」。", "".join([
    card("k1-01", "录音情报：题型、难度、不考清单", "情报", "hot", "🎧 必听",
         memo("单选无多选，简答约三道；综合分析两道题，末题是计算；不考 t 表与生存，作业参考不大。") +
         pts([
             "<b>题型</b>：选择题（<b>单选，没有多选</b>）+ 简答题（约 3 道）+ <b>综合分析大题 2 道</b>，最后一道是<b>计算题</b>。",
             "<b>难度</b>：选择题大部分不难，个别需要比较、思考一下；大题不考太偏内容，不拐弯。",
             "<b>计算</b>：计算量不大、计算很简单，但<b>要知道怎么算</b>（公式、步骤）。",
             "<b>不考</b>：t 分布表、生存分析；没有多选题；平时作业参考价值不大。",
         ]) +
         teacher("内容不多，大概记一下；我说的这些就是你们将来要用的、最基本的。") +
         warn("老师强调「已经说得比较具体了」——按口述重点复习即可，不要钻牛角尖。"),
         "来源：2026-12-31 老师划重点录音（18 分 35 秒）",
         exam='<span class="exam sel" title="录音情报：题型、难度、不考清单，全卷通用">必知</span>',
         ex=("<p>这一节不是考点，是老师 12·31 录音里的<b>考试说明</b>：题型 = 单选（没有多选）+ 简答约 3 道 + 综合分析 2 道，最后一道是计算；选择题大部分不难，大题不拐弯；计算量不大但要知道公式和步骤。</p>"
             "<p>明确<b>不考</b>：t 分布表、生存分析（第 13 章）、多选题；平时作业参考价值不大。</p>"
             "<p>怎么用：先按「本次必背 16 条」和「历年简答 8 题」背，再按侧栏 12 个模块过口诀与易错，考前只看做过记号的。</p>")),
    card("k1-02", "资料类型判断（做题第一步）", "简答", "hot", "🎧 录音点名",
         memo("计量有单位、计数数个数、等级排顺序；方法选错全白做。") +
         table(["类型", "别名", "特点 / 举例"], [
             ["<b>计量资料</b>", "定量、数值变量", "有数字大小和单位：身高 1.65 m、体重 52 kg"],
             ["<b>计数资料</b>", "定性、无序多分类", "按属性分类清点个数：血型 O/A/B/AB、阳性/阴性"],
             ["<b>等级资料</b>", "有序分类、半定量", "类别有程度差别但不能准确度量：痊愈/显效/有效/无效"],
         ]) +
         teacher("会给你两组数据（每组二三十个），<b>不用软件、不用画图软件</b>，要能大致判断资料类型（可画直方图/箱线图辅助）；如果明显偏态、有<b>离群值</b>，就不满足正态性，应改用<b>非参数检验</b>。") +
         warn("计量 → 等级/计数<b>可以单向转换</b>（如年龄→60 岁以下/以上），但<b>不能转回</b>，转换会丢失原始数值信息。"),
         "来源：录音 + 知识点全册 第 1 章",
         exam='<span class="exam sel" title="选择题：给两组数据判断资料类型（不用软件，可画直方图/箱线图辅助）">选择</span>',
         ex=("<p>做题第一步永远是<b>判断资料类型</b>：有单位、能算均数的是<b>计量资料</b>（身高 1.65 m、体重 52 kg）；数个数的是<b>计数资料</b>（血型 O/A/B/AB、阳性/阴性）；分等级的是<b>等级资料</b>（痊愈 / 显效 / 有效 / 无效）。</p>"
             "<p>口诀：看到 cm、kg、mmHg 这类数值 → 计量；看到「O 型、阳性例数」→ 计数；看到「显效、有效、无效」→ 等级。</p>"
             "<p>为什么重要：资料类型决定统计方法——计量用均数±标准差 / t 检验 / 方差分析；计数用率 / \\(\\chi^2\\) 检验；等级用秩和检验。选错方法，后面全错。</p>"
             "<p>易错：计量可以单向转成等级/计数（如年龄→60 岁以下/以上），但转不回去，会丢失原始数值信息。</p>")),
]), en="Exam Intel &amp; Data Types",
   exam="本次考法：单选 + 简答 + 综合分析 2 道（末题计算）；资料类型判断是选择题常见题（给两组数据判断类型），也是简答/综合答题的第一步。")


cat("k2", "均数 · 标准差 · 变异系数", "老师点名：标准差越大均数代表性越差；单位不同/均数悬殊必须比变异系数。", "".join([
    card("k2-01", "标准差与均数的关系", "单选", "hot", "🎧 录音点名",
         memo("标准差越大，均数代表性越差；标准差越小，均数代表性越好。") +
         pts([
             "正态/对称资料：<b>均数 ± 标准差</b>成套使用（描述集中趋势 + 离散趋势）。",
             "偏态资料：<b>中位数 + 四分位数间距</b>成套使用。",
             "均数相同还要看离散程度：三组 BMI 均数都是 16，<b>标准差最小的甲组</b>数据最集中、均数代表性最好。",
             "标准差与原始值同单位；方差单位是原始单位的平方。",
         ]) +
         teacher("标准差越大，均数的代表性越好还是越差？——<b>越差</b>；越小越好。这是选择题的难度。") +
         warn("不能只看均数就下结论；比较两组「代表性/稳定性」时，离散程度小的一方代表性好。"),
         "来源：录音 + 知识点全册 第 2 章"),
    card("k2-02", "变异系数 CV：单位不同/均数悬殊怎么比", "计算", "hot", "🎧 录音点名",
         memo("单位不同、均数悬殊 → 变异系数 CV 来比；\\(\\mathrm{CV} = \\dfrac{S}{\\bar{X}} \\times 100\\%\\)，无单位。") +
         formula([r"\mathrm{CV} = \frac{S}{\bar{X}} \times 100\% \qquad (\text{无单位；CV 越大，变异程度越大})"]) +
         pts([
             "<b>适用</b>：单位不同（身高 cm vs 体重 kg）或均数相差悬殊的指标间比较变异程度。",
             "<b>经典例题</b>：身高 \\(\\bar{X}=166.06\\,\\mathrm{cm}\\)、\\(S=4.95\\,\\mathrm{cm}\\) → \\(\\mathrm{CV}=\\dfrac{4.95}{166.06}\\approx 2.98\\%\\)；体重 \\(\\bar{X}=53.72\\,\\mathrm{kg}\\)、\\(S=4.96\\,\\mathrm{kg}\\) → \\(\\mathrm{CV}=\\dfrac{4.96}{53.72}\\approx 9.23\\%\\) → <b>体重变异更大</b>。",
             "<b>不能</b>因为 4.96 &gt; 4.95 就说体重变异大——单位不同不能直接比标准差。",
         ]) +
         teacher("身高和体重能不能直接比较？——<b>不能</b>，就是求<b>变异系数</b>，不能直接比较。") +
         warn("极差、四分位数间距、方差、标准差、CV 的适用条件不要混：偏态用四分位数间距，正态用标准差，单位不同/均数悬殊用 CV。"),
         "来源：录音 + 知识点全册 第 2 章"),
]))


cat("k3", "统计表与统计图", "老师点名「千万不能错」：统计表制表原则、统计图分类与原则。", "".join([
    card("k3-01", "统计表的结构与制表原则（简答高频）", "简答", "hot", "🎧 录音点名",
         memo("标题在上、标目横主纵谓、三线表、数字对齐、备注在下。") +
         pts([
             "<b>结构五部分</b>：标题（表上方，注明时间地点）、标目（<b>横标目在左＝主语</b>，<b>纵标目在上＝谓语</b>）、线条（<b>三线表</b>：顶线、底线、纵标目下分隔线）、数字（同列小数位一致、右对齐，缺失用「—」）、备注（表下方）。",
             "<b>制表原则</b>：① 重点突出（一张表一个中心内容）② 主谓分明（从左向右读成一句话）③ 层次清楚（合计列最后）④ 线条从简（避免竖线斜线）⑤ 数字规范。",
             "统计表标题在<b>表上方</b>；统计图标题在<b>图下方</b>——别记反。",
         ]) +
         teacher("统计表的制表原则这个千万不能错；统计图表的分类、原则、注意事项都是最基本的。") +
         warn("常见失分：只说「三线表」不写结构；把标题放在表下方；把「构成比」当「率」。"),
         "来源：录音 + 知识点全册 第 14 章"),
    card("k3-02", "统计图类型选择与易错", "单选", "hot", "🎧 录音点名",
         memo("分布直方、比较直条、构成圆/百分条、均数误差箱式、趋势线图、相关散点。") +
         table(["分析目的 / 资料", "适用统计图"], [
             ["连续资料的频数分布", "<b>直方图</b>（纵轴从 0、条宽相等、<b>条间无间隔</b>）"],
             ["相互独立指标数值比较", "<b>直条图</b>（条宽相等、<b>有间隔</b>、纵轴从 0）"],
             ["构成比（内部比重）", "<b>圆图（饼图）、百分条图</b>（合计 100%）"],
             ["多组均数/中位数比较", "<b>误差条图、箱式图</b>"],
             ["随时间变化趋势", "普通线图（绝对变化）；<b>半对数线图</b>（相对速度/倍数）"],
             ["两变量相关关系", "<b>散点图</b>"],
         ]) +
         teacher("统计图的分类、统计图表的注意事项、原则要求，这些都是最基本的。") +
         warn("直方图 vs 直条图：直方图连续、无间隔；直条图分类、有间隔。比较「相对速度（倍数）」用<b>半对数线图</b>。箱式图：箱体=\\(P_{25}\\sim P_{75}\\)，中线=中位数；超出 \\(P_{75}+1.5\\,\\mathrm{IQR}\\) 或低于 \\(P_{25}-1.5\\,\\mathrm{IQR}\\) 为离群值。"),
         "来源：录音 + 知识点全册 第 14 章"),
]))


cat("k4", "假设检验 &amp; 两类错误", "老师点名：配对 t 检验零假设、一类/二类错误关系；假设检验思想与步骤是简答常客。", "".join([
    card("k4-01", "假设检验基本思想与步骤", "简答", "hot", "🎧 录音点名",
         memo("反证法 + 小概率：先设 \\(H_0\\) 成立，算 \\(P\\)；\\(P\\le\\alpha\\) 拒绝 \\(H_0\\)，\\(P&gt;\\alpha\\) 不拒绝。") +
         pts([
             "<b>基本思想</b>：反证法——先假设 \\(H_0\\) 成立（\\(\\mu=\\mu_0\\)），看在此前提下出现当前样本结果的可能性；小概率原理——小概率事件在一次试验中不会发生。",
             "<b>步骤（五步法）</b>：① 建立假设、定水准（\\(H_0: \\mu=\\mu_0,\\ H_1: \\mu\\ne\\mu_0,\\ \\alpha=0.05\\)）② 选方法、算统计量（\\(t/u/\\chi^2/F\\)，均在 \\(H_0\\) 成立前提下算）③ 确定 \\(P\\) 值并下结论（\\(P\\le\\alpha\\) 拒绝 \\(H_0\\)、接受 \\(H_1\\)，差异有统计学意义；\\(P&gt;\\alpha\\) 不拒绝 \\(H_0\\)）。",
             "<b>表述规范</b>：不拒绝 \\(H_0\\) ≠ 支持 \\(H_0\\) 成立；\\(P\\) 值不是 \\(H_0\\) 为真的概率；结论写「有/无统计学意义」。",
         ]) +
         teacher("假设检验的过程、结论怎么写要会；配对 t 检验的零假设是差值总体均数为 0。") +
         warn("单侧/双侧检验必须<b>事先</b>按专业知识定，不能看到结果再选；\\(\\alpha\\) 是事先设定的，\\(P\\) 是算/查出来的。"),
         "来源：录音 + 知识点全册 第 5 章"),
    card("k4-02", "一类错误 &amp; 二类错误（必考关系）", "单选", "hot", "🎧 录音点名",
         memo("\\(\\alpha\\) 弃真（假阳），\\(\\beta\\) 取伪（假阴）；\\(\\alpha\\) 小 \\(\\beta\\) 大，此消彼长；想同时降，只有增大 \\(n\\)。") +
         table(["真实情况", "拒绝 \\(H_0\\)", "不拒绝 \\(H_0\\)"], [
             ["<b>\\(H_0\\) 成立</b>", "<b>Ⅰ 类错误 \\(\\alpha\\)</b>（弃真、假阳性）", "推断正确 \\(1-\\alpha\\)"],
             ["<b>\\(H_0\\) 不成立</b>", "推断正确 \\(1-\\beta\\)（检验效能）", "<b>Ⅱ 类错误 \\(\\beta\\)</b>（取伪、假阴性）"],
         ]) +
         pts([
             "<b>检验效能</b> \\(= 1-\\beta\\)：两总体确有差别时，按检验水准 \\(\\alpha\\) 能发现差别的能力；样本量越大、\\(\\alpha\\) 越大、总体差别越大、个体变异越小，检验效能越高。",
             "<b>关系</b>：样本量固定时，\\(\\alpha\\) 减小 \\(\\beta\\) 增大、\\(\\alpha\\) 增大 \\(\\beta\\) 减小（此消彼长）；<b>同时降低 \\(\\alpha\\) 与 \\(\\beta\\) 的唯一办法是增大样本量 \\(n\\)</b>。",
         ]) +
         teacher("一类错误、二类错误是什么、怎么判断？——它俩是相反的、此消彼长；我感觉你们还是记一下吧，不然回去就忘了。"),
         "来源：录音 + 知识点全册 第 5 章"),
    card("k4-03", "配对 t 检验 \\(H_0\\) &amp; t 检验三型", "简答", "hot", "🎧 录音点名",
         memo("单样本比 \\(\\mu_0\\)，配对比差值 0，成组比两均数；正态 + 方差齐。") +
         table(["类型", "比较内容 / \\(H_0\\)", "条件与自由度"], [
             ["<b>单样本 t</b>", "\\(\\bar{X}\\) 与已知 \\(\\mu_0\\) 比较", "样本来自正态总体；\\(\\nu=n-1\\)"],
             ["<b>配对 t</b>", "<b>差值均数 \\(\\bar{d}\\) 与 0 比较（\\(H_0: \\mu_d=0\\)）</b>", "差值 \\(d\\) 服从正态；\\(\\nu=\\text{对子数}-1\\)"],
             ["<b>成组 t</b>", "两独立样本均数比较（\\(H_0: \\mu_1=\\mu_2\\)）", "正态 + 方差齐；\\(\\nu=n_1+n_2-2\\)"],
         ]) +
         formula([
             r"\text{单样本：}\ t = \frac{\bar{X}-\mu_0}{S/\sqrt{n}},\qquad \nu = n-1",
             r"\text{配对：}\ t = \frac{\bar{d}-0}{S_d/\sqrt{n}},\qquad \nu = \text{对子数}-1",
             r"\text{成组：}\ t = \frac{\bar{X}_1-\bar{X}_2}{S_{\bar{X}_1-\bar{X}_2}},\qquad \nu = n_1+n_2-2",
         ]) +
         teacher("配对 t 检验的零假设：配对差值的总体均数为 0（差别不等于零），双侧；方差齐性检验是双侧检验。") +
         warn("配对设计 \\(H_0\\) 是 <b>\\(\\mu_d=0\\)</b>，不是「两总体均数相等」；方差不齐用 <b>\\(t'\\) 检验（Welch）</b>或变量变换；偏态/分布不明用非参数检验。"),
         "来源：录音 + 知识点全册 第 5 章"),
]))


cat("k5", "方差分析（大题常客）", "老师点名：方差分析表必须会算会填；过程、结论、适用条件都要会写。", "".join([
    card("k5-01", "方差分析的基本思想与适用条件", "简答", "hot", "🎧 录音点名",
         memo("总 = 组间 + 组内；\\(\\mathrm{MS} = \\mathrm{SS}/\\nu\\)；\\(F = \\mathrm{MS}_{\\text{组间}} / \\mathrm{MS}_{\\text{组内}}\\)；条件：独立、正态、方差齐。") +
         pts([
             "<b>为什么</b>：比较 \\(g\\ge 2\\) 个总体均数；若两两反复做 t 检验，会增大犯 Ⅰ 类错误的概率。",
             "<b>变异分解</b>：\\(\\mathrm{SS}_{\\text{总}} = \\mathrm{SS}_{\\text{组间}}\\)（处理效应 + 随机误差）\\(+\\ \\mathrm{SS}_{\\text{组内}}\\)（随机误差）；\\(\\nu_{\\text{总}}=N-1,\\ \\nu_{\\text{组间}}=g-1,\\ \\nu_{\\text{组内}}=N-g\\)；\\(\\mathrm{MS}=\\mathrm{SS}/\\nu\\)；<b>\\(F=\\mathrm{MS}_{\\text{组间}}/\\mathrm{MS}_{\\text{组内}}\\)</b>。",
             "<b>判断</b>：处理无效时 \\(F\\) 在 1 附近；处理有效时组间均方明显大于组内均方，\\(F\\) 增大；\\(F\\ge F_{\\text{界值}} \\Rightarrow P\\le\\alpha \\Rightarrow\\) 拒绝 \\(H_0\\)（各总体均数不全相等）。",
             "<b>条件</b>：各样本独立、来自正态总体、各总体方差相等（方差齐）；不满足可变量变换或秩和检验。",
             "\\(g=2\\) 时方差分析与两独立样本 t 检验等价：<b>\\(F = t^2\\)</b>。",
         ]) +
         teacher("方差分析的基本思想、适用条件、假设检验过程、结论，这个有可能是个大题。"),
         "来源：录音 + 知识点全册 第 6 章"),
    card("k5-02", "方差分析表（必会填）与两两比较", "计算", "hot", "🎧 录音点名",
         memo("方差分析表必会填：\\(\\mathrm{SS}\\)、\\(\\nu\\)、\\(\\mathrm{MS}\\)、\\(F\\)；总 = 组间 + 组内；随机区组再加区组项。") +
         table(["变异来源", "\\(\\mathrm{SS}\\)", "\\(\\nu\\)", "\\(\\mathrm{MS}\\)", "\\(F\\)"], [
             ["总变异", "\\(\\mathrm{SS}_{\\text{总}}\\)", "<b>\\(N-1\\)</b>", "—", "—"],
             ["组间（处理）", "\\(\\mathrm{SS}_{\\text{组间}}=\\sum n_i(\\bar{X}_i-\\bar{X})^2\\)", "<b>\\(g-1\\)</b>", "\\(\\mathrm{SS}_{\\text{组间}}/(g-1)\\)", "<b>\\(\\mathrm{MS}_{\\text{组间}}/\\mathrm{MS}_{\\text{组内}}\\)</b>"],
             ["组内（误差）", "\\(\\mathrm{SS}_{\\text{组内}}=\\sum\\sum (X_{ij}-\\bar{X}_i)^2\\)", "<b>\\(N-g\\)</b>", "\\(\\mathrm{SS}_{\\text{组内}}/(N-g)\\)", "—"],
         ]) +
         pts([
             "<b>随机区组设计</b>：\\(\\mathrm{SS}_{\\text{总}} = \\mathrm{SS}_{\\text{处理}} + \\mathrm{SS}_{\\text{区组}} + \\mathrm{SS}_{\\text{误差}}\\)；\\(\\nu_{\\text{处理}}=g-1,\\ \\nu_{\\text{区组}}=n-1\\)，<b>\\(\\nu_{\\text{误差}}=(n-1)(g-1)\\)</b>；\\(F_{\\text{处理}}=\\mathrm{MS}_{\\text{处理}}/\\mathrm{MS}_{\\text{误差}},\\ F_{\\text{区组}}=\\mathrm{MS}_{\\text{区组}}/\\mathrm{MS}_{\\text{误差}}\\)。",
             "<b>两两比较</b>（\\(F\\) 拒绝 \\(H_0\\) 后）：<b>SNK-q</b> 全面两两比较；<b>LSD-t</b> 事先计划好的少数几对；<b>Dunnett-t</b> 多个实验组与同一对照组。",
             "<b>方差齐性</b>：Bartlett（要求正态）、Levene（稳健，SPSS 默认）。",
         ]) +
         teacher("方差分析表里面有可能个别数据要你填，比如 \\(\\mathrm{SS}_{\\text{总}} = \\mathrm{SS}_{\\text{组间}} + \\mathrm{SS}_{\\text{组内}}\\)；这个表必须知道。") +
         warn("不能反复做 t 检验：3 组两两比较 3 次，至少犯一次 Ⅰ 类错误概率 \\(1-0.95^3\\approx 14.3\\%\\)。"),
         "来源：录音 + 知识点全册 第 6 章"),
]))


cat("k6", "非参数秩和检验", "老师点名：非参数检验适用资料类型；秩和检验过程。", "".join([
    card("k6-01", "非参数检验适用资料类型", "简答", "hot", "🎧 录音点名",
         memo("偏态、离群、方差不齐、等级、开口 → 秩和检验；满足参数条件用非参数会降效能。") +
         pts([
             "<b>适用</b>：① 偏态或分布未知的计量资料 ② 方差不齐且变量变换无效 ③ <b>等级资料</b> ④ 一端或两端无确切值（开口）资料。",
             "<b>缺点</b>：满足参数检验条件时用非参数检验会降低检验效能（增大 Ⅱ 类错误概率）。",
             "<b>编秩</b>：混合后由小到大统一编秩；相同值取<b>平均秩</b>（占第 3、4 位均取 3.5）；相同秩多时需校正。",
         ]) +
         table(["设计", "参数方法", "非参数方法"], [
             ["单样本", "单样本 t 检验", "Wilcoxon 符号秩检验"],
             ["配对设计", "配对 t 检验", "<b>Wilcoxon 符号秩检验</b>"],
             ["两独立样本", "两独立样本 t 检验", "<b>Wilcoxon 秩和检验（Mann-Whitney U）</b>"],
             ["多个独立样本", "完全随机方差分析", "<b>Kruskal-Wallis H 检验</b>"],
             ["随机区组", "随机区组方差分析", "Friedman M 检验"],
         ]) +
         teacher("非参数检验适用的资料类型、秩和检验的过程都要知道；资料有离群值/明显偏态就用非参数。"),
         "来源：录音 + 知识点全册 第 8 章"),
    card("k6-02", "秩和检验过程（两独立 / 配对 / 多组）", "计算", "hot", "🎧 录音点名",
         memo("混合编秩取平均；配对符号，两独立秩和，多组 K-W，区组 Friedman。") +
         pts([
             "<b>两独立 Wilcoxon 秩和</b>：\\(H_0\\) 两总体分布相同 → 混合编秩 → 分组求秩和 \\(R_1\\)、\\(R_2\\) → \\(T\\) 取较小例数组秩和 → \\(n_1\\le 10\\) 且 \\(n_2-n_1\\le 10\\) 查 \\(T\\) 界值表（<b>内大外小</b>：\\(T\\) 在界值内 \\(P&gt;0.05\\)，界值外 \\(P&lt;0.05\\)）；否则正态近似 \\(u\\)。",
             "<b>配对符号秩</b>：\\(H_0\\) 差值总体中位数 <b>\\(M_d=0\\)</b> → 求差值（0 剔除）→ \\(|d|\\) 编秩保留正负号 → \\(T^+\\)、\\(T^-\\) 取较小者 \\(T\\) → \\(n\\le 50\\) 查表，\\(n&gt;50\\) 正态近似。",
             "<b>Kruskal-Wallis H</b>：多组混合编秩求各组秩和 → \\(H=\\dfrac{12}{N(N+1)}\\sum\\dfrac{R_i^2}{n_i}-3(N+1)\\)，\\(\\nu=g-1\\)；相同秩多时 \\(H_c=H/C\\)。",
         ]) +
         formula([
             r"\text{两独立：}\ u = \frac{T - n_1(N+1)/2}{\sqrt{n_1 n_2 (N+1)/12}}",
             r"\text{配对：}\ u = \frac{|T - n(n+1)/4|}{\sqrt{n(n+1)(2n+1)/24}}",
             r"\text{K-W：}\ H = \frac{12}{N(N+1)}\sum\frac{R_i^2}{n_i} - 3(N+1),\qquad \nu = g-1",
         ]) +
         teacher("非参数检验要会写过程：建立假设、编秩、求秩和、算统计量、确定 P 值、下结论。") +
         warn("配对符号秩 \\(H_0\\) 是差值总体中位数 \\(M_d=0\\)，不是两组均数相等；等级资料比较等级高低用秩和检验，不用普通 \\(\\chi^2\\)。"),
         "来源：录音 + 知识点全册 第 8 章"),
]))


cat("k7", "线性回归与相关", "老师点名：回归系数 b 的意义；线性回归适用资料与注意事项；回归方程自由度。", "".join([
    card("k7-01", "回归系数 b 的意义 &amp; 线性回归条件", "简答", "hot", "🎧 录音点名",
         memo("b：X 每增 1 单位，Y 平均变 b 个单位（有单位）；条件 LINE；先散点图、不外推、不轻言因果。") +
         formula([
             r"\text{模型：}\ \mu(Y\mid X) = \alpha + \beta X,\qquad \text{样本方程：}\ \hat{Y} = a + bX",
             r"b = \frac{l_{XY}}{l_{XX}} = \frac{\sum (X-\bar{X})(Y-\bar{Y})}{\sum (X-\bar{X})^2},\qquad a = \bar{Y} - b\bar{X}",
             r"\mathrm{SS}_{\text{总}} = \mathrm{SS}_{\text{回归}} + \mathrm{SS}_{\text{残差}},\qquad \nu_{\text{回归}} = 1,\ \nu_{\text{残差}} = n-2",
             r"F = \frac{\mathrm{MS}_{\text{回归}}}{\mathrm{MS}_{\text{残差}}},\qquad t = \frac{b}{S_b}\ (F = t^2),\qquad R^2 = \frac{\mathrm{SS}_{\text{回归}}}{\mathrm{SS}_{\text{总}}}",
         ]) +
         pts([
             "<b>回归系数 b</b>：X 每增加（或减少）一个单位，Y 平均改变 b 个单位；<b>b 有单位</b>。",
             "<b>四个条件（LINE）</b>：线性 Linear、独立 Independent、正态 Normal（给定 X 时 Y 正态）、方差齐 Equal variance。",
             "<b>注意事项</b>：先画散点图判断线性趋势与异常点；两变量要有实际意义；回归关系不一定是因果；方程须作假设检验；<b>不能随意外推</b>（超出 X 取值范围）。",
         ]) +
         teacher("回归系数 b 的意义是什么？线性回归适用哪些资料、用的时候注意什么？回归方程的自由度：直线回归 \\(\\nu_{\\text{回归}}=1\\)、\\(\\nu_{\\text{残差}}=n-2\\)。") +
         warn("回归系数检验 \\(P&lt;0.05\\) 只说明方程有统计学意义，<b>拟合好坏看 \\(R^2\\) 与剩余标准差</b>。"),
         "来源：录音 + 知识点全册 第 10 章"),
    card("k7-02", "直线相关 vs 直线回归（简答必背）", "简答", "hot", "🎧 录音点名",
         memo("\\(r\\) 与 \\(b\\) 同号，\\(t_r = t_b\\)，\\(R^2 = r^2\\)；相关看关系，回归看依存。") +
         table(["比较项", "线性回归", "线性相关"], [
             ["资料要求", "给定 X 时 Y 服从正态", "X、Y 服从双变量正态"],
             ["变量地位", "Y 应变量、X 自变量，有依存方向", "两变量均随机，不分主次"],
             ["用途", "研究依存数量关系，用于预测与控制", "说明线性关系方向与密切程度"],
             ["指标", "回归系数 \\(b\\)（有单位）", "相关系数 \\(r\\)（无单位，\\(-1\\le r\\le 1\\)）"],
         ]) +
         pts([
             "<b>联系（必写）</b>：① \\(r\\) 与 \\(b\\) <b>同号</b>；② 同一样本 <b>\\(t_r = t_b\\)</b>（假设检验等价）；③ 简单回归中 <b>\\(R^2 = r^2\\)</b>，用回归解释相关。",
             "<b>Pearson \\(r\\)</b>：要求双变量正态；\\(|r|&gt;0.8\\) 高度、\\(0.6\\sim 0.8\\) 中高度、\\(0.3\\sim 0.6\\) 中度、\\(\\le 0.3\\) 低度；\\(H_0: \\rho=0\\)，\\(t=\\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}},\\ \\nu=n-2\\)。",
             "<b>Spearman 秩相关 \\(r_s\\)</b>：等级资料、偏态、分布未知（非参数）；相关≠因果，分层资料盲目合并易出假象。",
         ]) +
         teacher("相关回归到了假设检验，就是回归系数 b 的意义、回归方程自由度这些。") +
         warn("常见失分：说「相关说明因果」；把 \\(r^2\\) 与 \\(r\\) 混为一谈；漏掉 \\(t_r=t_b\\)。"),
         "来源：录音 + 知识点全册 第 10 章"),
]))


cat("k8", "多元线性回归", "老师点名：怎么判断方程建立优劣；残差分析用来干什么；回归方程自由度。", "".join([
    card("k8-01", "多元线性回归：方程优劣判断与检验", "简答", "hot", "🎧 录音点名",
         memo("方程优劣看 \\(R^2\\)、复相关 \\(R\\)、校正 \\(R^2\\)、剩余标准差；检验看 \\(F\\) 与偏 \\(F/t\\)。") +
         formula([
             r"Y = \beta_0 + \beta_1 X_1 + \cdots + \beta_m X_m + \varepsilon,\qquad \hat{Y} = b_0 + b_1 X_1 + \cdots + b_m X_m",
             r"H_0:\ \beta_1 = \cdots = \beta_m = 0,\qquad F = \frac{\mathrm{MS}_{\text{回归}}}{\mathrm{MS}_{\text{残差}}},\qquad \nu_{\text{回归}} = m,\ \nu_{\text{残差}} = n-m-1",
             r"R^2 = \frac{\mathrm{SS}_{\text{回归}}}{\mathrm{SS}_{\text{总}}},\qquad R = \sqrt{R^2},\qquad R^2_{\text{adj}}\ (\text{校正})",
             r"\text{偏}\ F = \frac{\mathrm{SS}_{\text{偏}}}{\mathrm{MS}_{\text{误差}}},\qquad t = \frac{b_j}{S_{b_j}},\qquad \nu = n-m-1,\ F = t^2",
         ]) +
         pts([
             "<b>方程优劣</b>：决定系数 \\(R^2\\) 越大、复相关系数 \\(R\\) 越大、剩余标准差越小，方程拟合越好；比较自变量个数不同的模型用<b>校正 \\(R^2_{\\text{adj}}\\)</b>。",
             "<b>标准化偏回归系数 \\(b'\\)</b>：无单位，\\(|b'|\\) 越大该自变量对 \\(Y\\) 影响越大，可比较各自变量影响大小（普通 \\(b_j\\) 有单位不能直接比）。",
             "<b>应用</b>：影响因素分析、估计与预测、统计控制（逆估计）。",
         ]) +
         teacher("多元线性回归怎么判断方程建立的优劣、通过什么来判断？——用 \\(R^2\\)、复相关系数、剩余标准差这些；自由度 \\(\\nu_{\\text{回归}}=m\\)、\\(\\nu_{\\text{残差}}=n-m-1\\)。"),
         warn("\\(R^2\\) 大不代表每个自变量都显著；要逐个看偏 \\(F\\)/\\(t\\) 检验，不能只看方程 \\(F\\) 检验。"),
         "来源：录音 + 知识点全册 第 11 章"),
    card("k8-02", "残差分析 &amp; 多元回归注意事项", "简答", "hot", "🎧 录音点名",
         memo("残差图查线性/方差齐/正态/异常点；\\(\\mathrm{VIF}&gt;10\\) 共线；哑变量 \\(k-1\\) 共进退；\\(n=(5\\sim 10)m\\)。") +
         pts([
             "<b>残差分析作用</b>：残差 \\(e = Y - \\hat{Y}\\) 应服从均数为 0、方差为 \\(\\sigma^2\\) 的正态分布；用残差图（\\(\\hat{Y}\\) 或 \\(X\\) 为横坐标、残差为纵坐标）与残差直方图检查模型条件：线性、方差齐、正态、异常点。",
             "<b>多重共线性</b>：自变量间强线性相关（身高、体重、BMI）；后果：标准误大、方程不稳定、系数符号与专业不符；<b>\\(\\mathrm{VIF} = \\dfrac{1}{1-R_j^2}\\)，\\(\\mathrm{VIF}&gt;10\\) 提示严重</b>；处理：剔除变量、逐步回归、主成分回归。",
             "<b>哑变量</b>：\\(k\\) 个类别设 <b>\\(k-1\\) 个 0-1 变量</b>；不能逐个做逐步回归，必须<b>共进退</b>。",
             "<b>样本量</b>：经验 <b>\\(n=(5\\sim 10)m\\)</b>；自变量筛选：全局择优（\\(C_p\\approx p+1\\)）、前进法、后退法、逐步回归（\\(\\alpha_{\\text{入}}\\le\\alpha_{\\text{出}}\\)）；交互作用加乘积项 \\(X_1\\times X_2\\)。",
         ]) +
         teacher("残差分析是用来干啥的？——检查资料是否符合模型条件（正态、方差齐、线性、异常点）。"),
         warn("剔除某个自变量后要重新拟合方程，而不是简单把 bjXj 从原方程删去。"),
         "来源：录音 + 知识点全册 第 11 章"),
]))


cat("k9", "Logistic 回归 &amp; OR / RR", "老师点名：Logistic 回归适用资料与注意事项；OR 值、RR 值计算方法。", "".join([
    card("k9-01", "Logistic 回归：适用资料、OR 与注意点", "简答", "hot", "🎧 录音点名",
         memo("分类结局用 Logistic；b 取指数得 OR：大于 1 危险，小于 1 保护，等于 1 无关。") +
         formula([
             r"P = \frac{1}{1 + e^{-Z}},\qquad Z = \beta_0 + \beta_1 X_1 + \cdots + \beta_m X_m",
             r"\operatorname{logit}(P) = \ln\frac{P}{1-P} = Z",
             r"\text{odds} = \frac{P}{1-P},\qquad \mathrm{OR} = e^{\beta},\qquad \mathrm{OR}\ 95\%\mathrm{CI} = \exp(b \pm 1.96 S_b)",
             r"\beta = 0 \Rightarrow \mathrm{OR} = 1\ \text{无关},\qquad \beta &gt; 0 \Rightarrow \mathrm{OR} &gt; 1\ \text{危险因素},\qquad \beta &lt; 0 \Rightarrow \mathrm{OR} &lt; 1\ \text{保护因素}",
         ]) +
         pts([
             "<b>适用</b>：应变量为<b>分类资料</b>（二分类：患病/未患病；有序/无序多分类），不满足线性回归「Y 连续正态」条件。",
             "<b>估计与检验</b>：极大似然估计（Newton 迭代）；<b>Wald 检验</b> \\(\\chi^2=(b/S_b)^2\\)（单个变量）；<b>似然比检验</b> \\(G\\)（单个/多个同时）。",
             "<b>三种扩展</b>：条件 Logistic（配对/分层资料：各层截距不同、\\(\\beta\\) 相同）；有序 Logistic（\\(g-1\\) 个方程，常数项不同、系数相同）；无序多分类（\\(g-1\\) 个模型，常数项和系数都不同）。",
             "<b>注意事项</b>：样本量要够（各组 30~50 例；配对组数 \\(\\ge\\) 自变量数 \\(\\times 20\\)）；自变量编码（二分类 0-1、多分类哑变量）；交互作用；报告 \\(b\\)、\\(S_b\\)、Wald \\(\\chi^2\\)、\\(P\\)、\\(\\mathrm{OR}\\) 及 95%CI。",
         ]) +
         teacher("Logistic 回归适合什么资料？——应变量是分类资料；用的时候注意什么、结果怎么报告。"),
         warn("\\(\\mathrm{OR}\\) 的 95%CI 下限 \\(&gt;1\\) ↔ 系数检验 \\(P&lt;0.05\\)（危险因素）；报告时 \\(\\mathrm{OR}\\) 和 95%CI 一起写。"),
         "来源：录音 + 知识点全册 第 12 章"),
    card("k9-02", "OR 值与 RR 值的计算", "计算", "hot", "🎧 录音点名",
         memo("病例对照算 \\(\\mathrm{OR} = \\dfrac{ad}{bc}\\)；队列算 \\(\\mathrm{RR} = \\dfrac{I_e}{I_0}\\)；\\(\\mathrm{RR}&gt;1\\) 危险、\\(&lt;1\\) 保护。") +
         formula([
             r"\text{病例对照：}\ \mathrm{OR} = \frac{ad}{bc}\qquad \text{（a 病例暴露、b 病例非暴露、c 对照暴露、d 对照非暴露）}",
             r"\mathrm{OR}\ 95\%\mathrm{CI} = \exp\!\left(\ln \mathrm{OR} \pm 1.96\sqrt{\frac{1}{a}+\frac{1}{b}+\frac{1}{c}+\frac{1}{d}}\right)",
             r"\text{队列：}\ \mathrm{RR} = \frac{I_e}{I_0} = \frac{a/(a+c)}{b/(b+d)}",
             r"\mathrm{AR} = I_e - I_0,\qquad \mathrm{AR}\% = \frac{I_e - I_0}{I_e}\times 100\%",
         ]) +
         table(["设计", "时间方向", "核心指标", "一句话"], [
             ["<b>横断面</b>", "现在单点", "患病率、OR", "现在同查、提假设；不能定因果"],
             ["<b>病例对照</b>", "回顾（由果及因）", "<b>OR</b>", "选病例/对照比暴露；适合罕见病；怕回忆偏倚"],
             ["<b>队列</b>", "前瞻（由因寻果）", "<b>RR、AR</b>", "按暴露分组随访；证据更强；怕失访偏倚"],
         ]) +
         teacher("OR 值、RR 值的计算方法要会；观察性研究设计（横断面、病例对照、队列）要能区分。") +
         warn("\\(\\mathrm{OR}=1\\) 无关、\\(\\mathrm{OR}&gt;1\\) 危险、\\(\\mathrm{OR}&lt;1\\) 保护；\\(\\mathrm{RR}\\) 同理解释；横断面研究不能确定暴露与疾病的先后。"),
         "来源：录音 + 知识点全册 第 12、17 章"),
]))


cat("k10", "量表信度与效度", "老师点名：信度、效度各包括什么、用途、什么时候用。", "".join([
    card("k10-01", "信度三件套：重测 / 分半 / Cronbach \\(\\alpha\\)", "简答", "hot", "🎧 录音点名",
         memo("信度三件套：重测、分半、\\(\\alpha\\)；重测 \\(\\ge 0.70\\)，分半 \\(R=\\dfrac{2r}{1+r}\\)，\\(\\alpha\\) 看内部一致性。") +
         table(["信度指标", "评价内容 / 公式"], [
             ["<b>重测信度</b>", "同一量表前后两次测量同一批被访者得分的相关系数，一般要求 <b>\\(\\ge 0.70\\)</b>"],
             ["<b>分半信度</b>", "条目分成两半求相关 \\(r\\)，再用 Spearman-Brown 校正：<b>\\(R = \\dfrac{2r}{1+r}\\)</b>"],
             ["<b>Cronbach's \\(\\alpha\\)</b>", "内部一致性：<b>\\(\\alpha = \\dfrac{k}{k-1}\\left(1-\\dfrac{\\sum S_i^2}{S_T^2}\\right)\\)</b>（\\(k\\) 条目数，\\(S_i^2\\) 条目方差，\\(S_T^2\\) 总分方差）"],
         ]) +
         pts([
             "<b>信度</b>评价量表的精确性、稳定性、一致性（随机误差造成的变异）。",
             "<b>条目筛选 5 法</b>：离散趋势法（SD/CV 太小则区分差）、相关系数法、探索性因子分析（载荷大保留）、区分度分析（\\(t\\) 检验/高低 27% 分组）、Cronbach's \\(\\alpha\\) 法（去掉后 \\(\\alpha\\) 上升则删除）。",
         ]) +
         teacher("量表里面起码要把信度和效度都包括啥搞清楚：信度都有哪些、效度都有哪些，每种用途是什么。"),
         "来源：录音 + 知识点全册 第 15 章"),
    card("k10-02", "效度三件套 &amp; 反应度", "简答", "hot", "🎧 录音点名",
         memo("效度三件套：内容（专家评议）、标准关联（金标准）、结构（CFA）。") +
         table(["效度指标", "评价内容 / 什么时候用"], [
             ["<b>内容效度</b>", "条目是否测到想测内容；一般用<b>专家评议打分</b>（编制初期、看条目覆盖面）"],
             ["<b>标准关联效度</b>（效标效度）", "以公认有效量表为标准，检验新量表与标准量表结果的相关性（有金标准时用）"],
             ["<b>结构效度</b>（构想效度）", "量表结构是否与理论设想相符，主要用<b>验证性因子分析（CFA）</b>评价（检验维度结构时用）"],
         ]) +
         pts([
             "<b>信度与效度的关系</b>：信度是效度的前提；信度高不一定效度高，效度高信度一定高。",
             "<b>反应度</b>：量表能测出不同对象、不同时间目标特征变化的能力，用<b>效应尺度（effect size）</b>评价。",
             "<b>量表结构</b>：领域—维度（方面）—条目；编制 9 步：明确目标→探索维度→建条目池→设计条目→定性评价→预调查→条目筛选→量表评价→建立常模。",
         ]) +
         teacher("结构效度、内容效度什么时候用？——检验理论维度结构用结构效度（CFA）；看条目覆盖面用内容效度（专家评议）。"),
         warn("信度≠效度：信度管「稳不稳、准不准」，效度管「测的是不是想测的东西」。"),
         "来源：录音 + 知识点全册 第 15 章"),
]))


cat("k11", "研究设计与临床试验", "老师点名：临床试验 I/II 期目的；观察性研究设计；OR/RR 计算。", "".join([
    card("k11-01", "临床试验设计：I / II / III / IV 期", "简答", "hot", "🎧 录音点名",
         memo("I 期看耐受药代，II 期初评疗效探剂量，III 期确证，IV 期上市后监测。") +
         table(["分期", "主要目的 / 做什么"], [
             ["<b>I 期</b>", "初步临床药理学与人体安全性评价：<b>耐受性、药代动力学</b>，确定安全剂量范围（少量健康志愿者或患者）"],
             ["<b>II 期</b>", "<b>初步评价疗效和安全性</b>，探索最佳剂量与给药方案（小样本患者）"],
             ["<b>III 期</b>", "确证性试验：扩大样本验证疗效与安全性（上市前）"],
             ["<b>IV 期</b>", "上市后监测：罕见不良反应、长期疗效"],
         ]) +
         pts([
             "<b>实验设计三要素</b>：实验对象、处理因素、实验效应；<b>三原则</b>：随机化、对照、重复。",
             "<b>观察性研究三原则</b>：重复、对照、均衡可比；实现均衡可比：配对设计、分层分析。",
         ]) +
         teacher("临床试验设计就是一些概念性问题：I 期临床试验、II 期临床试验都要干啥、目的是啥，这些最基本的概念要知道。"),
         warn("I 期重点在安全/耐受/药代（不是疗效）；II 期才初步评价疗效并探索剂量。"),
         "来源：录音 + 知识点全册 第 1、17 章"),
    card("k11-02", "观察性研究三型对比 &amp; 偏倚", "简答", "hot", "🎧 录音点名",
         memo("横断面现在同查提假设；病例对照由果及因算 OR 怕回忆；队列由因寻果算 RR 怕失访。") +
         pts([
             "<b>横断面</b>：特定时间同时收集暴露与结局，描述分布、提出假设；不能确定暴露与疾病先后，一般不用于病因推断。",
             "<b>病例对照</b>：选病例组与对照组，回顾暴露史，比较暴露率，算 <b>\\(\\mathrm{OR}\\)</b>；适合罕见病；主要偏倚：选择偏倚、信息偏倚（回忆偏倚）、混杂偏倚。",
             "<b>队列</b>：按是否暴露分组，随访比较发病率/死亡率，算 <b>\\(\\mathrm{RR}\\)、\\(\\mathrm{AR}\\)、\\(\\mathrm{AR}\\%\\)</b>；由因寻果，证据更强；主要偏倚：<b>失访偏倚</b>（失访率 \\(&gt;5\\%\\) 需分析）。",
             "<b>抽样误差排序</b>：分层 ≤ 系统 ≤ 单纯随机 ≤ 整群；样本量：\\(n=\\left(\\dfrac{u_{\\alpha/2}\\,\\sigma}{\\delta}\\right)^2\\)，\\(n=\\dfrac{u_{\\alpha/2}^2\\,\\pi(1-\\pi)}{\\delta^2}\\)（\\(\\pi\\) 未知取 0.5）。",
         ]) +
         teacher("观察性研究设计就是横断面、病例对照、队列这些，老师也提到队列研究；OR、RR 要会算。"),
         warn("偏倚控制：设计阶段（限制、匹配）或分析阶段（分层分析、多因素回归）；混杂因素既与暴露有关又与结局有关。"),
         "来源：录音 + 知识点全册 第 17 章"),
]))


cat("k12", "不考清单 · 简答 · 公式 · 易错", "考前最后 10 分钟：不考什么、历年简答 8 题、公式速查、易错 15 条、3 天冲刺。", "".join([
    card("k12-01", "老师明确「不考 / 不用管」", "情报", "hot", "🎧 录音点名",
         memo("不考 t 分布表、不考生存分析、没有多选；作业参考不大，不钻偏题。") +
         pts([
             "<b>不考</b>：t 分布表（查表题）、<b>生存分析</b>（第 13 章整章可略看）。",
             "<b>题型</b>：没有多选题（单选为主）；选择题大部分不难，个别需要比较思考。",
             "<b>作业</b>：平时作业参考价值不大，按老师口述重点复习即可。",
             "<b>范围</b>：不考太偏、太绕的题；重点在「最基本、将来要用」的内容。",
         ]) +
         teacher("反正说的太具体的话也不符合要求；你们把我说的这些内容好好看一下，就算啥了。"),
         "来源：录音"),
    card("k12-02", "历年简答 8 题（答题框架）", "简答", "hot", "✍ 高频",
         memo("假设检验两类错、总体样本正态、统计表、抽样误差、配对卡方、方差分析、相关回归、参考值 vs 置信区间。") +
         pts([
             "<b>① 假设检验基本思想 + 两类错误</b>：小概率反证法；Ⅰ 类 \\(\\alpha\\) 弃真假阳、Ⅱ 类 \\(\\beta\\) 取伪假阴；\\(\\alpha\\downarrow\\ \\beta\\uparrow\\)；增大 \\(n\\) 同时降。",
             "<b>② 总体与样本；正态 vs 标准正态</b>：总体同质全体、样本随机有代表性；\\(N(\\mu,\\sigma^2)\\) 与 \\(N(0,1)\\)，\\(u=(X-\\mu)/\\sigma\\) 变换。",
             "<b>③ 统计表结构与制表要求</b>：标题—标目—线条—数字—备注；三线表；重点突出、主谓分明、层次清楚、数字规范。",
             "<b>④ 抽样误差：定义、因素、控制</b>：随机抽样造成的统计量与参数之差；个体变异、样本量、抽样方法；随机化、足够 n、合理设计。",
             "<b>⑤ 配对四格表 \\(\\chi^2\\)</b>：\\(a/b/c/d\\)；\\(H_0: B=C\\)；\\(\\chi^2=\\dfrac{(b-c)^2}{b+c}\\)，\\(b+c&lt;40\\) 校正 \\(\\chi^2=\\dfrac{(|b-c|-1)^2}{b+c}\\)，\\(\\nu=1\\)；只用 \\(b\\)、\\(c\\)。",
             "<b>⑥ 方差分析思想；完全随机 vs 随机区组</b>：总=组间+组内，\\(F=\\mathrm{MS}_{\\text{组间}}/\\mathrm{MS}_{\\text{组内}}\\)；完全随机「组间+组内」，随机区组「处理+区组+误差」。",
             "<b>⑦ 直线相关与回归区别联系</b>：变量地位、指标（\\(r\\) 无单位/\\(b\\) 有单位）、用途；联系：同号、\\(t_r=t_b\\)、\\(R^2=r^2\\)。",
             "<b>⑧ 参考值范围 vs 置信区间</b>：个体值分布 vs 参数 \\(\\mu\\) 范围；\\(\\bar{X}\\pm 1.96S\\) vs \\(\\bar{X}\\pm t\\cdot S/\\sqrt{n}\\)（差 \\(\\sqrt{n}\\)）；用途不同。",
         ]),
         "来源：知识点全册 第 18 章（历年考点）"),
    card("k12-03", "必背公式速查表（考前 10 分钟过一遍）", "计算", "mid", "★ 速查",
         memo("公式不必死背推导，但要会代数字、会看条件。") +
         table(["模块", "公式 / 要点"], [
             ["<b>描述统计</b>", "\\(\\bar{X}=\\dfrac{\\sum X}{n}\\)；\\(G=\\lg^{-1}\\!\\left[\\dfrac{\\sum \\lg X}{n}\\right]\\)；\\(S^2=\\dfrac{\\sum (X-\\bar{X})^2}{n-1}\\)；<b>\\(\\mathrm{CV}=\\dfrac{S}{\\bar{X}}\\times 100\\%\\)</b>；\\(QR=P_{75}-P_{25}\\)；\\(u=\\dfrac{X-\\mu}{\\sigma}\\)；参考值范围 \\(\\bar{X}\\pm 1.96S\\)"],
             ["<b>标准误 &amp; CI</b>", "\\(S_{\\bar{X}}=\\dfrac{S}{\\sqrt{n}}\\)；\\(S_p=\\sqrt{\\dfrac{p(1-p)}{n}}\\)；\\(\\mu\\) 的 95%CI：\\(\\bar{X}\\pm t_{\\alpha/2,\\nu}\\cdot\\dfrac{S}{\\sqrt{n}}\\)；率 95%CI：\\(p\\pm 1.96S_p\\)"],
             ["<b>t 检验</b>", "单样本 \\(t=\\dfrac{\\bar{X}-\\mu_0}{S/\\sqrt{n}},\\ \\nu=n-1\\)；配对 \\(t=\\dfrac{\\bar{d}}{S_d/\\sqrt{n}},\\ \\nu=n-1\\)；成组 \\(t=\\dfrac{\\bar{X}_1-\\bar{X}_2}{S_{\\bar{X}_1-\\bar{X}_2}},\\ \\nu=n_1+n_2-2\\)"],
             ["<b>方差分析</b>", "\\(\\mathrm{SS}_{\\text{总}}=\\mathrm{SS}_{\\text{组间}}+\\mathrm{SS}_{\\text{组内}}\\)；\\(\\nu_{\\text{总}}=N-1\\)、\\(\\nu_{\\text{组间}}=g-1\\)、\\(\\nu_{\\text{组内}}=N-g\\)；\\(\\mathrm{MS}=\\mathrm{SS}/\\nu\\)；<b>\\(F=\\mathrm{MS}_{\\text{组间}}/\\mathrm{MS}_{\\text{组内}}\\)</b>；随机区组 \\(\\nu_{\\text{误差}}=(n-1)(g-1)\\)"],
             ["<b>\\(\\chi^2\\) 检验</b>", "\\(T=\\dfrac{\\text{行合计}\\times\\text{列合计}}{n}\\)；\\(\\chi^2=\\sum\\dfrac{(A-T)^2}{T}=\\dfrac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}\\)；\\(\\nu=(R-1)(C-1)\\)；配对 \\(\\chi^2=\\dfrac{(b-c)^2}{b+c}\\)"],
             ["<b>秩和检验</b>", "两独立 \\(u=\\dfrac{T-n_1(N+1)/2}{\\sqrt{n_1 n_2(N+1)/12}}\\)；配对 \\(u=\\dfrac{|T-n(n+1)/4|}{\\sqrt{n(n+1)(2n+1)/24}}\\)；K-W \\(H=\\dfrac{12}{N(N+1)}\\sum\\dfrac{R_i^2}{n_i}-3(N+1)\\)"],
             ["<b>回归与相关</b>", "\\(b=l_{XY}/l_{XX}\\)；\\(a=\\bar{Y}-b\\bar{X}\\)；\\(\\hat{Y}=a+bX\\)；\\(\\nu_{\\text{回归}}=1\\)、\\(\\nu_{\\text{残差}}=n-2\\)；\\(F=\\mathrm{MS}_{\\text{回归}}/\\mathrm{MS}_{\\text{残差}}\\)；\\(t=b/S_b\\)；\\(R^2=\\mathrm{SS}_{\\text{回归}}/\\mathrm{SS}_{\\text{总}}\\)；\\(r=\\dfrac{l_{XY}}{\\sqrt{l_{XX}l_{YY}}}\\)；\\(t_r=\\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}\\)"],
             ["<b>多元回归</b>", "\\(F=\\mathrm{MS}_{\\text{回归}}/\\mathrm{MS}_{\\text{残差}}\\)（\\(\\nu_1=m\\)、\\(\\nu_2=n-m-1\\)）；\\(R=\\sqrt{R^2}\\)；偏 \\(F=\\mathrm{SS}_{\\text{偏}}/\\mathrm{MS}_{\\text{误差}}\\)；\\(\\mathrm{VIF}=\\dfrac{1}{1-R_j^2}&gt;10\\) 共线；\\(n=(5\\sim 10)m\\)"],
             ["<b>Logistic / OR / RR</b>", "\\(\\operatorname{logit}(P)=\\ln\\dfrac{P}{1-P}\\)；<b>\\(\\mathrm{OR}=e^{\\beta}\\)</b>；OR 95%CI \\(=\\exp(b\\pm 1.96S_b)\\)；病例对照 \\(\\mathrm{OR}=\\dfrac{ad}{bc}\\)；队列 \\(\\mathrm{RR}=\\dfrac{I_e}{I_0}\\)、\\(\\mathrm{AR}=I_e-I_0\\)、\\(\\mathrm{AR}\\%=\\dfrac{I_e-I_0}{I_e}\\times 100\\%\\)"],
             ["<b>标准化 &amp; 样本量</b>", "直接法 \\(p'=\\dfrac{\\sum N_k p_k}{N}\\)；间接法 \\(\\mathrm{SMR}=\\dfrac{\\text{实际数}}{\\text{预期数}}\\)；\\(n=\\left(\\dfrac{u_{\\alpha/2}\\,\\sigma}{\\delta}\\right)^2\\)；\\(n=\\dfrac{u_{\\alpha/2}^2\\,\\pi(1-\\pi)}{\\delta^2}\\)"],
             ["<b>信度效度</b>", "分半信度 \\(R=\\dfrac{2r}{1+r}\\)；Cronbach \\(\\alpha=\\dfrac{k}{k-1}\\left(1-\\dfrac{\\sum S_i^2}{S_T^2}\\right)\\)；效度：内容、标准关联、结构（CFA）"],
         ]),
         "来源：知识点全册 + 12·31 录音"),
    card("k12-04", "高频易错 15 条（选择题陷阱）", "单选", "mid", "★ 避坑",
         memo("这些是选择题最爱设的陷阱，也是简答失分点。") +
         pts([
             "标准差越大，均数<b>代表性越差</b>；越小代表性越好。",
             "单位不同/均数悬殊不能直接比标准差，要算 <b>CV</b>。",
             "资料类型转换<b>单向</b>：计量→等级/计数可以，反过来不行。",
             "\\(\\mu\\) 是<b>常数</b>；说「置信区间以 95% 概率包含 \\(\\mu\\)」，不能说「\\(\\mu\\) 落在区间内概率 95%」。",
             "标准差描述个体变异，标准误描述统计量变异；\\(S_{\\bar{X}}=S/\\sqrt{n}\\) 随 \\(n\\) 增大而减小。",
             "\\(P\\) 值不是 \\(H_0\\) 为真的概率；不拒绝 \\(H_0\\) ≠ 证明 \\(H_0\\) 成立。",
             "\\(\\alpha\\) 是事先设定的；\\(P\\) 是算/查出来的。",
             "配对 t 检验 \\(H_0\\) 是 <b>\\(\\mu_d=0\\)</b>；配对 \\(\\chi^2\\) 只用 \\(b\\)、\\(c\\)，\\(H_0\\) 是 \\(B=C\\)。",
             "方差分析拒绝 \\(H_0\\) 只说「各总体均数不全相等」，两两比较用 SNK/Dunnett/LSD。",
             "方差齐性 \\(F\\) 检验是<b>双侧</b>；方差不齐用 \\(t'\\) 或变量变换/非参数。",
             "有序 \\(R\\times C\\) 表（组别×疗效）比较等级高低用<b>秩和检验</b>，不是普通 \\(\\chi^2\\)。",
             "\\(b\\) 有单位；<b>标准化偏回归系数 \\(b'\\)</b> 无单位才能比较各自变量影响大小。",
             "回归系数检验显著 ≠ 拟合好，拟合看 \\(R^2\\) 与剩余标准差；回归≠因果、不能外推。",
             "参考值范围（个体值）≠ 置信区间（参数 \\(\\mu\\)），公式差 \\(\\sqrt{n}\\)；范围内≠一定正常。",
             "构成比≠率；合并率按合计人数算；内部构成不同先标准化再比较。",
         ]),
         "来源：知识点全册 + 12·31 录音"),
    card("k12-05", "考前 3 天冲刺安排", "计划", "mid", "★ 安排",
         memo("D-3 框架 → D-2 大题 → D-1 简答+公式+易错；卡壳做记号，考前只看记号。") +
         table(["时间", "任务"], [
             ["<b>D-3</b>", "通读本页 + 第 1、2、4、5 章卡片；合上书默写：资料类型三分法、标准差 vs 标准误、两类错误 2×2 表"],
             ["<b>D-2</b>", "主攻大题：方差分析表（完全随机 + 随机区组各默 1 遍）、\\(\\chi^2\\) 四格表与配对、非参数秩和、回归/多元回归评价指标"],
             ["<b>D-1</b>", "背简答 8 题框架 + 公式速查表 + 易错 15 条；做 1 套自测（遮住答案口头复述）"],
             ["<b>考前 1 小时</b>", "只看本页「必背公式速查」与「高频易错 15 条」，以及自己做过记号的自测题"],
         ]),
         "来源：12·31 录音 + 复习建议"),
]))


def main():
    dati = io.open(DATI, encoding="utf-8").read()
    # head
    head_end = dati.find("</head>")
    head = dati[:head_end]
    head = re.sub(r"<title>.*?</title>", "<title>卫生统计学 · 考前划重点背诵版 | MediLearn</title>", head, count=1, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="卫生统计学考前划重点背诵版：依据 2026-12-31 老师划重点录音与知识点全册整理，10 大模块 28 张速背卡，含口诀、得分点、易错与自测。">',
                  head, count=1)
    # KaTeX（本地 vendor，离线可用）：样式 + 渲染脚本
    KATEX_HEAD = '<link rel="stylesheet" href="vendor/katex/katex.min.css">\n'
    KATEX_TAIL = '''<script src="vendor/katex/katex.min.js"></script>
<script src="vendor/katex/auto-render.min.js"></script>
<script>
(function(){
  function run(){
    if(!window.renderMathInElement) return;
    var el = document.querySelector('main') || document.body;
    renderMathInElement(el, {
      delimiters: [
        {left: '\\\\[', right: '\\\\]', display: true},
        {left: '\\\\(', right: '\\\\)', display: false}
      ],
      throwOnError: false,
      strict: 'ignore'
    });
  }
  if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', run); } else { run(); }
})();
</script>
'''
    head = head + EXTRA_CSS + KATEX_HEAD + "</head>"

    # body prefix (pdf cover etc.) and topbar
    body_start = dati.find("<body>")
    pbar_start = dati.find('<div class="pbar"')
    prefix = dati[body_start:pbar_start].replace("考前大题速背 · 2026 秋", "考前划重点背诵版 · 2026 秋")
    topbar_start = dati.find('<div class="topbar">')
    hero_start = dati.find('<header class="hero">')
    topbar = dati[topbar_start:hero_start].replace("<span>考前大题速背</span>", "<span>考前划重点背诵</span>")

    # tail scripts
    to_top = dati.find('<button class="to-top"')
    tail = dati[to_top:]
    tail = tail.replace("</body>", KATEX_TAIL + "</body>", 1)

    # sidebar nav
    nav = []
    for i, (cid, title, desc, cards, _en, _exam) in enumerate(CATS, 1):
        n = cards.count('<article class="qcard"')
        nav.append('<a class="nav-cat" href="#cat-%s" data-cat="%s" title="%s"><i class="nc-ico" aria-hidden="true">%d</i><span>%s</span><em>%d</em></a>'
                   % (cid, cid, re.sub(r"&amp;", "&", title), i, title, n))

    total_cards = sum(c[3].count('<article class="qcard"') for c in CATS)
    sidebar = ('<aside class="sidebar"><div class="side-inner">'
               '<div class="side-head"><p class="side-title">划重点目录</p>'
               '<button class="side-collapse" id="sideCollapse" type="button" title="收起目录" aria-label="收起目录">«</button></div>'
               '<input class="side-search" id="sideQ" type="search" placeholder="搜索考点 / 口诀…" aria-label="搜索考点">'
               '<p id="searchHint" style="margin:-4px 0 8px;font:12px var(--font-kai);color:var(--sub)"></p>'
               + "".join(nav) +
               '<a class="nav-hot" href="#must"><span aria-hidden="true">★</span>本次必背 · 16 条</a>'
               '<a class="nav-hot gold" href="#hot"><span aria-hidden="true">🔥</span>最常考 · 12 条</a>'
               '<div class="nav-legend">'
               '<div><i style="background:#C0554A"></i>🎧 录音点名</div>'
               '<div><i style="background:#D9A75E"></i>★ 重点</div>'
               '<div><i style="background:#8FA96B"></i>口诀 / 易错</div>'
               '</div>'
               '<p style="margin:14px 6px 0;font:12px/1.7 var(--font-kai);color:var(--sub)">共 %d 张速背卡；带 🎧 的是 12·31 录音里老师亲口点名的考点。</p>'
               '</div></aside>' % total_cards)

    # hero
    hero = '''<header class="hero"><div class="hero-inner">
  <p class="eyebrow">HEALTH STATISTICS · 2026 秋 · 录音划重点</p>
  <h1>考前划重点背诵版</h1>
  <p class="lede">依据 <b>2026-12-31 老师考前划重点录音（18 分 35 秒）</b>＋《卫生统计学·知识点全册（重点标注版）》整理。按「<b>口诀 → 关键词 → 遮住自测</b>」三步背；<b>🎧</b> 是老师亲口点名，<b>★</b> 越多越重要。</p>
  <div class="hero-meta">
    <span><b>12</b> 大模块</span><span><b>%d</b> 张速背卡</span><span>录音点名 <b>20+</b> 处</span><span>不考 <b>3</b> 项</span><span>题型：单选 + 简答 + 综合分析 2 道</span>
  </div>
  <div class="hero-ctas">
    <a class="hero-cta" href="mn/health-stats.html">📖 考前速记<em>知识点版</em></a>
    <a class="hero-cta ghost" href="health-stats-dati.html">📝 考前大题速背<em>12 条</em></a>
    <a class="hero-cta ghost" href="drill.html?s=health-stats">✎ 刷题<em>107 题</em></a>
    <a class="hero-cta ghost" href="mind.html?s=health-stats">🧠 思维导图</a>
    <button class="hero-cta ghost" type="button" onclick="window.print()" title="按 A4 排版导出">⇩ 导出 / 打印</button>
  </div>
</div></header>''' % total_cards

    # 本次考试情报 + 历年真题 + 本次必背 + 最常考（对齐 organ3-dati 速背页版式）
    must_items = [
        ("mn", "简答", "K1-02", "k1-02", "资料类型判断（做题第一步）"),
        ("ln", "计算", "K2-02", "k2-02", "变异系数 CV：单位不同 / 均数悬殊怎么比"),
        ("mn", "简答", "K3-01", "k3-01", "统计表的结构与制表原则"),
        ("mn", "简答", "K4-02", "k4-02", "一类错误 & 二类错误（必考关系）"),
        ("mn", "简答", "K4-03", "k4-03", "配对 t 检验 \\(H_0\\) & t 检验三型"),
        ("ln", "计算", "K5-02", "k5-02", "方差分析表（必会填）与两两比较"),
        ("mn", "简答", "K6-01", "k6-01", "非参数检验适用资料类型"),
        ("mn", "简答", "K7-01", "k7-01", "回归系数 b 的意义 & 线性回归条件"),
        ("mn", "简答", "K8-01", "k8-01", "多元线性回归：方程优劣判断与检验"),
        ("mn", "简答", "K8-02", "k8-02", "残差分析 & 多元回归注意事项"),
        ("mn", "简答", "K9-01", "k9-01", "Logistic 回归：适用资料、OR 与注意点"),
        ("ln", "计算", "K9-02", "k9-02", "OR 值与 RR 值的计算"),
        ("mn", "简答", "K10-01", "k10-01", "信度三件套：重测 / 分半 / Cronbach \\(\\alpha\\)"),
        ("mn", "简答", "K10-02", "k10-02", "效度三件套 & 反应度"),
        ("mn", "简答", "K11-01", "k11-01", "临床试验设计：I / II / III / IV 期"),
        ("mn", "简答", "K11-02", "k11-02", "观察性研究三型对比 & 偏倚"),
    ]
    must_html = "".join(
        '<a class="must-link %s" href="#%s"><em>%s</em><b>%s</b><span>%s</span></a>' % (k, cid, typ, qid, title)
        for k, typ, qid, cid, title in must_items)

    hot_items = [
        ("k4-02", "简答", "假设检验思想 + 两类错误", "4 次"),
        ("k3-01", "简答", "统计表结构与制表要求", "3 次"),
        ("k5-01", "简答", "方差分析思想 + 设计比较", "3 次"),
        ("k7-02", "简答", "直线相关与直线回归", "3 次"),
        ("k12-02", "简答", "配对四格表 \\(\\chi^2\\)", "3 次"),
        ("k12-02", "简答", "抽样误差：定义、因素、控制", "3 次"),
        ("k12-02", "简答", "参考值范围 vs 置信区间", "2 次"),
        ("k5-02", "计算", "方差分析表（大题必会填）", "🎧 点名"),
        ("k7-01", "简答", "回归系数 b 的意义", "🎧 点名"),
        ("k8-01", "简答", "多元回归方程优劣判断", "🎧 点名"),
        ("k9-01", "简答", "Logistic 回归 &amp; OR", "🎧 点名"),
        ("k9-02", "计算", "OR 值与 RR 值计算", "🎧 点名"),
    ]
    hot_html = "".join(
        '<a class="hot-link" href="#%s"><b>%s</b><span>%s</span><em>%s</em></a>' % (cid, typ, title, cnt)
        for cid, typ, title, cnt in hot_items)

    brief = '''<section class="exam-brief" id="exam">
    <div class="eb-head"><span class="eb-icon" aria-hidden="true">📋</span><h2>本次考试情报</h2>
      <span class="eb-src">来源：2026-12-31 老师划重点录音（18 分 35 秒）</span></div>
    <div class="eb-grid">
      <div class="eb-cell"><b>题型与分值</b><p>选择 <strong>（单选，无多选）</strong> · 简答约 <strong>3</strong> 道 · 综合分析 <strong>2</strong> 道；最后一道是<strong>计算题</strong>。</p></div>
      <div class="eb-cell"><b>简答约 3 道</b><p>从老师点名重点里出：假设检验与两类错误、方差分析、回归与相关、信度效度等；<strong>按「定义—要点—结论」分点作答</strong>。</p></div>
      <div class="eb-cell"><b>综合分析 2 道</b><p>末题是计算；<strong>方差分析表（SS / df / MS / F）必会填</strong>，\\(\\chi^2\\) 四格表、回归 / 多元回归、Logistic、OR / RR 都是大题常客。</p></div>
      <div class="eb-cell"><b>计算题怎么考</b><p>计算量不大、计算很简单，但<strong>要知道怎么算</strong>（公式 + 步骤），不能只记结论。</p></div>
      <div class="eb-cell"><b>选择题怎么考</b><p>大部分不难，个别需要比较、思考一下；资料类型、标准差 vs 变异系数、两类错误、统计图选择是常见陷阱。</p></div>
      <div class="eb-cell"><b>不考</b><p><strong>t 分布表</strong>（查表题）· <strong>生存分析</strong>（第 13 章整章可略看）· 多选题；平时作业参考价值不大；不考太偏太绕的题。</p></div>
      <div class="eb-cell"><b>大题怎么出</b><p>不考太偏内容、不拐弯；<strong>按老师口述重点复习即可</strong>，不要钻牛角尖。</p></div>
      <div class="eb-cell"><b>复习优先级</b><p>先背本页「本次必背 16 条」＋「历年简答 8 题」；再按侧栏 12 个模块过口诀与易错，考前只看做过记号的。</p></div>
    </div>
  </section>

  <details class="realbox" id="real" open>
    <summary><span class="rb-ico" aria-hidden="true">🗂️</span>历年真题（卫生统计学相关）<em>点击展开 17 / 18 / 19 / 21 级 + 2022 / 2024 清单</em></summary>
    <div class="rb-body">
      <p class="rb-lead">来自「附录：历年考点与简答」。反复出现的是：<strong>假设检验思想与两类错误（4 次：19 / 18 / 2022）</strong>、<strong>统计表结构与制表要求（3 次）</strong>、<strong>方差分析思想与设计比较（3 次）</strong>、<strong>直线相关与回归（3 次）</strong>、<strong>配对四格表 \\(\\chi^2\\)（3 次）</strong>、<strong>抽样误差（3 次）</strong>。</p>
      <div class="rb-grid">
        <div class="rb-cell"><b>17 级</b><p>直线相关与直线回归 · 医学参考值范围与置信区间（17 级 / 21 八年制）</p></div>
        <div class="rb-cell"><b>18 级</b><p>假设检验思想与两类错误 · 抽样误差 · 配对四格表 \\(\\chi^2\\) · 方差分析思想与设计比较</p></div>
        <div class="rb-cell"><b>19 级</b><p>假设检验思想与两类错误 · 总体与样本 / 正态分布 · 统计表结构与制表要求 · 抽样误差 · 配对四格表 \\(\\chi^2\\)</p></div>
        <div class="rb-cell"><b>21 级</b><p>统计表结构与制表要求 · 配对四格表 \\(\\chi^2\\) · 方差分析思想与设计比较 · 直线相关与回归 · 参考值范围与置信区间</p></div>
        <div class="rb-cell"><b>2022</b><p>假设检验思想与两类错误 · 统计表结构与制表要求</p></div>
        <div class="rb-cell"><b>2024</b><p>抽样误差 · 方差分析思想与设计比较 · 直线相关与直线回归</p></div>
        <div class="rb-cell"><b>12·31 划重点</b><p>标准差与均数 · 变异系数 · 统计表与统计图 · 配对 t 检验 · 两类错误 · 方差分析表 · 非参数秩和 · 回归系数 b · 多元回归 · Logistic 与 OR / RR · 信度效度 · 临床试验与观察性研究</p></div>
        <div class="rb-cell"><b>用法</b><p>历年简答 8 题见 <a href="#k12-02">K12-02</a>；带「🎧」徽章的卡片 = 12·31 录音点名。</p></div>
      </div>
    </div>
  </details>

  <section class="mustbox" id="must">
    <div class="mb-head"><h2>★ 本次必背 · 16 条</h2><p>按 12·31 录音点名，先背这 16 条；点卡片编号直达对应速背卡。</p></div>
    <div class="must-grid">''' + must_html + '''</div>
  </section>

  <section class="hotbox" id="hot">
    <h2>★ 最常考 · 优先背这些</h2>
    <p>历年真题反复出现（按次数），或 12·31 录音明确点名；按重要度排列。</p>
    <div class="hot-grid">''' + hot_html + '''</div>
  </section>

  <section class="exam-brief" id="howto">
    <div class="eb-head"><span class="eb-icon" aria-hidden="true">📖</span><h2>怎么用这一页</h2><span class="eb-src">三步背诵法 · 标记说明</span></div>
    <div class="eb-grid">
      <div class="eb-cell"><b>三步背诵法</b><p>① 先背<strong>黄底口诀</strong>，读 3 遍；② 用关键词链把口诀展开成得分点，红字是必写词；③ 遮住答案只看口诀复述，卡壳的做记号，考前只看记号。</p></div>
      <div class="eb-cell"><b>标记说明</b><p><strong>🎧</strong>＝录音点名；<strong>★</strong>＝重要度；<strong>黄底</strong>＝口诀；<strong>蓝框</strong>＝老师原话/划重点；<strong>琥珀框</strong>＝易错。每张卡都可直接背、按条核对。</p></div>
      <div class="eb-cell"><b>推荐顺序</b><p>① 本次必背 16 条 → ② 历年简答 8 题（K12-02）→ ③ 侧栏 12 个模块的口诀与得分点 → ④ 公式速查 → ⑤ 易错 15 条。</p></div>
      <div class="eb-cell"><b>自测方法</b><p>遮住答案，按「口诀 → 得分点」口头复述；卡壳的卡片做记号；考前只看记号与公式速查。</p></div>
    </div>
  </section>'''


    # categories
    secs = []
    for cid, title, desc, cards, en, exam in CATS:
        n = cards.count('<article class="qcard"')
        desc_html = ('<p class="cat-desc">%s</p>' % desc) if (en or exam) else ('<p class="cat-desc">%s（%d 张卡）</p>' % (desc, n))
        exam_html = ('\n    <p class="cat-exam">%s</p>' % exam) if exam else ''
        secs.append('<section class="cat" id="cat-%s">\n  <header class="cat-head">\n    <div><p class="cat-en">%s</p><h2>%s</h2></div>\n    %s%s\n  </header>\n%s</section>'
                    % (cid, en, title, desc_html, exam_html, cards))

    main_html = ('<main>\n' + brief + "\n" + "\n".join(secs) + '\n</main>')

    out = (head + "\n<body>\n" + prefix +
           '<div class="pbar" id="pbar" aria-hidden="true"></div>\n' + topbar + hero +
           '\n<button class="focus-exit" id="focusExit" type="button" title="退出全屏（Esc）">⤢ 退出全屏</button>\n'
           '<div class="layout">\n'
           '<button class="side-fab" id="sideRestore" type="button" title="展开目录" aria-label="展开目录">'
           '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>\n'
           + sidebar + "\n" + main_html + "\n</div>\n" + tail)

    io.open(OUT, "w", encoding="utf-8", newline="\n").write(out)
    print("written:", OUT, len(out), "bytes, cards:", total_cards, "cats:", len(CATS))


if __name__ == "__main__":
    main()
