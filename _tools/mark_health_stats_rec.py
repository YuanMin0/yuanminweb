# -*- coding: utf-8 -*-
"""按 2026-12-31 老师划重点录音，给 mn/health-stats.html 打「🎧 录音点名 / ⛔ 不考」标记，并加筛选开关。
用法：python _tools/mark_health_stats_rec.py  （幂等；若已标记则先跳过）
"""
import io, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "mn", "health-stats.html")

HOT = {
    "研究单位、变量与资料类型": "🎧 资料类型判断",
    "离散趋势：极差、四分位数间距、方差标准差与变异系数": "🎧 标准差与均数 · 变异系数",
    "假设检验的基本原理与步骤": "🎧 假设检验过程",
    "假设检验的两类错误与注意事项": "🎧 一类/二类错误",
    "t 检验的三种类型与方差齐性检验": "🎧 配对 t 检验 H0",
    "方差分析的基本思想与变异分解": "🎧 方差分析思想",
    "完全随机设计资料的方差分析": "🎧 方差分析表必会填",
    "随机区组设计资料的方差分析": "🎧 方差分析表必会填",
    "非参数统计的概念、适用条件与编秩": "🎧 非参数适用资料",
    "两独立样本 Wilcoxon 秩和检验": "🎧 秩和检验过程",
    "配对设计资料的 Wilcoxon 符号秩检验": "🎧 秩和检验过程",
    "简单线性回归的概念与模型": "🎧 回归系数 b 的意义",
    "回归方程的假设检验与区间估计": "🎧 回归方程自由度",
    "多元线性回归模型与建立": "🎧 多元线性回归",
    "多元线性回归的假设检验与评价": "🎧 方程优劣 · 残差分析",
    "多元线性回归的应用与注意事项": "🎧 共线性 · 注意事项",
    "Logistic 回归模型与 OR": "🎧 适用资料 · OR",
    "Logistic 回归的应用与注意事项": "🎧 Logistic 注意事项",
    "统计表的结构与制表原则": "🎧 制表原则",
    "常用统计图的类型与适用场景": "🎧 统计图分类与原则",
    "信度、效度与反应度": "🎧 信度效度种类用途",
    "观察性研究的基本概念、分类与设计原则": "🎧 观察性研究设计",
    "横断面研究设计：普查、抽样调查与样本量估计": "🎧 样本量估算",
    "病例对照研究设计": "🎧 OR 值计算",
    "队列研究设计及三种观察性研究的比较": "🎧 RR 值计算",
}

MID = {
    "同质与变异、总体与样本、参数与统计量": "★ 简答常考",
    "多个均数的两两比较与方差齐性检验": "★ SNK / Dunnett",
    "多个独立样本的 Kruskal-Wallis H 检验": "★ 多组秩和",
    "线性相关与秩相关": "★ 相关分析",
    "直线回归与相关的区别与联系": "✍ 历年简答",
    "自变量选择方法": "★ 自变量筛选",
    "参数估计与假设检验": "★ Wald / 似然比",
    "自变量筛选、条件 logistic 与多分类 logistic 回归": "★ 条件 / 多分类",
    "量表的结构与编制步骤": "★ 量表编制",
    "量表条目筛选": "★ 条目筛选",
    "历年简答与论述考点": "✍ 历年简答 8 题",
}

NO = {
    "总体均数的估计与 t 分布": "⛔ t 分布表不考（概念要懂）",
    "生存分析的基本概念": "⛔ 录音明确不考",
    "生存率的估计：Kaplan-Meier 法与寿命表法": "⛔ 录音明确不考",
    "生存曲线的比较：log-rank 检验与 Breslow 检验": "⛔ 录音明确不考",
    "Cox 比例风险回归模型": "⛔ 录音明确不考",
    "比例风险假定与三种回归模型的比较": "⛔ 录音明确不考",
}

CSS = """<style id="rec-mark-css">
/* 12·31 录音划重点标记 */
.rec-mark{display:inline-block;margin-left:8px;padding:1px 9px;border-radius:999px;font:700 11.5px/1.75 "Microsoft YaHei",sans-serif;vertical-align:middle;letter-spacing:.01em;white-space:nowrap}
.rec-mark.hot{background:#FDE68A;color:#7C2D12;border:1px solid #F59E0B}
.rec-mark.mid{background:#DBEAFE;color:#1D4ED8;border:1px solid #93C5FD}
.rec-mark.no{background:#FEE2E2;color:#B91C1C;border:1px solid #FCA5A5}
.rec-banner{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 16px;padding:10px 14px;border-radius:12px;background:linear-gradient(180deg,#FFFBEB,#FEF3C7);border:1px solid #FCD34D;color:#78350F;font:14px/1.75 "Microsoft YaHei",sans-serif}
.rec-banner b{color:#92400E}
.rec-banner .rec-btn{margin-left:auto;cursor:pointer;border:1px solid #D97706;background:#fff;color:#92400E;border-radius:999px;padding:4px 12px;font:700 12.5px/1.5 "Microsoft YaHei",sans-serif}
.rec-banner .rec-btn[aria-pressed="true"]{background:#D97706;color:#fff}
.rec-banner .rec-cnt{font-weight:700;color:#B45309}
body.rec-only .knowledge-block:not(.rec-block){display:none!important}
body.rec-only section.chapter:not(.rec-chapter){display:none!important}
html[data-theme="dark"] .rec-banner{background:linear-gradient(180deg,#2b2210,#3a2c10);border-color:#92610f;color:#fde68a}
html[data-theme="dark"] .rec-banner b{color:#fcd34d}
html[data-theme="dark"] .rec-mark.hot{background:#4a3410;color:#fcd34d;border-color:#92610f}
html[data-theme="dark"] .rec-mark.mid{background:#1e3a5f;color:#93c5fd;border-color:#3b82f6}
html[data-theme="dark"] .rec-mark.no{background:#4c1d1d;color:#fca5a5;border-color:#b91c1c}
</style>"""

JS = """<script id="rec-mark-js">
(function(){
  var btn=document.getElementById('recOnlyBtn');
  if(!btn) return;
  btn.addEventListener('click',function(){
    var on=document.body.classList.toggle('rec-only');
    btn.setAttribute('aria-pressed',on?'true':'false');
    btn.textContent=on?'显示全部':'只看录音点名';
  });
})();
</script>"""


def main():
    s = io.open(PAGE, encoding="utf-8").read()
    if 'id="recBanner"' in s:
        print("already marked; skip")
        return
    # 1) CSS before </head>
    s = s.replace("</head>", CSS + "</head>", 1)

    # 2) badge each mapped knowledge-block
    marked = 0
    for cls, mapping in (("hot", HOT), ("mid", MID), ("no", NO)):
        for title, label in mapping.items():
            pat = re.compile(r'<article class="knowledge-block"><h3>' + re.escape(title) + r'</h3>')
            rep = '<article class="knowledge-block rec-block"><h3>%s<span class="rec-mark %s">%s</span></h3>' % (title, cls, label)
            s2, n = pat.subn(rep, s)
            if n == 0:
                print("  !! not found:", title)
            else:
                s = s2
                marked += n

    # 3) mark chapters containing rec-block
    parts = s.split('<section class="chapter"')
    for i in range(1, len(parts)):
        if 'rec-block' in parts[i]:
            parts[i] = ' class="chapter rec-chapter"' + parts[i].split('>', 1)[1] if False else parts[i]
    # simpler: regex on each section header
    s = re.sub(r'<section class="chapter" id="(chapter-\d+)">',
               lambda m: m.group(0), s)
    # iterate chapters manually
    idx = 0
    out = []
    chunks = s.split('<section class="chapter"')
    out.append(chunks[0])
    for chunk in chunks[1:]:
        if 'rec-block' in chunk.split('</section>', 1)[0]:
            out.append('<section class="chapter rec-chapter"' + chunk)
        else:
            out.append('<section class="chapter"' + chunk)
    s = "".join(out)

    # 4) banner after <main>
    banner = ('<main><div class="rec-banner" id="recBanner">'
              '<span>🎧 已按 <b>12·31 老师划重点录音</b>标记：<span class="rec-mark hot">🎧 录音点名 · 必考</span> 为老师口述点名的考点，'
              '<span class="rec-mark mid">★ 相关重点</span> 为延伸重点，<span class="rec-mark no">⛔ 不考</span> 为老师明确不考的内容；共 <span class="rec-cnt">%d</span> 处标记。</span>'
              '<button type="button" class="rec-btn" id="recOnlyBtn" aria-pressed="false">只看录音点名</button>'
              '</div>' % marked)
    s = s.replace("<main>", banner, 1)

    # 5) JS before </body>
    s = s.replace("</body>", JS + "\n</body>", 1)

    io.open(PAGE, "w", encoding="utf-8", newline="\n").write(s)
    print("marked blocks:", marked, "| hot:", len(HOT), "mid:", len(MID), "no:", len(NO))


if __name__ == "__main__":
    main()
