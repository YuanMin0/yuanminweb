/* ==========================================================================
   MediLearn · AI 学习助手（悬浮球 + 面板 / AI 模块页嵌入）
   --------------------------------------------------------------------------
   - 接口：GET/POST /api/ai/study（Worker 结合站内蒸馏知识库：知识点讲义 + 题库解析 + 健身原理）
   - 模式：qa 答疑 / explain 讲题 / mnemonic 口诀 / practice 出题自测 / diagnose 学习诊断（云端错题本+练习统计+画像）
   - 嵌入模式：页面存在 #aiStudyMount 时不建悬浮球，面板直接铺进容器（ai.html）
   - 独立脚本：不依赖 WB / core.js，速记页（mn/）等也能直接引入
   ========================================================================== */
(function () {
  'use strict';
  if (window.AIStudy) return;

  var API = '/api/ai/study';
  var mountEl = document.getElementById('aiStudyMount');
  var EMBED = !!mountEl;
  var PICKER = !!window.AI_STUDY_PICKER;
  var MODE_LABEL = { qa: '答疑', explain: '讲题', mnemonic: '口诀', practice: '出题', diagnose: '诊断' };
  /* 思考强度（v1.5.251）：off 关闭 / low 轻度 / high 标准（默认）/ max 深度；由服务端转成模型思考参数 */
  var EFFORTS = ['off', 'low', 'high', 'max'];
  var EFFORT_LABEL = { off: '关闭', low: '轻度', high: '标准', max: '深度' };
  var EFFORT_TIP = {
    off: '关闭深度思考：直接作答，响应最快，适合简单概念题',
    low: '轻度思考：简单推理后作答，速度较快',
    high: '标准思考：先推演再作答，兼顾速度与准确度（默认）',
    max: '深度思考：多步推演、更严谨，耗时更长且消耗更多 token'
  };
  function normEffort(v) { return EFFORTS.indexOf(v) >= 0 ? v : 'high'; }

  var state = {
    open: false, mode: 'qa', effort: 'high', admin: false, busy: false, loaded: false, loading: false,
    msgs: [], animFrom: 0, memory: [], subjects: [], selSubject: '', ctrl: null, lastPractice: '',
    profile: null, portrait: null, profDraft: null, profNotice: '', profErr: false, profBusy: false,
    wrongSyncing: false, statTimer: null, syncRetrying: false, cloudStatTs: 0,
    sync: { ok: 0, fail: 0, msg: '' },
    quota: { enabled: true, limit: 50, used: 0, remaining: 50, unlimited: false },
    lastRetry: null, clearArm: 0, clearTimer: null, wbClearArm: 0, wbClearTimer: null, fbClearArm: 0, fbClearTimer: null,
    statClearArm: 0, statClearTimer: null, statDay: '', diagClearArm: 0, diagClearTimer: null,
    wbFilter: '', wbType: '', fbFilter: '', fbMode: '', fbVote: '', unfolded: {}
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function plain(s) {
    s = String(s == null ? '' : s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
    s = s.replace(/\\\(([\s\S]*?)\\\)|\$([^$\n]+?)\$/g, function (all, a, b) { return a || b || ''; });
    s = s.replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '');
    return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function cut(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  /* ---------- KaTeX 公式渲染（v1.5.273）：AI 回答里的 $…$、\(…\)、$$…$$、\[…\] 统一用站点 vendor/katex 排版；
     未加载完成或渲染失败时回退到轻量 texToHtml（.aist-frac/.aist-sqrt），加载完成后自动升级 ---------- */
  var KATEX_BASE = (function () {
    var s = document.querySelector('script[src*="ai-study.js"]');
    if (s) { var m = /^(.*?)js\/ai-study\.js/.exec(s.getAttribute('src') || ''); if (m) return m[1] + 'vendor/katex/'; }
    return /\/mn\//.test(location.pathname) ? '../vendor/katex/' : 'vendor/katex/';
  })();
  var katexLoading = false, katexWaiters = [], MATH_FB = false, katexTried = 0;
  function katexReady() { return !!(window.katex && window.katex.renderToString); }
  function ensureKatex(cb) {
    if (katexReady()) { try { cb && cb(); } catch (e) {} return; }
    if (cb) katexWaiters.push(cb);
    if (katexLoading) return;
    katexLoading = true;
    if (!document.getElementById('katex-css')) {
      var l = document.createElement('link'); l.id = 'katex-css'; l.rel = 'stylesheet'; l.href = KATEX_BASE + 'katex.min.css';
      document.head.appendChild(l);
    }
    var src = katexTried === 0 ? (KATEX_BASE + 'katex.min.js') : (katexTried === 1 ? '/vendor/katex/katex.min.js' : '');
    if (!src) { katexLoading = false; katexWaiters = []; return; }
    katexTried++;
    var sc = document.createElement('script');
    sc.src = src; sc.async = true;
    sc.onload = function () {
      katexLoading = false;
      if (!katexReady()) { katexTried = 1; ensureKatex(); return; }   /* 路径不对：换站点根绝对路径再试一次 */
      var ws = katexWaiters; katexWaiters = [];
      ws.forEach(function (fn) { try { fn(); } catch (e) {} });
    };
    sc.onerror = function () {
      katexLoading = false;
      if (katexTried < 2) { ensureKatex(); return; }                   /* 首次相对路径失败：换绝对路径重试 */
      katexWaiters = [];
    };
    document.head.appendChild(sc);
  }
  function renderTex(tex, display) {
    if (MATH_FB || !katexReady()) return null;
    try {
      return window.katex.renderToString(String(tex), { displayMode: !!display, throwOnError: false, strict: 'ignore' });
    } catch (e) { return null; }
  }
  function upgradeOne(el) {
    if (!el || el.nodeType !== 1 || !el.hasAttribute('data-aist-tex')) return;
    var html = renderTex(el.getAttribute('data-aist-tex'), el.getAttribute('data-aist-display') === '1');
    if (html != null) { el.innerHTML = html; el.removeAttribute('data-aist-tex'); el.removeAttribute('data-aist-display'); }
  }
  /* 升级所有尚未 KaTeX 化的公式节点（data-aist-tex） */
  function upgradeMath(root) {
    if (!katexReady()) return;
    root = root || document.body;
    if (!root || root.nodeType !== 1) return;
    upgradeOne(root);
    var els = root.querySelectorAll('[data-aist-tex]');
    for (var i = 0; i < els.length; i++) upgradeOne(els[i]);
  }
  /* 行内 / 块级公式 HTML：能 KaTeX 就 KaTeX，否则输出占位节点 + 轻量回退，待 KaTeX 加载后升级 */
  function mathHtml(tex, display) {
    var tag = display ? 'div' : 'span';
    var cls = display ? 'aist-mathb' : 'aist-math';
    var html = renderTex(tex, display);
    if (html != null) return '<' + tag + ' class="' + cls + '">' + html + '</' + tag + '>';
    return '<' + tag + ' class="' + cls + ' aist-math-fb" data-aist-tex="' + esc(tex) + '"' + (display ? ' data-aist-display="1"' : '') + '>' + texToHtml(tex) + '</' + tag + '>';
  }
  /* 本地记忆（模式 / 输入草稿）：隐私模式下可能抛错，统一吞掉 */
  function lsGet(k) { try { return window.localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { if (v) window.localStorage.setItem(k, v); else window.localStorage.removeItem(k); } catch (e) {} }
  var LS_MODE = 'ml_aist_mode', LS_EFFORT = 'ml_aist_effort', LS_DRAFT = 'ml_aist_draft', LS_FB = 'ml_aist_fb', LS_WRONG = 'ml_aist_wrong', LS_STAT = 'ml_aist_stat', LS_WOPS = 'ml_aist_wops', LS_SYNC = 'ml_aist_sync', LS_DIAG = 'ml_aist_diag';
  var MEM_MAX = 20, DIAG_MAX = 20;
  /* 回答反馈（👍/👎）本地记录：rid -> {v:'up'|'down', ts, mode, q, a, sub}，最多保留 60 条 */
  function fbMap() {
    try { var o = JSON.parse(lsGet(LS_FB) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
  }
  function fbSave(map) {
    var keys = Object.keys(map);
    if (keys.length > 60) {
      keys.sort(function (a, b) { return ((map[a] && map[a].ts) || 0) - ((map[b] && map[b].ts) || 0); });
      keys.slice(0, keys.length - 60).forEach(function (k) { delete map[k]; });
    }
    lsSet(LS_FB, keys.length ? JSON.stringify(map) : '');
  }
  function fbOf(rid) { var e = fbMap()[rid]; return e && e.v ? e.v : ''; }
  function setFb(m, v) {
    if (!m || !m.rid) return;
    var map = fbMap();
    if (v) {
      map[m.rid] = { v: v, ts: Date.now(), mode: m.mode || 'qa', q: cut(m.q || '', 80), a: cut(plain(m.text || ''), 80), sub: (detectCtx().subject || '') };
      m.fb = v;
    } else {
      delete map[m.rid];
      m.fb = '';
    }
    fbSave(map);
  }
  /* ---------------- 富文本渲染：Markdown 表格 / LaTeX 公式 / 化学式 / 上下标 / 引用 / 代码块 ----------------
     v1.5.257：回答里涉及对比（鉴别、分型、用药）时渲染成表格；数学与化学符号（上下标、分式、根号、
     运算符）规范排版，不再挤在一起；流式逐字输出时同样适用（每帧对部分文本重算，全部 O(n) 线性扫描）。 */

  /* 化学式 / 离子白名单（长词优先）：只在纯文本中替换，避免误伤 IL-2、T3 之类写法 */
  var CHEM_MAP = {
    'PaCO2': 'PaCO<sub>2</sub>', 'PaO2': 'PaO<sub>2</sub>', 'SaO2': 'SaO<sub>2</sub>', 'SpO2': 'SpO<sub>2</sub>', 'SvO2': 'SvO<sub>2</sub>', 'FiO2': 'FiO<sub>2</sub>',
    'PCO2': 'PCO<sub>2</sub>', 'PO2': 'PO<sub>2</sub>', 'HCO3-': 'HCO<sub>3</sub><sup>−</sup>', 'HCO3−': 'HCO<sub>3</sub><sup>−</sup>', 'HCO3': 'HCO<sub>3</sub>',
    'H2CO3': 'H<sub>2</sub>CO<sub>3</sub>', 'CO2': 'CO<sub>2</sub>', 'H2O': 'H<sub>2</sub>O', 'O2': 'O<sub>2</sub>',
    'NH4+': 'NH<sub>4</sub><sup>+</sup>', 'NH3': 'NH<sub>3</sub>', 'Ca2+': 'Ca<sup>2+</sup>', 'Mg2+': 'Mg<sup>2+</sup>', 'Fe2+': 'Fe<sup>2+</sup>', 'Fe3+': 'Fe<sup>3+</sup>',
    'Na+': 'Na<sup>+</sup>', 'K+': 'K<sup>+</sup>', 'Cl-': 'Cl<sup>−</sup>', 'Cl−': 'Cl<sup>−</sup>', 'H+': 'H<sup>+</sup>', 'OH-': 'OH<sup>−</sup>', 'OH−': 'OH<sup>−</sup>',
    'CaCO3': 'CaCO<sub>3</sub>', 'NaHCO3': 'NaHCO<sub>3</sub>', 'MgSO4': 'MgSO<sub>4</sub>', 'Al(OH)3': 'Al(OH)<sub>3</sub>', 'HbA1c': 'HbA<sub>1c</sub>',
    'CD4+': 'CD4<sup>+</sup>', 'CD8+': 'CD8<sup>+</sup>'
  };
  var CHEM_RE = (function () {
    var keys = Object.keys(CHEM_MAP).sort(function (a, b) { return b.length - a.length; }).map(function (k) {
      return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    return new RegExp('(^|[^A-Za-z])(' + keys.join('|') + ')(?![A-Za-z0-9])', 'g');
  })();
  var OP_U_RE = /([≥≤≠≈±∓×÷→←↑↓↔⇒⇔∝≧≦~～])/g;

  /* 纯文本（已做 HTML 转义）→ 化学式下标/离子价态 + 10^9 上标 + 运算符两侧留白 */
  function richText(t) {
    if (!t) return '';
    t = t.replace(CHEM_RE, function (all, pre, key) { return pre + (CHEM_MAP[key] || key); });
    t = t.replace(/([0-9A-Za-z)])\^([+-]?\d+|[+-])/g, function (all, a, b) {
      return a + '<sup>' + b.replace('-', '−') + '</sup>';
    });
    t = t.replace(/([A-Za-z])_(\d+|[A-Za-z])(?![A-Za-z0-9])/g, function (all, a, b) {
      return a + '<sub>' + b + '</sub>';
    });
    t = t.replace(OP_U_RE, '<span class="aist-op">$1</span>');
    t = t.replace(/&lt;(?=\s*[-−]?\d)/g, '<span class="aist-op">&lt;</span>');
    t = t.replace(/&gt;(?=\s*[-−]?\d)/g, '<span class="aist-op">&gt;</span>');
    t = t.replace(/([0-9A-Za-z%）)℃])=(?=[-−]?[0-9A-Za-z(])/g, '$1<span class="aist-op">=</span>');
    return t;
  }

  /* 轻量 LaTeX → HTML：\frac \sqrt \times \le \alpha …、^{} _{}、\text{} \ce{}；无法识别的命令只去掉反斜杠保留名字 */
  var TEX_SYM = {
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
    approx: '≈', equiv: '≡', sim: '~', simeq: '≃', propto: '∝', infty: '∞', to: '→', rightarrow: '→', longrightarrow: '→',
    leftarrow: '←', leftrightarrow: '↔', Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', uparrow: '↑', downarrow: '↓',
    rightleftharpoons: '⇌', degree: '°', circ: '°',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ',
    iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ',
    phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    sum: '∑', prod: '∏', int: '∫', partial: '∂', nabla: '∇', in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', cdots: '⋯', ldots: '…', dots: '…', perp: '⊥', angle: '∠', triangle: '△', odot: '⊙', oplus: '⊕',
    langle: '⟨', rangle: '⟩', lceil: '⌈', rceil: '⌉', lfloor: '⌊', rfloor: '⌋', quad: ' ', qquad: '  ', left: '', right: '',
    displaystyle: '', limits: '', textstyle: '', mathrm: '', mathit: '', mathbf: '', mathsf: '', boldsymbol: '', operatorname: '', text: '', textbf: '', textit: '', mbox: '', pu: '',
    mid: '|', vert: '|', lvert: '|', rvert: '|', lVert: '‖', rVert: '‖', lbrace: '{', rbrace: '}', prime: '′', backslash: '\\',
    leqslant: '≤', geqslant: '≥', nleq: '≰', ngeq: '≱', ll: '≪', gg: '≫', ast: '∗', star: '⋆', bullet: '•', ominus: '⊖', otimes: '⊗', bigcup: '⋃', bigcap: '⋂', bigoplus: '⨁',
    overline: '', underline: '', bar: '', hat: '', widehat: '', tilde: '', widetilde: '', vec: '', dot: '', ddot: '', mathcal: '', mathbb: '', mathfrak: '', mathscr: '', pmod: ' mod ', bmod: 'mod',
    neg: '¬', land: '∧', lor: '∨', wedge: '∧', vee: '∨', iff: '⇔', implies: '⇒', mapsto: '↦', gets: '←', updownarrow: '↕', Uparrow: '⇑', Downarrow: '⇓', Longleftrightarrow: '⟺', Longleftarrow: '⟸', Longrightarrow: '⟹'
  };
  /* 重音命令：\bar{x} -> x̄（组合附加符），供 KaTeX 未加载时的轻量回退使用 */
  var TEX_ACC = { bar: '\u0304', overline: '\u0305', hat: '\u0302', widehat: '\u0302', tilde: '\u0303', widetilde: '\u0303', vec: '\u20d7', dot: '\u0307', ddot: '\u0308', underline: '\u0332' };
  function texReadGroup(s, i) {
    var d = 0, j = i, n = s.length;
    for (; j < n; j++) {
      var c = s.charAt(j);
      if (c === '\\') { j++; continue; }
      if (c === '{') d++;
      else if (c === '}') { d--; if (d === 0) return { inner: s.slice(i + 1, j), next: j + 1 }; }
    }
    return { inner: s.slice(i + 1), next: n };
  }
  function texArg(s, i) {
    while (i < s.length && /\s/.test(s.charAt(i))) i++;
    if (i >= s.length) return { inner: '', next: i };
    var c = s.charAt(i);
    if (c === '{') return texReadGroup(s, i);
    if (c === '\\') {
      var m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
      if (m) return { inner: m[0], next: i + m[0].length };
      return { inner: '', next: i + 1 };
    }
    return { inner: c, next: i + 1 };
  }
  function chemCeHtml(inner) {
    var t = esc(inner);
    t = t.replace(/\^\{?(\d*[+-])\}?/g, '<sup>$1</sup>').replace(/\^\{?(\d+)\}?/g, '<sup>$1</sup>');
    t = t.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
    t = t.replace(/([A-Za-z)])([+-])(?![A-Za-z0-9])/g, '$1<sup>$2</sup>');
    return t.replace(/<sup>([^<]*)<\/sup>/g, function (all, x) { return '<sup>' + x.replace(/-/g, '−') + '</sup>'; });
  }
  function texToHtml(tex) {
    var s = String(tex == null ? '' : tex);
    var out = '', buf = '', i = 0, n = s.length;
    function flush() { if (buf) { out += richText(esc(buf)); buf = ''; } }
    while (i < n) {
      var c = s.charAt(i);
      if (c === '\\') {
        var m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
        if (!m) { i++; continue; }
        var cmd = m[1];
        i += m[0].length;
        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
          var a1 = texArg(s, i); i = a1.next;
          var a2 = texArg(s, i); i = a2.next;
          flush();
          out += '<span class="aist-frac"><span class="aist-frac-n">' + texToHtml(a1.inner) + '</span><span class="aist-frac-d">' + texToHtml(a2.inner) + '</span></span>';
          continue;
        }
        if (cmd === 'sqrt') {
          if (s.charAt(i) === '[') { var rb = s.indexOf(']', i); if (rb > i) i = rb + 1; }
          var a3 = texArg(s, i); i = a3.next;
          flush();
          out += '<span class="aist-sqrt"><span class="aist-sqrt-s">√</span><span class="aist-sqrt-b">' + texToHtml(a3.inner) + '</span></span>';
          continue;
        }
        if (cmd === 'ce') { var a4 = texArg(s, i); i = a4.next; flush(); out += chemCeHtml(a4.inner); continue; }
        if (Object.prototype.hasOwnProperty.call(TEX_ACC, cmd)) {
          /* \bar{x} / \hat{y} / \vec{v} …：给参数加组合附加符（KaTeX 未加载时的轻量回退） */
          var a6 = texArg(s, i); i = a6.next; flush();
          var accInner = texToHtml(a6.inner);
          var accMark = TEX_ACC[cmd];
          if (accInner.indexOf('<') >= 0) out += accInner + accMark;
          else out += accInner.replace(/[\s\S]/g, function (ch) { return /\s/.test(ch) ? ch : ch + accMark; });
          continue;
        }
        if (Object.prototype.hasOwnProperty.call(TEX_SYM, cmd)) { buf += TEX_SYM[cmd]; continue; }
        if (cmd === ',' || cmd === ':' || cmd === ';' || cmd === ' ') { buf += ' '; continue; }
        if (cmd === '!' || cmd === '\\') { continue; }
        if (cmd === '{' || cmd === '}' || cmd === '|' || cmd === '%') { buf += cmd; continue; }
        buf += cmd;
        continue;
      }
      if (c === '^' || c === '_') {
        var a5 = texArg(s, i + 1);
        i = a5.next;
        flush();
        var inner = texToHtml(a5.inner);
        if (c === '^') out += '<sup>' + (a5.inner.trim() === '-' ? '−' : inner) + '</sup>';
        else out += '<sub>' + inner + '</sub>';
        continue;
      }
      if (c === '{') { var g = texReadGroup(s, i); i = g.next; flush(); out += texToHtml(g.inner); continue; }
      if (c === '}' || c === '&') { i++; continue; }
      buf += c;
      i++;
    }
    flush();
    return out;
  }

  /* 纯文本公式自动识别 → TeX（v1.5.276）：AI 回答里模型偶尔不写 $…$，直接输出 Unicode 公式（如 (X̄ − μ₀)/(S/√n)） */
  var PM = (function () {
    var GREEK = { 'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ζ': '\\zeta', 'η': '\\eta', 'θ': '\\theta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu', 'ξ': '\\xi', 'π': '\\pi', 'ρ': '\\rho', 'σ': '\\sigma', 'τ': '\\tau', 'υ': '\\upsilon', 'φ': '\\varphi', 'χ': '\\chi', 'ψ': '\\psi', 'ω': '\\omega', 'Γ': '\\Gamma', 'Δ': '\\Delta', 'Θ': '\\Theta', 'Λ': '\\Lambda', 'Ξ': '\\Xi', 'Φ': '\\Phi', 'Ψ': '\\Psi', 'Ω': '\\Omega' };
    var SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-', 'ⁿ': 'n', 'ⁱ': 'i' };
    var SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₊': '+', '₋': '-', 'ₙ': 'n', 'ₖ': 'k', 'ₓ': 'x', 'ᵢ': 'i', 'ⱼ': 'j', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₚ': 'p', 'ₜ': 't', 'ₘ': 'm', 'ₛ': 's', 'ₕ': 'h', 'ₗ': 'l', 'ᵣ': 'r', 'ᵤ': 'u', 'ᵥ': 'v' };
    var FUNCS = { lg: '\\lg', ln: '\\ln', log: '\\log', exp: '\\exp', sin: '\\sin', cos: '\\cos', tan: '\\tan', cot: '\\cot', sec: '\\sec', csc: '\\csc', arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', max: '\\max', min: '\\min', lim: '\\lim' };
    var UPRIGHT = { OR: 1, RR: 1, HR: 1, CI: 1, SD: 1, SE: 1, MS: 1, SS: 1, df: 1, CV: 1, IQR: 1, SMR: 1, PAR: 1, AR: 1, VIF: 1, MLE: 1, ANOVA: 1, SPSS: 1, BMI: 1, DNA: 1, RNA: 1, LDL: 1, HDL: 1, AUC: 1, ROC: 1 };
    var UNITS = { mg: 1, kg: 1, ml: 1, mL: 1, dl: 1, dL: 1, cm: 1, mm: 1, um: 1, nm: 1, mol: 1, mmol: 1, umol: 1, nmol: 1, pmol: 1, kcal: 1, mmHg: 1, kPa: 1, bpm: 1, Hz: 1, IU: 1, ppm: 1, min: 1, dL: 1 };
    var OPMAP = { '+': '+', '-': '-', '−': '-', '*': '\\cdot ', '·': '\\cdot ', '×': '\\times ', '÷': '\\div ', '±': '\\pm ', '∓': '\\mp ', '=': '=', '<': '<', '>': '>', '≤': '\\le ', '≥': '\\ge ', '≠': '\\ne ', '≈': '\\approx ', '∝': '\\propto ', '→': '\\to ', '∞': '\\infty ', '∂': '\\partial ', '∇': '\\nabla ', '∈': '\\in ', '∪': '\\cup ', '∩': '\\cap ', '°': '^{\\circ}' };
    var RELS = { '=': 1, '<': 1, '>': 1, '\\le ': 1, '\\ge ': 1, '\\ne ': 1, '\\approx ': 1, '\\propto ': 1 };
    var SYMS = '+-−*/^_()[]{}|,;:!%.′\'';
    function isComb(c) { var k = c.charCodeAt(0); return k >= 0x300 && k <= 0x36f; }
    function isCJK(c) { var k = c.charCodeAt(0); return (k >= 0x3400 && k <= 0x9fff) || (k >= 0xf900 && k <= 0xfaff); }
    function isFullPunct(c) { var k = c.charCodeAt(0); return k === 0x3000 || (k >= 0xff00 && k <= 0xffef) || k === 0x2014 || k === 0x2026 || k === 0x3010 || k === 0x3011 || k === 0x300c || k === 0x300d || k === 0x201c || k === 0x201d; }
    function isSup(c) { return SUP[c] != null; }
    function isSub(c) { return SUB[c] != null; }
    function isSeed(c, s, i) {
      if ('√±∓≤≥≠≈÷×∑∏ΣΠ∫∞∂∇∝'.indexOf(c) >= 0) return true;
      if ('²³¹⁰⁴⁵⁶⁷⁸⁹⁻⁺'.indexOf(c) >= 0) return true;
      if (isSub(c)) return true;
      if (GREEK[c]) return true;
      if (c === '\u0304' || c === '\u0305' || c === '\u0302' || c === '\u0303' || c === '\u20d7') return true;
      if (c === '−') return true;
      if (c === '^' || c === '_') { var p = s.charAt(i - 1), q = s.charAt(i + 1); return /[A-Za-z0-9)\]}²³]/.test(p) && /[A-Za-z0-9({\\-]/.test(q); }
      if (c === '/' && i > 0) {
        var p = s.charAt(i - 1), q = s.charAt(i + 1);
        if (/[A-Za-z)\]\u0370-\u03ff⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/.test(p) && /[A-Za-z0-9(√\u0370-\u03ff]/.test(q)) return true;
        if (/[0-9]/.test(p) && /[A-Za-z(√\u0370-\u03ff]/.test(q)) return true;
        return false;
      }
      if (c === '<' || c === '>' || c === '=') {
        var p = s.charAt(i - 1), q = s.charAt(i + 1);
        if (c === '=' && (p === '=' || q === '=' || p === '!' || p === '<' || p === '>')) return false;
        var a = i - 1; while (a >= 0 && s.charAt(a) === ' ') a--;
        var b = i + 1; while (b < s.length && s.charAt(b) === ' ') b++;
        var pc = s.charAt(a), nc = s.charAt(b);
        return /[A-Za-z0-9)\]%\u0370-\u03ff⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉]/.test(pc) && /[A-Za-z0-9(\[−\-+.\u0370-\u03ffΣ∑√∏]/.test(nc);
      }
      return false;
    }
    function isMathChar(c) {
      if (!c) return false;
      if (/[A-Za-z0-9 \t]/.test(c)) return true;
      if (SYMS.indexOf(c) >= 0) return true;
      if (OPMAP[c] != null) return true;
      if (isComb(c) || isSup(c) || isSub(c) || GREEK[c]) return true;
      if ('√∑∏ΣΠ∫'.indexOf(c) >= 0) return true;
      return false;
    }
    function isProseWord(w) {
      if (w.length < 3) return !!(w === 'is' || w === 'it' || w === 'in' || w === 'on' || w === 'of' || w === 'to' || w === 'be' || w === 'as' || w === 'at' || w === 'by' || w === 'or' || w === 'an' || w === 'if' || w === 'do' || w === 'no' || w === 'so' || w === 'we' || w === 'he' || w === 'my' || w === 'up' || w === 'us' || w === 'me');
      if (FUNCS[w] || UNITS[w] || UPRIGHT[w]) return false;
      return /^[a-z]+$/.test(w) || /^[A-Z][a-z]{2,}$/.test(w);
    }

    /* 规范化：把 AI 常用的紧凑写法（tα/2、Sx̄、MS误差、p1−p2、₀.₀₅ 等）补成明确的 TeX 记号 */
    function norm(s) {
      function subdig(m) { var r = ''; for (var i = 0; i < m.length; i++) r += (SUB[m.charAt(i)] != null ? SUB[m.charAt(i)] : m.charAt(i)); return r; }
      s = s.replace(/([₀-₉₊₋]+(?:[.,][₀-₉]+)+)/g, function (m) { return '_{' + subdig(m) + '}'; });
      s = s.replace(/_\{([^{}]*)\}\s*\/\s*([₀-₉]+)/g, function (m, a, b) { return '_{' + a + '/' + subdig(b) + '}'; });
      s = s.replace(/_([α-ωΑ-Ω])\s*\/\s*(\d+)/g, '_{$1/$2}');
      s = s.replace(/([A-Za-z])([α-ωΑ-Ω])\s*\/\s*(\d+)/g, '$1_{$2/$3}');
      s = s.replace(/([A-Za-z])([α-ω])(?![A-Za-z0-9α-ω])/g, '$1_{$2}');
      s = s.replace(/\bS(x)([\u0300-\u036f])/g, 'S_{$1$2}');
      s = s.replace(/\bS(p|d|b|e)(?![a-z])/g, 'S_{$1}');
      s = s.replace(/\bl([A-Z]{2})(?![A-Za-z])/g, function (m, a) { return 'l_{' + a.split('').join(' ') + '}'; });
      s = s.replace(/\b(SS|MS|SST|SSE|SSR|SP)([\u4e00-\u9fff]+)/g, '$1_{$2}');
      s = s.replace(/\bn([A-Z])(?![A-Za-z])/g, 'n_{$1}');
      s = s.replace(/(^|[^A-Za-z0-9_])([A-Za-z])(\d)(?![0-9.])/g, '$1$2_{$3}');
      return s;
    }

    /* ---------- 词法 ---------- */
    function lex(s) {
      var t = [], i = 0, n = s.length;
      while (i < n) {
        var c = s.charAt(i);
        if (c === ' ' || c === '\t' || c === '\n') { i++; continue; }
        if (isCJK(c)) { var j = i; while (j < n && isCJK(s.charAt(j))) j++; t.push({ k: 'cjk', v: s.slice(i, j) }); i = j; continue; }
        if (c >= '0' && c <= '9') {
          var j = i; while (j < n && ((s.charAt(j) >= '0' && s.charAt(j) <= '9') || s.charAt(j) === '.')) j++;
          t.push({ k: 'num', v: s.slice(i, j) }); i = j; continue;
        }
        if (/[A-Za-z]/.test(c)) {
          var j = i; while (j < n && /[A-Za-z]/.test(s.charAt(j))) j++;
          t.push({ k: 'word', v: s.slice(i, j) }); i = j; continue;
        }
        if (isComb(c)) { t.push({ k: 'acc', v: c }); i++; continue; }
        if (isSup(c)) { var j = i, r = ''; while (j < n && isSup(s.charAt(j))) { r += SUP[s.charAt(j)]; j++; } t.push({ k: 'sup', v: r }); i = j; continue; }
        if (isSub(c)) { var j = i, r = ''; while (j < n && isSub(s.charAt(j))) { r += SUB[s.charAt(j)]; j++; } t.push({ k: 'sub', v: r }); i = j; continue; }
        if (GREEK[c]) { t.push({ k: 'greek', v: GREEK[c] }); i++; continue; }
        if (c === '√') { t.push({ k: 'sqrt' }); i++; continue; }
        if (c === '∑' || c === 'Σ') { t.push({ k: 'op', v: '\\sum' }); i++; continue; }
        if (c === '∏' || c === 'Π') { t.push({ k: 'op', v: '\\prod' }); i++; continue; }
        if (c === '∫') { t.push({ k: 'op', v: '\\int' }); i++; continue; }
        if (OPMAP[c] != null) { var v = OPMAP[c]; t.push({ k: RELS[v] ? 'rel' : 'op', v: v }); i++; continue; }
        if (SYMS.indexOf(c) >= 0) { t.push({ k: 'sym', v: c }); i++; continue; }
        return null;
      }
      return t;
    }

    /* ---------- 语法 ---------- */
    function wordTex(w) {
      if (FUNCS[w]) return FUNCS[w];
      if (w.length === 1) return w;
      if (UPRIGHT[w] || UNITS[w] || /^[A-Z]{2,}$/.test(w)) return '\\mathrm{' + w + '}';
      if (/^[A-Z][a-z][A-Z][a-z]?$/.test(w) || /^[A-Z][a-z]$/.test(w)) return '\\mathrm{' + w + '}';
      return w.split('').join(' ');
    }
    function stripParens(tex) {
      if (tex.length < 2 || tex.charAt(0) !== '(' || tex.charAt(tex.length - 1) !== ')') return tex;
      var d = 0;
      for (var i = 0; i < tex.length; i++) {
        if (tex.charAt(i) === '(') d++;
        else if (tex.charAt(i) === ')') { d--; if (d === 0 && i < tex.length - 1) return tex; }
      }
      return d === 0 ? tex.slice(1, -1) : tex;
    }
    function isUnitTex(tex) {
      return /^(?:\\mathrm\{[A-Za-z]+\}|\\mu\s*\\mathrm\{mol\}|[A-Za-z]|\d+(?:\.\d+)?(?:\^\{[^}]*\})?(?:\s*(?:\\mathrm\{[A-Za-z]+\}|[A-Za-z]))?)$/.test(tex);
    }
    function unitify(tex) {
      tex = tex.replace(/\b(L|U|g|m|d|h|s)$/, function (m) { return '\\mathrm{' + m + '}'; });
      tex = tex.replace(/\s([A-Za-z])$/, function (m, a) { return '\\,\\mathrm{' + a + '}'; });
      return tex;
    }
    function accentTex(tex, c) {
      var cmd = c === '\u0302' ? '\\hat' : (c === '\u0303' ? '\\tilde' : (c === '\u20d7' ? '\\vec' : '\\bar'));
      return cmd + '{' + tex + '}';
    }
    function convert(s) {
      s = norm(s);
      var toks = lex(s);
      if (!toks || !toks.length) return null;
      var p = 0, noFrac = false;
      function peek() { return toks[p]; }
      function next() { return toks[p++]; }
      function isSym(t, v) { return t && t.k === 'sym' && t.v === v; }
      function isFactorStart(t) {
        if (!t) return false;
        if (t.k === 'num' || t.k === 'word' || t.k === 'greek' || t.k === 'sqrt' || t.k === 'sup' || t.k === 'sub' || t.k === 'acc' || t.k === 'cjk') return true;
        if (t.k === 'sym' && (t.v === '(' || t.v === '[' || t.v === '{')) return true;
        return false;
      }
      function isFactorOrBar(t) { return isFactorStart(t) || (t && t.k === 'sym' && t.v === '|'); }
      function parseExpr() {
        var out = '', t = peek();
        while (t && (isSym(t, '+') || isSym(t, '-') || (t.k === 'op' && ['+', '-', '\\pm ', '\\mp ', '\\times ', '\\cdot ', '\\div '].indexOf(t.v) >= 0))) {
          out += t.v + ' '; next(); t = peek();
        }
        if (isFactorOrBar(t)) out += parseTerm();
        while ((t = peek())) {
          if (t.k === 'rel' || (t.k === 'op' && ['+', '-', '\\pm ', '\\mp ', '\\times ', '\\cdot ', '\\div ', '\\sum', '\\prod', '\\int'].indexOf(t.v) >= 0)) {
            next(); out += ' ' + t.v + ' ';
            while (peek() && (isSym(peek(), '+') || isSym(peek(), '-'))) { out += next().v + ' '; }
            if (isFactorOrBar(peek())) out += parseTerm();
          } else if (isSym(t, ',') || isSym(t, ';') || isSym(t, ':')) {
            next(); out += (t.v === ':' ? ' : ' : ', ');
            if (isFactorOrBar(peek())) out += parseTerm();
          } else break;
        }
        return out;
      }
      function parseTerm() {
        var items = [parseFactor()], t;
        while ((t = peek())) {
          if (isSym(t, '/')) {
            next();
            var rhs = parseDenom();
            var lhs = stripParens(items.join(' '));
            if (noFrac) items = [lhs + '/' + rhs];
            else if (isUnitTex(lhs) && isUnitTex(rhs)) items = [unitify(lhs) + '/' + unitify(rhs)];
            else items = ['\\frac{' + lhs + '}{' + rhs + '}'];
          } else if (isFactorStart(t)) {
            items.push(parseFactor());
          } else break;
        }
        return items.join(' ');
      }
      function parseDenom() {
        var t = peek();
        if (t && t.k === 'sym' && (t.v === '(' || t.v === '[')) {
          var close = t.v === '(' ? ')' : ']';
          next();
          var hasSlash = topSlashUntil(close);
          var saved = noFrac;
          if (hasSlash) noFrac = true;
          var inner = parseGroup(close);
          noFrac = saved;
          return inner;
        }
        return parseFactor();
      }
      function topSlashUntil(close) {
        var d = 0;
        for (var q = p; q < toks.length; q++) {
          var u = toks[q];
          if (u.k !== 'sym') continue;
          if (u.v === '(' || u.v === '[' || u.v === '{') d++;
          else if (u.v === ')' || u.v === ']' || u.v === '}') { if (d === 0) return false; d--; }
          else if (u.v === '/' && d === 0) return true;
        }
        return false;
      }
      function parseGroup(close) {
        var r = parseExpr();
        if (isSym(peek(), close)) next();
        return r;
      }
      function parseFactor() {
        var t = next(), tex = '';
        if (!t) return '';
        if (t.k === 'num') tex = t.v;
        else if (t.k === 'word') tex = wordTex(t.v);
        else if (t.k === 'greek') tex = t.v;
        else if (t.k === 'cjk') tex = '\\text{' + t.v + '}';
        else if (t.k === 'sqrt') tex = parseSqrt();
        else if (t.k === 'sym' && (t.v === '(' || t.v === '[')) {
          var close = t.v === '(' ? ')' : ']';
          tex = (t.v === '(' ? '(' : '[') + parseGroup(close) + close;
        } else if (t.k === 'sym' && t.v === '{') tex = parseGroup('}');
        else if (t.k === 'sym' && t.v === '|') {
          var inner = parseExpr();
          if (isSym(peek(), '|')) next();
          return '|' + inner + '|';
        } else return '';
        while (peek()) {
          var u = peek();
          if (u.k === 'sup') { next(); tex += '^{' + u.v + '}'; }
          else if (u.k === 'sub') { next(); tex += '_{' + u.v + '}'; }
          else if (u.k === 'acc') { next(); tex = accentTex(tex, u.v); }
          else if (isSym(u, '^') || isSym(u, '_')) {
            next();
            var e = parseScript();
            tex += (u.v === '^' ? '^{' : '_{') + e + '}';
          } else if (isSym(u, '′') || isSym(u, "'")) { next(); tex += "'"; }
          else if (isSym(u, '%')) { next(); tex += '\\%'; }
          else break;
        }
        return tex;
      }
      function parseScript() {
        var t = peek();
        var saved = noFrac;
        noFrac = true;                      /* 上下标内的 / 保持斜杠（t_{0.05/2}、u_{\alpha/2}），不再嵌套分式 */
        try {
          if (isSym(t, '{')) { next(); return parseGroup('}'); }
          if (!t) return '';
          if (t.k === 'num' || t.k === 'word' || t.k === 'greek' || t.k === 'cjk') return parseFactor();
          if (t.k === 'sym' && (t.v === '(' || t.v === '[')) return stripParens(parseFactor());
          return '';
        } finally { noFrac = saved; }
      }
      function parseSqrt() {
        var t = peek(), arg;
        if (t && t.k === 'sym' && (t.v === '(' || t.v === '[')) {
          var close = t.v === '(' ? ')' : ']';
          next();
          arg = parseGroup(close);
        } else if (isFactorStart(t)) {
          arg = parseFactor();
        } else arg = '';
        return '\\sqrt{' + arg + '}';
      }
      var tex = parseExpr();
      if (p < toks.length) return null;
      return tex;
    }

    /* 从 seed 向两侧扩展出公式跨度；返回 [{a,b,s}] */
    function findSpans(s) {
      var res = [], i = 0, n = s.length;
      while (i < n) {
        if (!isSeed(s.charAt(i), s, i)) { i++; continue; }
        var a = i, b = i + 1, d = 0;
        /* 向左：括号闭合一侧深度 d>0 时允许中文（如 (行−1)） */
        while (a > 0) {
          var c = s.charAt(a - 1);
          if (c === ')' || c === ']' || c === '}') { d++; a--; continue; }
          if (c === '(' || c === '[' || c === '{') { if (d > 0) d--; a--; continue; }
          if (d > 0) {
            if (c === '\n' || c === '\r' || c === '。' || c === '；' || c === '，') break;
            a--; continue;
          }
          if (c === ' ' || c === '\t') {
            var k = a - 2; while (k >= 0 && /[A-Za-z]/.test(s.charAt(k))) k--;
            var w = s.slice(k + 1, a - 1);
            if (w) { if (isProseWord(w)) break; a--; continue; }
            if (k < 0 || !isMathChar(s.charAt(k))) break;
            a--; continue;
          }
          if (/[A-Za-z]/.test(c)) {
            var k = a - 1; while (k >= 0 && /[A-Za-z]/.test(s.charAt(k))) k--;
            var w = s.slice(k + 1, a);
            if (isProseWord(w)) break;
            a = k + 1; continue;
          }
          if (isMathChar(c)) { a--; continue; }
          break;
        }
        /* 右侧起始深度 = 左侧片段里未闭合的括号数 */
        d = 0;
        for (var q = a; q < i; q++) {
          var cc = s.charAt(q);
          if (cc === '(' || cc === '[' || cc === '{') d++;
          else if (cc === ')' || cc === ']' || cc === '}') d--;
        }
        if (d < 0) d = 0;
        while (b < n) {
          var c = s.charAt(b);
          if (c === '(' || c === '[' || c === '{') { d++; b++; continue; }
          if (c === ')' || c === ']' || c === '}') { if (d > 0) { d--; b++; continue; } break; }
          if (d > 0) {
            if (c === '\n' || c === '\r' || c === '。' || c === '；' || c === '，') break;
            b++; continue;
          }
          if (c === ' ' || c === '\t') {
            var k = b + 1; while (k < n && /[A-Za-z]/.test(s.charAt(k))) k++;
            var w = s.slice(b + 1, k);
            if (w) { if (isProseWord(w)) break; b++; continue; }
            if (k >= n || !isMathChar(s.charAt(k))) break;
            b++; continue;
          }
          if (/[A-Za-z]/.test(c)) {
            var k = b; while (k < n && /[A-Za-z]/.test(s.charAt(k))) k++;
            var w = s.slice(b, k);
            if (isProseWord(w)) break;
            b = k; continue;
          }
          if (isMathChar(c)) { b++; continue; }
          break;
        }
        while (a < b && /[ \t]/.test(s.charAt(a))) a++;
        while (b > a && /[ \t.,;:]/.test(s.charAt(b - 1))) b--;
        /* 表格竖线 / 空竖线不是公式内容：去掉两侧与空格相邻的 | */
        while (a < b && s.charAt(a) === '|' && (a + 1 >= b || s.charAt(a + 1) === ' ')) a++;
        while (b > a && s.charAt(b - 1) === '|' && (b - 2 < a || s.charAt(b - 2) === ' ')) b--;
        while (a < b && /[ \t]/.test(s.charAt(a))) a++;
        while (b > a && /[ \t.,;:]/.test(s.charAt(b - 1))) b--;
        /* 去掉开头悬空的等号/比较符/逗号（如「敏感度 = a/(a+c)」只保留 a/(a+c)） */
        while (a < b && '=<>＋,;:'.indexOf(s.charAt(a)) >= 0) a++;
        while (a < b && /[ \t]/.test(s.charAt(a))) a++;
        var span = s.slice(a, b);
        if (span && /[A-Za-z0-9\u0370-\u03ff\u4e00-\u9fff]/.test(span) && span.indexOf('://') < 0) {
          res.push({ a: a, b: b, s: span });
          i = b;
        } else i++;
      }
      return res;
    }

    function split(s) {
      s = String(s == null ? '' : s);
      var sp = findSpans(s), out = [], last = 0;
      for (var i = 0; i < sp.length; i++) {
        var g = sp[i];
        if (g.a > last) out.push({ t: 'text', v: s.slice(last, g.a) });
        var tex = null;
        try { tex = convert(g.s); } catch (e) { tex = null; }
        if (tex && tex.trim()) out.push({ t: 'tex', v: tex, raw: g.s });
        else out.push({ t: 'text', v: g.s });
        last = g.b;
      }
      if (last < s.length) out.push({ t: 'text', v: s.slice(last) });
      return out;
    }
    return { split: split, convert: convert };
  })();

  /* 纯文本公式兜底：模型偶尔不按 $…$ 规范写公式，直接输出 (X̄ − μ₀)/(S/√n) 这类 Unicode 文本；
     这里自动识别并交给 KaTeX 渲染，保证 AI 生成的公式也统一为标准排版 */
  function plainHtml(s) {
    if (!s) return '';
    var parts = null;
    try { parts = PM.split(s); } catch (e) { parts = null; }
    if (!parts || !parts.length) return richText(esc(s));
    if (parts.length === 1 && parts[0].t === 'text') return richText(esc(s));
    var o = '';
    for (var i = 0; i < parts.length; i++) {
      var q = parts[i];
      if (q.t === 'tex') o += mathHtml(q.v, false);
      else o += richText(esc(q.v));
    }
    return o;
  }

  function inlineMd(s) {
    s = String(s == null ? '' : s);
    var out = '', last = 0, m;
    var re = /`([^`\n]+)`|\*\*([^*\n]+)\*\*|\$([^$\n`]+?)\$|\\\(([\s\S]*?)\\\)|〔参考\s*(\d+)〕|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;
    while ((m = re.exec(s))) {
      if (m.index > last) out += plainHtml(s.slice(last, m.index));
      if (m[1] != null) out += '<code>' + esc(m[1]) + '</code>';
      else if (m[2] != null) out += '<b>' + plainHtml(m[2]) + '</b>';
      else if (m[3] != null) out += mathHtml(m[3], false);
      else if (m[4] != null) out += mathHtml(m[4], false);
      else if (m[5] != null) out += '<span class="aist-refmark" data-aist-refn="' + m[5] + '" title="点击定位到参考来源">〔参考 ' + m[5] + '〕</span>';
      else if (m[6] != null) out += '<a href="' + esc(m[7]) + '" target="_blank" rel="noopener noreferrer">' + richText(esc(m[6])) + '</a>';
      last = re.lastIndex;
    }
    if (last < s.length) out += plainHtml(s.slice(last));
    return out;
  }

  /* 表格行拆分：支持 | a | b | 与 a | b，单元格内的 \| 视为普通字符 */
  function splitRow(ln) {
    var t = String(ln).trim();
    if (t.charAt(0) === '|') t = t.slice(1);
    if (t.charAt(t.length - 1) === '|') t = t.slice(0, -1);
    var cells = [], cur = '';
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (c === '\\' && t.charAt(i + 1) === '|') { cur += '|'; i++; continue; }
      if (c === '|') { cells.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    cells.push(cur.trim());
    return cells;
  }
  function isTableSep(ln) {
    var t = String(ln).trim();
    if (t.indexOf('|') < 0) return false;
    var cells = splitRow(t);
    if (cells.length < 2) return false;
    for (var i = 0; i < cells.length; i++) if (!/^:?-{2,}:?$/.test(cells[i])) return false;
    return true;
  }

  /* 块级 Markdown：``` 代码块、| 表格 |、# 标题 / 【标题】、> 引用、--- 分隔线、- 列表、1. 编号列表、普通段落 */
  function mdBlocks(src) {
    var lines = String(src == null ? '' : src).replace(/\r\n?/g, '\n').split('\n');
    /* 行内公式被模型写到跨行时（$…$ 中间有换行）：把未闭合 $ 的行与后续行合并，避免整段公式变成源码 */
    var inCode = false;
    for (var li = 0; li < lines.length - 1; li++) {
      var l0 = lines[li];
      if (/^\s*```/.test(l0)) { inCode = !inCode; continue; }
      if (inCode || l0.indexOf('$') < 0) continue;
      var cnt = (l0.replace(/\$\$/g, '').match(/\$/g) || []).length;
      if (cnt % 2 === 1) {
        var merged = l0, k = li + 1, guard = 0;
        while (k < lines.length && guard < 6) {
          merged += ' ' + lines[k].replace(/^\s+/, '');
          guard++;
          if ((lines[k].replace(/\$\$/g, '').match(/\$/g) || []).length % 2 === 1) break;
          k++;
        }
        if (k < lines.length && k > li) lines.splice(li, k - li + 1, merged);
      }
    }
    var out = '', list = '', brk = false, i = 0;
    function closeList() { if (list) { out += '</' + list + '>'; list = ''; } brk = false; }
    function inline(h) { if (brk) { out += '<br>'; brk = false; } out += h; }
    for (; i < lines.length; i++) {
      var ln = lines[i];
      if (/^\s*```/.test(ln)) {
        closeList();
        var code = [];
        i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) { code.push(lines[i]); i++; }
        out += '<pre class="aist-pre"><code>' + esc(code.join('\n')) + '</code></pre>';
        continue;
      }
      if (ln.indexOf('|') >= 0 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        closeList();
        var head = splitRow(ln), sep = splitRow(lines[i + 1]);
        var aligns = sep.map(function (c) {
          var l = c.charAt(0) === ':', r = c.charAt(c.length - 1) === ':';
          return l && r ? 'center' : (r ? 'right' : '');
        });
        var rows = [];
        i += 2;
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') >= 0 && !/^\s*```/.test(lines[i])) { rows.push(splitRow(lines[i])); i++; }
        i--;
        var th = head.map(function (c, k) { return '<th' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>' + inlineMd(c) + '</th>'; }).join('');
        var tb = rows.map(function (r) {
          var tds = '';
          for (var k = 0; k < head.length; k++) tds += '<td' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>' + inlineMd(r[k] == null ? '' : r[k]) + '</td>';
          return '<tr>' + tds + '</tr>';
        }).join('');
        out += '<div class="aist-tblwrap" role="region" aria-label="对比表格" tabindex="0"><table class="aist-tbl"><thead><tr>' + th + '</tr></thead>' +
          (tb ? '<tbody>' + tb + '</tbody>' : '') + '</table></div>';
        continue;
      }
      if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(ln)) { closeList(); out += '<hr class="aist-hr">'; continue; }
      var mQ = /^\s*>\s?(.*)$/.exec(ln);
      if (mQ) {
        closeList();
        var qs = [mQ[1]];
        while (i + 1 < lines.length && /^\s*>\s?/.test(lines[i + 1])) { i++; qs.push(lines[i].replace(/^\s*>\s?/, '')); }
        out += '<blockquote class="aist-quote">' + qs.map(function (q) { return inlineMd(q); }).join('<br>') + '</blockquote>';
        continue;
      }
      var mBul = /^\s*[-•·*]\s+(.+)$/.exec(ln);
      var mNum = /^\s*(\d{1,2})[.、)）]\s*(.+)$/.exec(ln);
      var mH = /^\s*#{1,4}\s*(.+)$/.exec(ln) || /^\s*【([^】]{2,24})】\s*$/.exec(ln);
      if (mBul) {
        if (list !== 'ul') { closeList(); out += '<ul class="aist-ul">'; list = 'ul'; }
        out += '<li>' + inlineMd(mBul[1]) + '</li>';
      } else if (mNum) {
        if (list !== 'ol') { closeList(); out += '<ol class="aist-ol">'; list = 'ol'; }
        out += '<li>' + inlineMd(mNum[2]) + '</li>';
      } else if (mH) {
        closeList();
        out += '<div class="aist-h">' + inlineMd(mH[1]) + '</div>';
      } else if (!ln.trim()) {
        closeList();
      } else {
        closeList();
        inline(inlineMd(ln));
        brk = true;
      }
    }
    closeList();
    return out;
  }

  /* 轻量 Markdown 入口：先切出块级公式 $$…$$ / \[…\]，其余走块级解析 */
  function mdLite(s) {
    var src = String(s == null ? '' : s).replace(/\r\n?/g, '\n');
    var parts = src.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/g);
    if (parts.length === 1) return mdBlocks(src);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2) {
        var tex = parts[i].replace(/^\$\$/, '').replace(/\$\$$/, '').replace(/^\\\[/, '').replace(/\\\]$/, '');
        out += mathHtml(tex, true);
      } else if (parts[i]) out += mdBlocks(parts[i]);
    }
    return out;
  }

  /* ---------------- 样式（自包含，适配学习站浅色 / 深色主题与速记页配色） ---------------- */
  var CSS = [
    '#aistBall{position:fixed;right:20px;bottom:24px;z-index:1200;display:inline-flex;align-items:center;gap:8px;height:50px;padding:0 18px 0 14px;border:0;border-radius:999px;cursor:pointer;font:700 14.5px/1 var(--font,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif);color:#fff;background:linear-gradient(135deg,#2563eb,#0d9488);box-shadow:0 10px 26px -6px rgba(37,99,235,.55),0 3px 10px rgba(15,23,42,.18);transition:transform .2s ease,box-shadow .2s ease,bottom .22s ease,opacity .2s ease;letter-spacing:.02em;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
    '#aistBall:hover{transform:translateY(-2px);box-shadow:0 14px 32px -6px rgba(37,99,235,.6),0 4px 12px rgba(15,23,42,.2)}',
    '#aistBall:active{transform:scale(.96)}',
    '#aistBall .aist-ball-ico{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.22);font-size:15px}',
    '#aistBall.on{opacity:0;pointer-events:none;transform:scale(.8)}',
    '@media(max-width:760px){#aistBall{right:14px;bottom:calc(80px + env(safe-area-inset-bottom,0px));height:46px;padding:0 14px 0 11px;font-size:13.5px}}',
    'body:not(.has-tabbar) #aistBall{bottom:calc(24px + env(safe-area-inset-bottom,0px))}',
    '@media(max-width:760px){body:not(.has-tabbar) #aistBall{bottom:calc(24px + env(safe-area-inset-bottom,0px))}}',
    /* 速记页右下角有「回到顶部」圆钮：悬浮球与面板整体上移，避免重叠 */
    'body.has-totop #aistBall{bottom:90px}',
    'body.has-totop #aistPanel:not(.embed){bottom:152px;height:min(620px,calc(100vh - 184px))}',
    '@media(max-width:640px){body.has-totop #aistBall{bottom:86px}body.has-totop #aistPanel:not(.embed){bottom:144px;height:min(72vh,580px)}}',
    /* 主页面由 fx.js 动态注入「回到顶部」圆钮 #mlTop（滚动 >520px 才出现，z-index 8999）：出现时把悬浮球上移，避免被遮挡 */
    'body.has-mltop #aistBall{bottom:90px}',
    '@media(max-width:720px){body.has-mltop #aistBall{bottom:calc(128px + env(safe-area-inset-bottom,0px))}}',
    /* PWA 安装提示条（pwa.js 注入的 .pwa-bar.on）在移动端贴底显示，出现时把悬浮球抬到提示条上方 */
    '@media(max-width:760px){body.has-pwabar #aistBall{bottom:calc(150px + env(safe-area-inset-bottom,0px))}body.has-pwabar #aistPanel:not(.embed){bottom:calc(144px + env(safe-area-inset-bottom,0px));height:min(72vh,580px);height:min(72dvh,580px)}}',
    '#aistPanel{--aist-bg:var(--surface,#ffffff);--aist-bg2:var(--surface-2,#f7f9fc);--aist-bg3:var(--surface-3,#f1f4f9);--aist-ink:var(--text,#0f172a);--aist-mut:var(--text-2,#475569);--aist-dim:var(--text-3,#7c8aa0);--aist-bd:var(--border,#e3e8f0);--aist-bd2:var(--border-2,#d3dbe8);--aist-brand:var(--brand,#2563eb);--aist-brand-ink:var(--brand-ink,#1d4ed8);--aist-soft:var(--brand-soft,#e8f0ff);--aist-ok:var(--ok,#0f7350);--aist-bad:var(--bad,#c01f31);--aist-amber:#b45309;position:fixed;right:20px;bottom:88px;z-index:1210;width:404px;max-width:calc(100vw - 24px);height:min(640px,calc(100vh - 116px));display:flex;flex-direction:column;background:var(--aist-bg);color:var(--aist-ink);border:1px solid var(--aist-bd);border-radius:20px;box-shadow:0 24px 64px -16px rgba(15,23,42,.32),0 6px 18px rgba(15,23,42,.1);overflow:hidden;font-family:var(--font,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif);font-size:14px;line-height:1.6;opacity:0;visibility:hidden;transform:translateY(14px) scale(.98);transition:opacity .2s ease,transform .22s cubic-bezier(.16,1,.3,1),visibility 0s linear .22s}',
    '#aistPanel.open{opacity:1;visibility:visible;transform:none;transition:opacity .2s ease,transform .22s cubic-bezier(.16,1,.3,1),visibility 0s}',
    /* 触摸预置（v1.5.240）：touchstart 时先让面板变为可见（透明、不接收事件、无过渡），
       touchend / click 里 focus 时输入框已在渲染树中，iOS Safari / Android WebView 才会弹出输入法 */
    '#aistPanel.arming:not(.open){visibility:visible;opacity:0;pointer-events:none;transform:none;transition:none}',
    '#aistPanel button,#aistPanel [role="tab"],#aistPanel [data-aist-diagkp]{-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
    '#aistPanel *{box-sizing:border-box}',
    '#aistPanel.embed{position:static;width:100%;max-width:none;height:clamp(460px,68vh,660px);opacity:1;visibility:visible;transform:none;border-radius:16px;box-shadow:none;border:1px solid var(--aist-bd)}',
    '#aistPanel .aist-head{display:flex;align-items:center;gap:10px;padding:13px 14px 11px;border-bottom:1px solid var(--aist-bd);background:linear-gradient(135deg,color-mix(in srgb,var(--aist-brand) 9%,var(--aist-bg)),var(--aist-bg) 62%)}',
    '#aistPanel .aist-logo{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:11px;background:linear-gradient(135deg,#2563eb,#0d9488);color:#fff;font-size:17px;flex:none;box-shadow:0 4px 12px -3px rgba(37,99,235,.5)}',
    '#aistPanel .aist-tt{flex:1;min-width:0}',
    '#aistPanel .aist-tt b{display:block;font-size:15px;font-weight:800;letter-spacing:.01em}',
    '#aistPanel .aist-tt small{display:block;color:var(--aist-dim);font-size:11.5px;font-weight:600;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#aistPanel .aist-quota{flex:none;font-size:11.5px;font-weight:700;color:var(--aist-brand-ink);background:var(--aist-soft);border:1px solid color-mix(in srgb,var(--aist-brand) 22%,transparent);padding:3px 9px;border-radius:999px;white-space:nowrap}',
    '#aistPanel .aist-quota.warn{color:var(--aist-bad);background:var(--bad-soft,#ffeaed);border-color:color-mix(in srgb,var(--aist-bad) 25%,transparent)}',
    '#aistPanel .aist-quota.is-admin{color:#7c2d12;background:linear-gradient(135deg,#fef3c7,#fde68a);border-color:#f59e0b;box-shadow:0 0 0 2px rgba(245,158,11,.16)}',
    '#aistPanel .aist-eff[disabled]{opacity:.42;cursor:not-allowed}',
    '#aistPanel .aist-eff[disabled]:hover{border-color:var(--aist-bd);color:var(--aist-mut)}',
    '#aistPanel .aist-x{flex:none;width:30px;height:30px;border:0;border-radius:9px;background:transparent;color:var(--aist-mut);font-size:16px;cursor:pointer;line-height:1}',
    '#aistPanel .aist-x:hover{background:var(--aist-bg3);color:var(--aist-ink)}',
    '#aistPanel.embed .aist-x{display:none}',
    /* 悬浮面板可拖动（v1.5.242，v1.5.247 起移动端也可拖）：按住标题栏拖动、双击复位；拖动中关闭过渡让跟手更紧 */
    '#aistPanel:not(.embed) .aist-head{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '#aistPanel:not(.embed).dragging,#aistPanel:not(.embed).resizing{transition:none}',
    '#aistPanel:not(.embed).dragged{max-width:none}',
    '#aistPanel:not(.embed).dragging .aist-head{cursor:grabbing}',
    /* 边框 / 四角调整大小（v1.5.248）：桌面 8 个方向，≤640px 抽屉只保留上下边调高度 */
    '#aistPanel:not(.embed).resizing{user-select:none;-webkit-user-select:none}',
    '#aistPanel:not(.embed) .aist-rz{position:absolute;z-index:8;touch-action:none;-webkit-tap-highlight-color:transparent}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="n"]{left:14px;right:14px;top:0;height:9px;cursor:ns-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="s"]{left:14px;right:14px;bottom:0;height:9px;cursor:ns-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="e"]{top:14px;bottom:14px;right:0;width:9px;cursor:ew-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="w"]{top:14px;bottom:14px;left:0;width:9px;cursor:ew-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="nw"]{left:0;top:0;width:14px;height:14px;cursor:nwse-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="ne"]{right:0;top:0;width:14px;height:14px;cursor:nesw-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="sw"]{left:0;bottom:0;width:14px;height:14px;cursor:nesw-resize}',
    '#aistPanel:not(.embed) .aist-rz[data-dir="se"]{right:0;bottom:0;width:14px;height:14px;cursor:nwse-resize}',
    '@media(max-width:640px){#aistPanel:not(.embed) .aist-rz[data-dir="e"],#aistPanel:not(.embed) .aist-rz[data-dir="w"],#aistPanel:not(.embed) .aist-rz[data-dir="nw"],#aistPanel:not(.embed) .aist-rz[data-dir="ne"],#aistPanel:not(.embed) .aist-rz[data-dir="sw"],#aistPanel:not(.embed) .aist-rz[data-dir="se"]{display:none}#aistPanel:not(.embed) .aist-rz[data-dir="n"],#aistPanel:not(.embed) .aist-rz[data-dir="s"]{height:14px}}',
    '#aistPanel .aist-modes{display:flex;gap:6px;padding:9px 14px 0;flex-wrap:wrap}',
    '#aistPanel .aist-mode{border:1px solid var(--aist-bd);background:var(--aist-bg2);color:var(--aist-mut);font:700 12.5px/1 inherit;padding:6px 11px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}',
    '#aistPanel .aist-mode:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-mode.on{background:var(--aist-brand);border-color:var(--aist-brand);color:#fff}',
    '#aistPanel .aist-mode[hidden]{display:none}',
    /* 思考强度分段控件（v1.5.251）：关闭 / 轻度 / 标准 / 深度，深度档高亮为紫色渐变 */
    '#aistPanel .aist-efforts{display:flex;align-items:center;gap:5px;padding:7px 14px 0;flex-wrap:wrap}',
    '#aistPanel .aist-efforts-t{font-size:11px;font-weight:800;color:var(--aist-dim);letter-spacing:.02em;margin-right:1px;white-space:nowrap}',
    '#aistPanel .aist-eff{border:1px solid var(--aist-bd);background:transparent;color:var(--aist-mut);font:700 11.5px/1 inherit;padding:4px 9px;border-radius:999px;cursor:pointer;display:inline-flex;align-items:center;gap:3px}',
    '#aistPanel .aist-eff:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-eff.on{background:var(--aist-soft);border-color:color-mix(in srgb,var(--aist-brand) 45%,transparent);color:var(--aist-brand-ink)}',
    '#aistPanel .aist-eff[data-aist-effort="max"].on{background:linear-gradient(135deg,#6d28d9,#2563eb);border-color:transparent;color:#fff}',
    '#aistPanel .aist-eff[data-aist-effort="off"].on{background:var(--aist-bg3);border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-thinking{color:var(--aist-brand-ink);font-weight:600}',
    '#aistPanel .aist-think-t{display:inline-block;vertical-align:middle}',
    '#aistPanel .aist-tag-eff{color:var(--aist-brand-ink);border-color:color-mix(in srgb,var(--aist-brand) 35%,var(--aist-bd));background:var(--aist-soft)}',
    '#aistPanel .aist-diag{border:1px solid color-mix(in srgb,var(--aist-brand) 28%,var(--aist-bd));background:linear-gradient(160deg,color-mix(in srgb,var(--aist-brand) 7%,var(--aist-bg)),var(--aist-bg) 58%);border-radius:12px;padding:11px 12px;margin-bottom:9px}',
    '#aistPanel .aist-diag-h{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:800;color:var(--aist-brand-ink);margin-bottom:5px}',
    '#aistPanel .aist-diag-data{font-size:11.5px;color:var(--aist-mut);line-height:1.6;margin-bottom:2px}',
    '#aistPanel .aist-diag-lab{font-size:11px;font-weight:800;color:var(--aist-dim);letter-spacing:.02em;margin:8px 0 4px}',
    '#aistPanel .aist-diag-chips{display:flex;flex-wrap:wrap;gap:5px}',
    '#aistPanel .aist-diag-chip{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:700 11.5px/1.3 inherit;padding:4px 9px;border-radius:999px;cursor:pointer;text-align:left}',
    '#aistPanel .aist-diag-chip:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-plan{margin:0;padding-left:18px;font-size:12.5px;line-height:1.65;color:var(--aist-ink)}',
    '#aistPanel .aist-causes{margin:0;padding-left:18px;font-size:12.5px;line-height:1.65;color:var(--aist-mut)}',
    '#aistPanel .aist-diag-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}',
    '#aistPanel .aist-diag-acts button{border:1px solid color-mix(in srgb,var(--aist-brand) 34%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:700 12px/1.3 inherit;padding:6px 10px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-diag-acts button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-dg-acts{margin-top:7px}',
    '#aistPanel .aist-bar{display:flex;align-items:center;gap:8px;padding:8px 14px 9px;border-bottom:1px solid var(--aist-bd);flex-wrap:wrap}',
    '#aistPanel .aist-bar:empty{display:none}',
    '#aistPanel .aist-ctxchip{display:inline-flex;align-items:center;gap:5px;max-width:100%;font-size:11.5px;font-weight:700;color:var(--aist-mut);background:var(--aist-bg2);border:1px solid var(--aist-bd);padding:3px 9px;border-radius:999px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#aistPanel .aist-bar select{font:600 12px/1.2 inherit;color:var(--aist-ink);background:var(--aist-bg2);border:1px solid var(--aist-bd);border-radius:8px;padding:4px 6px;max-width:170px}',
    '#aistPanel .aist-mem{font-size:11.5px;font-weight:700;color:var(--aist-ok);background:color-mix(in srgb,var(--aist-ok) 10%,transparent);border:1px solid color-mix(in srgb,var(--aist-ok) 22%,transparent);padding:3px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}',
    /* 专属设定入口与面板（称呼 / 阶段 / 目标 / 讲解偏好 + 学习画像 + 长期记忆管理） */
    '#aistPanel .aist-prof{font-size:11.5px;font-weight:700;color:var(--aist-brand-ink);background:var(--aist-soft);border:1px solid color-mix(in srgb,var(--aist-brand) 24%,transparent);padding:3px 9px;border-radius:999px;cursor:pointer;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}',
    '#aistPanel .aist-prof:hover{border-color:var(--aist-brand)}',
    '#aistPanel .aist-pf-h{font-weight:800;font-size:13.5px;margin-bottom:2px}',
    '#aistPanel .aist-pf-sub{font-size:11px;color:var(--aist-dim);margin-bottom:8px;line-height:1.5}',
    '#aistPanel .aist-pf-row{display:flex;align-items:center;gap:8px;margin:0 0 6px}',
    '#aistPanel .aist-pf-row label{flex:none;width:64px;font-size:12px;font-weight:700;color:var(--aist-mut)}',
    '#aistPanel .aist-pf-in{flex:1;min-width:0;font:600 12.5px/1.4 inherit;color:var(--aist-ink);background:var(--aist-bg);border:1px solid var(--aist-bd2);border-radius:8px;padding:5px 8px;outline:none}',
    '#aistPanel .aist-pf-in:focus{border-color:var(--aist-brand)}',
    '#aistPanel .aist-pf-chks{display:flex;flex-wrap:wrap;gap:6px 12px;margin:2px 0 8px}',
    '#aistPanel .aist-pf-chk{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:var(--aist-mut);cursor:pointer}',
    '#aistPanel .aist-pf-chk input{accent-color:var(--aist-brand);margin:0}',
    '#aistPanel .aist-pf-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px}',
    '#aistPanel .aist-pf-save{border:0;background:linear-gradient(135deg,#2563eb,#0d9488);color:#fff;font:800 12px/1 inherit;padding:7px 13px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-pf-save:disabled{opacity:.6;cursor:not-allowed}',
    '#aistPanel .aist-pf-note{font-size:11.5px;font-weight:700;color:var(--aist-ok)}',
    '#aistPanel .aist-pf-note.bad{color:var(--aist-bad)}',
    '#aistPanel .aist-pf-sec{margin-top:10px;padding-top:8px;border-top:1px dashed var(--aist-bd)}',
    '#aistPanel .aist-pf-sech{font-size:12px;font-weight:800;color:var(--aist-ink);margin-bottom:4px}',
    '#aistPanel .aist-pf-empty{font-size:11.5px;color:var(--aist-dim);line-height:1.55}',
    '#aistPanel .aist-pf-pills{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px}',
    '#aistPanel .aist-pf-pill{font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--aist-bg3);color:var(--aist-mut)}',
    '#aistPanel .aist-pf-line{font-size:11.5px;color:var(--aist-mut);line-height:1.55;margin-top:2px;word-break:break-word}',
    '#aistPanel .aist-pf-memg{font-size:10.5px;font-weight:800;color:var(--aist-dim);letter-spacing:.04em;margin:6px 0 1px}',
    '#aistPanel .aist-pf-memg:first-child{margin-top:0}',
    '#aistPanel .aist-pf-memfull{margin-left:6px;font-size:10.5px;font-weight:700;color:var(--aist-mut)}',
    '#aistPanel .aist-pf-mem{display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px dotted var(--aist-bd)}',
    '#aistPanel .aist-pf-memt{flex:1;min-width:0;font-size:12px;color:var(--aist-ink);line-height:1.45;word-break:break-word}',
    '#aistPanel .aist-pf-memadd{display:flex;gap:6px;margin-top:6px}',
    '#aistPanel .aist-pf-add{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:700 11.5px/1.2 inherit;padding:5px 10px;border-radius:999px;cursor:pointer;flex:none}',
    '#aistPanel .aist-pf-add:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-bar-sp{flex:1}',
    '#aistPanel .aist-msgs-wrap{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}',
    '#aistPanel .aist-msgs{flex:1;min-height:0;overflow-y:auto;padding:14px 14px 8px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain;background:var(--aist-bg)}',
    /* 回到底部：用户上翻阅读历史时浮在消息区底部，不抢内容、不随重绘丢失 */
    '#aistPanel .aist-tobottom{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:6;display:inline-flex;align-items:center;gap:4px;border:1px solid var(--aist-bd2);background:var(--aist-bg);color:var(--aist-brand-ink);font:700 12px/1 inherit;padding:7px 13px;border-radius:999px;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.16);white-space:nowrap}',
    '#aistPanel .aist-tobottom:hover{background:var(--aist-soft);border-color:var(--aist-brand)}',
    '#aistPanel .aist-tobottom[hidden]{display:none}',
    '#aistPanel .aist-row{display:flex;gap:8px;align-items:flex-start}',
    '#aistPanel .aist-row.u{justify-content:flex-end}',
    '#aistPanel .aist-ava{flex:none;width:26px;height:26px;border-radius:8px;background:linear-gradient(135deg,#2563eb,#0d9488);color:#fff;font-size:13px;display:inline-flex;align-items:center;justify-content:center;margin-top:2px}',
    '#aistPanel .aist-bub{padding:9px 12px;border-radius:14px;max-width:calc(100% - 36px);word-break:break-word;font-size:13.5px;line-height:1.7}',
    '#aistPanel .aist-bub.u{background:var(--aist-brand);color:#fff;border-bottom-right-radius:5px;max-width:86%}',
    '#aistPanel .aist-bub.a{background:var(--aist-bg2);border:1px solid var(--aist-bd);border-bottom-left-radius:5px;color:var(--aist-ink)}',
    '#aistPanel .aist-bub.a.err{background:var(--bad-soft,#ffeaed);border-color:color-mix(in srgb,var(--aist-bad) 25%,transparent);color:var(--aist-bad)}',
    '#aistPanel .aist-bub.a.welcome{background:var(--aist-bg2);border-style:dashed}',
    '#aistPanel .aist-bub b{font-weight:800}',
    '#aistPanel .aist-bub code{font-family:var(--font-mono,ui-monospace,Menlo,Consolas,monospace);font-size:12.5px;background:var(--aist-bg3);border-radius:5px;padding:1px 5px}',
    '#aistPanel .aist-ul,#aistPanel .aist-ol{margin:4px 0;padding-left:19px}',
    '#aistPanel .aist-ul li,#aistPanel .aist-ol li{margin:2px 0}',
    '#aistPanel .aist-h{font-weight:800;margin:3px 0 1px}',
    '#aistPanel .aist-acts{display:flex;gap:6px;margin-top:7px;flex-wrap:wrap}',
    '#aistPanel .aist-act{border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11.5px/1 inherit;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-act:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-act.ok{color:var(--aist-ok);border-color:color-mix(in srgb,var(--aist-ok) 35%,var(--aist-bd))}',
    '#aistPanel .aist-fb{border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11.5px/1 inherit;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-fb:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-fb.up.on{color:var(--aist-ok);border-color:color-mix(in srgb,var(--aist-ok) 45%,var(--aist-bd));background:color-mix(in srgb,var(--aist-ok) 10%,transparent)}',
    '#aistPanel .aist-fb.down.on{color:var(--aist-bad);border-color:color-mix(in srgb,var(--aist-bad) 45%,var(--aist-bd));background:color-mix(in srgb,var(--aist-bad) 9%,transparent)}',
    '#aistPanel .aist-rex{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:6px;padding:7px 8px;border:1px dashed var(--aist-bd2);border-radius:10px;background:var(--aist-bg)}',
    '#aistPanel .aist-rex-t{font-size:11.5px;font-weight:700;color:var(--aist-mut)}',
    '#aistPanel .aist-rex button{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 12px/1.3 inherit;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-rex button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-send.stop{background:linear-gradient(135deg,#64748b,#475569)}',
    '#aistPanel .aist-refmark{color:var(--aist-brand-ink);font-weight:700;font-size:12px;cursor:pointer;border-bottom:1px dotted currentColor;border-radius:3px;padding:0 1px}',
    '#aistPanel .aist-refmark:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-tips{margin:7px 0 0;padding:0 0 0 2px;list-style:none;display:flex;flex-direction:column;gap:4px}',
    '#aistPanel .aist-tips li{position:relative;padding-left:16px;font-size:12.5px;color:var(--aist-mut);line-height:1.6}',
    '#aistPanel .aist-tips li::before{content:"✦";position:absolute;left:0;top:0;color:var(--aist-brand);font-size:11px}',
    '#aistPanel .aist-refs{margin-top:8px;padding-top:7px;border-top:1px dashed var(--aist-bd);font-size:11.5px;color:var(--aist-dim);line-height:1.7}',
    '#aistPanel .aist-refs b{color:var(--aist-mut);font-weight:700}',
    '#aistPanel .aist-refs span{display:inline-block;margin-right:6px;background:var(--aist-bg3);border-radius:6px;padding:1px 6px;color:var(--aist-mut);max-width:100%;cursor:pointer;transition:background .15s,color .15s}',
    '#aistPanel .aist-refs span:hover{color:var(--aist-ink)}',
    '#aistPanel .aist-refs span.hit{background:var(--aist-soft);color:var(--aist-brand-ink);box-shadow:0 0 0 1px color-mix(in srgb,var(--aist-brand) 55%,transparent) inset}',
    '#aistPanel .aist-rem{margin-top:6px;font-size:11.5px;font-weight:700;color:var(--aist-ok)}',
    '#aistPanel .aist-tag{display:inline-block;margin-left:6px;font-size:10.5px;font-weight:700;color:var(--aist-dim);border:1px solid var(--aist-bd);border-radius:5px;padding:0 4px;vertical-align:1px}',
    '#aistPanel .aist-fu{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
    '#aistPanel .aist-fu button{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 12px/1.3 inherit;padding:5px 9px;border-radius:999px;cursor:pointer;text-align:left}',
    '#aistPanel .aist-fu button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-retry{margin-left:6px;border:1px solid currentColor;background:transparent;color:inherit;font:700 12px/1 inherit;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-dots{display:inline-flex;gap:3px;vertical-align:middle;margin-right:4px}',
    '#aistPanel .aist-dots i{width:5px;height:5px;border-radius:50%;background:var(--aist-brand);display:inline-block;animation:aistDot 1s infinite ease-in-out}',
    '#aistPanel .aist-dots i:nth-child(2){animation-delay:.15s}',
    '#aistPanel .aist-dots i:nth-child(3){animation-delay:.3s}',
    '@keyframes aistDot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}',
    /* 流式输出：逐字显示时的光标 + 中断/停止提示 */
    '#aistPanel .aist-caret{display:inline-block;width:6px;height:1em;margin-left:2px;vertical-align:-2px;border-radius:1px;background:var(--aist-brand);animation:aistCaret 1s steps(2,start) infinite}',
    '@keyframes aistCaret{0%,100%{opacity:1}50%{opacity:0}}',
    '#aistPanel .aist-rem.err{color:var(--aist-bad)}',
    '#aistPanel .aist-rem .aist-retry{margin-left:4px;border:1px solid currentColor;background:transparent;color:inherit;font:700 12px/1 inherit;padding:3px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-pq{border:1px solid var(--aist-bd);border-radius:12px;padding:9px 10px;margin-top:8px;background:var(--aist-bg)}',
    '#aistPanel .aist-pq:first-child{margin-top:0}',
    '#aistPanel .aist-pq-h{font-size:11px;font-weight:800;color:var(--aist-brand-ink);letter-spacing:.04em;margin-bottom:3px}',
    '#aistPanel .aist-pq-stem{font-weight:700;font-size:13.5px;line-height:1.65}',
    '#aistPanel .aist-pq-opts{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:3px}',
    '#aistPanel .aist-pq-opts li{font-size:13px;color:var(--aist-mut);display:flex;gap:6px;line-height:1.6}',
    '#aistPanel .aist-pq-opts li b{flex:none;width:18px;height:18px;border-radius:50%;border:1px solid var(--aist-bd2);font-size:11px;display:inline-flex;align-items:center;justify-content:center;color:var(--aist-mut);margin-top:2px}',
    '#aistPanel .aist-pq-det{margin-top:7px;border-top:1px dashed var(--aist-bd);padding-top:6px}',
    '#aistPanel .aist-pq-det summary{cursor:pointer;font-size:12.5px;font-weight:700;color:var(--aist-brand-ink);list-style:none}',
    '#aistPanel .aist-pq-det summary::-webkit-details-marker{display:none}',
    '#aistPanel .aist-pq-det summary::before{content:"▸ ";display:inline-block;transition:transform .15s}',
    '#aistPanel .aist-pq-det[open] summary::before{transform:rotate(90deg)}',
    '#aistPanel .aist-pq-ans{margin-top:5px;font-size:12.5px;font-weight:800;color:var(--aist-ok)}',
    '#aistPanel .aist-pq-exp{margin-top:3px;font-size:12.5px;color:var(--aist-mut);line-height:1.65}',
    /* 出题自测：选项可点击作答，立即反馈对错并展开解析 */
    '#aistPanel .aist-pq-opts li[data-aist-pick]{cursor:pointer;border-radius:8px;padding:2px 5px;margin:0 -5px;transition:background .15s}',
    '#aistPanel .aist-pq-opts li[data-aist-pick]:hover,#aistPanel .aist-pq-opts li[data-aist-pick]:focus-visible{background:var(--aist-bg3);outline:none}',
    '#aistPanel .aist-pq-opts li.ok{color:var(--aist-ok);font-weight:700}',
    '#aistPanel .aist-pq-opts li.ok b{border-color:var(--aist-ok);background:var(--aist-ok);color:#fff}',
    '#aistPanel .aist-pq-opts li.bad{color:var(--aist-bad);font-weight:700}',
    '#aistPanel .aist-pq-opts li.bad b{border-color:var(--aist-bad);background:var(--aist-bad);color:#fff}',
    '#aistPanel .aist-pq-opts li.dim{opacity:.55}',
    '#aistPanel .aist-pq-res{margin-top:6px;font-size:12.5px;font-weight:800}',
    '#aistPanel .aist-pq-res.ok{color:var(--aist-ok)}',
    '#aistPanel .aist-pq-res.bad{color:var(--aist-bad)}',
    '#aistPanel .aist-pq-score{margin-top:9px;padding-top:7px;border-top:1px dashed var(--aist-bd);font-size:11.5px;font-weight:700;color:var(--aist-mut);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}',
    '#aistPanel .aist-redo{border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11px/1 inherit;padding:4px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-redo:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    /* 个性化出题：结果气泡顶部「薄弱点专项」标注（按画像/近期错题生成的变式题） */
    '#aistPanel .aist-pbadge{display:inline-flex;align-items:center;gap:4px;margin:0 0 8px;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:800;line-height:1.4;background:color-mix(in srgb,var(--aist-brand) 12%,transparent);color:var(--aist-brand-ink);border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd))}',
    '#aistPanel .aist-why{margin-top:6px;border:1px solid color-mix(in srgb,var(--aist-bad) 32%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-ink);font:700 11.5px/1.2 inherit;padding:5px 10px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-why:hover{border-color:var(--aist-bad)}',
    /* 简答题看完参考答案后自评：掌握了 / 还没掌握（没掌握可让 AI 再讲一遍） */
    '#aistPanel .aist-self{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;padding-top:7px;border-top:1px dashed var(--aist-bd)}',
    '#aistPanel .aist-self-t{font-size:11.5px;font-weight:700;color:var(--aist-mut)}',
    '#aistPanel .aist-self-btn{border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11.5px/1.2 inherit;padding:5px 10px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-self-btn:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-self-btn.ok.on{color:var(--aist-ok);border-color:color-mix(in srgb,var(--aist-ok) 45%,var(--aist-bd));background:color-mix(in srgb,var(--aist-ok) 10%,transparent)}',
    '#aistPanel .aist-self-btn.no.on{color:var(--aist-bad);border-color:color-mix(in srgb,var(--aist-bad) 45%,var(--aist-bd));background:color-mix(in srgb,var(--aist-bad) 9%,transparent)}',
    '#aistPanel .aist-self-rex{margin-top:7px}',
    '#aistPanel .aist-self-rex[hidden]{display:none}',
    '#aistPanel .aist-self-rex button{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 12px/1.3 inherit;padding:5px 10px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-self-rex button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-sugs{display:flex;gap:6px;padding:0 14px 8px;flex-wrap:wrap}',
    '#aistPanel .aist-sugs:empty{display:none}',
    /* 错题重练入口（出题模式下方，答错/没掌握自动收入错题本） */
    '#aistPanel .aist-sug-wrong{border-color:color-mix(in srgb,var(--aist-bad) 42%,var(--aist-bd));color:var(--aist-bad);font-weight:700}',
    '#aistPanel .aist-sug-wrong:hover{border-color:var(--aist-bad)}',
    /* 错题本管理面板（查看 / 单条移除 / 复制全部 / 清空 / 开始重练） */
    '#aistPanel .aist-wb-h{font-weight:700;font-size:13px;margin-bottom:6px}',
    '#aistPanel .aist-wb-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}',
    '#aistPanel .aist-wb-item{display:flex;align-items:flex-start;gap:8px;padding:6px 8px;border:1px solid var(--aist-bd);border-radius:10px;background:var(--aist-bg)}',
    '#aistPanel .aist-wb-q{flex:1;min-width:0;font-size:12.5px;line-height:1.45;color:var(--aist-ink)}',
    '#aistPanel .aist-wb-tag{display:inline-block;margin-right:5px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:700;background:var(--aist-soft);color:var(--aist-mut)}',
    '#aistPanel .aist-wb-tag.sub{background:color-mix(in srgb,var(--aist-brand) 12%,transparent);color:var(--aist-brand-ink)}',
    /* 错题本顶部统计汇总：题型构成分段条 + 科目分布横条 + 优先重练建议 */
    '#aistPanel .aist-wb-sum{margin:0 0 8px;padding:8px 10px;border:1px solid var(--aist-bd);border-radius:10px;background:var(--aist-bg3);display:flex;flex-direction:column;gap:5px}',
    '#aistPanel .aist-wb-sum-l{font-size:10.5px;font-weight:800;color:var(--aist-dim);letter-spacing:.04em}',
    '#aistPanel .aist-wb-segbar{display:flex;height:8px;border-radius:999px;overflow:hidden;background:var(--aist-bg);gap:1px}',
    '#aistPanel .aist-wb-seg{display:block;height:100%;min-width:2px}',
    '#aistPanel .aist-wb-seg.single,#aistPanel .aist-wb-dot.single{background:var(--aist-brand)}',
    '#aistPanel .aist-wb-seg.short,#aistPanel .aist-wb-dot.short{background:var(--aist-amber)}',
    '#aistPanel .aist-wb-legend{display:flex;flex-wrap:wrap;gap:3px 10px;font-size:11px;font-weight:700;color:var(--aist-mut)}',
    '#aistPanel .aist-wb-lg{display:inline-flex;align-items:center;gap:4px;min-width:0}',
    '#aistPanel .aist-wb-dot{display:inline-block;flex:none;width:7px;height:7px;border-radius:2px}',
    '#aistPanel .aist-wb-sum-sub{display:flex;flex-direction:column;gap:3px;margin-top:1px}',
    '#aistPanel .aist-wb-brow{display:flex;align-items:center;gap:6px;font-size:11px;line-height:1.4;color:var(--aist-ink);min-width:0}',
    '#aistPanel .aist-wb-bn{flex:none;width:72px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#aistPanel .aist-wb-bt{flex:1;min-width:24px;height:6px;border-radius:999px;background:var(--aist-bg);overflow:hidden}',
    '#aistPanel .aist-wb-bf{display:block;height:100%;border-radius:999px;background:var(--aist-brand);opacity:.82}',
    '#aistPanel .aist-wb-bv{flex:none;font-weight:700;color:var(--aist-mut);font-size:10.5px;white-space:nowrap}',
    '#aistPanel .aist-wb-bmore{font-size:10.5px;color:var(--aist-dim);line-height:1.45}',
    '#aistPanel .aist-wb-sum-tip{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:1px;padding-top:6px;border-top:1px dashed var(--aist-bd);font-size:11.5px;line-height:1.5;color:var(--aist-mut)}',
    '#aistPanel .aist-wb-sum-tip b{color:var(--aist-ink)}',
    '#aistPanel .aist-wb-sum-go{flex:none;border:1px solid color-mix(in srgb,var(--aist-bad) 38%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-bad);font:700 11px/1.2 inherit;padding:4px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}',
    '#aistPanel .aist-wb-sum-go:hover{background:color-mix(in srgb,var(--aist-bad) 8%,transparent)}',
    '#aistPanel .aist-wb-filters{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 7px}',
    '#aistPanel .aist-wb-filters.types{margin-top:-2px}',
    '#aistPanel .aist-wb-filters.types .aist-wbf{border-style:dashed}',
    '#aistPanel .aist-wb-filters.votes{margin-top:-2px}',
    '#aistPanel .aist-wb-filters.votes .aist-wbf{border-style:dotted}',
    '#aistPanel .aist-wbf{border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11px/1.2 inherit;padding:4px 9px;border-radius:999px;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#aistPanel .aist-wbf:hover{border-color:var(--aist-bd2);color:var(--aist-ink)}',
    '#aistPanel .aist-wbf.on{background:var(--aist-brand);border-color:var(--aist-brand);color:#fff}',
    '#aistPanel .aist-wb-flt{font-size:11px;font-weight:700;color:var(--aist-mut);margin:0 0 6px}',
    '#aistPanel .aist-wb-a{font-size:11.5px;color:var(--aist-mut);margin-top:2px;word-break:break-word}',
    '#aistPanel .aist-wb-del{flex:none;border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 11px/1.2 inherit;padding:4px 8px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-wb-del:hover{color:var(--aist-bad);border-color:var(--aist-bad)}',
    /* 我的反馈：每条右侧快捷操作（再问一次 / 换个讲法 / 移除） */
    '#aistPanel .aist-fb-ops{flex:none;display:flex;flex-direction:column;gap:4px;align-items:stretch}',
    '#aistPanel .aist-fb-op{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 11px/1.2 inherit;padding:4px 8px;border-radius:999px;cursor:pointer;white-space:nowrap}',
    '#aistPanel .aist-fb-op:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-fb-op.rex{border-color:color-mix(in srgb,var(--aist-bad) 30%,var(--aist-bd));color:var(--aist-bad)}',
    '#aistPanel .aist-fb-op.rex:hover{background:color-mix(in srgb,var(--aist-bad) 8%,transparent)}',
    '#aistPanel .aist-fb-op.done{border-color:color-mix(in srgb,var(--aist-ok) 32%,var(--aist-bd));color:var(--aist-ok)}',
    '#aistPanel .aist-fb-op.done:hover{background:color-mix(in srgb,var(--aist-ok) 8%,transparent)}',
    '#aistPanel .aist-fb-op.done.on{background:color-mix(in srgb,var(--aist-ok) 13%,transparent)}',
    '#aistPanel .aist-wb-item.done .aist-wb-q{opacity:.74}',
    '#aistPanel .aist-fb-done{display:inline-block;margin-right:5px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:700;color:var(--aist-ok);background:color-mix(in srgb,var(--aist-ok) 12%,transparent)}',
    '#aistPanel .aist-wb-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}',
    '#aistPanel .aist-wb-acts button{border:1px solid color-mix(in srgb,var(--aist-brand) 30%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 11.5px/1.3 inherit;padding:5px 10px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-wb-acts button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-wb-empty{font-size:12px;color:var(--aist-mut);line-height:1.6}',
    '#aistPanel .aist-fb-tag{display:inline-block;margin-right:5px;padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:700;background:var(--aist-soft);color:var(--aist-mut)}',
    '#aistPanel .aist-fb-tag.up{color:var(--aist-ok);background:color-mix(in srgb,var(--aist-ok) 10%,transparent)}',
    '#aistPanel .aist-fb-tag.down{color:var(--aist-bad);background:color-mix(in srgb,var(--aist-bad) 9%,transparent)}',
    '#aistPanel .aist-sug-fb{border-color:color-mix(in srgb,var(--aist-brand) 38%,var(--aist-bd));color:var(--aist-brand-ink)}',
    '#aistPanel .aist-sug-fb:hover{border-color:var(--aist-brand)}',
    /* 练习统计入口与统计面板（累计 / 今日 / 按科目 / 最近 7 次） */
    '#aistPanel .aist-sug-stat{border-color:color-mix(in srgb,var(--aist-brand) 38%,var(--aist-bd));color:var(--aist-brand-ink)}',
    '#aistPanel .aist-sug-stat:hover{border-color:var(--aist-brand)}',
    '#aistPanel .aist-stat-sum{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 7px}',
    '#aistPanel .aist-stat-pill{font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:var(--aist-bg3);color:var(--aist-mut)}',
    '#aistPanel .aist-stat-today{font-size:12px;font-weight:700;color:var(--aist-mut);margin-bottom:4px;line-height:1.5}',
    '#aistPanel .aist-stat-sec{font-size:11px;font-weight:800;color:var(--aist-dim);margin:8px 0 3px;letter-spacing:.04em}',
    '#aistPanel .aist-stat-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px}',
    '#aistPanel .aist-stat-list li{display:flex;gap:8px;align-items:baseline;font-size:12px;line-height:1.5}',
    '#aistPanel .aist-stat-k{flex:none;min-width:44px;max-width:104px;font-weight:700;color:var(--aist-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#aistPanel .aist-stat-v{color:var(--aist-mut);min-width:0;word-break:break-word;flex:1}',
    '#aistPanel .aist-stat-weak{margin:2px 0 8px;padding:8px 10px;border:1px dashed color-mix(in srgb,var(--aist-brand) 38%,var(--aist-bd));border-radius:10px;background:color-mix(in srgb,var(--aist-brand) 5%,transparent);display:flex;flex-direction:column;gap:6px}',
    '#aistPanel .aist-stat-weak-h{font-size:12px;font-weight:800;color:var(--aist-ink);line-height:1.45;word-break:break-word}',
    '#aistPanel .aist-stat-weak-n{font-weight:600;color:var(--aist-mut);margin-left:4px}',
    '#aistPanel .aist-stat-weak-acts{display:flex;flex-wrap:wrap;gap:6px}',
    '#aistPanel .aist-stat-go{flex:none;border:1px solid color-mix(in srgb,var(--aist-brand) 32%,var(--aist-bd));background:var(--aist-bg);color:var(--aist-brand-ink);font:600 11.5px/1.3 inherit;padding:4px 9px;border-radius:999px;cursor:pointer;white-space:nowrap}',
    '#aistPanel .aist-stat-go:hover{background:var(--aist-soft);border-color:var(--aist-brand)}',
    '#aistPanel .aist-stat-go.sm{font-size:11px;padding:3px 8px}',
    '#aistPanel .aist-stat-pill.streak{background:color-mix(in srgb,var(--aist-brand) 13%,var(--aist-bg3));color:var(--aist-brand-ink)}',
    /* 近 7 天练习柱状图：每天一列，今日高亮，空白日为浅色底槽 */
    '#aistPanel .aist-stat-sec-n{font-weight:600;color:var(--aist-mut);margin-left:6px;letter-spacing:0}',
    '#aistPanel .aist-stat-week{display:flex;gap:5px;align-items:flex-end;margin:2px 0 4px}',
    '#aistPanel .aist-stat-bar{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px}',
    '#aistPanel .aist-stat-bar-track{width:100%;max-width:28px;height:38px;display:flex;align-items:flex-end;justify-content:center;border-radius:7px;background:var(--aist-bg3);padding:3px}',
    '#aistPanel .aist-stat-bar-fill{display:block;width:100%;border-radius:4px;background:var(--aist-brand)}',
    '#aistPanel .aist-stat-bar.zero .aist-stat-bar-track{background:color-mix(in srgb,var(--aist-bg3) 55%,transparent)}',
    '#aistPanel .aist-stat-bar.today .aist-stat-bar-track{outline:1.5px solid color-mix(in srgb,var(--aist-brand) 55%,transparent);outline-offset:1px}',
    '#aistPanel .aist-stat-bar-n{font-size:10px;font-weight:800;line-height:1.2;min-height:12px;color:var(--aist-brand-ink)}',
    '#aistPanel .aist-stat-bar.zero .aist-stat-bar-n{visibility:hidden}',
    '#aistPanel .aist-stat-bar-d{font-size:10px;font-weight:700;line-height:1.2;color:var(--aist-dim)}',
    '#aistPanel .aist-stat-bar.today .aist-stat-bar-d{color:var(--aist-brand-ink)}',
    /* 柱子可点击查看当天明细：悬停/选中/聚焦反馈 */
    '#aistPanel button.aist-stat-bar{appearance:none;-webkit-appearance:none;border:0;background:transparent;padding:2px 0;margin:0;font:inherit;color:inherit;cursor:pointer;border-radius:8px}',
    '#aistPanel button.aist-stat-bar:hover .aist-stat-bar-track{background:var(--aist-soft)}',
    '#aistPanel button.aist-stat-bar:focus-visible{outline:2px solid var(--aist-brand);outline-offset:1px}',
    '#aistPanel .aist-stat-bar.sel .aist-stat-bar-track{outline:2px solid var(--aist-brand);outline-offset:1px;background:var(--aist-soft)}',
    '#aistPanel .aist-stat-bar.sel .aist-stat-bar-d{color:var(--aist-brand-ink)}',
    '#aistPanel .aist-stat-daydet{margin:2px 0 4px;padding:5px 9px;border-radius:8px;background:var(--aist-bg3);font-size:11.5px;font-weight:600;color:var(--aist-ink);line-height:1.5;word-break:break-word}',
    '#aistPanel .aist-stat-daydet.hint{background:transparent;padding:0 2px;color:var(--aist-dim);font-weight:500}',
    '#aistPanel .aist-stat-daydet.zero{color:var(--aist-mut);font-weight:500}',
    '#aistPanel .aist-stat-daysubs{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:0 0 5px}',
    '#aistPanel .aist-stat-daysubs-h{font-size:10.5px;font-weight:800;color:var(--aist-dim)}',
    '#aistPanel .aist-stat-daysub{display:inline-block;max-width:100%;padding:1px 7px;border-radius:999px;background:var(--aist-soft);border:1px solid var(--aist-bd);font-size:10.5px;font-weight:700;color:var(--aist-brand-ink);line-height:1.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#aistPanel .aist-stat-note{margin-top:7px;font-size:11px;color:var(--aist-dim);line-height:1.5}',
    /* 诊断档案（历次学习诊断：正确率走势、与上次对比、薄弱点与计划） */
    '#aistPanel .aist-dg-trend{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;font-size:11.5px;font-weight:600;color:var(--aist-mut);background:var(--aist-bg2);border:1px solid var(--aist-bd);border-radius:9px;padding:5px 9px;margin-bottom:6px;line-height:1.55;word-break:break-word}',
    '#aistPanel .aist-dg-trend-l{font-size:10.5px;font-weight:800;color:var(--aist-dim)}',
    '#aistPanel .aist-dg-trend b{color:var(--aist-brand-ink);font-weight:800}',
    '#aistPanel .aist-dg-list{display:flex;flex-direction:column;gap:6px}',
    '#aistPanel .aist-dg-item{border:1px solid var(--aist-bd);border-radius:10px;padding:7px 9px;background:var(--aist-bg)}',
    '#aistPanel .aist-dg-top{display:flex;align-items:center;gap:6px;margin-bottom:5px}',
    '#aistPanel .aist-dg-time{font-size:12px;font-weight:800;color:var(--aist-ink)}',
    '#aistPanel .aist-dg-now{font-size:10px;font-weight:800;padding:1px 6px;border-radius:999px;background:var(--aist-soft);color:var(--aist-brand-ink)}',
    '#aistPanel .aist-dg-del{margin-left:auto;border:1px solid var(--aist-bd);background:var(--aist-bg);color:var(--aist-mut);font:600 10.5px/1.2 inherit;padding:2px 7px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-dg-del:hover{color:var(--aist-bad);border-color:color-mix(in srgb,var(--aist-bad) 40%,var(--aist-bd))}',
    '#aistPanel .aist-dg-delta{font-size:11px;font-weight:600;color:var(--aist-mut);margin-top:2px;line-height:1.5;word-break:break-word}',
    '#aistPanel .aist-dg-det{margin-top:5px;font-size:12px}',
    '#aistPanel .aist-dg-det summary{cursor:pointer;font-size:11.5px;font-weight:700;color:var(--aist-brand-ink)}',
    /* 同步状态提示：已同步时间 / 待同步项 / 失败重试 */
    '#aistPanel .aist-sync{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px;font-size:11.5px;line-height:1.5;color:var(--aist-mut)}',
    '#aistPanel .aist-sync.ok{color:var(--aist-ok)}',
    '#aistPanel .aist-sync.bad{color:var(--aist-bad)}',
    '#aistPanel .aist-sync-t{min-width:0;word-break:break-word}',
    '#aistPanel .aist-sync button{flex:none;border:1px solid currentColor;background:var(--aist-bg);color:inherit;font:600 11px/1.2 inherit;padding:3px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-sync button:hover{background:var(--aist-soft)}',
    '#aistPanel .aist-sug{border:1px dashed var(--aist-bd2);background:transparent;color:var(--aist-mut);font:600 12px/1.3 inherit;padding:5px 9px;border-radius:999px;cursor:pointer}',
    '#aistPanel .aist-sug:hover{border-style:solid;border-color:var(--aist-brand);color:var(--aist-brand-ink);background:var(--aist-soft)}',
    '#aistPanel .aist-in{display:flex;gap:8px;align-items:flex-end;padding:9px 12px 10px;border-top:1px solid var(--aist-bd);background:var(--aist-bg)}',
    '#aistPanel .aist-in textarea{flex:1;min-height:40px;max-height:120px;resize:none;border:1px solid var(--aist-bd2);border-radius:12px;background:var(--aist-bg2);color:var(--aist-ink);font:500 13.5px/1.5 inherit;padding:9px 11px;outline:none}',
    '#aistPanel .aist-in textarea:focus{border-color:var(--aist-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--aist-brand) 16%,transparent);background:var(--aist-bg)}',
    '#aistPanel .aist-in textarea::placeholder{color:var(--aist-dim)}',
    '#aistPanel .aist-send{flex:none;height:40px;padding:0 15px;border:0;border-radius:12px;background:linear-gradient(135deg,#2563eb,#0d9488);color:#fff;font:800 13.5px/1 inherit;cursor:pointer}',
    '#aistPanel .aist-send:disabled{opacity:.5;cursor:not-allowed}',
    '#aistPanel .aist-foot{display:flex;align-items:center;gap:8px;padding:6px 14px 8px;font-size:11px;color:var(--aist-dim);line-height:1.5;border-top:1px solid var(--aist-bd);background:var(--aist-bg2);flex-wrap:wrap}',
    '#aistPanel .aist-foot-note{flex:1;min-width:110px}',
    '#aistPanel .aist-foot-btns{display:inline-flex;gap:10px;white-space:nowrap}',
    '#aistPanel .aist-foot button{border:0;background:transparent;color:var(--aist-dim);font:600 11px/1.4 inherit;cursor:pointer;text-decoration:underline;text-underline-offset:2px;padding:0}',
    '#aistPanel .aist-foot button:hover{color:var(--aist-bad)}',
    '@media(max-width:640px){#aistPanel:not(.embed){left:8px;right:8px;bottom:calc(72px + env(safe-area-inset-bottom,0px));width:auto;max-width:none;height:min(78vh,640px);height:min(78dvh,640px);border-radius:18px}body:not(.has-tabbar) #aistPanel:not(.embed){bottom:calc(12px + env(safe-area-inset-bottom,0px))}}',
    /* 软键盘弹出（JS 给面板加 .kb 并写入 --aist-kb / --aist-kbh）：面板贴到可视区底部、按可视高度收缩，收起推荐条与页脚给消息区让位 */
    'body #aistPanel.kb:not(.embed){bottom:calc(var(--aist-kb,0px) + 8px);height:var(--aist-kbh,min(60vh,560px));transition:opacity .2s ease,transform .22s cubic-bezier(.16,1,.3,1),visibility 0s,height .16s ease,bottom .16s ease}',
    'body #aistPanel.kb:not(.embed) .aist-sugs,body #aistPanel.kb:not(.embed) .aist-foot,body #aistPanel.kb:not(.embed) .aist-efforts{display:none}',
    'body #aistPanel.kb:not(.embed) .aist-head{padding:9px 12px 8px}',
    'body #aistPanel.kb:not(.embed) .aist-head .aist-tt small{display:none}',
    'body #aistPanel.kb:not(.embed) .aist-modes{padding:7px 12px 0}',
    'body #aistPanel.kb:not(.embed) .aist-in{padding:7px 10px calc(7px + env(safe-area-inset-bottom,0px))}',
    '@media(max-width:640px){#aistPanel:not(.embed) .aist-x{width:36px;height:36px}}',
    /* v1.5.234 交互与动效升级：模式切换、消息入场、快捷学习动作、悬浮球呼吸光环 */
    '#aistPanel .aist-mode{transition:background .18s ease,color .18s ease,border-color .18s ease,transform .12s ease,box-shadow .18s ease}',
    '#aistPanel .aist-mode:active{transform:scale(.95)}',
    '#aistPanel .aist-mode.on{box-shadow:0 4px 12px -4px color-mix(in srgb,var(--aist-brand) 62%,transparent)}',
    '#aistPanel .aist-bub{transition:background .18s ease,border-color .18s ease,box-shadow .18s ease}',
    '#aistPanel .aist-bub.u{background:linear-gradient(135deg,var(--aist-brand),color-mix(in srgb,var(--aist-brand) 72%,#0d9488));box-shadow:0 3px 10px -4px color-mix(in srgb,var(--aist-brand) 60%,transparent)}',
    '#aistPanel .aist-bub.a{box-shadow:0 1px 2px rgba(15,23,42,.04)}',
    '#aistPanel .aist-ava{transition:transform .2s ease,box-shadow .2s ease}',
    '#aistPanel .aist-ava.live{animation:aistAva 1.6s ease-in-out infinite}',
    '@keyframes aistAva{0%,100%{box-shadow:0 0 0 0 rgba(37,99,235,.38)}50%{box-shadow:0 0 0 6px rgba(37,99,235,0)}}',
    '#aistPanel .aist-row.aist-new{animation:aistIn .28s cubic-bezier(.16,1,.3,1) both}',
    '@keyframes aistIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    '#aistPanel .aist-quick{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}',
    '#aistPanel .aist-quick-t{font-size:10.5px;font-weight:800;color:var(--aist-dim);letter-spacing:.04em}',
    '#aistPanel .aist-quick button{display:inline-flex;align-items:center;gap:4px;border:1px solid color-mix(in srgb,var(--aist-brand) 26%,var(--aist-bd));background:color-mix(in srgb,var(--aist-brand) 6%,var(--aist-bg));color:var(--aist-brand-ink);font:700 11.5px/1.25 inherit;padding:5px 10px;border-radius:999px;cursor:pointer;transition:transform .14s ease,background .16s ease,border-color .16s ease,box-shadow .16s ease}',
    '#aistPanel .aist-quick button:hover{background:var(--aist-soft);border-color:var(--aist-brand);transform:translateY(-1px);box-shadow:0 4px 10px -4px color-mix(in srgb,var(--aist-brand) 55%,transparent)}',
    '#aistPanel .aist-quick button:active{transform:scale(.96)}',
    '#aistPanel .aist-fu button,#aistPanel .aist-act,#aistPanel .aist-fb,#aistPanel .aist-sug,#aistPanel .aist-send{transition:transform .14s ease,background .16s ease,border-color .16s ease,color .16s ease,box-shadow .16s ease}',
    '#aistPanel .aist-fu button:hover,#aistPanel .aist-act:hover,#aistPanel .aist-fb:hover,#aistPanel .aist-sug:hover{transform:translateY(-1px)}',
    '#aistPanel .aist-send:not(:disabled):active,#aistPanel .aist-act:active,#aistPanel .aist-fu button:active{transform:scale(.96)}',
    '#aistPanel .aist-send:not(:disabled):hover{box-shadow:0 6px 16px -6px color-mix(in srgb,var(--aist-brand) 70%,transparent);filter:saturate(1.08)}',
    '#aistBall::after{content:"";position:absolute;inset:0;border-radius:999px;pointer-events:none;animation:aistRing 3.4s ease-out infinite}',
    '@keyframes aistRing{0%{box-shadow:0 0 0 0 rgba(37,99,235,.42)}70%{box-shadow:0 0 0 14px rgba(37,99,235,0)}100%{box-shadow:0 0 0 0 rgba(37,99,235,0)}}',
    /* 长回答折叠（渐进式披露）：非最新的长回答先折叠成预览，点「展开全文」看完整内容；展开状态按消息键记在 state.unfolded */
    '#aistPanel .aist-fold-btn{display:inline-flex;align-items:center;gap:4px;margin-top:6px;border:1px solid color-mix(in srgb,var(--aist-brand) 26%,var(--aist-bd));background:color-mix(in srgb,var(--aist-brand) 6%,var(--aist-bg));color:var(--aist-brand-ink);font:700 11.5px/1.25 inherit;padding:5px 11px;border-radius:999px;cursor:pointer;transition:transform .14s ease,background .16s ease,border-color .16s ease,box-shadow .16s ease}',
    '#aistPanel .aist-fold-btn:hover{background:var(--aist-soft);border-color:var(--aist-brand);transform:translateY(-1px)}',
    '#aistPanel .aist-fold-btn:active{transform:scale(.96)}',
    '#aistPanel .aist-fold:not(.on) .aist-fold-btn{border-style:dashed;background:transparent;color:var(--aist-mut)}',
    '@media(prefers-reduced-motion:reduce){#aistPanel .aist-fold-btn{transition:none!important}}',
    /* v1.5.257 富文本排版：表格 / 公式 / 符号 / 标题 / 引用 / 代码块 + 气泡精修 */
    '#aistPanel .aist-bub.a{padding:11px 13px;line-height:1.72}',
    '#aistPanel .aist-bub a{color:var(--aist-brand-ink);text-decoration:underline;text-underline-offset:2px;word-break:break-all}',
    '#aistPanel .aist-h{margin:10px 0 4px;padding:2px 0 2px 9px;border-left:3px solid var(--aist-brand);font-weight:800;font-size:13.8px;line-height:1.5;color:var(--aist-ink);background:linear-gradient(90deg,color-mix(in srgb,var(--aist-brand) 9%,transparent),transparent 72%);border-radius:0 6px 6px 0}',
    '#aistPanel .aist-bub>.aist-h:first-child{margin-top:0}',
    '#aistPanel .aist-ul,#aistPanel .aist-ol{margin:5px 0;padding-left:20px}',
    '#aistPanel .aist-ul li::marker,#aistPanel .aist-ol li::marker{color:var(--aist-brand);font-weight:800}',
    '#aistPanel .aist-hr{border:0;border-top:1px dashed var(--aist-bd2);margin:10px 0}',
    '#aistPanel .aist-quote{margin:8px 0;padding:7px 10px;border-left:3px solid color-mix(in srgb,var(--aist-brand) 45%,var(--aist-bd2));background:color-mix(in srgb,var(--aist-brand) 5%,var(--aist-bg3));border-radius:0 9px 9px 0;color:var(--aist-mut);font-size:12.8px;line-height:1.65}',
    '#aistPanel .aist-pre{margin:8px 0;padding:9px 11px;border-radius:10px;background:var(--aist-bg3);border:1px solid var(--aist-bd);overflow-x:auto;font:12px/1.6 var(--font-mono,ui-monospace,Menlo,Consolas,monospace);color:var(--aist-ink);white-space:pre}',
    '#aistPanel .aist-pre code{background:transparent;padding:0;font-size:inherit}',
    /* 对比表格：圆角卡片 + 表头浅品牌底 + 斑马纹 + 窄屏横向滚动不挤压 */
    '#aistPanel .aist-tblwrap{margin:8px 0;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid var(--aist-bd);border-radius:11px;background:var(--aist-bg);box-shadow:0 1px 2px rgba(15,23,42,.03)}',
    '#aistPanel .aist-tblwrap:focus-visible{outline:2px solid var(--aist-brand);outline-offset:1px}',
    '#aistPanel .aist-tbl{border-collapse:collapse;width:100%;font-size:12.4px;line-height:1.58;color:var(--aist-ink)}',
    '#aistPanel .aist-tbl th{background:color-mix(in srgb,var(--aist-brand) 10%,var(--aist-bg2));font-weight:800;text-align:left;padding:7px 10px;border-bottom:1px solid var(--aist-bd2);white-space:nowrap;color:var(--aist-ink);letter-spacing:.01em}',
    '#aistPanel .aist-tbl th:first-child{border-top-left-radius:10px}',
    '#aistPanel .aist-tbl th:last-child{border-top-right-radius:10px}',
    '#aistPanel .aist-tbl td{padding:6px 10px;border-top:1px solid var(--aist-bd);vertical-align:top;word-break:break-word;min-width:56px}',
    '#aistPanel .aist-tbl tbody tr:first-child td{border-top:0}',
    '#aistPanel .aist-tbl tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--aist-bg3) 62%,transparent)}',
    '#aistPanel .aist-tbl tbody tr:hover td{background:color-mix(in srgb,var(--aist-brand) 7%,transparent)}',
    '#aistPanel .aist-tbl td:first-child{font-weight:700}',
    '#aistPanel .aist-tbl sub,#aistPanel .aist-tbl sup{font-size:.72em}',
    /* 上下标 / 运算符 / 分式 / 根号 / 块级公式：符号之间留出呼吸感，不再挤在一起 */
    '#aistPanel .aist-bub sub,#aistPanel .aist-bub sup{font-size:.72em;line-height:0;font-weight:700;letter-spacing:0}',
    '#aistPanel .aist-bub sub{vertical-align:-.26em;margin-left:.04em;margin-right:.04em}',
    '#aistPanel .aist-bub sup{vertical-align:.52em;margin-left:.04em;margin-right:.04em}',
    '#aistPanel .aist-bub sub+sup,#aistPanel .aist-bub sup+sub{margin-left:.12em}',
    '#aistPanel .aist-op{display:inline-block;margin:0 .14em;font-weight:600;line-height:1.2}',
    '#aistPanel .aist-math{padding:0 .04em;letter-spacing:.01em}',
    '#aistPanel .aist-math .katex{font-size:1.08em}',
    '#aistPanel .aist-mathb .katex-display{margin:.3em 0}',
    '#aistPanel .aist-mathb .katex{font-size:1.1em}',
    '#aistPanel .aist-mathb{overflow-x:auto;overflow-y:hidden}',
    '#aistPanel .aist-mathb .katex-display{overflow-x:auto;overflow-y:hidden;padding:2px 0}',
    '#aistPanel .aist-tbl .aist-math .katex{font-size:1em}',
    '#aistPanel .aist-bub .katex{white-space:nowrap}',
    '#aistPanel .aist-mathb{margin:8px 0;padding:9px 12px;border-radius:10px;background:var(--aist-bg3);border:1px solid var(--aist-bd);overflow-x:auto;text-align:center;font-size:14px;line-height:1.9;white-space:nowrap}',
    '#aistPanel .aist-frac{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;vertical-align:middle;margin:0 .22em;font-size:.88em;line-height:1.2;text-align:center}',
    '#aistPanel .aist-frac-n{border-bottom:1.2px solid currentColor;padding:0 .28em .05em}',
    '#aistPanel .aist-frac-d{padding:.05em .28em 0}',
    '#aistPanel .aist-sqrt{display:inline-flex;align-items:baseline;margin:0 .1em}',
    '#aistPanel .aist-sqrt-s{font-size:1.05em;margin-right:-.06em}',
    '#aistPanel .aist-sqrt-b{border-top:1.2px solid currentColor;padding:.04em .16em 0 .08em;margin-top:.12em}',
    '#aistPanel .aist-ava{box-shadow:0 4px 10px -4px rgba(37,99,235,.55)}',
    '#aistPanel .aist-msgs{gap:13px}',
    '#aistPanel .aist-act{display:inline-flex;align-items:center;gap:3px;padding:5px 10px}',
    '@media(prefers-reduced-motion:reduce){#aistBall,#aistPanel,#aistPanel.open{transition:none!important}#aistBall::after,#aistPanel .aist-ava.live,#aistPanel .aist-row.aist-new{animation:none!important}#aistPanel .aist-dots i{animation:none!important;opacity:.7}}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('aistStyle')) return;
    var st = document.createElement('style');
    st.id = 'aistStyle';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---------------- DOM 构建 ---------------- */
  var ball, panel, msgsEl, barEl, sugsEl, inputEl, sendBtn, quotaEl, subEl, modeEls = {}, effortEls = {};

  function buildUi() {
    if (EMBED) {
      panel = document.createElement('div');
      panel.id = 'aistPanel';
      panel.className = 'embed open';
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-label', 'AI 学习助手');
      mountEl.appendChild(panel);
      state.open = true;
    } else {
      ball = document.createElement('button');
      ball.id = 'aistBall';
      ball.type = 'button';
      ball.setAttribute('aria-label', '打开 AI 学习助手');
      ball.innerHTML = '<span class="aist-ball-ico">✦</span><span>AI 助手</span>';
      document.body.appendChild(ball);
      panel = document.createElement('div');
      panel.id = 'aistPanel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'AI 学习助手');
      panel.setAttribute('aria-modal', 'false');
      document.body.appendChild(panel);
    }
    panel.innerHTML =
      '<div class="aist-head">' +
        '<span class="aist-logo">✦</span>' +
        '<div class="aist-tt"><b>AI 学习助手</b><small id="aistSub">答疑 · 讲题 · 口诀 · 出题 · 诊断，参考站内知识点与题库解析</small></div>' +
        '<span class="aist-quota" id="aistQuota" hidden></span>' +
        '<button class="aist-x" type="button" data-aist="close" aria-label="关闭">✕</button>' +
      '</div>' +
      '<div class="aist-modes" role="tablist">' +
        '<button class="aist-mode on" type="button" role="tab" data-aist-mode="qa">💬 答疑</button>' +
        '<button class="aist-mode" type="button" role="tab" data-aist-mode="explain">📖 讲题</button>' +
        '<button class="aist-mode" type="button" role="tab" data-aist-mode="mnemonic">🧠 口诀</button>' +
        '<button class="aist-mode" type="button" role="tab" data-aist-mode="practice">✎ 出题</button>' +
        '<button class="aist-mode" type="button" role="tab" data-aist-mode="diagnose">🩺 诊断</button>' +
      '</div>' +
      '<div class="aist-efforts" role="group" aria-label="思考强度">' +
        '<span class="aist-efforts-t" title="思考强度越高，模型先推演的步骤越多、回答更严谨，但耗时更长、消耗更多 token">⚡ 思考强度</span>' +
        EFFORTS.map(function (e) {
          var on = state.effort === e;
          return '<button class="aist-eff' + (on ? ' on' : '') + '" type="button" data-aist-effort="' + e + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(EFFORT_TIP[e]) + '">' + esc(EFFORT_LABEL[e]) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="aist-bar" id="aistBar"></div>' +
      '<div class="aist-msgs-wrap">' +
        '<div class="aist-msgs" id="aistMsgs"></div>' +
        '<button class="aist-tobottom" type="button" data-aist-bottom hidden aria-label="回到底部查看最新内容">↓ 回到底部</button>' +
      '</div>' +
      '<div class="aist-sugs" id="aistSugs"></div>' +
      '<form class="aist-in" id="aistForm" autocomplete="off">' +
        '<textarea id="aistInput" rows="1" placeholder="问一个知识点，例如：心衰怎么分度？" aria-label="输入问题" title="Enter 发送 · Shift+Enter 换行 · Ctrl/⌘+Enter 发送"></textarea>' +
        '<button class="aist-send" id="aistSend" type="submit">发送</button>' +
      '</form>' +
      '<div class="aist-foot"><span class="aist-foot-note">回答由大模型结合站内知识库生成，仅供学习参考</span><span class="aist-foot-btns"><button type="button" data-aist="new" id="aistNew" title="清空当前对话，保留长期记忆">＋ 新对话</button><button type="button" data-aist="clear" id="aistClear">清空对话与记忆</button></span></div>';
    msgsEl = panel.querySelector('#aistMsgs');
    barEl = panel.querySelector('#aistBar');
    sugsEl = panel.querySelector('#aistSugs');
    inputEl = panel.querySelector('#aistInput');
    sendBtn = panel.querySelector('#aistSend');
    quotaEl = panel.querySelector('#aistQuota');
    subEl = panel.querySelector('#aistSub');
    Array.prototype.forEach.call(panel.querySelectorAll('[data-aist-mode]'), function (b) {
      modeEls[b.getAttribute('data-aist-mode')] = b;
    });
    Array.prototype.forEach.call(panel.querySelectorAll('[data-aist-effort]'), function (b) {
      effortEls[b.getAttribute('data-aist-effort')] = b;
    });
  }

  /* ---------------- 上下文 ---------------- */
  function pageCtx() {
    var c = window.__AISTUDY_CTX || null;
    if ((!c || !c.subjectId) && window.DOCNAV) {
      c = { subject: window.DOCNAV.subject || '', subjectId: window.DOCNAV.subjectId || '' };
    }
    c = c || {};
    return { subjectId: c.subjectId || '', subject: c.subject || '', chapter: c.chapter || '', kTitle: c.kTitle || '' };
  }
  function detectCtx() {
    var c = pageCtx();
    if (state.selSubject) {
      var found = null;
      for (var i = 0; i < state.subjects.length; i++) if (state.subjects[i].id === state.selSubject) found = state.subjects[i];
      c = { subjectId: state.selSubject, subject: found ? found.name : '', chapter: '', kTitle: '' };
    }
    return c;
  }
  function setCtx(c) {
    if (c && typeof c === 'object') window.__AISTUDY_CTX = Object.assign({}, pageCtx(), c);
    renderBar();
  }

  /* ---------------- 渲染 ---------------- */
  function quotaText() {
    var q = state.quota;
    if (!q.enabled) return '未启用';
    if (q.unlimited) return state.admin ? '👑 管理员 · 最强模式' : '不限次数';
    return '今日剩余 ' + Math.max(0, q.remaining) + '/' + q.limit;
  }
  function updateQuota() {
    if (!quotaEl) return;
    quotaEl.hidden = false;
    quotaEl.textContent = quotaText();
    quotaEl.classList.toggle('warn', !state.quota.unlimited && state.quota.remaining <= 0);
    quotaEl.classList.toggle('is-admin', !!state.admin);
    quotaEl.title = state.admin ? '管理员账号已开启 AI 最强模式：不限次数、不限频率、固定深度思考（max）、跳过缓存直连最新回答' : '';
  }
  function renderBar() {
    var ctx = detectCtx();
    var html = '';
    if (PICKER) {
      html += '<select id="aistSubSel" aria-label="选择科目"><option value="">通用（不限科目）</option>' +
        state.subjects.map(function (s) {
          return '<option value="' + esc(s.id) + '"' + (state.selSubject === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
        }).join('') + '</select>';
    }
    if (ctx.subject || ctx.kTitle) {
      html += '<span class="aist-ctxchip" title="AI 会优先参考当前科目 / 知识点的内容">📍 ' + esc(ctx.kTitle ? ctx.subject + ' · ' + ctx.kTitle : ctx.subject) + '</span>';
    }
    var pfn = (state.profile && state.profile.nick) || '';
    html += '<button type="button" class="aist-prof" data-aist="profile" title="专属设定：称呼、阶段、目标、讲解偏好与长期记忆（按账号保存，仅本人可见）">' + (pfn ? '🎯 ' + esc(cut(pfn, 6)) + ' 的专属' : '🎯 专属设定') + '</button>';
    if (state.memory.length) {
      html += '<button type="button" class="aist-mem" data-aist="mem" title="' + esc(state.memory.join('；')) + '">🧠 已记住 ' + state.memory.length + ' 条</button>';
    }
    barEl.innerHTML = html;
    var sel = barEl.querySelector('#aistSubSel');
    if (sel) sel.addEventListener('change', function () {
      state.selSubject = sel.value;
      renderBar(); renderSugs();
    });
  }
  function renderModes() {
    Object.keys(modeEls).forEach(function (k) { modeEls[k].classList.toggle('on', state.mode === k); });
    /* 管理员最强模式：固定深度思考（max），其余档位置灰不可选 */
    if (state.admin) state.effort = 'max';
    Object.keys(effortEls).forEach(function (k) {
      var on = state.effort === k;
      effortEls[k].classList.toggle('on', on);
      effortEls[k].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (state.admin) {
        effortEls[k].disabled = k !== 'max';
        effortEls[k].title = k === 'max' ? '管理员最强模式：固定深度思考（max），推演最充分、回答最严谨' : '管理员账号固定使用深度思考（max）';
      }
    });
    var effT = panel && panel.querySelector ? panel.querySelector('.aist-efforts-t') : null;
    if (effT) {
      effT.textContent = state.admin ? '🧠 管理员最强模式' : '⚡ 思考强度';
      effT.title = state.admin ? '管理员账号固定深度思考（max）：不限次数、不限频率、跳过缓存直连最新回答' : '思考强度越高，模型先推演的步骤越多、回答更严谨，但耗时更长、消耗更多 token';
    }
    inputEl.placeholder = state.mode === 'practice' ? '输入练习主题，如：心衰的分级'
      : state.mode === 'mnemonic' ? '粘贴要背诵的内容，AI 帮你编口诀'
        : state.mode === 'explain' ? '在刷题页点「AI 讲解」，或输入题目'
          : state.mode === 'diagnose' ? '点发送即诊断，可补充目标（选填）'
            : '问一个知识点，如：心衰怎么分度？';
  }
  function hasProfile() {
    var p = state.profile || {};
    return !!(p.nick || p.stage || p.goal || p.focus || p.mnemonic || p.example || (p.style && p.style !== 'std'));
  }
  function welcomeHtml() {
    var ctx = detectCtx();
    var p = state.profile || {};
    var s = p.nick
      ? '你好，' + p.nick + '！我是你的专属 AI 学习助手 ✦ 可以问我医学知识点、考试重点与易错点，回答会参考站内知识点讲义与题库解析。'
      : '你好，我是 AI 学习助手 ✦ 可以问我医学知识点、考试重点与易错点，回答会参考站内知识点讲义与题库解析。';
    if (p.goal) s += '\n已按你的目标「' + p.goal + '」与讲解偏好来回答。';
    if (ctx.subject) s += '\n当前页面：' + ctx.subject + (ctx.kTitle ? ' · ' + ctx.kTitle : '') + '，我会优先参考这一科的内容。';
    s += '\n试试上方「讲题 / 口诀 / 出题 / 诊断」模式，或在刷题页直接点「✦ AI 讲解这道题」。';
    s += '\n需要对比的内容（如鉴别、分型、用药）我会自动整理成表格，数学与化学符号（上下标、分式、离子价态）也会规范排版。';
    if (!state.admin) s += '\n「⚡ 思考强度」可选 关闭 / 轻度 / 标准 / 深度：越深越严谨但耗时更长，默认「标准」。';
    if (state.admin) s += '\n👑 当前为管理员账号，已开启 AI 最强模式：不限次数、不限频率、固定深度思考（max）、跳过缓存直连最新回答。';
    if (state.loaded && !hasProfile()) s += '\n想让我更懂你？点上方「🎯 专属设定」填一下称呼、阶段、目标与讲解偏好（仅本人可见）。';
    if (state.loaded) s += '\n「🩺 诊断」会读取你的云端错题本、练习统计与学习画像，生成薄弱点分析与 3 天提升计划。';
    return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a welcome">' + mdLite(s) + '</div></div>';
  }
  function refsHtml(refs, rid) {
    if (!refs || !refs.length) return '';
    var lab = { k: '知识点', q: '题目解析', fit: '健身原理', m: '资料' };
    return '<div class="aist-refs" data-aist-refs="' + esc(rid || '') + '"><b>📚 参考</b>' + refs.map(function (r, i) {
      var t = (r.kind === 'fit' ? '' : (r.sn ? r.sn + '·' : '')) + (r.t || '');
      return '<span data-aist-refitem="' + (i + 1) + '" title="点击复制这条出处 · ' + esc((r.src || '') + ' · ' + (r.t || '')) + '">' + (i + 1) + '. ' + esc(lab[r.kind] || '要点') + '：' + esc(cut(t, 26)) + '</span>';
    }).join('') + '</div>';
  }
  /* 错题本（localStorage ml_aist_wrong）：出题自测答错 / 简答自评「还没掌握」自动收入，
     答对或自评「掌握了」自动移出；「错题重练」只从本地取题，不消耗每日额度 */
  function wrongKey(it) {
    return (it && it.type === 'short' ? 's|' : 'q|') + String(it && it.stem || '').replace(/\s+/g, ' ').trim();
  }
  function wrongList() {
    try {
      var a = JSON.parse(lsGet(LS_WRONG) || '[]');
      return Array.isArray(a) ? a.filter(function (x) { return x && x.stem && x.k; }) : [];
    } catch (e) { return []; }
  }
  function wrongSave(list) {
    try { lsSet(LS_WRONG, JSON.stringify((list || []).slice(0, 40))); } catch (e) {}
  }
  /* 错题本 / 练习统计云端同步（登录后经 /api/ai/study 的 wsync / statput 接口，按账号跨设备）：
     错题本每次增删先进本地待同步队列（upserts / dels / clear），再推云端并采用云端合并结果；
     断网或未登录时留在队列，下次打开面板联网后自动补推 */
  function wopsLoad() {
    try {
      var o = JSON.parse(lsGet(LS_WOPS) || '{}');
      return { upserts: Array.isArray(o.upserts) ? o.upserts : [], dels: Array.isArray(o.dels) ? o.dels : [], clear: Number(o.clear) || 0 };
    } catch (e) { return { upserts: [], dels: [], clear: 0 }; }
  }
  function wopsSave(q) {
    try {
      q.upserts = (q.upserts || []).slice(-80); q.dels = (q.dels || []).slice(-80);
      if (!q.upserts.length && !q.dels.length && !q.clear) lsSet(LS_WOPS, '');
      else lsSet(LS_WOPS, JSON.stringify(q));
    } catch (e) {}
  }
  function wopsEmpty(q) { return !q.clear && !q.upserts.length && !q.dels.length; }
  /* 同步状态（localStorage ml_aist_sync：{ok, fail, msg}）：让用户看得见错题本 / 统计是否已同步到账号，
     失败时保留本机改动并给出「立即重试」；待同步项取自本地队列 ml_aist_wops */
  function syncLoad() {
    try {
      var o = JSON.parse(lsGet(LS_SYNC) || '{}');
      return { ok: Number(o.ok) || 0, fail: Number(o.fail) || 0, msg: String(o.msg || '') };
    } catch (e) { return { ok: 0, fail: 0, msg: '' }; }
  }
  function syncSave(s) { try { lsSet(LS_SYNC, (s && (s.ok || s.fail)) ? JSON.stringify(s) : ''); } catch (e) {} }
  function syncMarkOk() {
    state.sync = { ok: Date.now(), fail: 0, msg: '' };
    syncSave(state.sync);
    syncRefresh();
  }
  function syncMarkFail(msg) {
    var prev = state.sync && (state.sync.ok || state.sync.fail) ? state.sync : syncLoad();
    state.sync = { ok: prev.ok || 0, fail: Date.now(), msg: String(msg || '').slice(0, 60) };
    syncSave(state.sync);
    syncRefresh();
  }
  function syncRefresh() {
    if (!msgsEl || state.busy) return;
    if (!state.msgs.some(function (m) { return m && (m.wbview || m.statview); })) return;
    renderMsgs();
  }
  function syncAgo(ts) {
    var d = Date.now() - (ts || 0);
    if (d < 60000) return '刚刚';
    if (d < 3600000) return Math.max(1, Math.floor(d / 60000)) + ' 分钟前';
    if (d < 86400000) return Math.floor(d / 3600000) + ' 小时前';
    var dt = new Date(ts);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (dt.getMonth() + 1) + '月' + dt.getDate() + '日 ' + p(dt.getHours()) + ':' + p(dt.getMinutes());
  }
  function syncStatusHtml() {
    var q = wopsLoad();
    var pend = (q.clear ? 1 : 0) + q.upserts.length + q.dels.length;
    var s = state.sync && (state.sync.ok || state.sync.fail) ? state.sync : syncLoad();
    var busy = state.wrongSyncing || state.syncRetrying || state.loading;
    if (busy) return '<div class="aist-sync" data-aist-sync="busy"><span class="aist-sync-t">☁ 正在同步…</span></div>';
    if (!state.loaded) {
      if ((s.fail || 0) > (s.ok || 0)) {
        return '<div class="aist-sync bad" data-aist-sync="fail" role="status"><span class="aist-sync-t">⚠ 无法连接账号服务（' + syncAgo(s.fail) + '），改动仅保存在本机' + (pend ? '（' + pend + ' 项待同步）' : '') + '</span><button type="button" data-aist-syncnow="1">重试</button></div>';
      }
      return '<div class="aist-sync" data-aist-sync="unauth"><span class="aist-sync-t">☁ 未登录：改动仅保存在本机，登录后自动同步到账号</span></div>';
    }
    if ((s.fail || 0) > (s.ok || 0)) {
      return '<div class="aist-sync bad" data-aist-sync="fail" role="status"><span class="aist-sync-t">⚠ 上次同步失败（' + syncAgo(s.fail) + '），改动已保存在本机' + (pend ? '（' + pend + ' 项待同步）' : '') + '</span><button type="button" data-aist-syncnow="1">立即重试</button></div>';
    }
    if (pend > 0) {
      return '<div class="aist-sync" data-aist-sync="pending" role="status"><span class="aist-sync-t">☁ 有 ' + pend + ' 项改动待同步到账号</span><button type="button" data-aist-syncnow="1">立即同步</button></div>';
    }
    if (s.ok) {
      return '<div class="aist-sync ok" data-aist-sync="ok" role="status"><span class="aist-sync-t" title="上次同步：' + esc(new Date(s.ok).toLocaleString()) + '">☁ 已同步到账号 · ' + syncAgo(s.ok) + '</span><button type="button" data-aist-syncnow="1">立即同步</button></div>';
    }
    return '<div class="aist-sync" data-aist-sync="idle" role="status"><span class="aist-sync-t">☁ 云端同步已开启</span><button type="button" data-aist-syncnow="1">立即同步</button></div>';
  }
  /* 手动重试：已登录时先补推本地队列再拉云端对账；未登录 / 首次加载失败时重新拉取账号信息 */
  function retrySync() {
    if (state.loading || state.syncRetrying) return;
    state.syncRetrying = true;
    syncRefresh();
    var done = function () { state.syncRetrying = false; syncRefresh(); };
    if (!state.loaded) {
      state.sync = { ok: (state.sync && state.sync.ok) || 0, fail: 0, msg: '' };
      loadInfo().then(done, done);
      return;
    }
    var q = wopsLoad();
    if (!wopsEmpty(q) && !state.wrongSyncing) syncWrongFlush();
    var lo = statLoad();
    if (lo.ts && lo.ts > (state.cloudStatTs || 0)) statPush(true);
    request('GET', null, 20000).then(function (j) {
      try { syncCloud(j); } catch (e) {}
      state.sync = { ok: Date.now(), fail: 0, msg: '' };
      syncSave(state.sync);
      done();
    }).catch(function (e) {
      state.sync = { ok: (state.sync && state.sync.ok) || 0, fail: Date.now(), msg: (e && e.message) || '网络异常' };
      syncSave(state.sync);
      done();
    });
  }
  function wrongPush(op) {
    if (!op) return;
    var q = wopsLoad();
    if (op.clear) q = { upserts: [], dels: [], clear: op.clear };
    else if (op.upsert) {
      var uk = op.upsert.k;
      q.upserts = q.upserts.filter(function (x) { return x && x.k !== uk; });
      q.dels = q.dels.filter(function (x) { return x && x.k !== uk; });
      q.upserts.push(op.upsert);
    } else if (op.del) {
      var dk = op.del.k;
      q.upserts = q.upserts.filter(function (x) { return x && x.k !== dk; });
      q.dels = q.dels.filter(function (x) { return x && x.k !== dk; });
      q.dels.push(op.del);
    }
    wopsSave(q);
    if (state.loaded) syncWrongFlush();
  }
  function syncWrongFlush() {
    var q = wopsLoad();
    if (wopsEmpty(q) || !state.loaded || state.wrongSyncing) return;
    state.wrongSyncing = true;
    var snap = { upserts: q.upserts.slice(), dels: q.dels.slice(), clear: q.clear };
    return request('POST', { action: 'wsync', upserts: snap.upserts, dels: snap.dels, clear: snap.clear }, 20000).then(function (j) {
      state.wrongSyncing = false;
      /* 只移除已发出的操作，保留推送期间新产生的操作 */
      var cur = wopsLoad();
      var sentUps = {}, sentDel = {};
      snap.upserts.forEach(function (x) { if (x && x.k) sentUps[x.k] = 1; });
      snap.dels.forEach(function (x) { if (x && x.k) sentDel[x.k] = 1; });
      var remain = {
        upserts: cur.upserts.filter(function (x) { return x && x.k && !sentUps[x.k]; }),
        dels: cur.dels.filter(function (x) { return x && x.k && !sentDel[x.k]; }),
        clear: cur.clear && cur.clear !== snap.clear ? cur.clear : 0
      };
      if (snap.clear && !remain.clear) { remain.upserts = []; remain.dels = []; }
      wopsSave(remain);
      if (Array.isArray(j.wrong)) {
        var list = j.wrong.slice();
        remain.upserts.forEach(function (x) { if (!list.some(function (y) { return y.k === x.k; })) list.unshift(x); });
        var delKeys = {};
        remain.dels.forEach(function (x) { delKeys[x.k] = 1; });
        list = list.filter(function (x) { return !delKeys[x.k]; });
        list.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
        wrongSave(list);
      }
      if (!wopsEmpty(remain)) syncWrongFlush();
      syncMarkOk();
      renderSugs();
      if (state.msgs.some(function (m) { return m && m.wbview; })) renderMsgs();
    }).catch(function (e) { state.wrongSyncing = false; syncMarkFail(e && e.message); });
  }
  /* 首次同步 / 打开面板时对账：错题本先补推队列，再采用云端；统计按 ts 新者胜 */
  function syncCloud(j) {
    var q = wopsLoad();
    if (!wopsEmpty(q)) syncWrongFlush();
    else if (Array.isArray(j.wrong)) {
      var local = wrongList();
      if (!j.wrongTotal && !j.wrongClearedAt && local.length) {
        wopsSave({ upserts: local.slice(0, 40), dels: [], clear: 0 });
        syncWrongFlush();
      } else {
        wrongSave(j.wrong);
      }
    }
    if (j.stat && j.statTs) {
      var lt = statLoad().ts || 0;
      if (j.statTs > lt) lsSet(LS_STAT, JSON.stringify(Object.assign({}, j.stat, { ts: j.statTs })));
      else if (lt > j.statTs) statPush(true);
    } else {
      var lo = statLoad();
      if ((lo.qn || lo.sn) && lo.ts) statPush(true);
    }
  }
  function wrongAdd(it, meta) {
    if (!it || !it.stem) return;
    var k = wrongKey(it);
    var all = wrongList();
    var prev = null;
    for (var pi = 0; pi < all.length; pi++) if (all[pi].k === k) { prev = all[pi]; break; }
    var list = all.filter(function (x) { return x.k !== k; });
    var sub = (meta && meta.sub) ? String(meta.sub).slice(0, 30) : ((prev && prev.sub) || '');
    var sid = (meta && meta.sid) ? String(meta.sid).slice(0, 40) : ((prev && prev.sid) || '');
    var item = {
      k: k, type: it.type === 'short' ? 'short' : 'single', stem: String(it.stem),
      options: it.type === 'short' ? null : (it.options || []).slice(),
      answer: it.answer, explain: it.explain || '', sub: sub, sid: sid, ts: Date.now()
    };
    list.unshift(item);
    wrongSave(list);
    wrongPush({ upsert: item });
  }
  /* 错题本里出现过的科目（按题数降序），用于按科目筛选与重练 */
  function wrongSubjects(list) {
    var cnt = {}, out = [];
    (list || []).forEach(function (x) {
      var s = x && x.sub ? String(x.sub) : '';
      if (!s) return;
      if (!cnt[s]) { cnt[s] = 0; out.push(s); }
      cnt[s]++;
    });
    out.sort(function (a, b) { return cnt[b] - cnt[a]; });
    return out.map(function (s) { return { name: s, n: cnt[s] }; });
  }
  function wrongRemove(it) {
    if (!it || !it.stem) return;
    var k = wrongKey(it), list = wrongList();
    var out = list.filter(function (x) { return x.k !== k; });
    if (out.length !== list.length) { wrongSave(out); wrongPush({ del: { k: k, ts: Date.now() } }); }
  }
  function wrongCount() { return wrongList().length; }
  function wrongAnswerText(x) {
    if (x.type === 'short') return '参考答案：' + cut(plain(x.answer), 40);
    var opts = x.options || [];
    return '答案：' + ('ABCDEF'[x.answer] || '') + (opts[x.answer] ? '. ' + cut(plain(opts[x.answer]), 30) : '');
  }
  /* 按科目 + 题型筛选错题：返回 [{x, i}]，i 为在原始错题列表中的下标（移除时按原下标定位） */
  function wrongFilterList(list, flt, typ) {
    var out = [];
    (list || []).forEach(function (x, i) {
      if (!x) return;
      if (flt && x.sub !== flt) return;
      if (typ && (x.type === 'short' ? 'short' : 'single') !== typ) return;
      out.push({ x: x, i: i });
    });
    return out;
  }
  /* 错题本里出现过的题型（单选 / 简答）及题数，用于按题型筛选与分题型重练 */
  function wrongTypes(list) {
    var c = { single: 0, short: 0 };
    (list || []).forEach(function (x) { if (x) c[x.type === 'short' ? 'short' : 'single']++; });
    var out = [];
    if (c.single) out.push({ name: 'single', label: '单选', n: c.single });
    if (c.short) out.push({ name: 'short', label: '简答', n: c.short });
    return out;
  }
  /* 错题本顶部统计汇总（基于当前筛选范围 list）：题型构成分段条 + 科目分布横条（≥2 科时）+ 优先重练建议（overall 为总览时） */
  function wrongSummaryHtml(list, overall) {
    if (!list || !list.length) return '';
    var total = list.length;
    var single = 0, short = 0;
    list.forEach(function (x) { if (!x) return; if (x.type === 'short') short++; else single++; });
    function pct(n) { return Math.round(n * 100 / total); }
    var seg = '';
    if (single) seg += '<span class="aist-wb-seg single" style="width:' + (single * 100 / total).toFixed(2) + '%" title="单选 ' + single + ' 道（' + pct(single) + '%）"></span>';
    if (short) seg += '<span class="aist-wb-seg short" style="width:' + (short * 100 / total).toFixed(2) + '%" title="简答 ' + short + ' 道（' + pct(short) + '%）"></span>';
    var legend = '';
    if (single) legend += '<span class="aist-wb-lg"><i class="aist-wb-dot single"></i>单选 ' + single + ' · ' + pct(single) + '%</span>';
    if (short) legend += '<span class="aist-wb-lg"><i class="aist-wb-dot short"></i>简答 ' + short + ' · ' + pct(short) + '%</span>';
    var subs = wrongSubjects(list);
    var noSub = 0;
    list.forEach(function (x) { if (x && !x.sub) noSub++; });
    var subHtml = '';
    if (subs.length >= 2) {
      var maxN = subs[0].n || 1;
      var rest = subs.slice(3);
      var restN = 0;
      rest.forEach(function (s) { restN += s.n; });
      var more = [];
      if (rest.length) more.push('另有 ' + rest.length + ' 科共 ' + restN + ' 道');
      if (noSub) more.push('未标注科目 ' + noSub + ' 道');
      subHtml = '<div class="aist-wb-sum-sub"><div class="aist-wb-sum-l">科目分布</div>' + subs.slice(0, 3).map(function (s) {
        var w = Math.max(8, Math.round(s.n * 100 / maxN));
        return '<div class="aist-wb-brow" title="' + esc(s.name) + '：' + s.n + ' 道（占 ' + pct(s.n) + '%）"><span class="aist-wb-bn">' + esc(cut(s.name, 10)) + '</span><span class="aist-wb-bt"><span class="aist-wb-bf" style="width:' + w + '%"></span></span><span class="aist-wb-bv">' + s.n + ' 道 · ' + pct(s.n) + '%</span></div>';
      }).join('') + (more.length ? '<div class="aist-wb-bmore">' + more.join(' · ') + '</div>' : '') + '</div>';
    } else if (subs.length === 1 && noSub) {
      subHtml = '<div class="aist-wb-bmore">另有未标注科目 ' + noSub + ' 道</div>';
    }
    var tip = '';
    if (overall && subs.length && subs[0].n >= 2) {
      var topS = subs[0];
      tip = '<div class="aist-wb-sum-tip" data-aist-wbsumtip="1">📌 ' + (subs.length === 1 ? '错题全部来自' : '错题最多') + '：<b>' + esc(cut(topS.name, 12)) + '</b>（' + topS.n + ' 道，占 ' + pct(topS.n) + '%）' +
        '<button type="button" class="aist-wb-sum-go" data-aist-wbsumretry="' + esc(topS.name) + '" title="只重练「' + esc(topS.name) + '」的错题（最多 6 道），不消耗每日额度">优先重练该科</button></div>';
    }
    return '<div class="aist-wb-sum" data-aist-wbsum="' + total + '" data-aist-wbsingle="' + single + '" data-aist-wbshort="' + short + '">' +
      '<div class="aist-wb-sum-l">题型构成</div>' +
      '<div class="aist-wb-segbar" role="img" aria-label="' + esc('单选 ' + single + ' 道，简答 ' + short + ' 道') + '">' + seg + '</div>' +
      '<div class="aist-wb-legend">' + legend + '</div>' + subHtml + tip + '</div>';
  }
  function wrongbookHtml() {
    var list = wrongList();
    if (!list.length) {
      return '<div class="aist-wb" data-aist-wbwrap="1"><div class="aist-wb-h">📕 错题本</div>' +
        '<div class="aist-wb-empty">错题本已清空。出题时单选答错或简答自评「还没掌握」会自动收入这里。</div>' + syncStatusHtml() + '</div>';
    }
    var subs = wrongSubjects(list);
    var flt = '';
    for (var si = 0; si < subs.length; si++) if (subs[si].name === state.wbFilter) flt = subs[si].name;
    var typs = wrongTypes(list);
    var typ = '';
    for (var ti = 0; ti < typs.length; ti++) if (typs[ti].name === state.wbType) typ = typs[ti].name;
    if (typs.length < 2) typ = '';
    var tl = typ === 'short' ? '简答' : (typ === 'single' ? '单选' : '');
    var rows = wrongFilterList(list, flt, typ);
    var filters = subs.length > 1 ? '<div class="aist-wb-filters" role="group" aria-label="按科目筛选错题">' +
      '<button type="button" class="aist-wbf' + (flt ? '' : ' on') + '" data-aist-wbfilter="*" aria-pressed="' + (flt ? 'false' : 'true') + '">全部 ' + list.length + '</button>' +
      subs.map(function (s) {
        return '<button type="button" class="aist-wbf' + (flt === s.name ? ' on' : '') + '" data-aist-wbfilter="' + esc(s.name) + '" aria-pressed="' + (flt === s.name ? 'true' : 'false') + '" title="只看「' + esc(s.name) + '」的错题">' + esc(cut(s.name, 12)) + ' ' + s.n + '</button>';
      }).join('') + '</div>' : '';
    var typeFilters = typs.length > 1 ? '<div class="aist-wb-filters types" role="group" aria-label="按题型筛选错题">' +
      '<button type="button" class="aist-wbf' + (typ ? '' : ' on') + '" data-aist-wbtype="*" aria-pressed="' + (typ ? 'false' : 'true') + '">全部题型 ' + list.length + '</button>' +
      typs.map(function (s) {
        return '<button type="button" class="aist-wbf' + (typ === s.name ? ' on' : '') + '" data-aist-wbtype="' + s.name + '" aria-pressed="' + (typ === s.name ? 'true' : 'false') + '" title="只看「' + s.label + '」错题">' + s.label + ' ' + s.n + '</button>';
      }).join('') + '</div>' : '';
    var hdr;
    if (flt || typ) {
      var scope = (flt ? '「' + esc(cut(flt, 12)) + '」' : '') + tl;
      hdr = '📕 错题本（' + scope + ' ' + rows.length + ' 道 · 共 ' + list.length + ' 道）';
    } else hdr = '📕 错题本（' + list.length + ' 道 · 保留最近 40 道）';
    var rscope = (flt ? '「' + esc(cut(flt, 8)) + '」' : '') + tl;
    var sumHtml = wrongSummaryHtml(rows.map(function (r) { return r.x; }), !flt && !typ);
    return '<div class="aist-wb" data-aist-wbwrap="1"><div class="aist-wb-h">' + hdr + '</div>' + sumHtml + filters + typeFilters +
      '<ol class="aist-wb-list">' + rows.map(function (r, k) {
        var x = r.x;
        return '<li class="aist-wb-item"><div class="aist-wb-q">' +
          (x.sub ? '<span class="aist-wb-tag sub">' + esc(cut(x.sub, 10)) + '</span>' : '') +
          '<span class="aist-wb-tag">' + (x.type === 'short' ? '简答' : '单选') + '</span>' +
          esc(cut(plain(x.stem), 56)) + '<div class="aist-wb-a">' + esc(wrongAnswerText(x)) + '</div></div>' +
          '<button type="button" class="aist-wb-del" data-aist-wbdel="' + r.i + '" aria-label="从错题本移除第 ' + (k + 1) + ' 题">移除</button></li>';
      }).join('') + '</ol>' +
      '<div class="aist-wb-acts"><button type="button" data-aist-wbretry="1">' + ((flt || typ) ? '重练' + rscope + '（最多 6 道）' : '开始重练（最多 6 道）') + '</button>' +
      '<button type="button" data-aist-wbexport="1" title="复制为纯文本：开头附题型构成与科目分布汇总，按科目分组排列">' + ((flt || typ) ? '复制本组错题' : '复制全部错题') + '</button>' +
      '<button type="button" data-aist-wbclear="1">清空错题本</button></div>' +
      syncStatusHtml() +
      '<div class="aist-stat-note">登录后错题本自动云端同步（仅本人可见，按账号跨设备）；未登录或断网时先保存在本机，联网后自动补推。</div></div>';
  }
  /* 从错题本取最近 6 道题本地组卷重练（不发请求、不消耗每日额度）；flt 指定科目、typ 指定题型（single/short）时只取对应错题 */
  function startWrongRetry(flt, typ) {
    if (state.busy) return;
    var wl = wrongList();
    if (flt || typ) {
      var f2 = wrongFilterList(wl, flt || '', typ || '').map(function (r) { return r.x; });
      if (f2.length) wl = f2; else { flt = ''; typ = ''; }
    }
    if (!wl.length) { renderSugs(); return; }
    var witems = wl.slice(0, 6).map(function (x) {
      return x.type === 'short'
        ? { type: 'short', stem: x.stem, answer: x.answer, explain: x.explain || '' }
        : { type: 'single', stem: x.stem, options: (x.options || []).slice(), answer: x.answer, explain: x.explain || '' };
    });
    var wrid3 = Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    state.mode = 'practice';
    lsSet(LS_MODE, 'practice');
    if (!state.open) openPanel();
    var wtl = typ === 'short' ? '简答' : (typ === 'single' ? '单选' : '');
    var wscope = (flt ? '「' + flt + '」' : '') + wtl;
    state.msgs.push({ role: 'user', text: '只练错题：' + (wscope || '从错题本') + '取 ' + witems.length + ' 道重练' });
    state.msgs.push({
      role: 'ai', rid: wrid3, mode: 'practice', wrongbook: true, q: '错题重练',
      text: '', tips: [], followups: [], refs: [], items: witems
    });
    renderAll();
    var wlast = msgsEl ? msgsEl.lastElementChild : null;
    if (wlast && wlast.scrollIntoView) { try { wlast.scrollIntoView({ block: 'start' }); } catch (e) {} }
  }
  /* 错题导出文本：开头附范围 / 导出时间 / 题型构成 / 科目分布汇总；≥2 个科目分组时按科目分组（题数多的在前，未标注科目置末），题号跨组连续 */
  function wrongbookText(list, opts) {
    opts = opts || {};
    var total = list.length;
    var single = 0, short = 0;
    list.forEach(function (x) { if (x && x.type === 'short') short++; else single++; });
    function pct(n) { return Math.round(n * 100 / total); }
    var scope = '';
    if (opts.flt) scope += '「' + opts.flt + '」';
    if (opts.typ === 'short') scope += '简答';
    else if (opts.typ === 'single') scope += '单选';
    var d = new Date();
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    var stamp = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
    var head = ['【错题本' + (scope ? ' · ' + scope : '') + '】共 ' + total + ' 道 · 导出于 ' + stamp];
    var typeParts = [];
    if (single) typeParts.push('单选 ' + single + ' 道（' + pct(single) + '%）');
    if (short) typeParts.push('简答 ' + short + ' 道（' + pct(short) + '%）');
    head.push('题型构成：' + typeParts.join(' · '));
    var subs = wrongSubjects(list);
    var noSub = 0;
    list.forEach(function (x) { if (x && !x.sub) noSub++; });
    if (subs.length || noSub) {
      var parts = subs.slice(0, 6).map(function (s) { return plain(s.name) + ' ' + s.n + ' 道（' + pct(s.n) + '%）'; });
      if (subs.length > 6) {
        var restN = 0;
        subs.slice(6).forEach(function (s) { restN += s.n; });
        parts.push('其余 ' + (subs.length - 6) + ' 科共 ' + restN + ' 道');
      }
      if (noSub) parts.push('未标注科目 ' + noSub + ' 道');
      head.push('科目分布：' + parts.join(' · '));
      if (subs.length && subs[0].n >= 2) head.push('优先重练：' + plain(subs[0].name) + '（' + subs[0].n + ' 道，占 ' + pct(subs[0].n) + '%）');
    }
    /* 分组：有科目且科目分组 ≥2 组（含未标注）才加分组标题，避免单科时冗余 */
    var groups = [];
    var gmap = {};
    list.forEach(function (x) {
      var k = x && x.sub ? String(x.sub) : '';
      if (!gmap[k]) { gmap[k] = { name: k, items: [] }; groups.push(gmap[k]); }
      gmap[k].items.push(x);
    });
    groups.sort(function (a, b) {
      if (!a.name) return 1;
      if (!b.name) return -1;
      return b.items.length - a.items.length;
    });
    var grouped = groups.length > 1;
    var n = 0;
    var body = groups.map(function (g) {
      var glines = grouped ? ['── ' + (g.name ? plain(g.name) : '未标注科目') + '（' + g.items.length + ' 道）──'] : [];
      g.items.forEach(function (x) {
        n++;
        var lines = [];
        lines.push(n + '. [' + (x.sub ? plain(x.sub) + '·' : '') + (x.type === 'short' ? '简答' : '单选') + '] ' + plain(x.stem));
        if (x.type !== 'short' && x.options && x.options.length) {
          lines.push(x.options.map(function (o, k) { return 'ABCDEF'[k] + '. ' + plain(o); }).join('\n'));
        }
        if (x.type === 'short') lines.push('参考答案：' + plain(x.answer));
        else lines.push('答案：' + ('ABCDEF'[x.answer] || '') + (x.options && x.options[x.answer] ? '. ' + plain(x.options[x.answer]) : ''));
        if (x.explain) lines.push('解析：' + plain(x.explain));
        glines.push(lines.join('\n'));
      });
      return glines.join('\n\n');
    }).join('\n\n');
    return head.join('\n') + '\n\n' + body;
  }
  /* ---------------- 专属设定（称呼 / 阶段 / 目标 / 讲解偏好 + 学习画像 + 长期记忆管理） ---------------- */
  function portraitHtml(pt) {
    var pills = [];
    if (pt.learned) pills.push('已学知识点 ' + pt.learned + ' 个');
    if (pt.wrong) pills.push('待复习错题 ' + pt.wrong + ' 道');
    if (!pills.length && !(pt.weakSubjects || []).length) {
      return '<div class="aist-pf-empty">还没有可用的刷题数据。完成一些刷题、把错题同步到云端后，这里会自动汇总你的薄弱科目与高频错题知识点，AI 回答时也会参考。</div>';
    }
    var html = '<div class="aist-pf-pills">' + pills.map(function (x) { return '<span class="aist-pf-pill">' + esc(x) + '</span>'; }).join('') + '</div>';
    if (pt.weakSubjects && pt.weakSubjects.length) html += '<div class="aist-pf-line">错题较多科目：' + pt.weakSubjects.map(function (s) { return esc(s.name) + '（' + s.n + '）'; }).join('、') + '</div>';
    if (pt.weakPoints && pt.weakPoints.length) html += '<div class="aist-pf-line">高频错题知识点：' + pt.weakPoints.map(function (s) { return esc(s.name) + (s.n > 1 ? '（' + s.n + ' 次）' : ''); }).join('、') + '</div>';
    return html;
  }
  /* 长期记忆按类型分组展示（只影响显示，不改存储）：身份/阶段 · 目标 · 薄弱/重点 · 偏好 · 其他；i 为原数组下标，删除按原下标定位 */
  function memGroup(x) {
    var s = String(x || '');
    if (/喜欢|偏好|希望|口诀|例子|举例|通俗|简洁|详细|多讲|多举|不要|别用|风格/.test(s)) return { k: 'pref', label: '偏好' };
    if (/薄弱|重点|难点|易错|易混|容易混|记不住|不熟|掌握不好|复习|错题|考点|主攻/.test(s)) return { k: 'weak', label: '薄弱 / 重点' };
    if (/考研|执医|执业医师|期末|考试|四六级|雅思|目标|冲刺|备考/.test(s)) return { k: 'goal', label: '目标' };
    if (/大一|大二|大三|大四|大五|研一|研二|研三|本科|研究生|临床|护理|药学|预防|专业|年级|学期|实习/.test(s)) return { k: 'id', label: '身份 / 阶段' };
    return { k: 'other', label: '其他' };
  }
  var MEM_ORDER = ['id', 'goal', 'weak', 'pref', 'other'];
  function memGrouped(list) {
    var map = {}, out = [];
    (list || []).forEach(function (x, i) {
      var g = memGroup(x);
      if (!map[g.k]) { map[g.k] = { k: g.k, label: g.label, items: [] }; out.push(map[g.k]); }
      map[g.k].items.push({ i: i, text: x });
    });
    out.sort(function (a, b) { return MEM_ORDER.indexOf(a.k) - MEM_ORDER.indexOf(b.k); });
    return out;
  }
  function profileHtml() {
    if (!state.loaded) {
      return '<div class="aist-wb" data-aist-profwrap="1"><div class="aist-pf-h">🎯 我的专属 AI 设定</div>' +
        '<div class="aist-pf-empty">' + (state.loading ? '正在读取你的专属设定…' : '请先登录账号后再设置专属 AI（专属设定按账号保存，跨设备生效，仅本人可见）。') + '</div></div>';
    }
    var p = state.profDraft || state.profile || {};
    var pt = state.portrait || {};
    var goal = p.goal || '';
    var style = p.style || 'std';
    var goalOpts = [['', '不指定'], ['期末复习', '期末复习'], ['考研', '考研'], ['执业医师', '执业医师'], ['日常学习', '日常学习']];
    var styleOpts = [['std', '标准（按知识点展开）'], ['brief', '简洁精炼（先给结论）'], ['detail', '详细展开（机制与推理）']];
    var mem = state.memory || [];
    var notice = state.profNotice ? '<span class="aist-pf-note' + (state.profErr ? ' bad' : '') + '">' + esc(state.profNotice) + '</span>' : '';
    return '<div class="aist-wb" data-aist-profwrap="1">' +
      '<div class="aist-pf-h">🎯 我的专属 AI 设定</div>' +
      '<div class="aist-pf-sub">仅本人可见，按账号跨设备保存；保存后下一次回答即按你的设定调整语气、例子与详略。</div>' +
      '<div class="aist-pf-row"><label for="aistProfNick">称呼</label><input class="aist-pf-in" id="aistProfNick" maxlength="12" placeholder="例如：小张（可不填）" value="' + esc(p.nick || '') + '"></div>' +
      '<div class="aist-pf-row"><label for="aistProfStage">阶段</label><input class="aist-pf-in" id="aistProfStage" maxlength="16" placeholder="例如：大三上 / 考研冲刺" value="' + esc(p.stage || '') + '"></div>' +
      '<div class="aist-pf-row"><label for="aistProfGoal">目标</label><select class="aist-pf-in" id="aistProfGoal">' + goalOpts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (goal === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="aist-pf-row"><label for="aistProfStyle">讲解风格</label><select class="aist-pf-in" id="aistProfStyle">' + styleOpts.map(function (o) { return '<option value="' + o[0] + '"' + (style === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="aist-pf-chks">' +
        '<label class="aist-pf-chk"><input type="checkbox" id="aistProfMnem"' + (p.mnemonic ? ' checked' : '') + '> 多编口诀与联想记忆</label>' +
        '<label class="aist-pf-chk"><input type="checkbox" id="aistProfEx"' + (p.example ? ' checked' : '') + '> 多举临床例子</label>' +
      '</div>' +
      '<div class="aist-pf-row"><label for="aistProfFocus">重点/薄弱</label><input class="aist-pf-in" id="aistProfFocus" maxlength="40" placeholder="例如：呼吸系统、心电图（可不填）" value="' + esc(p.focus || '') + '"></div>' +
      '<div class="aist-pf-acts"><button type="button" class="aist-pf-save" data-aist-profsave="1"' + (state.profBusy ? ' disabled' : '') + '>' + (state.profBusy ? '保存中…' : '保存设定') + '</button>' + notice + '</div>' +
      '<div class="aist-pf-sec"><div class="aist-pf-sech">📊 学习画像（自动汇总）</div>' + portraitHtml(pt) + '</div>' +
      '<div class="aist-pf-sec"><div class="aist-pf-sech">🧠 长期记忆（' + mem.length + '/' + MEM_MAX + '）' + (mem.length >= MEM_MAX ? '<span class="aist-pf-memfull">已满 · 新增会移除最早的一条</span>' : '') + '</div>' +
        (mem.length ? (function () {
          var mgs = memGrouped(mem), multi = mgs.length > 1;
          return mgs.map(function (g) {
            return (multi ? '<div class="aist-pf-memg">' + esc(g.label) + ' · ' + g.items.length + '</div>' : '') + g.items.map(function (it) {
              return '<div class="aist-pf-mem"><span class="aist-pf-memt">· ' + esc(it.text) + '</span><button type="button" class="aist-wb-del" data-aist-memdel="' + it.i + '" aria-label="删除这条记忆">删除</button></div>';
            }).join('');
          }).join('');
        })() : '<div class="aist-pf-empty">还没有长期记忆。对话中说出你的学习情况或偏好时 AI 会自动记住，也可以在下面手动添加。</div>') +
        '<div class="aist-pf-memadd"><input class="aist-pf-in" id="aistMemNew" maxlength="40" placeholder="手动添加一条，如：容易混 ARDS 和心衰" aria-label="手动添加一条长期记忆"><button type="button" class="aist-pf-add" data-aist-memadd="1">添加</button></div>' +
      '</div></div>';
  }
  function readProfForm() {
    var g = function (id) { var el = panel.querySelector('#' + id); return el ? el.value : ''; };
    var c = function (id) { var el = panel.querySelector('#' + id); return !!(el && el.checked); };
    return { nick: g('aistProfNick'), stage: g('aistProfStage'), goal: g('aistProfGoal'), style: g('aistProfStyle'), mnemonic: c('aistProfMnem'), example: c('aistProfEx'), focus: g('aistProfFocus') };
  }
  function openProfile() {
    if (!state.open) openPanel();
    state.profDraft = null; state.profNotice = ''; state.profErr = false;
    state.msgs.push({ role: 'ai', rid: 'pf' + Date.now(), profview: true, text: '' });
    renderMsgs();
    var pv = msgsEl ? msgsEl.lastElementChild : null;
    if (pv && pv.scrollIntoView) { try { pv.scrollIntoView({ block: 'start' }); } catch (e) {} }
  }
  /* 我的反馈（localStorage ml_aist_fb）：答疑 / 讲题回答下的 👍 有用 / 👎 没讲清 记录，
     可查看、单条移除、复制全部、清空（全部本地，不发请求） */
  function fbList() {
    var map = fbMap(), out = [];
    Object.keys(map).forEach(function (k) {
      var e = map[k];
      if (e && (e.v === 'up' || e.v === 'down')) out.push({ rid: k, v: e.v, ts: e.ts || 0, mode: e.mode || 'qa', q: e.q || '', a: e.a || '', sub: e.sub || '', done: !!e.done, doneTs: e.doneTs || 0 });
    });
    out.sort(function (x, y) { return y.ts - x.ts; });
    return out;
  }
  function fbCount() { return fbList().length; }
  function fbPlain(s) { return plain(s).replace(/\*\*/g, '').replace(/`/g, '').replace(/^#+\s*/gm, ''); }
  function fbTime(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  /* 我的反馈按科目 / 模式 / 赞踩筛选：科目空值归入「未标注」组（key '__none'），模式按 qa/explain/mnemonic/practice 分组，赞踩按 up/down 分组 */
  function fbFilterList(list, flt, md, vote) {
    return (list || []).filter(function (x) {
      if (!x) return false;
      if (flt && (x.sub || '__none') !== flt) return false;
      if (md && (x.mode || 'qa') !== md) return false;
      if (vote && x.v !== vote) return false;
      return true;
    });
  }
  function fbGroups(list) {
    var sc = {}, mc = {}, vc = { up: 0, down: 0 }, order = [];
    (list || []).forEach(function (x) {
      var k = x.sub || '__none';
      if (!sc[k]) { sc[k] = 0; order.push(k); }
      sc[k]++;
      var m = x.mode || 'qa';
      mc[m] = (mc[m] || 0) + 1;
      if (x.v === 'up' || x.v === 'down') vc[x.v]++;
    });
    var subs = order.map(function (k) { return { name: k, label: k === '__none' ? '未标注' : k, n: sc[k] }; });
    var modes = ['qa', 'explain', 'mnemonic', 'practice', 'diagnose'].filter(function (m) { return mc[m]; }).map(function (m) { return { name: m, label: MODE_LABEL[m] || m, n: mc[m] }; });
    var votes = [{ name: 'up', label: '👍 有用' }, { name: 'down', label: '👎 没讲清' }].filter(function (v) { return vc[v.name]; }).map(function (v) { return { name: v.name, label: v.label, n: vc[v.name] }; });
    return { subs: subs, modes: modes, votes: votes };
  }
  /* 校验当前筛选状态（分组消失时自动回退），并生成范围描述（如「心血管系统」·答疑·👍 有用） */
  function fbState(list) {
    var gr = fbGroups(list);
    var flt = '', md = '', vt = '';
    for (var si = 0; si < gr.subs.length; si++) if (gr.subs[si].name === state.fbFilter) flt = gr.subs[si].name;
    for (var mi = 0; mi < gr.modes.length; mi++) if (gr.modes[mi].name === state.fbMode) md = gr.modes[mi].name;
    for (var vi = 0; vi < gr.votes.length; vi++) if (gr.votes[vi].name === state.fbVote) vt = gr.votes[vi].name;
    if (gr.subs.length < 2) flt = '';
    if (gr.modes.length < 2) md = '';
    if (gr.votes.length < 2) vt = '';
    var parts = [];
    if (flt) { var sl = gr.subs.filter(function (s) { return s.name === flt; })[0]; parts.push(flt === '__none' ? '未标注' : '「' + cut(sl ? sl.label : flt, 10) + '」'); }
    if (md) { var ml = gr.modes.filter(function (s) { return s.name === md; })[0]; if (ml) parts.push(ml.label); }
    if (vt) { var vl = gr.votes.filter(function (s) { return s.name === vt; })[0]; if (vl) parts.push(vl.label); }
    return { gr: gr, flt: flt, md: md, vt: vt, rows: fbFilterList(list, flt, md, vt), scope: parts.join('·') };
  }
  function feedbackbookHtml() {
    var list = fbList();
    if (!list.length) {
      return '<div class="aist-wb" data-aist-fbwrap="1"><div class="aist-wb-h">💬 我的反馈</div>' +
        '<div class="aist-wb-empty">还没有反馈记录。在答疑 / 讲题回答下方点「👍 有用」或「👎 没讲清」后，会记录在这里方便回看。</div></div>';
    }
    var st = fbState(list);
    var gr = st.gr, flt = st.flt, md = st.md, vt = st.vt, rows = st.rows, scope = st.scope;
    var up = 0, dn = 0, dnDone = 0; rows.forEach(function (x) { if (x.v === 'up') up++; else { dn++; if (x.done) dnDone++; } });
    var aUp = 0, aDn = 0, aDnDone = 0; list.forEach(function (x) { if (x.v === 'up') aUp++; else { aDn++; if (x.done) aDnDone++; } });
    var dnTxt = function (n, d) { return '👎 没讲清 ' + n + (d ? '（已解决 ' + d + '）' : ''); };
    var subF = gr.subs.length > 1 ? '<div class="aist-wb-filters" role="group" aria-label="按科目筛选反馈">' +
      '<button type="button" class="aist-wbf' + (flt ? '' : ' on') + '" data-aist-fbfilter="*" aria-pressed="' + (flt ? 'false' : 'true') + '">全部 ' + list.length + '</button>' +
      gr.subs.map(function (s) {
        return '<button type="button" class="aist-wbf' + (flt === s.name ? ' on' : '') + '" data-aist-fbfilter="' + esc(s.name) + '" aria-pressed="' + (flt === s.name ? 'true' : 'false') + '" title="只看「' + esc(s.label) + '」的反馈">' + esc(cut(s.label, 12)) + ' ' + s.n + '</button>';
      }).join('') + '</div>' : '';
    var modeF = gr.modes.length > 1 ? '<div class="aist-wb-filters types" role="group" aria-label="按模式筛选反馈">' +
      '<button type="button" class="aist-wbf' + (md ? '' : ' on') + '" data-aist-fbmode="*" aria-pressed="' + (md ? 'false' : 'true') + '">全部模式 ' + list.length + '</button>' +
      gr.modes.map(function (s) {
        return '<button type="button" class="aist-wbf' + (md === s.name ? ' on' : '') + '" data-aist-fbmode="' + esc(s.name) + '" aria-pressed="' + (md === s.name ? 'true' : 'false') + '" title="只看「' + esc(s.label) + '」模式的反馈">' + esc(s.label) + ' ' + s.n + '</button>';
      }).join('') + '</div>' : '';
    var voteF = gr.votes.length > 1 ? '<div class="aist-wb-filters votes" role="group" aria-label="按赞踩筛选反馈">' +
      '<button type="button" class="aist-wbf' + (vt ? '' : ' on') + '" data-aist-fbv="*" aria-pressed="' + (vt ? 'false' : 'true') + '">全部赞踩 ' + list.length + '</button>' +
      gr.votes.map(function (s) {
        return '<button type="button" class="aist-wbf' + (vt === s.name ? ' on' : '') + '" data-aist-fbv="' + esc(s.name) + '" aria-pressed="' + (vt === s.name ? 'true' : 'false') + '" title="只看「' + esc(s.label) + '」的反馈">' + esc(s.label) + ' ' + s.n + '</button>';
      }).join('') + '</div>' : '';
    var hdr = scope
      ? '💬 我的反馈（' + esc(scope) + ' ' + rows.length + ' 条 · 共 ' + list.length + ' 条 · 👍 有用 ' + up + ' · ' + dnTxt(dn, dnDone) + '）'
      : '💬 我的反馈（共 ' + list.length + ' 条 · 👍 有用 ' + aUp + ' · ' + dnTxt(aDn, aDnDone) + '）';
    return '<div class="aist-wb" data-aist-fbwrap="1"><div class="aist-wb-h">' + hdr + '</div>' + subF + modeF + voteF +
      (rows.length ? '<ol class="aist-wb-list">' + rows.map(function (x, i) {
        var meta = [x.sub ? fbPlain(x.sub) : '', fbTime(x.ts)].filter(Boolean).join(' · ');
        return '<li class="aist-wb-item' + (x.v === 'down' && x.done ? ' done' : '') + '"><div class="aist-wb-q"><span class="aist-fb-tag ' + x.v + '">' + (x.v === 'up' ? '👍 有用' : '👎 没讲清') + '</span>' +
          (x.v === 'down' && x.done ? '<span class="aist-fb-done">✓ 已解决</span>' : '') +
          esc(cut(fbPlain(x.q), 48) || '（未记录问题）') +
          '<div class="aist-wb-a">' + (x.a ? '回答：' + esc(cut(fbPlain(x.a), 46)) : '') + (meta ? (x.a ? ' · ' : '') + esc(meta) : '') + '</div></div>' +
          '<div class="aist-fb-ops">' +
          (x.q ? '<button type="button" class="aist-fb-op" data-aist-fbask="' + esc(x.rid) + '" title="把这个问题重新发给 AI 再答一次（消耗 1 次每日额度）">再问一次</button>' +
            (x.v === 'down' ? '<button type="button" class="aist-fb-op rex" data-aist-fbrex="' + esc(x.rid) + '" title="请 AI 换一种更通俗的方式重新讲（消耗 1 次每日额度）">换个讲法</button>' : '') : '') +
          (x.v === 'down' ? '<button type="button" class="aist-fb-op done' + (x.done ? ' on' : '') + '" data-aist-fbdone="' + esc(x.rid) + '" aria-pressed="' + (x.done ? 'true' : 'false') + '" title="' + (x.done ? '点这里取消已解决标记' : '已经看懂了这个解释？标记为已解决，方便追踪还没弄懂的问题') + '">' + (x.done ? '↩ 取消已解决' : '✓ 已看懂') + '</button>' : '') +
          '<button type="button" class="aist-wb-del" data-aist-fbdel="' + esc(x.rid) + '" aria-label="删除第 ' + (i + 1) + ' 条反馈">移除</button></div></li>';
      }).join('') + '</ol>' : '<div class="aist-wb-empty">当前筛选条件下没有匹配的反馈，换一个筛选条件试试。</div>') +
      '<div class="aist-wb-acts"><button type="button" data-aist-fbexport="1">' + (scope ? '复制本组反馈' : '复制全部反馈') + '</button>' +
      '<button type="button" data-aist-fbclear="1">清空反馈记录</button></div></div>';
  }
  function feedbackText(list, scope) {
    var up = 0, dnDone = 0; list.forEach(function (x) { if (x.v === 'up') up++; else if (x.done) dnDone++; });
    return '【我的反馈' + (scope ? ' · ' + scope : '') + '】共 ' + list.length + ' 条（👍 有用 ' + up + ' · 👎 没讲清 ' + (list.length - up) + (dnDone ? '（已解决 ' + dnDone + '）' : '') + '）\n\n' + list.map(function (x, i) {
      var lines = [];
      lines.push((i + 1) + '. ' + (x.v === 'up' ? '👍 有用' : '👎 没讲清') + (x.v === 'down' && x.done ? ' · ✓ 已解决' : '') + (x.sub ? ' · ' + fbPlain(x.sub) : '') + (x.ts ? ' · ' + fbTime(x.ts) : ''));
      lines.push('问：' + (fbPlain(x.q) || '（未记录问题）'));
      if (x.a) lines.push('答：' + fbPlain(x.a));
      return lines.join('\n');
    }).join('\n\n');
  }
  /* 练习统计（localStorage ml_aist_stat）：只记每道题的首次作答（单选答对/答错、简答自评掌握/没掌握），
     累计 + 按天（保留最近 30 天）+ 按科目；重做不重复计数；全部本地，不发请求 */
  function statNum(v) { v = Number(v); return isFinite(v) && v > 0 ? Math.floor(v) : 0; }
  function statBox(o) { return { qn: statNum(o && o.qn), qr: statNum(o && o.qr), sn: statNum(o && o.sn), sok: statNum(o && o.sok) }; }
  function statLoad() {
    var o = null;
    try { o = JSON.parse(lsGet(LS_STAT) || '{}'); } catch (e) {}
    var r = statBox(o);
    r.days = {}; r.subs = {};
    if (o && o.days && typeof o.days === 'object') Object.keys(o.days).forEach(function (k) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
      var d = statBox(o.days[k]);
      var ds = o.days[k] && o.days[k].subs;
      if (ds && typeof ds === 'object') {
        var dm = {};
        Object.keys(ds).forEach(function (s) { var b = statBox(ds[s]); if (b.qn || b.sn) dm[String(s).slice(0, 30)] = b; });
        if (Object.keys(dm).length) d.subs = dm;
      }
      r.days[k] = d;
    });
    if (o && o.subs && typeof o.subs === 'object') Object.keys(o.subs).forEach(function (k) { var b = statBox(o.subs[k]); if (b.qn || b.sn) r.subs[String(k).slice(0, 30)] = b; });
    r.ts = Number(o && o.ts) || 0;
    return r;
  }
  function statSave(o) {
    var days = Object.keys(o.days || {}).sort();
    while (days.length > 30) { delete o.days[days.shift()]; }
    var has = !!(o.qn || o.sn);
    o.ts = Date.now();
    lsSet(LS_STAT, has ? JSON.stringify(o) : '');
    statPush(!has);
  }
  /* 统计推送云端（整块 last-write-wins）：正常改动 800ms 防抖；清空 / 首次补推传 force 立即发；
     未登录或加载失败时只留本机，下次打开面板联网后由 syncCloud 对账 */
  function statPush(force) {
    if (!state.loaded) return;
    clearTimeout(state.statTimer);
    var send = function () {
      var cur = statLoad();
      if (!(cur.qn || cur.sn) && !force) return;
      var ts = cur.ts || Date.now();
      var payload = { qn: cur.qn, qr: cur.qr, sn: cur.sn, sok: cur.sok, days: cur.days, subs: cur.subs };
      return request('POST', { action: 'statput', stat: payload, ts: ts }, 20000).then(function (j) {
        syncMarkOk();
        if (!j || !j.statTs) return;
        var now = statLoad();
        if (j.statTs > (now.ts || 0)) {
          /* 云端更新（或清空）胜出：采用云端统计 */
          var st = j.stat || {};
          lsSet(LS_STAT, JSON.stringify({ qn: st.qn || 0, qr: st.qr || 0, sn: st.sn || 0, sok: st.sok || 0, days: st.days || {}, subs: st.subs || {}, ts: j.statTs }));
          if (state.msgs.some(function (m) { return m && m.statview; })) renderMsgs();
        }
      }).catch(function (e) { syncMarkFail(e && e.message); });
    };
    if (force) return send(); else state.statTimer = setTimeout(send, 800);
  }
  function statDayKey(ts) {
    var d = new Date(ts || Date.now());
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  /* prev / next：null 表示未作答或取消自评，'ok' / 'no' 表示答对/答错或掌握/没掌握 */
  function statApply(box, kind, prev, next) {
    var nKey = kind === 'q' ? 'qn' : 'sn';
    var oKey = kind === 'q' ? 'qr' : 'sok';
    if (prev == null && next != null) { box[nKey] += 1; if (next === 'ok') box[oKey] += 1; }
    else if (prev != null && next == null) { box[nKey] = Math.max(0, box[nKey] - 1); if (prev === 'ok') box[oKey] = Math.max(0, box[oKey] - 1); }
    else if (prev != null && next != null && prev !== next) { box[oKey] = Math.max(0, box[oKey] + (next === 'ok' ? 1 : -1)); }
  }
  function statAdjust(kind, prev, next, sub) {
    if (prev === next) return;
    var o = statLoad();
    var dk = statDayKey();
    var day = o.days[dk] || (o.days[dk] = statBox());
    statApply(o, kind, prev, next);
    statApply(day, kind, prev, next);
    if (sub) {
      var sb = o.subs[sub] || (o.subs[sub] = statBox()); statApply(sb, kind, prev, next);
      var ds = day.subs || (day.subs = {});
      var db = ds[sub] || (ds[sub] = statBox()); statApply(db, kind, prev, next);
      if (!db.qn && !db.sn) delete ds[sub];
      if (!Object.keys(ds).length) delete day.subs;
    }
    statSave(o);
  }
  function statTotal(o) { return (o.qn || 0) + (o.sn || 0); }
  function statRight(o) { return (o.qr || 0) + (o.sok || 0); }
  function statPct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function statDetail(b) {
    return [b.qn ? '单选 ' + b.qr + '/' + b.qn : '', b.sn ? '简答 ' + b.sok + '/' + b.sn : ''].filter(Boolean).join(' · ');
  }
  /* 连续练习天数：从今天（今天还没练则从昨天）往前数连续有练习记录的自然日 */
  function statStreak(days) {
    var d = new Date(), today = 0, n = 0;
    function key(dt) { function p(x) { return (x < 10 ? '0' : '') + x; } return dt.getFullYear() + '-' + p(dt.getMonth() + 1) + '-' + p(dt.getDate()); }
    function has(dt) { var b = days && days[key(dt)]; return !!(b && statTotal(b) > 0); }
    if (has(d)) today = 1;
    else { d.setDate(d.getDate() - 1); if (!has(d)) return { n: 0, today: 0 }; }
    while (has(d)) { n++; d.setDate(d.getDate() - 1); }
    return { n: n, today: today };
  }
  /* 近 7 天练习节奏（自然日，含未练日）：每天题数 / 正确率，今日高亮，便于看出坚持与断档 */
  function statWeek(days) {
    var out = [], max = 0, sum = 0, active = 0, wd = '日一二三四五六';
    for (var i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = statDayKey(d.getTime());
      var b = (days && days[k]) || null;
      var n = b ? statTotal(b) : 0;
      var r = b ? statRight(b) : 0;
      if (n > max) max = n;
      sum += n; if (n > 0) active++;
      out.push({ k: k, n: n, r: r, today: i === 0, wd: wd[d.getDay()], b: b });
    }
    return { list: out, max: max, sum: sum, active: active };
  }
  /* 当天按科目的分布（练习时记录了科目才有）：按题数降序，显示每科题数与正确率 */
  function statDaySubsHtml(b) {
    if (!b || !b.subs) return '';
    var ks = Object.keys(b.subs).filter(function (k) { return statTotal(b.subs[k]) > 0; });
    if (!ks.length) return '';
    ks.sort(function (a, c) { return statTotal(b.subs[c]) - statTotal(b.subs[a]) || (a < c ? -1 : 1); });
    return '<div class="aist-stat-daysubs" data-aist-daysubs="' + ks.length + '"><span class="aist-stat-daysubs-h">当天科目</span>' +
      ks.map(function (k) {
        var x = b.subs[k], n = statTotal(x);
        return '<span class="aist-stat-daysub" title="' + esc(k) + '：' + n + ' 题 · 正确率 ' + statPct(statRight(x), n) + '%">' + esc(cut(k, 10)) + ' ' + n + ' 题 · ' + statPct(statRight(x), n) + '%</span>';
      }).join('') + '</div>';
  }
  /* 近 7 天柱状图：柱子为按钮，点击查看/收起当天明细（单选/简答分项），再次点击取消选中 */
  function statWeekHtml(days) {
    var w = statWeek(days);
    if (!w.sum) return '';
    var sel = state.statDay || '', selRow = null;
    w.list.forEach(function (x) { if (x.k === sel) selRow = x; });
    if (!selRow) sel = '';
    var bars = w.list.map(function (x) {
      var h = w.max ? Math.round(x.n / w.max * 100) : 0;
      var tip = x.k.slice(5) + '（周' + x.wd + '）' + (x.n ? '：' + x.n + ' 题 · 正确率 ' + statPct(x.r, x.n) + '%' : '：未练习');
      var on = sel === x.k;
      return '<button type="button" class="aist-stat-bar' + (x.today ? ' today' : '') + (x.n ? '' : ' zero') + (on ? ' sel' : '') + '" data-aist-bar="' + x.k + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="' + esc(tip) + '（点击查看当天明细）" aria-label="' + esc(tip) + '">' +
        '<span class="aist-stat-bar-n">' + (x.n || '') + '</span>' +
        '<span class="aist-stat-bar-track"><span class="aist-stat-bar-fill" style="height:' + (x.n ? Math.max(10, h) : 0) + '%"></span></span>' +
        '<span class="aist-stat-bar-d">' + (x.today ? '今' : x.wd) + '</span></button>';
    }).join('');
    var det;
    if (selRow) {
      var dt = selRow.k.slice(5) + '（周' + selRow.wd + '）' + (selRow.today ? ' 今天' : '');
      if (selRow.n) {
        var sd = selRow.b ? statDetail(selRow.b) : '';
        det = '<div class="aist-stat-daydet" data-aist-daydet="' + selRow.k + '">📅 ' + esc(dt) + ' · 共 ' + selRow.n + ' 题 · 正确率 ' + statPct(selRow.r, selRow.n) + '%' + (sd ? ' · ' + esc(sd) : '') + '</div>' + statDaySubsHtml(selRow.b);
      } else {
        det = '<div class="aist-stat-daydet zero" data-aist-daydet="' + selRow.k + '">📅 ' + esc(dt) + ' · 当天没有练习记录</div>';
      }
    } else {
      det = '<div class="aist-stat-daydet hint" data-aist-daydet="">点击某一天的柱子查看当天明细</div>';
    }
    return '<div class="aist-stat-sec">近 7 天练习<span class="aist-stat-sec-n">共 ' + w.sum + ' 题 · 练了 ' + w.active + ' 天</span></div>' +
      '<div class="aist-stat-week" data-aist-statweek="' + w.sum + '" data-aist-statactive="' + w.active + '">' + bars + '</div>' + det;
  }
  function statHtml() {
    var o = statLoad();
    var total = statTotal(o);
    if (!total) {
      return '<div class="aist-wb" data-aist-statwrap="1"><div class="aist-wb-h">📊 练习统计</div>' +
        '<div class="aist-wb-empty">还没有练习记录。在「✎ 出题」模式做自测题（单选作答、简答自评）后，这里会汇总累计题数、正确率、今日进度与各科情况。</div>' + syncStatusHtml() + '</div>';
    }
    var right = statRight(o);
    var day = o.days[statDayKey()] || null;
    var dayN = day ? statTotal(day) : 0;
    var dayTxt = dayN
      ? '今日已练 ' + dayN + ' 题 · 正确率 ' + statPct(statRight(day), dayN) + '%（' + statDetail(day) + '）'
      : '今日还没有练习记录，去「✎ 出题」做一组自测吧';
    var subKeys = Object.keys(o.subs).sort(function (a, b) { return statTotal(o.subs[b]) - statTotal(o.subs[a]); });
    /* 错题本里各科错题数：统计里「最弱科目」与各科行可直接跳到该科错题重练（本地组卷，不发请求） */
    var wsub = {}, wtc = { single: 0, short: 0 };
    wrongList().forEach(function (x) { if (!x) return; if (x.sub) wsub[x.sub] = (wsub[x.sub] || 0) + 1; wtc[x.type === 'short' ? 'short' : 'single']++; });
    /* 连续练习天数（间隔练习/习惯养成）：今日未练时提示练一组可延续 */
    var sk = statStreak(o.days);
    var streakHtml = sk.n ? '<span class="aist-stat-pill streak" data-aist-statstreak="' + sk.n + '" title="' + (sk.today ? '今天已练习，连续记录保持中' : '今天还没练：今天做一组自测就能延续连续记录') + '">🔥 连续练习 ' + sk.n + ' 天' + (sk.today ? '' : ' · 今日待续') + '</span>' : '';
    /* 最弱科目：正确率最低者（并列取题数多的） */
    var weak = '', weakPct = 101, weakN = -1;
    subKeys.forEach(function (k) {
      var b = o.subs[k], n = statTotal(b);
      if (!n) return;
      var p = statPct(statRight(b), n);
      if (p < weakPct || (p === weakPct && n > weakN)) { weak = k; weakPct = p; weakN = n; }
    });
    var weakHtml = '';
    if (weak) {
      var wn = wsub[weak] || 0;
      weakHtml = '<div class="aist-stat-weak" data-aist-statweak="1"><div class="aist-stat-weak-h">📌 最弱科目：' + esc(weak) + '<span class="aist-stat-weak-n">正确率 ' + weakPct + '% · ' + weakN + ' 题</span></div>' +
        '<div class="aist-stat-weak-acts">' +
        (wn ? '<button type="button" class="aist-stat-go" data-aist-statretry="' + esc(weak) + '" title="只重练错题本里「' + esc(weak) + '」的错题（最多 6 道），不消耗每日额度">✗ 练「' + esc(cut(weak, 10)) + '」错题（' + wn + '）</button>' : '') +
        '<button type="button" class="aist-stat-go" data-aist-statgen="' + esc(weak) + '" title="请 AI 针对「' + esc(weak) + '」再出 3 道自测题（消耗 1 次每日额度）">✎ 出 3 道「' + esc(cut(weak, 10)) + '」自测题</button>' +
        '</div></div>';
    }
    var subsHtml = subKeys.length ? '<div class="aist-stat-sec">按科目</div><ul class="aist-stat-list">' + subKeys.map(function (k) {
      var b = o.subs[k], n = statTotal(b), wkn = wsub[k] || 0;
      return '<li><span class="aist-stat-k" title="' + esc(k) + '">' + esc(k) + '</span><span class="aist-stat-v">' + n + ' 题 · 正确率 ' + statPct(statRight(b), n) + '%' + (statDetail(b) ? ' · ' + statDetail(b) : '') + '</span>' +
        (wkn ? '<button type="button" class="aist-stat-go sm" data-aist-statretry="' + esc(k) + '" title="重练错题本里「' + esc(k) + '」的错题（最多 6 道），不消耗每日额度">练错题 ' + wkn + '</button>' : '') + '</li>';
    }).join('') + '</ul>' : '';
    /* 按题型汇总：单选 / 简答同时存在时显示各自正确率，错题本里还有对应题型错题时可一键重练该题型（本地组卷，不发请求） */
    var typeHtml = '';
    if (o.qn && o.sn) {
      var tRow = function (k, label, n, r, okTxt, badTxt, typ) {
        return '<li><span class="aist-stat-k">' + label + '</span><span class="aist-stat-v">' + n + ' 题 · ' + okTxt + ' ' + r + '（' + statPct(r, n) + '%）' + (n - r ? ' · ' + badTxt + ' ' + (n - r) + ' 题' : ' · 全部' + (typ === 'short' ? '掌握' : '答对')) + '</span>' +
          (wtc[typ] ? '<button type="button" class="aist-stat-go sm" data-aist-stattype="' + typ + '" title="只重练错题本里的' + (typ === 'short' ? '简答' : '单选') + '错题（最多 6 道），不消耗每日额度">练' + (typ === 'short' ? '简答' : '单选') + '错题 ' + wtc[typ] + '</button>' : '') + '</li>';
      };
      typeHtml = '<div class="aist-stat-sec">按题型</div><ul class="aist-stat-list">' +
        tRow('q', '单选', o.qn, o.qr, '答对', '答错', 'single') +
        tRow('s', '简答', o.sn, o.sok, '掌握', '未掌握', 'short') + '</ul>';
    }
    var dayKeys = Object.keys(o.days).filter(function (k) { return statTotal(o.days[k]) > 0; }).sort().reverse().slice(0, 7);
    var daysHtml = dayKeys.length ? '<div class="aist-stat-sec">最近 7 次练习</div><ul class="aist-stat-list">' + dayKeys.map(function (k) {
      var b = o.days[k], n = statTotal(b);
      return '<li><span class="aist-stat-k">' + esc(k.slice(5)) + '</span><span class="aist-stat-v">' + n + ' 题 · 正确率 ' + statPct(statRight(b), n) + '%' + (statDetail(b) ? ' · ' + statDetail(b) : '') + '</span></li>';
    }).join('') + '</ul>' : '';
    return '<div class="aist-wb" data-aist-statwrap="1"><div class="aist-wb-h">📊 练习统计（累计 ' + total + ' 题 · 正确率 ' + statPct(right, total) + '%）</div>' +
      '<div class="aist-stat-sum">' +
        (o.qn ? '<span class="aist-stat-pill">单选 答对 ' + o.qr + '/' + o.qn + '（' + statPct(o.qr, o.qn) + '%）</span>' : '') +
        (o.sn ? '<span class="aist-stat-pill">简答 掌握 ' + o.sok + '/' + o.sn + '（' + statPct(o.sok, o.sn) + '%）</span>' : '') +
        streakHtml +
      '</div>' +
      '<div class="aist-stat-today">📅 ' + esc(dayTxt) + '</div>' +
      statWeekHtml(o.days) +
      weakHtml + typeHtml + subsHtml + daysHtml +
      '<div class="aist-wb-acts"><button type="button" data-aist-statclear="1">清空统计</button></div>' +
      syncStatusHtml() +
      '<div class="aist-stat-note">只记录每道题的首次作答（重做不重复计数）；登录后自动云端同步（仅本人可见，按账号跨设备），未登录仅保存在本机。</div></div>';
  }
  function practiceScoreText(items) {
    var n = 0, done = 0, right = 0, sn = 0, sdone = 0, sok = 0;
    (items || []).forEach(function (it) {
      if (!it) return;
      if (it.type === 'short') {
        sn++;
        if (it.self === 'ok' || it.self === 'no') { sdone++; if (it.self === 'ok') sok++; }
        return;
      }
      n++;
      if (typeof it.pick === 'number') { done++; if (it.pick === it.answer) right++; }
    });
    if (!sdone) return n ? '本组单选：已答 ' + done + '/' + n + ' · 答对 ' + right : '';
    var parts = [];
    if (n) parts.push('单选 已答 ' + done + '/' + n + ' · 答对 ' + right);
    parts.push('简答自评 ' + sdone + '/' + sn + ' · 掌握 ' + sok);
    return '本组 ' + parts.join(' ｜ ');
  }
  function practiceItemHtml(it, i, rid) {
    if (it.type === 'short') {
      var self = it.self === 'ok' || it.self === 'no' ? it.self : '';
      return '<div class="aist-pq" data-aist-qmsg="' + esc(rid || '') + '" data-aist-qi="' + i + '"><div class="aist-pq-h">第 ' + (i + 1) + ' 题 · 简答 / 名词解释</div>' +
        '<div class="aist-pq-stem">' + esc(it.stem) + '</div>' +
        '<details class="aist-pq-det"' + (self ? ' open' : '') + '><summary>查看参考答案与评分要点</summary>' +
        '<div class="aist-pq-ans">参考答案</div><div class="aist-pq-exp">' + mdLite(it.answer) + '</div>' +
        (it.explain ? '<div class="aist-pq-exp">评分要点：' + esc(it.explain) + '</div>' : '') +
        '<div class="aist-self" data-aist-selfwrap="' + i + '"><span class="aist-self-t">看完后自评：</span>' +
        '<button type="button" class="aist-self-btn ok' + (self === 'ok' ? ' on' : '') + '" data-aist-self="ok" data-aist-selfqi="' + i + '" aria-pressed="' + (self === 'ok' ? 'true' : 'false') + '">✓ 掌握了</button>' +
        '<button type="button" class="aist-self-btn no' + (self === 'no' ? ' on' : '') + '" data-aist-self="no" data-aist-selfqi="' + i + '" aria-pressed="' + (self === 'no' ? 'true' : 'false') + '">✗ 还没掌握</button></div>' +
        '<div class="aist-self-rex" data-aist-selfrex="' + i + '"' + (self === 'no' ? '' : ' hidden') + '><button type="button" data-aist-shortask="' + i + '">让 AI 再讲一遍这道题</button></div>' +
        '</details></div>';
    }
    var picked = typeof it.pick === 'number' ? it.pick : -1;
    var done = picked >= 0;
    var correct = done && picked === it.answer;
    var opts = it.options || [];
    var ansTxt = 'ABCDEF'[it.answer] + (opts[it.answer] ? '. ' + cut(plain(opts[it.answer]), 36) : '');
    return '<div class="aist-pq" data-aist-qmsg="' + esc(rid || '') + '" data-aist-qi="' + i + '"><div class="aist-pq-h">第 ' + (i + 1) + ' 题 · 单选' + (done ? '' : ' · 点击选项作答') + '</div>' +
      '<div class="aist-pq-stem">' + esc(it.stem) + '</div>' +
      '<ol class="aist-pq-opts">' + opts.map(function (o, k) {
        var cls = '';
        if (done) cls = k === it.answer ? 'ok' : (k === picked ? 'bad' : 'dim');
        var attr = done ? '' : ' class="pickable" data-aist-pick="' + i + ':' + k + '" role="button" tabindex="0" aria-label="选项 ' + 'ABCDEF'[k] + '：' + esc(plain(o)) + '，按回车作答"';
        return '<li' + (attr || (cls ? ' class="' + cls + '"' : '')) + '><b>' + 'ABCDEF'[k] + '</b><span>' + esc(o) + '</span></li>';
      }).join('') + '</ol>' +
      (done
        ? '<div class="aist-pq-res ' + (correct ? 'ok' : 'bad') + '" role="status">' + (correct ? '✓ 回答正确' : '✗ 回答错误，正确答案：' + esc(ansTxt)) + '</div>' +
          (it.explain ? '<div class="aist-pq-exp">' + esc(it.explain) + '</div>' : '') +
          (correct ? '' : '<button type="button" class="aist-why" data-aist-why="' + i + '">追问 AI：为什么我选的 ' + 'ABCDEF'[picked] + ' 不对？</button>')
        : '<details class="aist-pq-det"><summary>不会？查看答案与解析</summary>' +
          '<div class="aist-pq-ans">答案：' + 'ABCDEF'[it.answer] + '</div>' +
          (it.explain ? '<div class="aist-pq-exp">' + esc(it.explain) + '</div>' : '') +
          '</details>') +
      '</div>';
  }
  function practiceScoreHtml(items, rid) {
    var sc = practiceScoreText(items);
    if (!sc) return '';
    var any = (items || []).some(function (it) {
      if (!it) return false;
      if (it.type === 'short') return it.self === 'ok' || it.self === 'no';
      return typeof it.pick === 'number';
    });
    return '<div class="aist-pq-score" data-aist-score-wrap="' + esc(rid || '') + '" aria-live="polite"><span data-aist-score="' + esc(rid || '') + '">' + esc(sc) + '</span>' +
      (any ? '<button type="button" class="aist-redo" data-aist-redo="' + esc(rid || '') + '">重做本组</button>' : '') + '</div>';
  }
  function practiceHtml(items, rid) {
    return items.map(function (it, i) { return practiceItemHtml(it, i, rid); }).join('') + practiceScoreHtml(items, rid);
  }
  /* 没讲清时的「换个方式再讲」：更通俗 / 举个临床例子 / 分步骤 */
  function rexHtml(m) {
    var rid = esc(m.rid || '');
    return '<div class="aist-rex" data-aist-rexwrap="' + rid + '"><span class="aist-rex-t">没讲清？换个方式：</span>' +
      '<button type="button" data-aist-rex="plain" data-aist-rexrid="' + rid + '">换更通俗的讲法</button>' +
      '<button type="button" data-aist-rex="example" data-aist-rexrid="' + rid + '">举个临床例子</button>' +
      '<button type="button" data-aist-rex="steps" data-aist-rexrid="' + rid + '">分步骤讲一遍</button></div>';
  }
  function fbHtml(m, fb) {
    var rid = esc(m.rid || '');
    return '<button type="button" class="aist-fb up' + (fb === 'up' ? ' on' : '') + '" data-aist-fb="up" data-aist-fbrid="' + rid + '" aria-pressed="' + (fb === 'up' ? 'true' : 'false') + '" title="这个回答有帮助">👍 有用</button>' +
      '<button type="button" class="aist-fb down' + (fb === 'down' ? ' on' : '') + '" data-aist-fb="down" data-aist-fbrid="' + rid + '" aria-pressed="' + (fb === 'down' ? 'true' : 'false') + '" title="没讲清？点这里让 AI 换个方式再讲">👎 没讲清</button>';
  }
  /* ---------------- 诊断档案（本地保存历次学习诊断，回看正确率与薄弱点变化；不上传服务器） ---------------- */
  function diagLoad() {
    var a = null;
    try { a = JSON.parse(lsGet(LS_DIAG) || '[]'); } catch (e) {}
    if (!Array.isArray(a)) a = [];
    function pct(v) {
      if (v === null || v === undefined || v === '') return null;
      var n = Number(v); if (!isFinite(n)) return null;
      return Math.max(0, Math.min(100, Math.round(n)));
    }
    function strs(v, n, len) {
      return Array.isArray(v) ? v.map(function (x) { return cut(String(x == null ? '' : x), len); }).filter(Boolean).slice(0, n) : [];
    }
    return a.filter(function (r) { return r && typeof r === 'object' && Number(r.ts) > 0; }).map(function (r) {
      return {
        id: String(r.id || r.ts), ts: Number(r.ts) || 0,
        wrong: statNum(r.wrong), qn: statNum(r.qn), qr: statNum(r.qr), sn: statNum(r.sn), sok: statNum(r.sok),
        rate: pct(r.rate), master: pct(r.master), days7: statNum(r.days7), learned: statNum(r.learned),
        weakPoints: strs(r.weakPoints, 6, 40), causes: strs(r.causes, 4, 160), plan: strs(r.plan, 5, 160)
      };
    }).sort(function (x, y) { return x.ts - y.ts; }).slice(-DIAG_MAX);
  }
  function diagSave(list) {
    var a = (list || []).slice().sort(function (x, y) { return (x.ts || 0) - (y.ts || 0); });
    if (a.length > DIAG_MAX) a = a.slice(-DIAG_MAX);
    lsSet(LS_DIAG, a.length ? JSON.stringify(a) : '');
  }
  function diagCount() { return diagLoad().length; }
  /* 诊断完成时自动存档：只保留展示与对比所需字段；没有任何云端数据时不存档，避免无效记录 */
  function diagAdd(m) {
    if (!m || m.mode !== 'diagnose') return;
    var d = m.diag || {};
    if (!(d.wrong || d.qn || d.sn || d.learned)) return;
    var list = diagLoad();
    list.push({
      id: 'd' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), ts: Date.now(),
      wrong: statNum(d.wrong), qn: statNum(d.qn), qr: statNum(d.qr), sn: statNum(d.sn), sok: statNum(d.sok),
      rate: d.rate == null ? null : Number(d.rate), master: d.master == null ? null : Number(d.master),
      days7: statNum(d.days7), learned: statNum(d.learned),
      weakPoints: (m.weakPoints || []).slice(0, 6), causes: (m.causes || []).slice(0, 4), plan: (m.plan || []).slice(0, 5)
    });
    diagSave(list);
  }
  function diagTime(ts) {
    var d = new Date(ts || 0);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function diagDelta(cur, prev, unit) {
    if (cur == null || prev == null) return '';
    var d = cur - prev;
    if (!d) return '持平';
    return (d > 0 ? '+' : '') + d + (unit || '') + (d > 0 ? ' ↑' : ' ↓');
  }
  function diagTrendHtml(list, key, label, attr) {
    var arr = list.filter(function (r) { return r[key] != null; });
    if (arr.length < 2) return '';
    var seq = arr.slice(-6).map(function (r) { return r[key] + '%'; }).join(' → ');
    var diff = arr[arr.length - 1][key] - arr[0][key];
    var txt = diff > 0 ? '↑' + diff + ' 个百分点' : (diff < 0 ? '↓' + Math.abs(diff) + ' 个百分点' : '持平');
    return '<div class="aist-dg-trend" ' + attr + '="' + diff + '"><span class="aist-dg-trend-l">' + label + '</span>' + esc(seq) + ' <b>' + txt + '</b></div>';
  }
  function diagbookHtml() {
    var list = diagLoad();
    var head = '<div class="aist-wb" data-aist-diagwrap="1"><div class="aist-wb-h">🗂 诊断档案' + (list.length ? '（共 ' + list.length + ' 次）' : '') + '</div>';
    if (!list.length) {
      return head + '<div class="aist-wb-empty">还没有诊断记录。在「🩺 诊断」模式生成一次学习诊断后会自动存到这里（仅保存在本机，最多 ' + DIAG_MAX + ' 次），方便对比每次的正确率、错题数与薄弱点变化。</div></div>';
    }
    var trend = diagTrendHtml(list, 'rate', '单选正确率走势', 'data-aist-dgtrend') + diagTrendHtml(list, 'master', '简答掌握率走势', 'data-aist-dgtrendm');
    var cards = '';
    for (var i = list.length - 1; i >= 0; i--) {
      var r = list[i], prev = i > 0 ? list[i - 1] : null;
      var pills = ['错题本 ' + r.wrong + ' 道'];
      if (r.qn) pills.push('单选 ' + r.qn + ' 题' + (r.rate != null ? ' · 正确率 ' + r.rate + '%' : ''));
      if (r.sn) pills.push('简答 ' + r.sn + ' 题' + (r.master != null ? ' · 掌握率 ' + r.master + '%' : ''));
      if (r.days7) pills.push('近 7 天 ' + r.days7 + ' 天');
      if (r.learned) pills.push('已学 ' + r.learned + ' 个');
      var dl = [];
      if (prev) {
        var dw = r.wrong - prev.wrong;
        if (dw) dl.push('错题 ' + (dw > 0 ? '+' : '') + dw);
        var dr = diagDelta(r.rate, prev.rate, '%'); if (dr) dl.push('正确率 ' + dr);
        var dm = diagDelta(r.master, prev.master, '%'); if (dm) dl.push('掌握率 ' + dm);
        var dd = diagDelta(r.days7, prev.days7, ' 天'); if (dd) dl.push('近 7 天 ' + dd);
      }
      cards += '<div class="aist-dg-item" data-aist-dgid="' + esc(r.id) + '">' +
        '<div class="aist-dg-top"><span class="aist-dg-time">' + esc(diagTime(r.ts)) + '</span>' +
        (i === list.length - 1 ? '<span class="aist-dg-now">最新</span>' : '') +
        '<button type="button" class="aist-dg-del" data-aist-diagdel="' + esc(r.id) + '" title="从档案中移除这次诊断（仅本地）">移除</button></div>' +
        '<div class="aist-stat-sum">' + pills.map(function (p) { return '<span class="aist-stat-pill">' + esc(p) + '</span>'; }).join('') + '</div>' +
        (dl.length ? '<div class="aist-dg-delta">较上次（' + esc(diagTime(prev.ts)) + '）：' + esc(dl.join(' · ')) + '</div>' : '') +
        (r.weakPoints.length ? '<div class="aist-diag-lab">优先补强</div><div class="aist-diag-chips">' + r.weakPoints.map(function (w) {
          return '<button type="button" class="aist-diag-chip" data-aist-diagkp="' + esc(w) + '" title="点一下问 AI：这个知识点怎么考、有什么易错点">' + esc(w) + '</button>';
        }).join('') + '</div>' : '') +
        ((r.causes.length || r.plan.length) ? '<details class="aist-dg-det"><summary>查看失分原因与行动计划</summary>' +
          (r.causes.length ? '<div class="aist-diag-lab">主要失分原因</div><ul class="aist-causes">' + r.causes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
          (r.plan.length ? '<div class="aist-diag-lab">行动计划</div><ol class="aist-plan">' + r.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' : '') +
          '</details>' : '') +
        (r.weakPoints.length ? '<div class="aist-diag-acts aist-dg-acts"><button type="button" data-aist-diagarchgen="' + esc(r.id) + '" title="按这次诊断的优先补强知识点出 3 道变式题（消耗 1 次每日额度）">🎯 按本次薄弱点出题</button></div>' : '') +
        '</div>';
    }
    return head + trend + '<div class="aist-dg-list">' + cards + '</div>' +
      '<div class="aist-wb-acts"><button type="button" data-aist-diagexport="1">复制全部档案</button><button type="button" data-aist-diagclear="1">清空档案</button></div>' +
      '<div class="aist-stat-note">每次生成学习诊断后自动保存在本机（最多 ' + DIAG_MAX + ' 次），不上传服务器；「清空对话与记忆」会一并清空档案。</div></div>';
  }
  function diagArchiveText(list) {
    var out = ['【学习诊断档案】共 ' + list.length + ' 次'];
    for (var i = list.length - 1; i >= 0; i--) {
      var r = list[i], parts = ['错题本 ' + r.wrong + ' 道'];
      if (r.qn) parts.push('单选 ' + r.qn + ' 题' + (r.rate != null ? '（正确率 ' + r.rate + '%）' : ''));
      if (r.sn) parts.push('简答 ' + r.sn + ' 题' + (r.master != null ? '（掌握率 ' + r.master + '%）' : ''));
      if (r.days7) parts.push('近 7 天练习 ' + r.days7 + ' 天');
      if (r.learned) parts.push('已学知识点 ' + r.learned + ' 个');
      out.push('');
      out.push('第 ' + (list.length - i) + ' 次 · ' + diagTime(r.ts));
      out.push('依据：' + parts.join(' · '));
      if (r.weakPoints.length) out.push('优先补强：' + r.weakPoints.join('、'));
      if (r.causes.length) out.push('主要失分原因：\n' + r.causes.map(function (c) { return '· ' + c; }).join('\n'));
      if (r.plan.length) out.push('行动计划：\n' + r.plan.map(function (p, k) { return (k + 1) + '. ' + p; }).join('\n'));
    }
    return out.join('\n');
  }
  /* 学习诊断卡片：依据（服务端统计）+ 优先补强知识点（可点问）+ 失分原因 + 3 天计划 + 快捷操作 */
  function diagHtml(m) {
    var d = m.diag || {};
    var bits = [];
    if (d.wrong) bits.push('错题本 ' + d.wrong + ' 道');
    if (d.qn) bits.push('已练选择 ' + d.qn + ' 题' + (d.rate != null ? '（正确率 ' + d.rate + '%）' : ''));
    if (d.sn) bits.push('简答 ' + d.sn + ' 题' + (d.master != null ? '（掌握率 ' + d.master + '%）' : ''));
    if (d.days7) bits.push('近 7 天练习 ' + d.days7 + ' 天');
    if (d.learned) bits.push('已学知识点 ' + d.learned + ' 个');
    var html = '<div class="aist-diag"><div class="aist-diag-h">🩺 学习诊断 · 基于你的云端学习数据</div>' +
      '<div class="aist-diag-data">' + (bits.length ? '依据：' + esc(bits.join(' · ')) : '依据：暂无云端错题与练习记录（先去刷几道题，诊断会更准）') + '</div>';
    if (m.weakPoints && m.weakPoints.length) {
      html += '<div class="aist-diag-lab">优先补强</div><div class="aist-diag-chips">' + m.weakPoints.map(function (w) {
        return '<button type="button" class="aist-diag-chip" data-aist-diagkp="' + esc(w) + '" title="点一下问 AI：这个知识点怎么考、有什么易错点">' + esc(w) + '</button>';
      }).join('') + '</div>';
    }
    if (m.causes && m.causes.length) {
      html += '<div class="aist-diag-lab">主要失分原因</div><ul class="aist-causes">' + m.causes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>';
    }
    if (m.plan && m.plan.length) {
      html += '<div class="aist-diag-lab">3 天行动计划</div><ol class="aist-plan">' + m.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>';
    }
    html += '<div class="aist-diag-acts">' +
      '<button type="button" data-aist-diagpractice="1" title="按本次诊断的薄弱点出 3 道变式题（消耗 1 次每日额度）">🎯 按诊断薄弱点出题</button>' +
      '<button type="button" data-aist-diagagain="1" title="重新读取最新错题与练习数据再诊断一次（消耗 1 次每日额度）">🔄 重新诊断</button>' +
      '</div></div>';
    return html;
  }
  /* 快捷学习动作：只挂在最后一条完整的文字回答下方（答疑 / 讲题 / 口诀） */
  var QUICK_MODES = { qa: 1, explain: 1, mnemonic: 1 };
  function loadingText(mode) {
    var base = ({ qa: '正在思考并检索知识库…', explain: '正在思考并拆解题目考点…', mnemonic: '正在思考并编排记忆口诀…', practice: '正在按考纲出题…', diagnose: '正在分析错题本与学习画像…' })[mode] || '正在思考…';
    if (state.effort && state.effort !== 'off' && base.indexOf('正在思考') === 0) base = base.replace('正在思考', '正在深度思考');
    return base;
  }
  function thinkText(n) {
    return '深度思考中… 已推演 ' + Math.max(0, Number(n) || 0) + ' 字';
  }
  function quickHtml(m) {
    var rid = esc(m.rid);
    var b = '<button type="button" data-aist-quick="simpler" data-aist-qrid="' + rid + '" title="换一种更口语、更好懂的说法再讲一遍">💡 讲通俗点</button>' +
      '<button type="button" data-aist-quick="example" data-aist-qrid="' + rid + '" title="结合临床病例或考试情境举例说明">🩺 举个病例</button>';
    if (m.mode !== 'mnemonic') b += '<button type="button" data-aist-quick="table" data-aist-qrid="' + rid + '" title="把上面的内容整理成一张直观的对比表格，方便横向比较和记忆">📊 对比表格</button>';
    if (m.mode !== 'mnemonic') b += '<button type="button" data-aist-quick="mnemonic" data-aist-qrid="' + rid + '" title="把上面的知识点编成好记的口诀">🧠 编口诀</button>';
    b += '<button type="button" data-aist-quick="quiz" data-aist-qrid="' + rid + '" title="围绕上面的内容出 3 道自测题（消耗 1 次每日额度）">🎯 考考我</button>';
    return '<div class="aist-quick"><span class="aist-quick-t">接着学</span>' + b + '</div>';
  }
  /* 长回答折叠：非最新的文字回答超过阈值时先显示约 200px 预览（带渐隐），点按钮展开全文 / 收起；展开状态按消息键记在 state.unfolded */
  var FOLD_MIN = 600;
  function foldableMsg(m) {
    if (!m || m.role === 'user' || m.loading || m.streaming || m.err || m.stopped || m.items) return false;
    if (m.wbview || m.fbview || m.statview || m.diagview || m.profview) return false;
    if (m.mode && !QUICK_MODES[m.mode]) return false;
    return String(m.text || '').length >= FOLD_MIN;
  }
  /* 折叠预览：在 ~360 字内的最后一个换行处截断（保持 Markdown 结构完整），末尾补省略号 */
  /* 折叠预览：截断位置不能落在公式中间（否则 $…$ 不配对，会露出一截 TeX 源码） */
  function safeMathCut(s, at) {
    var re = /\\\(|\\\)|\\\[|\\\]|\$\$|\$/g, m, open = '', openIdx = -1;
    while ((m = re.exec(s)) && m.index < at) {
      var tok = m[0];
      if (tok === '\\(' || tok === '\\[' || tok === '$$' || tok === '$') {
        var close = tok === '\\(' ? '\\)' : tok === '\\[' ? '\\]' : tok;
        if (open === close) { open = ''; openIdx = -1; }
        else if (!open) { open = close; openIdx = m.index; }
      } else if (open === tok) { open = ''; openIdx = -1; }
    }
    if (!open) return at;
    var closeAt = s.indexOf(open, at);
    if (closeAt > 0 && closeAt - at <= 160) return closeAt + open.length;
    return Math.max(0, openIdx);
  }
  function foldPreview(text) {
    var s = String(text || '');
    if (s.length <= 380) return s;
    var at = s.lastIndexOf('\n', 360);
    if (at < 200) at = 360;
    at = safeMathCut(s, at);
    return s.slice(0, at).replace(/\s+$/, '') + '\n…';
  }
  function answerBodyHtml(m, foldKey) {
    if (!foldKey) return mdLite(m.text || '');
    var open = !!state.unfolded[foldKey];
    var body = mdLite(open ? (m.text || '') : foldPreview(m.text));
    var id = 'aistFoldB-' + String(foldKey).replace(/[^A-Za-z0-9_-]/g, '');
    var n = String(m.text || '').length;
    return '<div class="aist-fold' + (open ? '' : ' on') + '" data-aist-foldwrap="' + esc(foldKey) + '">' +
      '<div class="aist-fold-b" id="' + id + '">' + body + '</div>' +
      '<button type="button" class="aist-fold-btn" data-aist-fold="' + esc(foldKey) + '" data-aist-foldlen="' + n + '" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="' + id + '">' + (open ? '收起 ▴' : '展开全文（共 ' + n + ' 字）▾') + '</button></div>';
  }
  function msgHtml(m, isNew, isLast, foldKey) {
    var ncls = isNew ? ' aist-new' : '';
    if (m.role === 'user') {
      return '<div class="aist-row u' + ncls + '"><div class="aist-bub u">' + mdLite(m.text) + '</div></div>';
    }
    if (m.loading) {
      if (m.think) {
        return '<div class="aist-row a' + ncls + '"><div class="aist-ava live">✦</div><div class="aist-bub a aist-thinking"><span class="aist-dots"><i></i><i></i><i></i></span><span class="aist-think-t" data-aist-think="' + esc(m.rid || '') + '">' + esc(thinkText(m.think)) + '</span></div></div>';
      }
      return '<div class="aist-row a' + ncls + '"><div class="aist-ava live">✦</div><div class="aist-bub a"><span class="aist-dots"><i></i><i></i><i></i></span>' + esc(loadingText(m.mode || state.mode)) + '</div></div>';
    }
    if (m.streaming) {
      return '<div class="aist-row a' + ncls + '"><div class="aist-ava live">✦</div><div class="aist-bub a"><div class="aist-stream" data-aist-stream="' + esc(m.rid) + '">' + mdLite(m.text || '') + '<span class="aist-caret" aria-hidden="true"></span></div></div></div>';
    }
    if (m.err) {
      return '<div class="aist-row a' + ncls + '"><div class="aist-ava">✦</div><div class="aist-bub a err">⚠️ ' + esc(m.error) +
        (m.retry && m.retry.req ? ' <button class="aist-retry" type="button" data-aist-retry="' + m.rid + '">重试</button>' : '') + '</div></div>';
    }
    if (m.wbview) {
      return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a">' + wrongbookHtml() + '</div></div>';
    }
    if (m.fbview) {
      return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a">' + feedbackbookHtml() + '</div></div>';
    }
    if (m.statview) {
      return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a">' + statHtml() + '</div></div>';
    }
    if (m.diagview) {
      return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a">' + diagbookHtml() + '</div></div>';
    }
    if (m.profview) {
      return '<div class="aist-row a"><div class="aist-ava">✦</div><div class="aist-bub a">' + profileHtml() + '</div></div>';
    }
    var inner = '';
    if (m.items && m.items.length) {
      if (m.personal) inner += '<div class="aist-pbadge" title="由 AI 根据你的学习画像（薄弱科目 / 高频错题知识点）与近期错题生成的变式题">🎯 薄弱点专项 · 按你的薄弱点生成</div>';
      if (m.wrongbook) inner += '<div class="aist-rem">📕 错题重练：答对或自评「掌握了」后自动移出错题本</div>';
      inner += practiceHtml(m.items, m.rid);
    } else if (m.mode === 'diagnose' && m.diag) {
      inner += diagHtml(m) + mdLite(m.text || '');
    } else inner += answerBodyHtml(m, foldKey || '');
    if (m.stopped) inner += '<div class="aist-rem">已停止生成' + (m.retry && m.retry.req ? ' <button class="aist-retry" type="button" data-aist-retry="' + esc(m.rid) + '">重新生成</button>' : '') + '</div>';
    if (m.errNote) inner += '<div class="aist-rem err">⚠️ ' + esc(m.errNote) + (m.retry && m.retry.req ? ' <button class="aist-retry" type="button" data-aist-retry="' + esc(m.rid) + '">重试</button>' : '') + '</div>';
    if (m.tips && m.tips.length) inner += '<ul class="aist-tips">' + m.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    if (m.refs && m.refs.length) inner += refsHtml(m.refs, m.rid);
    if (m.remembered && m.remembered.length) inner += '<div class="aist-rem">📝 已记住：' + esc(m.remembered.join('；')) + '</div>';
    if (m.cached) inner += '<span class="aist-tag">缓存</span>';
    if (m.effort && m.effort !== 'off' && m.think) inner += '<span class="aist-tag aist-tag-eff" title="本次回答启用了深度思考（' + esc(EFFORT_LABEL[m.effort] || '') + '档），模型先推演约 ' + Number(m.think) + ' 字再作答">🧠 深度思考 · ' + Number(m.think) + ' 字</span>';
    if (isLast && m.text && m.text.length >= 40 && QUICK_MODES[m.mode] && !m.stopped && !m.errNote) inner += quickHtml(m);
    if (m.rid && (m.text || (m.items && m.items.length))) {
      var mfb = m.fb != null ? m.fb : (m.text && m.mode !== 'practice' ? fbOf(m.rid) : '');
      if (mfb) m.fb = mfb;
      inner += '<div class="aist-acts"><button type="button" class="aist-act" data-aist-copy="' + esc(m.rid) + '">复制</button>' +
        (isLast && m.regen && m.text && m.mode !== 'practice' && !m.stopped && !m.errNote ? '<button type="button" class="aist-act" data-aist-regen="' + esc(m.rid) + '" title="按同样的问题重新生成一次回答（消耗 1 次每日额度）">↻ 重新生成</button>' : '') +
        (m.mode === 'practice' && (m.personal || state.lastPractice) && !m.wrongbook ? '<button type="button" class="aist-act" data-aist-again="' + (m.personal ? 'p' : 'n') + '" title="' + (m.personal ? '按当前学习画像与错题本再出 3 道薄弱点变式题（消耗 1 次每日额度）' : '按同一主题再出 3 道同类题（消耗 1 次每日额度）') + '">' + (m.personal ? '再出一组薄弱点题' : '再出一组同类题') + '</button>' : '') +
        (m.text && m.mode !== 'practice' ? fbHtml(m, mfb) : '') +
        '</div>';
      if (mfb === 'down' && m.text && m.mode !== 'practice') inner += rexHtml(m);
    }
    if (m.followups && m.followups.length) inner += '<div class="aist-fu">' + m.followups.map(function (f) {
      return '<button type="button" data-aist-fu="' + esc(f) + '">' + esc(f) + '</button>';
    }).join('') + '</div>';
    return '<div class="aist-row a' + ncls + '"><div class="aist-ava">✦</div><div class="aist-bub a">' + inner + '</div></div>';
  }
  /* ---------------- 消息区滚动：只有停留在底部时才自动跟随 ----------------
     生成过程中用户向上翻看前文时不再被强行拉回底部；此时消息区底部浮出「↓ 回到底部」。
     用 pinnedTop 记录上次自动贴底时的 scrollTop：scrollTop 变小 = 用户上翻了（内容增长不会改变 scrollTop），
     这样即使滚动事件还没派发、下一帧文字先到，也不会把用户拽回底部。 */
  var stickBottom = true, pinnedTop = 0;
  function msgsBottomGap() {
    if (!msgsEl) return 0;
    return msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight;
  }
  function syncToBottomBtn() {
    if (!panel) return;
    var b = panel.querySelector('.aist-tobottom');
    if (!b) return;
    b.hidden = !(state.open && msgsBottomGap() > 72);
  }
  function pinBottom() {
    if (!msgsEl) return;
    msgsEl.scrollTop = msgsEl.scrollHeight;
    pinnedTop = msgsEl.scrollTop;
  }
  function followBottom() {
    if (!msgsEl || !stickBottom) return;
    if (msgsEl.scrollTop < pinnedTop - 12) { stickBottom = false; syncToBottomBtn(); return; }
    pinBottom();
  }
  function scrollMsgsBottom(force) {
    if (!msgsEl) return;
    if (force) stickBottom = true;
    if (stickBottom) pinBottom();
    syncToBottomBtn();
  }
  function renderMsgs() {
    if (!msgsEl) return;
    var keepTop = msgsEl.scrollTop;
    var html = '';
    if (!state.msgs.length) { html = welcomeHtml(); state.animFrom = 0; }
    else {
      var animFrom = state.animFrom || 0, lastIdx = -1, lastAns = -1;
      for (var i = 0; i < state.msgs.length; i++) {
        var mm = state.msgs[i];
        if (mm.role === 'ai' && !mm.loading && !mm.streaming && !mm.err && mm.text) lastAns = i;
        if (mm.role === 'ai' && !mm.loading && !mm.streaming && !mm.err && mm.text && mm.text.length >= 40 && QUICK_MODES[mm.mode] && !mm.stopped && !mm.errNote) lastIdx = i;
      }
      html = state.msgs.map(function (m, i) {
        var fk = (i !== lastAns && foldableMsg(m)) ? (m.rid ? String(m.rid) : ('h' + i)) : '';
        return msgHtml(m, i >= animFrom, i === lastIdx, fk);
      }).join('');
      state.animFrom = state.msgs.length;
    }
    if (state.busy && !state.msgs.some(function (m) { return m.loading || m.streaming; })) {
      html += msgHtml({ role: 'ai', loading: true, mode: state.mode }, false, false);
    }
    msgsEl.innerHTML = html;
    /* 重绘后保持阅读位置：贴底时跟随到底，上翻阅读时不跳走 */
    if (stickBottom) pinBottom();
    else msgsEl.scrollTop = keepTop;
    syncToBottomBtn();
  }
  function renderSugs() {
    if (!sugsEl) return;
    var ctx = detectCtx();
    var list;
    if (state.mode === 'qa') {
      list = ctx.kTitle
        ? ['「' + cut(ctx.kTitle, 14) + '」怎么考？', '这个知识点有哪些易错点？', '帮我编口诀记住它']
        : ctx.subject
          ? ['「' + cut(ctx.subject, 10) + '」常考的大题有哪些？', '帮我对比这一科易混的知识点', '帮我编口诀记住这一科的重点']
          : ['心衰怎么分度？', '左心衰和右心衰怎么鉴别？', '高血压用药怎么记？'];
    } else if (state.mode === 'mnemonic') {
      list = ctx.kTitle ? ['帮我编口诀记住「' + cut(ctx.kTitle, 12) + '」']
        : ctx.subject ? ['帮我编口诀记住「' + cut(ctx.subject, 10) + '」的重点']
          : ['帮我编口诀记住心衰的分型'];
    } else if (state.mode === 'practice') {
      list = ctx.subject ? ['出 3 道' + ctx.subject + '自测题'] : ['心力衰竭的分级', '急性左心衰的抢救'];
    } else if (state.mode === 'diagnose') {
      list = ['两周后期末考试，帮我排一个复习计划', '我总是在哪些知识点上丢分？'];
    } else {
      list = [];
    }
    var wc = state.mode === 'practice' ? wrongCount() : 0;
    var st = state.mode === 'practice' ? statLoad() : null;
    var stn = st ? statTotal(st) : 0;
    var fc = fbCount();
    var dgc = state.mode === 'diagnose' ? diagCount() : 0;
    var pt0 = state.portrait || {};
    var canPersonal = state.mode === 'practice' && state.loaded && (wc > 0 || (pt0.weakPoints && pt0.weakPoints.length) || (pt0.weakSubjects && pt0.weakSubjects.length));
    sugsEl.innerHTML = (state.mode === 'diagnose' ? '<button type="button" class="aist-sug aist-sug-personal" data-aist-diagstart="1" title="根据你的云端错题本、练习统计与学习画像生成诊断报告和 3 天提升计划（消耗 1 次每日额度）">🩺 生成我的学习诊断</button>' +
      (dgc ? '<button type="button" class="aist-sug" data-aist-diagview="1" title="查看历次学习诊断，对比正确率、错题数与薄弱点变化（本地保存，不消耗每日额度）">🗂 诊断档案（' + dgc + '）</button>' : '') : '') +
      (canPersonal ? '<button type="button" class="aist-sug aist-sug-personal" data-aist-personal="1" title="根据你的学习画像与近期错题，AI 出 3 道针对薄弱知识点的变式题（消耗 1 次每日额度）">🎯 针对薄弱点出题</button>' : '') +
      (wc ? '<button type="button" class="aist-sug aist-sug-wrong" data-aist-wrongretry="1" title="从错题本取最近答错或没掌握的题重练，不消耗每日额度">✗ 错题重练（' + wc + '）</button>' +
      '<button type="button" class="aist-sug" data-aist-wrongbook="1" title="查看 / 移除 / 复制 / 清空错题本">📕 错题本</button>' : '') +
      (stn ? '<button type="button" class="aist-sug aist-sug-stat" data-aist-statview="1" title="查看本地练习统计（单选正确率、简答掌握率、今日进度与各科情况），不消耗每日额度">📊 已练 ' + stn + ' 题 · 正确率 ' + statPct(statRight(st), stn) + '%</button>' : '') +
      (fc ? '<button type="button" class="aist-sug aist-sug-fb" data-aist-fbview="1" title="查看我对 AI 回答的反馈（👍 有用 / 👎 没讲清），可移除、复制或清空">💬 我的反馈（' + fc + '）</button>' : '') +
      list.map(function (t) {
        return '<button type="button" class="aist-sug" data-aist-sug="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('');
  }
  function renderAll() { renderModes(); renderBar(); renderSugs(); renderMsgs(); updateQuota(); }

  /* ---------------- 接口 ---------------- */
  function apiErr(status, msg) { var e = new Error(msg || '请求失败'); e.status = status || 0; return e; }
  function request(method, body, timeoutMs, ctrl) {
    if (!ctrl) ctrl = new AbortController();
    var timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, timeoutMs || 60000);
    var opt = { method: method, credentials: 'include', cache: 'no-store', signal: ctrl.signal, headers: {} };
    if (body) { opt.headers['content-type'] = 'application/json'; opt.body = JSON.stringify(body); }
    return fetch(API, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok || !j.ok) throw apiErr(r.status, j.error || ('请求失败（' + r.status + '）'));
        return j;
      });
    }).finally(function () { clearTimeout(timer); });
  }
  function loadInfo() {
    if (state.loading) return Promise.resolve();
    state.loading = true;
    return request('GET', null, 20000).then(function (j) {
      state.loaded = true;
      state.cloudStatTs = (j && j.statTs) || 0;
      state.sync = { ok: Date.now(), fail: 0, msg: '' };
      syncSave(state.sync);
      state.quota = { enabled: !!j.enabled, limit: j.limit || 50, used: j.used || 0, remaining: j.remaining == null ? 50 : j.remaining, unlimited: !!j.unlimited };
      /* 管理员账号（unlimited 仅管理员有）自动开启最强模式：固定深度思考 max */
      state.admin = !!(j && (j.admin || j.unlimited));
      if (state.admin) state.effort = 'max';
      state.memory = (j.memory || []).slice(0, MEM_MAX);
      state.profile = j.profile || null;
      state.portrait = j.portrait || null;
      state.subjects = j.subjects || [];
      try { syncCloud(j); } catch (e) {}
      if (!state.msgs.length && j.history && j.history.length) {
        state.msgs = j.history.map(function (h) {
          return { role: h.role === 'user' ? 'user' : 'ai', text: h.text, tips: h.tips || [] };
        });
      }
      renderAll();
    }).catch(function (e) {
      state.loading = false;
      if (e && e.status === 401) {
        state.sync = { ok: (state.sync && state.sync.ok) || 0, fail: 0, msg: '' };
        syncSave(state.sync);
        state.quota = { enabled: false, limit: 0, used: 0, remaining: 0, unlimited: false };
        updateQuota();
        if (!state.msgs.length) {
          state.msgs.push({ role: 'ai', err: true, rid: 0, error: '请先登录账号后再使用 AI 学习助手（当前仅输入了访问密钥）', retry: { req: null } });
          renderMsgs();
        }
      } else {
        state.sync = { ok: (state.sync && state.sync.ok) || 0, fail: Date.now(), msg: (e && e.message) || '网络异常' };
        syncSave(state.sync);
        syncRefresh();
      }
      throw e;
    }).catch(function () {}).then(function () { state.loading = false; });
  }

  /* ---------------- 发送 ---------------- */
  function historyForReq() {
    var out = [];
    state.msgs.forEach(function (m) {
      if (m.err || m.loading || !m.text) return;
      if (m.role === 'user') out.push({ role: 'user', text: m.text });
      else if (m.role === 'ai' && !m.items) out.push({ role: 'ai', text: m.text });
    });
    return out.slice(-6);
  }
  function addMemory(list) {
    (list || []).forEach(function (n) {
      if (n && state.memory.indexOf(n) < 0) state.memory.push(n);
    });
    if (state.memory.length > MEM_MAX) state.memory = state.memory.slice(-MEM_MAX);
  }
  function updateSendBtn() {
    if (!sendBtn) return;
    sendBtn.textContent = state.busy ? '停止' : '发送';
    sendBtn.classList.toggle('stop', !!state.busy);
    sendBtn.setAttribute('aria-label', state.busy ? '停止生成' : '发送');
  }
  function stopCurrent() {
    if (!state.busy || !state.ctrl) return;
    state.ctrl.__userStop = true;
    try { state.ctrl.abort(); } catch (e) {}
  }
  function finishSend(req, mode, displayText) {
    state.busy = true;
    stickBottom = true;   /* 用户发出新问题：回到最新位置 */
    var rid = Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    var aiMsg = { role: 'ai', loading: true, rid: rid, mode: mode, think: 0 };
    state.msgs.push(aiMsg);
    renderMsgs();
    var ctrl = new AbortController();
    state.ctrl = ctrl;
    updateSendBtn();
    /* 答疑 / 讲题 / 口诀走流式（逐字输出）；出题自测返回结构化题目，走一次性 JSON */
    var streamMode = mode !== 'practice';
    var body = {};
    for (var k in req) if (Object.prototype.hasOwnProperty.call(req, k)) body[k] = req[k];
    if (streamMode) body.stream = true;
    /* 思考强度随请求透传；未显式指定（薄弱点出题 / 同类题等入口）时用当前档位 */
    if (body.action === 'ask' && !body.effort) body.effort = normEffort(state.effort);
    var reqEffort = body.effort ? normEffort(body.effort) : '';

    var typer = null, lastFrame = null, idleTimer = null, started = false;
    function armIdle(ms) {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { ctrl.__timeout = true; try { ctrl.abort(); } catch (e) {} }, ms);
    }
    /* 思考阶段进度：只更新当前 loading 气泡里的字数，避免每帧整块重绘 */
    function paintThink() {
      var el = msgsEl && msgsEl.querySelector('[data-aist-think="' + rid + '"]');
      if (el) {
        el.textContent = thinkText(aiMsg.think);
        followBottom();
      } else if (!started) renderMsgs();
    }
    function baseMsg(j, extra) {
      var msg = {
        role: 'ai', rid: rid, mode: mode,
        text: (j && j.answer) || '',
        tips: (j && j.tips) || [], followups: (j && j.followups) || [],
        refs: (j && j.refs) || [], remembered: (j && j.remembered) || [], cached: !!(j && j.cached),
        effort: (j && j.effort) || reqEffort || '', think: aiMsg.think || 0,
        items: (j && j.items) || null,
        weakPoints: (j && j.weakPoints) || [], causes: (j && j.causes) || [], plan: (j && j.plan) || [], diag: (j && j.diag) || null,
        personal: !!(req && req.personal),
        regen: (req && req.action === 'ask' && mode !== 'practice' && mode !== 'diagnose') ? { req: req, mode: mode } : null,
        sub: (req && req.ctx && req.ctx.subject) || '',
        sid: (req && req.ctx && req.ctx.subjectId) || '',
        q: (req && (req.topic || req.question || (req.ctx && (req.ctx.kTitle || req.ctx.stem)))) || displayText || ''
      };
      if (extra && extra.stopped) msg.stopped = true;
      if (extra && extra.errNote) msg.errNote = extra.errNote;
      if (extra && extra.retry) msg.retry = extra.retry;
      return msg;
    }
    function applyFinal(j, extra) {
      if (j) {
        state.quota = { enabled: true, limit: j.limit || state.quota.limit, used: j.used || 0, remaining: j.remaining == null ? 0 : j.remaining, unlimited: !!j.unlimited };
        if (j.unlimited && !state.admin) { state.admin = true; state.effort = 'max'; }
        addMemory(j.remembered);
      }
      var i = state.msgs.indexOf(aiMsg);
      var msg = baseMsg(j || { answer: aiMsg.text || '' }, extra);
      if (msg.mode === 'diagnose' && msg.diag) diagAdd(msg);
      if (i > -1) state.msgs[i] = msg; else state.msgs.push(msg);
    }
    /* 打字机：把流式收到的增量按节奏逐字显示（每 ~16ms 输出 1–3 字，积压多时自动加快），避免整段突然出现 */
    function makeTyper() {
      var pend = '', timer = null, done = false, waiters = [];
      function paint() {
        var el = msgsEl && msgsEl.querySelector('[data-aist-stream="' + rid + '"]');
        if (!el) return;
        /* 流式输出时先用轻量回退（避免半截公式被 KaTeX 标红），最终消息再整段用 KaTeX 渲染 */
        MATH_FB = true;
        try { el.innerHTML = mdLite(aiMsg.text) + '<span class="aist-caret" aria-hidden="true"></span>'; } finally { MATH_FB = false; }
        /* 仅当用户停在底部时跟随输出；一旦上翻阅读就停住，由「↓ 回到底部」手动回底 */
        followBottom();
      }
      function release() { var ws = waiters; waiters = []; ws.forEach(function (fn) { try { fn(); } catch (e) {} }); }
      function step() {
        timer = null;
        if (pend) {
          var n = pend.length > 90 ? Math.ceil(pend.length / 14) : (pend.length > 30 ? 3 : (pend.length > 10 ? 2 : 1));
          aiMsg.text = (aiMsg.text || '') + pend.slice(0, n);
          pend = pend.slice(n);
          paint();
          timer = setTimeout(step, 16);
        } else if (done) release();
      }
      function kick() { if (!timer) timer = setTimeout(step, 16); }
      return {
        push: function (t) { if (!t) return; pend += t; kick(); },
        end: function () { done = true; if (!timer && !pend) release(); else kick(); },
        drain: function () {
          return new Promise(function (res) {
            if (done && !pend && !timer) { res(); return; }
            waiters.push(res);
            if (!timer) kick();
          });
        },
        flush: function () { clearTimeout(timer); timer = null; if (pend) { aiMsg.text = (aiMsg.text || '') + pend; pend = ''; } }
      };
    }

    function readStream(res) {
      var reader = res.body.getReader();
      var dec = new TextDecoder('utf-8');
      var buf = '';
      function onFrame(f) {
        if (!f) return;
        if (f.th) {
          /* 思考阶段进度帧：服务端每推演约 60 字推一次 {th:1, n:累计字数} */
          var tn = Number(f.n) || 0;
          if (tn > (aiMsg.think || 0)) {
            aiMsg.think = tn;
            armIdle(reqEffort === 'max' ? 60000 : 45000);
            paintThink();
          }
          return;
        }
        if (f.t) {
          if (!started) {
            started = true;
            aiMsg.loading = false;
            aiMsg.streaming = true;
            aiMsg.text = '';
            renderMsgs();
          }
          armIdle(45000);
          typer.push(String(f.t));
          return;
        }
        if (f.ok === false) throw apiErr(0, f.error || 'AI 返回内容异常，请重试');
        if (f.ok === true) lastFrame = f;
      }
      function loop() {
        return reader.read().then(function (r) {
          if (r.done) return;
          buf += dec.decode(r.value, { stream: true });
          var nl;
          while ((nl = buf.indexOf('\n')) >= 0) {
            var line = buf.slice(0, nl).trim();
            buf = buf.slice(nl + 1);
            if (line) onFrame(JSON.parse(line));
          }
          return loop();
        });
      }
      return loop().then(function () {
        buf += dec.decode();
        var tail = buf.trim();
        if (tail) onFrame(JSON.parse(tail));
      });
    }

    function send() {
      if (!streamMode) return request('POST', body, ({ off: 55000, low: 70000, high: 95000, max: 130000 })[reqEffort] || 90000, ctrl).then(function (j) { applyFinal(j); });
      armIdle(({ off: 25000, low: 35000, high: 45000, max: 60000 })[reqEffort] || 25000);
      return fetch(API, {
        method: 'POST', credentials: 'include', cache: 'no-store', signal: ctrl.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (r) {
        var ct = (r.headers.get('content-type') || '').toLowerCase();
        if (ct.indexOf('application/x-ndjson') < 0) {
          /* 缓存命中 / 旧接口 / 报错：一次性 JSON */
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || !j.ok) throw apiErr(r.status, j.error || ('请求失败（' + r.status + '）'));
            applyFinal(j);
          });
        }
        typer = makeTyper();
        return readStream(r).then(function () {
          clearTimeout(idleTimer);
          typer.end();
          return typer.drain().then(function () {
            if (lastFrame) applyFinal(lastFrame);
            else if (aiMsg.text) applyFinal({ answer: aiMsg.text }, { errNote: '连接提前结束', retry: { req: req, mode: mode } });
            else throw apiErr(0, 'AI 返回内容为空，请重试');
          });
        });
      });
    }

    return send().catch(function (e) {
      clearTimeout(idleTimer);
      if (ctrl.__userStop) {
        if (typer) typer.flush();
        var pt = aiMsg.text || '';
        applyFinal({ answer: pt || '（已停止生成）', tips: [], followups: [], refs: [], remembered: [] }, { stopped: true, retry: { req: req, mode: mode } });
        return;
      }
      if (typer) {
        typer.flush();
        var partial = aiMsg.text || '';
        if (partial) {
          applyFinal({ answer: partial, tips: [], followups: [], refs: [], remembered: [] }, { errNote: (e && e.message) || '生成中断', retry: { req: req, mode: mode } });
          return;
        }
      }
      var text;
      if (e && e.status === 401) text = '请先登录账号后再使用 AI 学习助手';
      else if (e && e.status) text = e.message || '请求失败，请重试';
      else if (ctrl.__timeout) text = '请求超时，请稍后重试';
      else if (e && e.name === 'AbortError') text = '请求超时，请稍后重试';
      else text = '网络异常，请检查网络后重试';
      var i = state.msgs.indexOf(aiMsg);
      var em = { role: 'ai', err: true, rid: rid, error: text, retry: { req: req, mode: mode } };
      if (i > -1) state.msgs[i] = em; else state.msgs.push(em);
    }).then(function () {
      clearTimeout(idleTimer);
      if (typer) typer.flush();
      state.busy = false;
      state.ctrl = null;
      updateSendBtn();
      renderAll();
      if (!EMBED && state.open && !isTouchUI()) setTimeout(function () { if (inputEl) { try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); } } }, 30);
    });
  }
  function ask(text, opts) {
    text = String(text == null ? '' : text).trim();
    var mode = (opts && opts.mode) || state.mode || 'qa';
    if (state.busy) return Promise.resolve();
    if (!text && mode !== 'diagnose') return Promise.resolve();
    if (mode === 'explain') return explain({ stem: text, options: [] });
    state.mode = mode;
    lsSet(LS_MODE, mode);
    if (mode === 'practice') state.lastPractice = text;
    var ctx = detectCtx();
    var req = { action: 'ask', mode: mode, question: text, ctx: ctx, effort: normEffort(state.effort) };
    if (opts && opts.topic) req.topic = String(opts.topic).slice(0, 120);
    if (opts && opts.personal) req.personal = true;
    var display = text;
    if (opts && opts.display) display = opts.display;
    else if (mode === 'mnemonic') display = '帮我编口诀：' + cut(text, 120);
    else if (mode === 'practice') display = '出 3 道自测题：' + text;
    else if (mode === 'diagnose') display = '🩺 生成我的学习诊断' + (text ? '：' + cut(text, 120) : '');
    if (mode === 'qa') req.history = historyForReq();
    if (!state.open) openPanel({ focus: false });
    state.msgs.push({ role: 'user', text: display });
    renderModes(); renderSugs();
    if (mode === 'diagnose') {
      /* 先把本地错题队列与练习统计补推到云端，让诊断基于最新数据（失败不阻塞诊断） */
      var pre = Promise.resolve();
      try {
        if (state.loaded) {
          pre = Promise.all([Promise.resolve(syncWrongFlush()), Promise.resolve(statPush(true))]).catch(function () {});
        }
      } catch (e) {}
      return pre.then(function () { return finishSend(req, mode, display); });
    }
    return finishSend(req, mode, display);
  }

  /* ---------------- 讲题 ---------------- */
  function qTypeLabel(t) {
    return ({ single: '单选', multiple: '多选', judge: '判断', fill: '填空', term: '名词解释', short: '简答', essay: '论述' })[t] || (t || '题目');
  }
  function answerTextOf(q) {
    if (q.type === 'single') return 'ABCDEFGH'[q.answer] ? 'ABCDEFGH'[q.answer] + '. ' + plain((q.options || [])[q.answer] || '') : String(q.answer);
    if (q.type === 'multiple') return (q.answer || []).map(function (i) { return 'ABCDEFGH'[i] + '. ' + plain((q.options || [])[i] || ''); }).join('；');
    if (q.type === 'judge') return q.answer ? '正确' : '错误';
    if (q.type === 'fill') return (q.answer || []).map(plain).join(' / ');
    return '';
  }
  function explain(q) {
    if (!q || !q.stem || state.busy) return Promise.resolve();
    var ctx = {
      subjectId: q.subjectId || '', subject: q.subjectName || '', chapter: q.chapterTitle || '', kTitle: q.kTitle || '',
      qType: qTypeLabel(q.type), stem: plain(q.stem).slice(0, 400),
      options: (q.options || []).map(function (o) { return plain(o).slice(0, 120); }),
      answer: answerTextOf(q), explain: plain(q.explain || '').slice(0, 600)
    };
    state.mode = 'explain';
    state.msgs.push({ role: 'user', text: '请讲解这道题：' + cut(ctx.stem, 60) });
    openPanel({ focus: false });
    renderModes(); renderSugs();
    return finishSend({ action: 'ask', mode: 'explain', ctx: ctx, effort: normEffort(state.effort) }, 'explain');
  }

  /* ---------------- 面板开关 / 移动端软键盘适配 / 事件 ---------------- */
  function isSmallView() {
    if (window.matchMedia) { try { return window.matchMedia('(max-width:640px)').matches; } catch (e) {} }
    return (window.innerWidth || 0) <= 640;
  }
  /* 触屏 / 小屏设备：有软键盘，打开面板不自动聚焦输入框，只有用户点输入框才弹键盘 */
  function isTouchUI() {
    if (isSmallView()) return true;
    try { return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches); } catch (e) { return false; }
  }
  /* 立即聚焦输入框（必须在用户点击手势的同步调用栈里调用，iOS / Android 才会唤起输入法） */
  function focusInputNow() {
    if (EMBED || !inputEl || !state.open) return false;
    if (document.activeElement === inputEl) return true;
    try { inputEl.focus({ preventScroll: true }); } catch (e) { try { inputEl.focus(); } catch (e2) { return false; } }
    return document.activeElement === inputEl;
  }
  var vvRaf = 0;
  function clearKb() {
    if (!panel || !panel.classList.contains('kb')) return;
    panel.classList.remove('kb');
    panel.style.removeProperty('--aist-kb');
    panel.style.removeProperty('--aist-kbh');
    /* 键盘收起后恢复拖动位置（键盘弹出时临时回到默认贴键盘布局） */
    if (kbDocked) { kbDocked = false; restorePos(); }
  }
  /* 根据 visualViewport 判断软键盘占用的高度：弹出时把面板抬到键盘上方并按可视高度收缩 */
  function syncViewport() {
    if (EMBED || !panel) return;
    var vv = window.visualViewport;
    if (!state.open || !vv || !isSmallView() || (vv.scale && vv.scale > 1.05)) { clearKb(); return; }
    var ih = window.innerHeight || document.documentElement.clientHeight || 0;
    var vh = vv.height || ih;
    var top = vv.offsetTop || 0;
    var kb = Math.max(0, ih - vh - top);
    if (kb > 80) {
      if (panel.classList.contains('dragged')) { kbDocked = true; clearPos(); }
      panel.style.setProperty('--aist-kb', Math.round(kb) + 'px');
      panel.style.setProperty('--aist-kbh', Math.round(Math.max(220, Math.min(vh - 16, 640))) + 'px');
      if (!panel.classList.contains('kb')) panel.classList.add('kb');
      scrollMsgsBottom(true);
    } else clearKb();
  }
  function scheduleViewport() {
    if (vvRaf) return;
    var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    vvRaf = raf(function () { vvRaf = 0; syncViewport(); });
  }
  function bindViewport() {
    if (EMBED) return;
    if (window.visualViewport) {
      try {
        window.visualViewport.addEventListener('resize', scheduleViewport);
        window.visualViewport.addEventListener('scroll', scheduleViewport);
      } catch (e) {}
    }
    window.addEventListener('resize', scheduleViewport);
    window.addEventListener('orientationchange', function () { setTimeout(scheduleViewport, 220); });
  }

  /* ---------------- 悬浮面板拖动 / 调整大小（v1.5.242 拖动；v1.5.247 移动端可拖；v1.5.248 边框可调大小） ----------------
     · 按住标题栏（.aist-head）拖动面板，位置与自定义尺寸存入 localStorage（ml_aist_pos），下次打开/换页沿用；
     · 拖面板边框 / 四角调整宽高（桌面 8 个方向；≤640px 抽屉只保留上下边调高度），最小 320x300；
     · 双击标题栏（触摸端双击）恢复默认停靠位置与默认尺寸；
     · ≤640px 抽屉宽度始终 = 视口宽 - 16px；软键盘弹出时临时回到默认贴键盘位置，收起后恢复。 */
  var LS_POS = 'ml_aist_pos';
  var drag = null, resize = null;
  var lastTap = 0;
  var kbDocked = false;
  var geomW = null, geomH = null;   /* 用户自定义的桌面宽度 / 高度（null = 用默认 CSS） */
  var suppressClickUntil = 0;
  var MIN_W = 320, MIN_H = 300, GAP = 8;

  function viewW() { return window.innerWidth || document.documentElement.clientWidth || 0; }
  function viewH() { return window.innerHeight || document.documentElement.clientHeight || 0; }
  function smallW() { return Math.max(200, viewW() - GAP * 2); }
  function readSaved() {
    var g = null;
    try { g = JSON.parse(lsGet(LS_POS) || 'null'); } catch (e) {}
    if (!g || typeof g !== 'object') return null;
    if (typeof g.x !== 'number' || typeof g.y !== 'number' || !isFinite(g.x) || !isFinite(g.y)) return null;
    return g;
  }
  /* 按当前 geomW / geomH 把面板画到 (x, y)，自动限制在视口内并回写 inline 样式 */
  function paintGeom(x, y) {
    if (!panel) return null;
    var vw = viewW(), vh = viewH(), small = isSmallView();
    var cw = small ? null : (geomW != null ? Math.max(MIN_W, Math.min(vw - GAP * 2, geomW)) : null);
    var ch = geomH != null ? Math.max(MIN_H, Math.min(vh - GAP * 2, geomH)) : null;
    var w = small ? smallW() : (cw != null ? cw : Math.min(404, vw - GAP * 2));
    var h = ch != null ? ch : Math.min(640, Math.max(200, vh - 116));
    var nx = Math.max(GAP, Math.min(Math.max(GAP, vw - w - GAP), x));
    var ny = Math.max(GAP, Math.min(Math.max(GAP, vh - h - GAP), y));
    panel.classList.add('dragged');
    panel.style.left = Math.round(nx) + 'px';
    panel.style.top = Math.round(ny) + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
    if (small) panel.style.width = Math.round(w) + 'px';
    else if (cw != null) panel.style.width = Math.round(cw) + 'px';
    else panel.style.removeProperty('width');
    if (ch != null) panel.style.height = Math.round(ch) + 'px';
    else panel.style.removeProperty('height');
    return { x: Math.round(nx), y: Math.round(ny), w: Math.round(w), h: Math.round(h) };
  }
  function clearPos() {
    if (!panel) return;
    panel.classList.remove('dragged');
    panel.style.removeProperty('left');
    panel.style.removeProperty('top');
    panel.style.removeProperty('right');
    panel.style.removeProperty('bottom');
    panel.style.removeProperty('width');
    panel.style.removeProperty('height');
  }
  function resetPos() {
    kbDocked = false;
    geomW = null; geomH = null;
    clearPos();
    lsSet(LS_POS, '');
  }
  /* 把当前位置 / 尺寸写回 localStorage（≤640px 不覆盖已保存的桌面宽度） */
  function saveGeom() {
    if (!panel) return;
    var r = panel.getBoundingClientRect();
    var cur = readSaved() || {};
    var small = isSmallView();
    if (!small) {
      if (geomW != null) geomW = Math.round(r.width);
      else if (typeof cur.w === 'number' && isFinite(cur.w) && panel.style.width) geomW = Math.round(r.width);
    }
    if (geomH != null) geomH = Math.round(r.height);
    else if (typeof cur.h === 'number' && isFinite(cur.h) && panel.style.height) geomH = Math.round(r.height);
    var p = paintGeom(r.left, r.top);
    var out = { x: p.x, y: p.y };
    if (geomW != null) out.w = Math.round(geomW);
    if (geomH != null) out.h = Math.round(geomH);
    lsSet(LS_POS, JSON.stringify(out));
  }
  function restorePos() {
    if (EMBED || !panel) return;
    if (panel.classList.contains('kb')) return;
    var saved = readSaved();
    if (!saved) { geomW = null; geomH = null; clearPos(); return; }
    geomW = (typeof saved.w === 'number' && isFinite(saved.w)) ? saved.w : null;
    geomH = (typeof saved.h === 'number' && isFinite(saved.h)) ? saved.h : null;
    paintGeom(saved.x, saved.y);
  }
  function refitPos() {
    if (!panel || !panel.classList.contains('dragged') || panel.classList.contains('kb')) return;
    var r = panel.getBoundingClientRect();
    var cur = readSaved() || {};
    if (!isSmallView()) {
      if (geomW == null && typeof cur.w === 'number' && isFinite(cur.w)) geomW = cur.w;
    }
    if (geomH == null && typeof cur.h === 'number' && isFinite(cur.h)) geomH = cur.h;
    var p = paintGeom(r.left, r.top);
    var out = { x: p.x, y: p.y };
    if (geomW != null) out.w = Math.round(geomW);
    if (geomH != null) out.h = Math.round(geomH);
    lsSet(LS_POS, JSON.stringify(out));
  }
  function bindDrag() {
    if (EMBED || !panel) return;
    var head = panel.querySelector('.aist-head');
    if (!head) return;
    head.title = '按住标题栏拖动面板 · 拖动边框调整大小 · 双击复位';
    /* 拖动 / 双击复位（面板会跳回停靠位）后短暂拦截触摸合成 click，避免点到面板下方页面的链接或按钮 */
    document.addEventListener('click', function (e) {
      if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    head.addEventListener('dblclick', function (e) {
      if (e.target && e.target.closest && e.target.closest('button, a, input, select, textarea')) return;
      resetPos();
    });
    head.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('button, a, input, select, textarea, [role="tab"]')) return;
      /* 软键盘弹出时面板由键盘适配逻辑接管定位，此时不启动拖动 */
      if (panel.classList.contains('kb')) return;
      var r = panel.getBoundingClientRect();
      drag = { id: e.pointerId, type: e.pointerType || 'mouse', dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false, sx: e.clientX, sy: e.clientY, left: r.left, top: r.top, t: Date.now() };
      try { head.setPointerCapture(e.pointerId); } catch (err) {}
      e.preventDefault();
    });
    head.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) <= 2) return;
        drag.moved = true;
      }
      if (!panel.classList.contains('dragging')) panel.classList.add('dragging');
      paintGeom(e.clientX - drag.dx, e.clientY - drag.dy);
    });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      var moved = drag.moved, ptype = drag.type, downAt = drag.t;
      drag = null;
      suppressClickUntil = Date.now() + 380;
      panel.classList.remove('dragging');
      try { head.releasePointerCapture(e.pointerId); } catch (err) {}
      if (moved) {
        saveGeom();
      } else if (ptype !== 'mouse' && Date.now() - downAt < 320) {
        /* 触摸端双击复位（部分移动浏览器不派发 dblclick） */
        if (Date.now() - lastTap < 380) { lastTap = 0; resetPos(); }
        else lastTap = Date.now();
      } else {
        lastTap = 0;
      }
    }
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', refitPos);
    restorePos();
  }
  /* 边框 / 四角调整大小：桌面 8 方向，≤640px 只启用上下边（宽度随视口） */
  function bindResize() {
    if (EMBED || !panel) return;
    var dirs = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'];
    dirs.forEach(function (d) {
      var el = document.createElement('div');
      el.className = 'aist-rz';
      el.setAttribute('data-dir', d);
      el.setAttribute('aria-hidden', 'true');
      panel.appendChild(el);
      el.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (panel.classList.contains('kb')) return;
        if (isSmallView() && d !== 'n' && d !== 's') return;
        var r = panel.getBoundingClientRect();
        var small = isSmallView();
        /* 开始调整时把当前尺寸固化为自定义尺寸（小屏只固化高度，宽度仍随视口） */
        if (!small && geomW == null) geomW = Math.round(r.width);
        if (geomH == null) geomH = Math.round(r.height);
        resize = { id: e.pointerId, dir: d, sx: e.clientX, sy: e.clientY, left: r.left, top: r.top, w: r.width, h: r.height, right: r.left + r.width, bottom: r.top + r.height, small: small };
        panel.classList.add('resizing');
        try { el.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
      });
      el.addEventListener('pointermove', function (e) {
        if (!resize || e.pointerId !== resize.id) return;
        var rs = resize, vw = viewW(), vh = viewH();
        var dx = e.clientX - rs.sx, dy = e.clientY - rs.sy;
        var left = rs.left, top = rs.top, w = rs.w, h = rs.h;
        if (!rs.small) {
          if (rs.dir.indexOf('e') >= 0) w = Math.max(MIN_W, Math.min(vw - GAP - left, rs.w + dx));
          if (rs.dir.indexOf('w') >= 0) {
            var nl = Math.max(GAP, Math.min(rs.right - MIN_W, rs.left + dx));
            left = nl; w = rs.right - nl;
          }
          geomW = Math.round(w);
        }
        if (rs.dir.indexOf('s') >= 0) h = Math.max(MIN_H, Math.min(vh - GAP - top, rs.h + dy));
        if (rs.dir.indexOf('n') >= 0) {
          var nt = Math.max(GAP, Math.min(rs.bottom - MIN_H, rs.top + dy));
          top = nt; h = rs.bottom - nt;
        }
        geomH = Math.round(h);
        paintGeom(left, top);
      });
      function endResize(e) {
        if (!resize || (e && e.pointerId !== undefined && e.pointerId !== resize.id)) return;
        resize = null;
        suppressClickUntil = Date.now() + 380;
        panel.classList.remove('resizing');
        try { el.releasePointerCapture(e.pointerId); } catch (err) {}
        saveGeom();
      }
      el.addEventListener('pointerup', endResize);
      el.addEventListener('pointercancel', endResize);
    });
  }
  function openPanel(opts) {
    state.open = true;
    stickBottom = true;   /* 打开面板先停在最新消息 */
    if (panel) panel.classList.add('open');
    if (ball) { ball.classList.add('on'); ball.setAttribute('aria-expanded', 'true'); }
    if (!state.loaded && !state.loading) loadInfo();
    renderAll();
    /* 桌面端打开即聚焦输入框；移动端不自动聚焦（否则软键盘会直接弹出来），等用户点输入框再唤起键盘 */
    if (!EMBED && !(opts && opts.focus === false) && !isTouchUI()) {
      focusInputNow();
      setTimeout(function () {
        if (!state.open || !inputEl) return;
        /* 用户已经点到面板里的其它控件（模式、推荐问题等）时不再抢焦点 */
        if (panel && panel.contains(document.activeElement)) { scheduleViewport(); return; }
        focusInputNow();
        scheduleViewport();
        scrollMsgsBottom(true);
      }, 80);
      setTimeout(function () {
        if (!state.open) return;
        if (panel && panel.contains(document.activeElement)) { scheduleViewport(); return; }
        focusInputNow(); scheduleViewport();
      }, 320);
    }
    /* 触摸预置的 .arming 在打开后保留到过渡结束再移除（.arming:not(.open) 打开后自动失效） */
    if (!EMBED && panel) setTimeout(function () { if (panel && state.open) panel.classList.remove('arming'); }, 420);
  }
  function closePanel() {
    if (EMBED) return;
    state.open = false;
    if (panel) { panel.classList.remove('open'); panel.classList.remove('arming'); }
    if (ball) { ball.classList.remove('on'); ball.setAttribute('aria-expanded', 'false'); }
    clearKb();
    if (inputEl && document.activeElement === inputEl) { try { inputEl.blur(); } catch (e) {} }
  }
  function toggle() { if (state.open) closePanel(); else openPanel(); }

  /* ---------------- 移动端软键盘唤起（v1.5.240） ----------------
     iOS Safari / 部分 Android WebView 只在「用户手势的同步调用栈」里允许弹出输入法，且要求输入框当时已可见：
     1) touchstart / pointerdown 先给面板加 .arming（visibility:visible + 透明 + pointer-events:none）；
     2) touchend 里同步 openPanel()（内部立即 focus()），并 preventDefault 阻止合成 click 重复触发；
     3) 手指移动超过 12px（滚动 / 拖动）或按住超过 900ms 视为取消，不误触；
     4) 桌面鼠标 / 键盘 Enter 仍走 click。 */
  var armTimer = 0, ballTouch = null;
  function armPanel() {
    if (EMBED || !panel || state.open) return;
    panel.classList.add('arming');
    clearTimeout(armTimer);
    armTimer = setTimeout(function () { if (panel && !state.open) panel.classList.remove('arming'); }, 1200);
  }
  function disarmPanel() {
    clearTimeout(armTimer);
    if (panel) panel.classList.remove('arming');
  }
  function bindBallTouch() {
    if (!ball) return;
    ball.addEventListener('touchstart', function (e) {
      var t = e.touches && e.touches[0];
      ballTouch = t ? { x: t.clientX, y: t.clientY, id: t.identifier, ts: Date.now() } : null;
      armPanel();
    }, { passive: true });
    ball.addEventListener('touchmove', function (e) {
      if (!ballTouch) return;
      var t = e.touches && e.touches[0];
      if (t && (Math.abs(t.clientX - ballTouch.x) > 12 || Math.abs(t.clientY - ballTouch.y) > 12)) ballTouch = null;
    }, { passive: true });
    ball.addEventListener('touchend', function (e) {
      var s = ballTouch; ballTouch = null;
      if (!s || state.open) return;
      var t = e.changedTouches && e.changedTouches[0];
      if (t && s.id != null && t.identifier !== s.id) return;
      if (Date.now() - s.ts > 900) return;
      if (e.cancelable) e.preventDefault();   /* 阻止后续合成 click，避免重复打开 */
      openPanel();
    }, { passive: false });
    ball.addEventListener('touchcancel', function () { ballTouch = null; disarmPanel(); }, { passive: true });
    ball.addEventListener('pointerdown', function () { armPanel(); }, { passive: true });
  }
  /* 移动端：点站内指向 ai.html 的链接（顶部菜单「✦ AI」/ 页脚）时，若本页有悬浮面板，就地打开面板并唤起键盘；
     整页跳到 ai.html 后浏览器不允许无手势自动弹键盘，只能再点一次输入框。桌面端保持跳转。 */
  function isAiLink(a) {
    if (!a || !a.getAttribute) return false;
    var href = a.getAttribute('href') || '';
    return /(^|\/)ai\.html(\?|#|$)/.test(href);
  }
  function isTouchMobile() {
    try { return !!(window.matchMedia && window.matchMedia('(max-width: 760px) and (pointer: coarse)').matches); } catch (e) { return false; }
  }
  function bindAiLinks() {
    if (EMBED) return;
    document.addEventListener('touchstart', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (isAiLink(a) && isTouchMobile()) armPanel();
    }, { passive: true, capture: true });
    document.addEventListener('click', function (e) {
      if (!isTouchMobile() || e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!isAiLink(a)) return;
      if (a.target && a.target !== '_self') return;
      e.preventDefault();
      openPanel();
    });
  }

  function doClear() {
    var btn = panel.querySelector('#aistClear');
    var now = Date.now();
    if (now - state.clearArm > 4000) {
      state.clearArm = now;
      if (btn) btn.textContent = '再点一次确认清空';
      clearTimeout(state.clearTimer);
      state.clearTimer = setTimeout(function () { if (btn) btn.textContent = '清空对话与记忆'; }, 4000);
      return;
    }
    state.clearArm = 0;
    if (btn) btn.textContent = '清空对话与记忆';
    request('POST', { action: 'clear' }, 20000).then(function () {
      state.msgs = []; state.memory = []; state.unfolded = {};
      stickBottom = true;
      lsSet(LS_FB, ''); lsSet(LS_WRONG, ''); lsSet(LS_STAT, ''); lsSet(LS_WOPS, ''); lsSet(LS_DIAG, '');
      state.diagClearArm = 0;
      state.sync = { ok: Date.now(), fail: 0, msg: '' };
      syncSave(state.sync);
      clearTimeout(state.statTimer);
      renderAll();
      if (state.subjects.length === 0) loadInfo();
    }).catch(function (e) {
      state.msgs.push({ role: 'ai', err: true, rid: 'c' + Date.now(), error: '清空失败：' + (e && e.message || '请稍后重试'), retry: { req: null } });
      renderMsgs();
    });
  }

  /* 新对话：只清空当前对话（本地 + 服务端对话记录），保留长期记忆 */
  function doNewChat() {
    if (state.busy) return;
    state.msgs = []; state.unfolded = {};
    stickBottom = true;
    renderMsgs(); renderSugs();
    request('POST', { action: 'reset' }, 20000).catch(function () {});
  }

  function copyTextOf(m) {
    var out = [];
    if (m.items && m.items.length) {
      if (m.personal) out.push('【薄弱点专项 · 按你的薄弱点生成】');
      m.items.forEach(function (it, i) {
        out.push('第 ' + (i + 1) + ' 题（' + (it.type === 'short' ? '简答' : '单选') + '）' + it.stem);
        if (it.options && it.options.length) out.push(it.options.map(function (o, k) { return 'ABCDEF'[k] + '. ' + o; }).join('\n'));
        if (it.type === 'short') out.push('参考答案：' + it.answer + (it.self ? '（自评：' + (it.self === 'ok' ? '掌握了' : '还没掌握') + '）' : ''));
        else out.push('答案：' + ('ABCDEF'[it.answer] || '') + (typeof it.pick === 'number' ? '（你的答案：' + ('ABCDEF'[it.pick] || '') + '，' + (it.pick === it.answer ? '正确' : '错误') + '）' : ''));
        if (it.explain) out.push('解析：' + it.explain);
        out.push('');
      });
    } else if (m.mode === 'diagnose') {
      if (m.weakPoints && m.weakPoints.length) out.push('优先补强：' + m.weakPoints.join('、'));
      if (m.causes && m.causes.length) { out.push('主要失分原因：'); m.causes.forEach(function (c) { out.push('· ' + c); }); }
      if (m.plan && m.plan.length) { out.push('3 天行动计划：'); m.plan.forEach(function (p, i) { out.push((i + 1) + '. ' + p); }); }
      if (m.text) out.push(String(m.text).replace(/\*\*/g, '').replace(/`/g, ''));
    } else if (m.text) {
      out.push(String(m.text).replace(/\*\*/g, '').replace(/`/g, ''));
    }
    if (m.tips && m.tips.length) {
      out.push('');
      out.push('要点：');
      m.tips.forEach(function (t) { out.push('· ' + t); });
    }
    return out.join('\n').trim();
  }
  function copyText(txt, btn) {
    function done(ok) {
      if (!btn) return;
      var old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      btn.textContent = ok ? '已复制 ✓' : '复制失败';
      btn.classList.toggle('ok', !!ok);
      clearTimeout(btn.__t);
      btn.__t = setTimeout(function () { btn.textContent = old; btn.classList.remove('ok'); }, 1600);
    }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(ok);
      } catch (e) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { done(true); }, fallback);
    } else fallback();
  }

  function autoGrow() {
    if (!inputEl) return;
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(120, Math.max(40, inputEl.scrollHeight)) + 'px';
  }
  /* 提交输入框内容：清空 + 清草稿 + 按当前模式发送 */
  function submitInput() {
    if (!inputEl) return;
    var v = inputEl.value.trim();
    if (state.busy) return;
    if (!v && state.mode !== 'diagnose') return;
    inputEl.value = '';
    lsSet(LS_DRAFT, '');
    autoGrow();
    ask(v, { mode: state.mode === 'explain' ? 'qa' : state.mode });
  }

  function bind() {
    if (ball) {
      ball.addEventListener('click', function () { openPanel(); });
      bindBallTouch();
      bindAiLinks();
    }
    panel.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-aist-fold],[data-aist],[data-aist-bottom],[data-aist-mode],[data-aist-effort],[data-aist-fu],[data-aist-quick],[data-aist-retry],[data-aist-sug],[data-aist-copy],[data-aist-regen],[data-aist-again],[data-aist-refn],[data-aist-refitem],[data-aist-pick],[data-aist-redo],[data-aist-why],[data-aist-fb],[data-aist-rex],[data-aist-self],[data-aist-shortask],[data-aist-wrongretry],[data-aist-wrongbook],[data-aist-wbfilter],[data-aist-wbtype],[data-aist-wbdel],[data-aist-wbexport],[data-aist-wbclear],[data-aist-wbretry],[data-aist-wbsumretry],[data-aist-fbview],[data-aist-fbfilter],[data-aist-fbmode],[data-aist-fbv],[data-aist-fbdel],[data-aist-fbexport],[data-aist-fbclear],[data-aist-fbask],[data-aist-fbrex],[data-aist-fbdone],[data-aist-statview],[data-aist-statclear],[data-aist-statretry],[data-aist-stattype],[data-aist-statgen],[data-aist-bar],[data-aist-personal],[data-aist-profsave],[data-aist-memadd],[data-aist-memdel],[data-aist-syncnow],[data-aist-diagstart],[data-aist-diagagain],[data-aist-diagkp],[data-aist-diagpractice],[data-aist-diagview],[data-aist-diagdel],[data-aist-diagexport],[data-aist-diagclear],[data-aist-diagarchgen]') : null;
      if (!t || !panel.contains(t)) return;
      if (t.hasAttribute('data-aist-bottom')) {
        scrollMsgsBottom(true);
        return;
      }
      /* 长回答折叠：切换展开 / 收起后重渲染消息，保留（展开时定位到该回答开头，收起时保持原位置） */
      if (t.hasAttribute('data-aist-fold')) {
        var fkey = t.getAttribute('data-aist-fold') || '';
        var fwrap = t.closest ? t.closest('.aist-fold') : null;
        var fwas = !!state.unfolded[fkey];
        if (fwas) delete state.unfolded[fkey]; else state.unfolded[fkey] = 1;
        var ftop0 = msgsEl ? msgsEl.scrollTop : 0;
        var frel = 0;
        if (fwrap && msgsEl) frel = fwrap.getBoundingClientRect().top - msgsEl.getBoundingClientRect().top + ftop0;
        renderMsgs();
        if (msgsEl) msgsEl.scrollTop = fwas ? ftop0 : Math.max(0, frel - 8);
        return;
      }
      /* 学习诊断：开始 / 重新诊断（空问题也发）；点薄弱点直接问怎么考；按诊断薄弱点出题 */
      if (t.hasAttribute('data-aist-diagstart') || t.hasAttribute('data-aist-diagagain')) {
        ask('', { mode: 'diagnose' });
        return;
      }
      if (t.hasAttribute('data-aist-diagkp')) {
        var dkp = t.getAttribute('data-aist-diagkp') || '';
        if (dkp) ask('「' + dkp + '」怎么考？有哪些易错点？', { mode: 'qa' });
        return;
      }
      if (t.hasAttribute('data-aist-diagpractice')) {
        if (state.busy) return;
        var dcard = t.closest ? t.closest('.aist-diag') : null;
        var dkps = dcard ? Array.prototype.map.call(dcard.querySelectorAll('[data-aist-diagkp]'), function (x) { return x.getAttribute('data-aist-diagkp'); }) : [];
        var dctx = detectCtx();
        if (dkps.length) dctx.note = cut('重点练：' + dkps.join('、'), 150);
        finishSend({ action: 'ask', mode: 'practice', question: '薄弱点专项练习', personal: true, ctx: dctx }, 'practice', '🎯 按诊断薄弱点出 3 道题');
        return;
      }
      if (t.hasAttribute('data-aist-diagarchgen')) {
        if (state.busy) return;
        var agid = t.getAttribute('data-aist-diagarchgen') || '';
        var agrec = diagLoad().filter(function (x) { return String(x.id) === agid; })[0];
        if (!agrec) return;
        var agwp = agrec.weakPoints || [];
        var agctx = detectCtx();
        if (agwp.length) agctx.note = cut('重点练：' + agwp.join('、'), 150);
        finishSend({ action: 'ask', mode: 'practice', question: '薄弱点专项练习', personal: true, ctx: agctx }, 'practice', '🎯 按档案薄弱点出 3 道题');
        return;
      }
      /* 诊断档案：查看历次诊断（本地）、单条移除、复制全部、二次确认清空 */
      if (t.hasAttribute('data-aist-diagview')) {
        if (!state.open) openPanel();
        state.msgs.push({ role: 'ai', rid: 'dg' + Date.now(), diagview: true, text: '' });
        renderMsgs();
        var dgv = msgsEl ? msgsEl.lastElementChild : null;
        if (dgv && dgv.scrollIntoView) { try { dgv.scrollIntoView({ block: 'start' }); } catch (e) {} }
        return;
      }
      if (t.hasAttribute('data-aist-diagdel')) {
        var dgid = t.getAttribute('data-aist-diagdel') || '';
        var dgl = diagLoad();
        var dgn = dgl.filter(function (r) { return String(r.id) !== dgid; });
        if (dgn.length !== dgl.length) {
          diagSave(dgn);
          var dgk = msgsEl ? msgsEl.scrollTop : 0;
          renderMsgs();
          if (msgsEl) msgsEl.scrollTop = dgk;
          renderSugs();
        }
        return;
      }
      if (t.hasAttribute('data-aist-diagexport')) {
        var dgx = diagLoad();
        if (dgx.length) copyText(diagArchiveText(dgx), t);
        return;
      }
      if (t.hasAttribute('data-aist-diagclear')) {
        var dnow = Date.now();
        if (dnow - state.diagClearArm > 4000) {
          state.diagClearArm = dnow;
          t.textContent = '再点一次确认清空';
          clearTimeout(state.diagClearTimer);
          state.diagClearTimer = setTimeout(function () { if (t && t.parentNode) t.textContent = '清空档案'; }, 4000);
          return;
        }
        state.diagClearArm = 0;
        lsSet(LS_DIAG, '');
        renderMsgs(); renderSugs();
        return;
      }
      /* 同步状态提示里的「立即同步 / 立即重试」：补推本地队列并拉云端对账 */
      if (t.hasAttribute('data-aist-syncnow')) {
        retrySync();
        return;
      }
      /* 错题重练 / 错题本：查看管理、按科目筛选、单条移除、复制全部、清空、开始重练（全部本地，不发请求） */
      if (t.hasAttribute('data-aist-wrongretry')) {
        startWrongRetry();
        return;
      }
      if (t.hasAttribute('data-aist-wbretry')) {
        startWrongRetry(state.wbFilter || '', state.wbType || '');
        return;
      }
      /* 汇总条「优先重练该科」：只取该科错题本地组卷重练（不发请求不耗额度） */
      if (t.hasAttribute('data-aist-wbsumretry')) {
        startWrongRetry(t.getAttribute('data-aist-wbsumretry') || '', '');
        return;
      }
      if (t.hasAttribute('data-aist-wbfilter')) {
        var wfv = t.getAttribute('data-aist-wbfilter');
        state.wbFilter = (!wfv || wfv === '*') ? '' : wfv;
        renderMsgs();
        return;
      }
      /* 按题型筛选（单选 / 简答），可与科目筛选叠加 */
      if (t.hasAttribute('data-aist-wbtype')) {
        var wtv = t.getAttribute('data-aist-wbtype');
        state.wbType = (!wtv || wtv === '*') ? '' : (wtv === 'short' ? 'short' : 'single');
        renderMsgs();
        return;
      }
      if (t.hasAttribute('data-aist-wrongbook')) {
        if (!state.open) openPanel();
        state.wbFilter = ''; state.wbType = '';
        state.msgs.push({ role: 'ai', rid: 'wb' + Date.now(), wbview: true, text: '' });
        renderMsgs(); renderSugs();
        var wbv = msgsEl ? msgsEl.lastElementChild : null;
        if (wbv && wbv.scrollIntoView) { try { wbv.scrollIntoView({ block: 'start' }); } catch (e) {} }
        return;
      }
      if (t.hasAttribute('data-aist-wbdel')) {
        var wdi = Number(t.getAttribute('data-aist-wbdel'));
        var wlist0 = wrongList();
        if (wdi < 0 || wdi >= wlist0.length) return;
        var wkey0 = wlist0[wdi].k;
        wrongSave(wlist0.filter(function (x) { return x.k !== wkey0; }));
        wrongPush({ del: { k: wkey0, ts: Date.now() } });
        renderMsgs(); renderSugs();
        return;
      }
      if (t.hasAttribute('data-aist-wbexport')) {
        var wexp = wrongList();
        var wexpOpt = null;
        if (state.wbFilter || state.wbType) {
          var wexp2 = wrongFilterList(wexp, state.wbFilter || '', state.wbType || '').map(function (r) { return r.x; });
          if (wexp2.length) { wexp = wexp2; wexpOpt = { flt: state.wbFilter || '', typ: state.wbType || '' }; }
        }
        if (!wexp.length) return;
        copyText(wrongbookText(wexp, wexpOpt), t);
        return;
      }
      if (t.hasAttribute('data-aist-wbclear')) {
        var wnow = Date.now();
        if (wnow - state.wbClearArm > 4000) {
          state.wbClearArm = wnow;
          t.textContent = '再点一次确认清空';
          clearTimeout(state.wbClearTimer);
          state.wbClearTimer = setTimeout(function () { if (t && t.parentNode) t.textContent = '清空错题本'; }, 4000);
          return;
        }
        state.wbClearArm = 0;
        wrongSave([]);
        wrongPush({ clear: Date.now() });
        renderMsgs(); renderSugs();
        return;
      }
      /* 我的反馈：查看 / 按科目、模式与赞踩筛选 / 单条移除 / 复制 / 清空（全部本地，不发请求） */
      if (t.hasAttribute('data-aist-fbview')) {
        if (!state.open) openPanel();
        state.fbFilter = ''; state.fbMode = ''; state.fbVote = '';
        state.msgs.push({ role: 'ai', rid: 'fb' + Date.now(), fbview: true, text: '' });
        renderMsgs(); renderSugs();
        var fbv = msgsEl ? msgsEl.lastElementChild : null;
        if (fbv && fbv.scrollIntoView) { try { fbv.scrollIntoView({ block: 'start' }); } catch (e) {} }
        return;
      }
      if (t.hasAttribute('data-aist-fbfilter')) {
        var fbfv = t.getAttribute('data-aist-fbfilter');
        state.fbFilter = (!fbfv || fbfv === '*') ? '' : fbfv;
        renderMsgs();
        return;
      }
      if (t.hasAttribute('data-aist-fbmode')) {
        var fbmv = t.getAttribute('data-aist-fbmode');
        state.fbMode = (!fbmv || fbmv === '*') ? '' : fbmv;
        renderMsgs();
        return;
      }
      if (t.hasAttribute('data-aist-fbv')) {
        var fbvv = t.getAttribute('data-aist-fbv');
        state.fbVote = (!fbvv || fbvv === '*') ? '' : fbvv;
        renderMsgs();
        return;
      }
      /* 👎 没讲清 条目标记「已看懂 / 已解决」（可取消，纯本地） */
      if (t.hasAttribute('data-aist-fbdone')) {
        var fdnRid = t.getAttribute('data-aist-fbdone');
        var fdnMap = fbMap();
        if (!fdnMap[fdnRid] || fdnMap[fdnRid].v !== 'down') return;
        if (fdnMap[fdnRid].done) { delete fdnMap[fdnRid].done; delete fdnMap[fdnRid].doneTs; }
        else { fdnMap[fdnRid].done = true; fdnMap[fdnRid].doneTs = Date.now(); }
        fbSave(fdnMap);
        renderMsgs();
        return;
      }
      if (t.hasAttribute('data-aist-fbdel')) {
        var fdrid = t.getAttribute('data-aist-fbdel');
        var fmap0 = fbMap();
        if (!fmap0[fdrid]) return;
        delete fmap0[fdrid];
        fbSave(fmap0);
        state.msgs.forEach(function (m) { if (m && String(m.rid) === String(fdrid)) m.fb = ''; });
        renderMsgs(); renderSugs();
        return;
      }
      if (t.hasAttribute('data-aist-fbexport')) {
        var fexpAll = fbList();
        var fst = fbState(fexpAll);
        var fexp = fst.scope ? fst.rows : fexpAll;
        if (!fexp.length) return;
        copyText(feedbackText(fexp, fst.scope), t);
        return;
      }
      if (t.hasAttribute('data-aist-fbclear')) {
        var fnow = Date.now();
        if (fnow - state.fbClearArm > 4000) {
          state.fbClearArm = fnow;
          t.textContent = '再点一次确认清空';
          clearTimeout(state.fbClearTimer);
          state.fbClearTimer = setTimeout(function () { if (t && t.parentNode) t.textContent = '清空反馈记录'; }, 4000);
          return;
        }
        state.fbClearArm = 0;
        lsSet(LS_FB, '');
        state.msgs.forEach(function (m) { if (m) m.fb = ''; });
        renderMsgs(); renderSugs();
        return;
      }
      /* 练习统计：查看汇总（累计 / 今日 / 按科目 / 最近 7 次）与清空（全部本地，不发请求） */
      if (t.hasAttribute('data-aist-statview')) {
        if (!state.open) openPanel();
        state.statDay = '';
        state.msgs.push({ role: 'ai', rid: 'st' + Date.now(), statview: true, text: '' });
        renderMsgs();
        var stv = msgsEl ? msgsEl.lastElementChild : null;
        if (stv && stv.scrollIntoView) { try { stv.scrollIntoView({ block: 'start' }); } catch (e) {} }
        return;
      }
      /* 统计面板「最弱科目」与各科行的一键去练：练该科错题（本地组卷，不发请求）/ 请 AI 出 3 道该科自测题 */
      if (t.hasAttribute('data-aist-statretry')) {
        var srs = t.getAttribute('data-aist-statretry') || '';
        if (!srs || state.busy) return;
        startWrongRetry(srs, '');
        return;
      }
      /* 统计面板「按题型」一键重练该题型错题（本地组卷，不发请求） */
      if (t.hasAttribute('data-aist-stattype')) {
        var sst = t.getAttribute('data-aist-stattype') || '';
        if ((sst !== 'single' && sst !== 'short') || state.busy) return;
        startWrongRetry('', sst);
        return;
      }
      if (t.hasAttribute('data-aist-statgen')) {
        var sgs = t.getAttribute('data-aist-statgen') || '';
        if (!sgs || state.busy) return;
        ask('出 3 道「' + sgs + '」自测题', { mode: 'practice', display: '出 3 道「' + sgs + '」自测题' });
        return;
      }
      /* 近 7 天柱状图：点柱子查看/收起当天明细（纯本地，不发请求；保留滚动位置避免跳动） */
      if (t.hasAttribute('data-aist-bar')) {
        var sbk = t.getAttribute('data-aist-bar') || '';
        state.statDay = state.statDay === sbk ? '' : sbk;
        var keepTop = msgsEl ? msgsEl.scrollTop : 0;
        renderMsgs();
        if (msgsEl) msgsEl.scrollTop = keepTop;
        return;
      }
      if (t.hasAttribute('data-aist-statclear')) {
        var snow = Date.now();
        if (snow - state.statClearArm > 4000) {
          state.statClearArm = snow;
          t.textContent = '再点一次确认清空';
          clearTimeout(state.statClearTimer);
          state.statClearTimer = setTimeout(function () { if (t && t.parentNode) t.textContent = '清空统计'; }, 4000);
          return;
        }
        state.statClearArm = 0;
        state.statDay = '';
        lsSet(LS_STAT, '');
        statPush(true);
        renderMsgs(); renderSugs();
        return;
      }
      /* 我的反馈里快捷复用：「再问一次」把原问题重发（口诀题沿用口诀模式）；「换个讲法」请 AI 更通俗地重讲 */
      if (t.hasAttribute('data-aist-fbask') || t.hasAttribute('data-aist-fbrex')) {
        if (state.busy) return;
        var fqIsRex = t.hasAttribute('data-aist-fbrex');
        var fqRid = fqIsRex ? t.getAttribute('data-aist-fbrex') : t.getAttribute('data-aist-fbask');
        var fqList = fbList(), fqEnt = null;
        for (var fqi = 0; fqi < fqList.length; fqi++) if (fqEnt === null && String(fqList[fqi].rid) === String(fqRid)) fqEnt = fqList[fqi];
        var fqText = fqEnt ? fbPlain(fqEnt.q) : '';
        if (!fqText) return;
        if (fqIsRex) {
          ask('上一个关于「' + cut(fqText, 48) + '」的回答我没太看懂。请换一种更通俗、口语化的讲法重新解释，少用术语，必要时打比方，最后用一句话总结。',
            { mode: 'qa', display: '换个讲法：更通俗地讲 ·「' + cut(fqText, 24) + '」' });
        } else {
          var fqMode = fqEnt.mode === 'mnemonic' ? 'mnemonic' : 'qa';
          ask(fqText, { mode: fqMode, display: fqMode === 'mnemonic' ? '再问一次：帮我编口诀 ·「' + cut(fqText, 24) + '」' : '再问一次 ·「' + cut(fqText, 24) + '」' });
        }
        return;
      }
      /* 回答反馈：👍 有用 / 👎 没讲清（本地记录，可取消或切换；点 👎 展开「换个方式再讲」） */
      if (t.hasAttribute('data-aist-fb')) {
        var frid = t.getAttribute('data-aist-fbrid'), fv = t.getAttribute('data-aist-fb'), fmsg = null;
        for (var fi = 0; fi < state.msgs.length; fi++) if (fmsg === null && String(state.msgs[fi].rid) === String(frid)) fmsg = state.msgs[fi];
        if (!fmsg) return;
        var fcur = fmsg.fb != null ? fmsg.fb : fbOf(frid);
        var fnv = fcur === fv ? '' : fv;
        setFb(fmsg, fnv);
        renderSugs();
        if (state.msgs.some(function (m) { return m && m.fbview; })) { renderMsgs(); return; }
        var fbub = t.closest ? t.closest('.aist-bub') : null;
        if (fbub) {
          Array.prototype.forEach.call(fbub.querySelectorAll('.aist-fb'), function (b) {
            var fon = b.getAttribute('data-aist-fb') === fnv;
            b.classList.toggle('on', fon);
            b.setAttribute('aria-pressed', fon ? 'true' : 'false');
          });
          var oldRex = fbub.querySelector('[data-aist-rexwrap="' + frid + '"]');
          if (fnv === 'down') {
            if (!oldRex) {
              var actsEl = fbub.querySelector('.aist-acts');
              if (actsEl) {
                actsEl.insertAdjacentHTML('afterend', rexHtml(fmsg));
                var newRex = fbub.querySelector('[data-aist-rexwrap="' + frid + '"]');
                if (newRex && newRex.scrollIntoView) { try { newRex.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
              }
            }
          } else if (oldRex) oldRex.parentNode.removeChild(oldRex);
        }
        return;
      }
      /* 换个方式再讲：更通俗 / 举个临床例子 / 分步骤 */
      if (t.hasAttribute('data-aist-rex')) {
        if (state.busy) return;
        var xr = t.getAttribute('data-aist-rexrid'), xk = t.getAttribute('data-aist-rex'), xm = null;
        for (var xi = 0; xi < state.msgs.length; xi++) if (xm === null && String(state.msgs[xi].rid) === String(xr)) xm = state.msgs[xi];
        if (!xm) return;
        var xtopic = cut(plain(xm.q || ''), 48) || '刚才的知识点';
        var xpre = '上一个关于「' + xtopic + '」的回答我没太看懂。';
        var xq = xk === 'example'
          ? xpre + '请结合一个具体的临床病例（或生活化类比）再讲一遍，并说明病例和知识点的对应关系。'
          : xk === 'steps'
            ? xpre + '请把思路拆成 3–5 个步骤一步一步讲清楚，每一步说明为什么。'
            : xpre + '请换一种更通俗、口语化的讲法重新解释，少用术语，必要时打比方，最后用一句话总结。';
        var xd = xk === 'example' ? '换个讲法：举个临床例子' : xk === 'steps' ? '换个讲法：分步骤讲一遍' : '换个讲法：更通俗地讲';
        ask(xq, { mode: 'qa', display: xd + ' ·「' + cut(xtopic, 24) + '」' });
        return;
      }
      /* 个性化出题：带 personal 标记，Worker 会把学习画像（薄弱科目/高频错题知识点）与近期错题拼进提示词，出 3 道变式题 */
      if (t.hasAttribute('data-aist-personal')) {
        if (state.busy) return;
        ask('薄弱点专项练习', { mode: 'practice', personal: true, display: '🎯 按我的薄弱点出 3 道题' });
        return;
      }
      /* 出题自测：点击选项立即判对错并展开解析（只记第一次选择） */
      if (t.hasAttribute('data-aist-pick')) {
        var pk = String(t.getAttribute('data-aist-pick')).split(':');
        var pqi = Number(pk[0]), pkk = Number(pk[1]);
        var pqEl = t.closest ? t.closest('.aist-pq') : null;
        var prid = pqEl ? pqEl.getAttribute('data-aist-qmsg') : '';
        var pmsg = null;
        for (var pi = 0; pi < state.msgs.length; pi++) if (pmsg === null && state.msgs[pi] && String(state.msgs[pi].rid) === String(prid)) pmsg = state.msgs[pi];
        var pit = pmsg && pmsg.items ? pmsg.items[pqi] : null;
        if (!pit || pit.type === 'short' || typeof pit.pick === 'number' || !pqEl || !pqEl.parentNode) return;
        var pbub = pqEl.closest ? pqEl.closest('.aist-bub') : null;
        pit.pick = pkk;
        if (!pit._cnt) { pit._cnt = 1; statAdjust('q', null, pkk === pit.answer ? 'ok' : 'no', pmsg.sub || ''); }
        if (pkk === pit.answer) wrongRemove(pit); else wrongAdd(pit, { sub: pmsg.sub, sid: pmsg.sid });
        renderSugs();
        var tmp = document.createElement('div');
        tmp.innerHTML = practiceItemHtml(pit, pqi, prid);
        if (tmp.firstChild) pqEl.parentNode.replaceChild(tmp.firstChild, pqEl);
        var scEl = pbub ? pbub.querySelector('[data-aist-score-wrap="' + prid + '"]') : null;
        if (scEl) scEl.outerHTML = practiceScoreHtml(pmsg.items, prid);
        return;
      }
      /* 简答题看完参考答案后自评：掌握了 / 还没掌握（可切换或取消，没掌握时展开「再讲一遍」） */
      if (t.hasAttribute('data-aist-self')) {
        var sfEl = t.closest ? t.closest('.aist-pq') : null;
        var sfrid = sfEl ? sfEl.getAttribute('data-aist-qmsg') : '';
        var sfi = Number(t.getAttribute('data-aist-selfqi'));
        var sfv = t.getAttribute('data-aist-self');
        var sfmsg = null;
        for (var sfi2 = 0; sfi2 < state.msgs.length; sfi2++) if (sfmsg === null && state.msgs[sfi2] && String(state.msgs[sfi2].rid) === String(sfrid)) sfmsg = state.msgs[sfi2];
        var sfit = sfmsg && sfmsg.items ? sfmsg.items[sfi] : null;
        if (!sfit || sfit.type !== 'short') return;
        var sfcur = sfit.self === 'ok' || sfit.self === 'no' ? sfit.self : '';
        var sfnv = sfcur === sfv ? '' : sfv;
        var ssprev = sfit._st || null, ssnext = sfnv || null;
        if (ssprev !== ssnext) { statAdjust('s', ssprev, ssnext, sfmsg.sub || ''); if (ssnext) sfit._st = ssnext; else delete sfit._st; }
        if (sfnv) sfit.self = sfnv; else delete sfit.self;
        if (sfnv === 'no') wrongAdd(sfit, { sub: sfmsg.sub, sid: sfmsg.sid }); else wrongRemove(sfit);
        renderSugs();
        var sfbub = t.closest ? t.closest('.aist-bub') : null;
        if (sfbub) {
          Array.prototype.forEach.call(sfbub.querySelectorAll('.aist-self-btn[data-aist-selfqi="' + sfi + '"]'), function (b) {
            var bon = b.getAttribute('data-aist-self') === sfnv;
            b.classList.toggle('on', bon);
            b.setAttribute('aria-pressed', bon ? 'true' : 'false');
          });
          var sfrex = sfbub.querySelector('[data-aist-selfrex="' + sfi + '"]');
          if (sfrex) {
            sfrex.hidden = sfnv !== 'no';
            if (sfnv === 'no') { try { sfrex.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
          }
        }
        var sfsc = sfbub ? sfbub.querySelector('[data-aist-score-wrap="' + sfrid + '"]') : null;
        if (sfsc) sfsc.outerHTML = practiceScoreHtml(sfmsg.items, sfrid);
        return;
      }
      /* 简答题没掌握：带题干与参考答案追问 AI 再讲一遍 */
      if (t.hasAttribute('data-aist-shortask')) {
        if (state.busy) return;
        var saEl = t.closest ? t.closest('.aist-pq') : null;
        var sarid = saEl ? saEl.getAttribute('data-aist-qmsg') : '';
        var sai = Number(t.getAttribute('data-aist-shortask'));
        var samsg = null;
        for (var sai2 = 0; sai2 < state.msgs.length; sai2++) if (samsg === null && state.msgs[sai2] && String(state.msgs[sai2].rid) === String(sarid)) samsg = state.msgs[sai2];
        var sait = samsg && samsg.items ? samsg.items[sai] : null;
        if (!sait || sait.type !== 'short') return;
        var saText = '关于这道简答题：「' + plain(sait.stem) + '」我没太掌握。参考答案是：' + plain(sait.answer) +
          '。请用更通俗的方式再讲一遍，拆成 3–5 个要点帮我理解和记忆，并提醒我容易漏掉的得分点。';
        ask(saText, { mode: 'qa' });
        return;
      }
      /* 重做本组：清空本组单选作答与简答自评，恢复可作答状态 */
      if (t.hasAttribute('data-aist-redo')) {
        var rrid2 = t.getAttribute('data-aist-redo'), rmsg = null;
        for (var ri = 0; ri < state.msgs.length; ri++) if (String(state.msgs[ri].rid) === String(rrid2)) { rmsg = state.msgs[ri]; break; }
        var rbub = t.closest ? t.closest('.aist-bub') : null;
        if (!rmsg || !rmsg.items || !rbub) return;
        rmsg.items.forEach(function (it, i) {
          if (!it) return;
          if (it.type === 'short') delete it.self;
          else delete it.pick;
          var el = rbub.querySelector('.aist-pq[data-aist-qi="' + i + '"]');
          if (el) {
            var t2 = document.createElement('div');
            t2.innerHTML = practiceItemHtml(it, i, rrid2);
            if (t2.firstChild) el.parentNode.replaceChild(t2.firstChild, el);
          }
        });
        var rsc = rbub.querySelector('[data-aist-score-wrap="' + rrid2 + '"]');
        if (rsc) rsc.outerHTML = practiceScoreHtml(rmsg.items, rrid2);
        return;
      }
      /* 错题追问：把题干、我的选项与正确答案带给 AI 分析错因 */
      if (t.hasAttribute('data-aist-why')) {
        var wq = t.closest ? t.closest('.aist-pq') : null;
        var wrid = wq ? wq.getAttribute('data-aist-qmsg') : '';
        var wi = Number(t.getAttribute('data-aist-why'));
        var wmsg = null;
        for (var wj = 0; wj < state.msgs.length; wj++) if (wmsg === null && String(state.msgs[wj].rid) === String(wrid)) wmsg = state.msgs[wj];
        var wit = wmsg && wmsg.items ? wmsg.items[wi] : null;
        if (!wit || wit.type === 'short' || typeof wit.pick !== 'number') return;
        var wopts = wit.options || [];
        var wqText = '关于这道自测题：「' + plain(wit.stem) + '」我选了 ' + 'ABCDEF'[wit.pick] + '. ' + plain(wopts[wit.pick] || '') +
          '，正确答案是 ' + 'ABCDEF'[wit.answer] + '. ' + plain(wopts[wit.answer] || '') + '。为什么我选的这个选项不对？请帮我分析错因和易混点。';
        ask(wqText, { mode: 'qa' });
        return;
      }
      /* 〔参考 N〕↔ 参考条目：点编号高亮对应条目，点条目复制出处 */
      if (t.hasAttribute('data-aist-refn')) {
        var bub = t.closest ? t.closest('.aist-bub') : null;
        var n = t.getAttribute('data-aist-refn');
        var chip = bub ? bub.querySelector('[data-aist-refitem="' + n + '"]') : null;
        if (chip) {
          Array.prototype.forEach.call(bub.querySelectorAll('.aist-refs span.hit'), function (x) { if (x !== chip) x.classList.remove('hit'); });
          chip.classList.add('hit');
          try { chip.scrollIntoView({ block: 'nearest' }); } catch (err) {}
          clearTimeout(chip.__ht);
          chip.__ht = setTimeout(function () { chip.classList.remove('hit'); }, 2200);
        }
        return;
      }
      if (t.hasAttribute('data-aist-refitem')) {
        var rwrap = t.closest ? t.closest('.aist-refs') : null;
        var rrid = rwrap ? rwrap.getAttribute('data-aist-refs') : '';
        var mm = null;
        for (var q = 0; q < state.msgs.length; q++) if (mm === null && state.msgs[q] && String(state.msgs[q].rid) === String(rrid)) mm = state.msgs[q];
        var mref = mm && mm.refs ? mm.refs[Number(t.getAttribute('data-aist-refitem')) - 1] : null;
        if (mref) {
          var rl = { k: '知识点', q: '题目解析', fit: '健身原理', m: '资料' }[mref.kind] || '要点';
          copyText(rl + '：' + (mref.sn ? mref.sn + '·' : '') + (mref.t || '') + (mref.src ? '（' + mref.src + '）' : ''), t);
        }
        return;
      }
      if (t.hasAttribute('data-aist-again')) {
        if (state.busy) return;
        if (t.getAttribute('data-aist-again') === 'p') {
          /* 薄弱点专项结果：再出一组同样带 personal 标记，由服务端重新读取画像与错题本出题 */
          finishSend({ action: 'ask', mode: 'practice', question: '薄弱点专项练习', personal: true, ctx: detectCtx() }, 'practice', '🎯 按我的薄弱点出 3 道题');
          return;
        }
        if (!state.lastPractice) return;
        finishSend({ action: 'ask', mode: 'practice', question: state.lastPractice, ctx: detectCtx() }, 'practice');
        return;
      }
      if (t.hasAttribute('data-aist-copy')) {
        var crid = t.getAttribute('data-aist-copy'), cm = null;
        for (var k = 0; k < state.msgs.length; k++) if (String(state.msgs[k].rid) === String(crid)) { cm = state.msgs[k]; break; }
        if (cm) copyText(copyTextOf(cm), t);
        return;
      }
      if (t.hasAttribute('data-aist-regen')) {
        if (state.busy) return;
        var grid = t.getAttribute('data-aist-regen'), gm = null, gidx = -1;
        for (var gi = 0; gi < state.msgs.length; gi++) if (String(state.msgs[gi].rid) === String(grid)) { gm = state.msgs[gi]; gidx = gi; break; }
        if (!gm || !gm.regen || !gm.regen.req) return;
        var greq = gm.regen.req, gmode = gm.regen.mode;
        state.msgs.splice(gidx, 1);
        finishSend(greq, gmode);
        return;
      }
      if (t.hasAttribute('data-aist-mode')) {
        state.mode = t.getAttribute('data-aist-mode');
        if (state.mode !== 'explain') lsSet(LS_MODE, state.mode);
        renderModes(); renderSugs();
        if (inputEl && !isTouchUI()) inputEl.focus();
        return;
      }
      if (t.hasAttribute('data-aist-effort')) {
        if (state.admin) return;
        var ne = normEffort(t.getAttribute('data-aist-effort'));
        if (ne !== state.effort) {
          state.effort = ne;
          lsSet(LS_EFFORT, ne);
          renderModes();
        }
        return;
      }
      if (t.hasAttribute('data-aist-quick')) {
        if (state.busy) return;
        var qk = t.getAttribute('data-aist-quick'), qrid = t.getAttribute('data-aist-qrid'), qm = null;
        for (var qi = 0; qi < state.msgs.length; qi++) if (qm === null && String(state.msgs[qi].rid) === String(qrid)) qm = state.msgs[qi];
        if (!qm) return;
        var qbody = cut(plain(qm.text || '').replace(/\s+/g, ' '), 110);
        var qtopic = String(qm.q || qm.sub || '').trim() || cut(qbody, 24);
        if (qk === 'simpler') { ask('请把下面这段内容用更通俗、口语化的方式再讲一遍：多用生活化比喻或临床场景，保留关键考点和数字，控制在 350 字以内。\n内容：' + qbody, { mode: 'qa', display: '💡 讲通俗点：把上面的内容再讲一遍', topic: qtopic }); return; }
        if (qk === 'example') { ask('请结合一个临床病例或考试常见情境，举例说明下面内容的实际应用，并点出容易考到的细节，200–350 字。\n内容：' + qbody, { mode: 'qa', display: '🩺 举个临床病例', topic: qtopic }); return; }
        if (qk === 'table') { ask('请把上面的回答整理成一张直观的对比表格：使用 Markdown 表格语法（表头行 + | --- | 分隔行 + 数据行，2–4 列、每格不超过 20 字），把需要区分的维度放在第一列；表格后补 1–2 句记忆提示。\n内容：' + cut(qbody, 700), { mode: 'qa', display: '📊 做成对比表格', topic: qtopic }); return; }
        if (qk === 'mnemonic') { ask(qtopic, { mode: 'mnemonic', display: '🧠 帮我编口诀：' + cut(qtopic, 60), topic: qtopic }); return; }
        if (qk === 'quiz') { ask(qtopic, { mode: 'practice', display: '🎯 出 3 道题考考我：' + cut(qtopic, 60), topic: qtopic }); return; }
        return;
      }
      if (t.hasAttribute('data-aist-fu')) { ask(t.getAttribute('data-aist-fu'), { mode: 'qa' }); return; }
      if (t.hasAttribute('data-aist-sug')) { ask(t.getAttribute('data-aist-sug'), { mode: state.mode === 'explain' ? 'qa' : state.mode }); return; }
      if (t.hasAttribute('data-aist-retry')) {
        var rid = t.getAttribute('data-aist-retry');
        var idx = -1;
        for (var i = 0; i < state.msgs.length; i++) if (String(state.msgs[i].rid) === String(rid)) { idx = i; break; }
        if (idx > -1 && state.msgs[idx].retry && state.msgs[idx].retry.req && !state.busy) {
          var rt = state.msgs[idx].retry;
          state.msgs.splice(idx, 1);
          finishSend(rt.req, rt.mode);
        }
        return;
      }
      /* 专属设定：保存称呼 / 阶段 / 目标 / 讲解偏好；长期记忆手动添加或删除（按账号存，不消耗每日次数） */
      if (t.hasAttribute('data-aist-profsave')) {
        if (state.profBusy) return;
        var prof = readProfForm();
        state.profBusy = true; state.profNotice = ''; state.profErr = false;
        t.disabled = true; t.textContent = '保存中…';
        request('POST', { action: 'profile', profile: prof }, 20000).then(function (j) {
          state.profBusy = false;
          state.profile = j.profile || prof;
          state.portrait = j.portrait || state.portrait;
          state.profDraft = null;
          state.profNotice = '已保存，下一次回答起按你的专属设定来 ✓';
          renderBar(); renderMsgs();
        }).catch(function (e) {
          state.profBusy = false;
          state.profDraft = prof;
          state.profErr = true;
          state.profNotice = '保存失败：' + ((e && e.message) || '请稍后重试');
          renderBar(); renderMsgs();
        });
        return;
      }
      if (t.hasAttribute('data-aist-memadd')) {
        var mEl = panel.querySelector('#aistMemNew');
        var mNote = mEl ? mEl.value.trim() : '';
        if (!mNote) { if (mEl) mEl.focus(); return; }
        state.profDraft = readProfForm();
        request('POST', { action: 'memadd', note: mNote }, 20000).then(function (j) {
          state.memory = (j.memory || []).slice(0, MEM_MAX);
          state.profErr = false;
          state.profNotice = '已添加 1 条长期记忆 ✓';
          renderBar(); renderMsgs();
        }).catch(function (e) {
          state.profErr = true;
          state.profNotice = (e && e.message) || '添加失败，请稍后重试';
          renderBar(); renderMsgs();
        });
        return;
      }
      if (t.hasAttribute('data-aist-memdel')) {
        var mdi = Number(t.getAttribute('data-aist-memdel'));
        var mlist = state.memory || [];
        if (mdi < 0 || mdi >= mlist.length) return;
        var mdel = mlist[mdi];
        state.profDraft = readProfForm();
        request('POST', { action: 'memdel', note: mdel }, 20000).then(function (j) {
          state.memory = (j.memory || []).slice(0, MEM_MAX);
          state.profErr = false;
          state.profNotice = '已删除这条记忆';
          renderBar(); renderMsgs();
        }).catch(function (e) {
          state.profErr = true;
          state.profNotice = (e && e.message) || '删除失败，请稍后重试';
          renderBar(); renderMsgs();
        });
        return;
      }
      var act = t.getAttribute('data-aist');
      if (act === 'close') closePanel();
      else if (act === 'new') doNewChat();
      else if (act === 'clear') doClear();
      else if (act === 'profile') openProfile();
      else if (act === 'mem' && state.memory.length) {
        var memGs = memGrouped(state.memory);
        var memBody = memGs.length > 1
          ? memGs.map(function (g) { return '【' + g.label + '】\n' + g.items.map(function (it) { return '· ' + it.text; }).join('\n'); }).join('\n')
          : state.memory.map(function (x) { return '· ' + x; }).join('\n');
        state.msgs.push({ role: 'ai', rid: 'm' + Date.now(), text: '我记住的偏好与情况（' + state.memory.length + '/' + MEM_MAX + '）：\n' + memBody });
        renderMsgs();
      }
    });
    panel.querySelector('#aistForm').addEventListener('submit', function (e) {
      e.preventDefault();
      if (state.busy) { stopCurrent(); return; }
      submitInput();
    });
    /* 键盘作答：选项可聚焦，Enter / 空格等同于点击 */
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target && e.target.closest ? e.target.closest('[data-aist-pick]') : null;
      if (!t || !panel.contains(t)) return;
      e.preventDefault();
      t.click();
    });
    inputEl.addEventListener('input', function () { autoGrow(); lsSet(LS_DRAFT, inputEl.value); });
    /* 软键盘弹出 / 收起时（focus / blur / visualViewport 变化）同步面板位置，保证输入框始终在键盘上方 */
    inputEl.addEventListener('focus', function () {
      if (EMBED) return;
      scheduleViewport();
      setTimeout(scheduleViewport, 260);
      setTimeout(scheduleViewport, 520);
      /* 聚焦输入框只在原本就贴底时跟随；用户上翻阅读时不要被拉回底部 */
      scrollMsgsBottom(false);
    });
    /* 用户上翻 / 回滚消息区：距底 ≤24px 视为贴底（继续跟随输出），否则停止自动滚动并显示「↓ 回到底部」 */
    if (msgsEl) msgsEl.addEventListener('scroll', function () {
      var atBottom = msgsBottomGap() <= 24;
      if (atBottom) pinnedTop = msgsEl.scrollTop;
      /* 只有从底部上翻才停止跟随；在底部附近的小幅抖动不误判 */
      if (!atBottom && msgsEl.scrollTop < pinnedTop - 12) stickBottom = false;
      else if (atBottom) stickBottom = true;
      syncToBottomBtn();
    }, { passive: true });
    inputEl.addEventListener('blur', function () { if (!EMBED) setTimeout(scheduleViewport, 140); });
    inputEl.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.isComposing) return;
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); submitInput(); return; }
      if (e.shiftKey) return;
      e.preventDefault();
      submitInput();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.open && !EMBED) closePanel();
    });
    /* 刷题页「✦ AI 讲解这道题」按钮（事件委托，题目切换后无需重新绑定） */
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-ai-explain]') : null;
      if (!b) return;
      e.preventDefault();
      if (window.__AISTUDY_Q) explain(window.__AISTUDY_Q);
      else openPanel();
    });
  }

  /* ---------------- 与 fx.js 的「回到顶部」圆钮 #mlTop 协同 ---------------- */
  function syncMlTop() {
    var top = document.getElementById('mlTop');
    if (!top || !document.body) return;
    document.body.classList.toggle('has-mltop', top.classList.contains('on'));
  }
  function watchMlTop() {
    var top = document.getElementById('mlTop');
    if (!top) return false;
    if (!top.__aistBound) {
      top.__aistBound = true;
      if (window.MutationObserver) {
        try { new MutationObserver(syncMlTop).observe(top, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
      }
    }
    syncMlTop();
    return true;
  }
  /* ---------------- 与 pwa.js 的安装提示条 .pwa-bar 协同（移动端避免遮挡悬浮球） ---------------- */
  function syncPwaBar() {
    if (!document.body) return;
    var bar = document.querySelector('.pwa-bar');
    if (bar && !bar.__aistBound && window.MutationObserver) {
      bar.__aistBound = true;
      try { new MutationObserver(syncPwaBar).observe(bar, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
    }
    document.body.classList.toggle('has-pwabar', !!(bar && bar.classList.contains('on')));
  }
  function watchPwaBar() {
    syncPwaBar();
    if (window.MutationObserver && document.body) {
      try { new MutationObserver(syncPwaBar).observe(document.body, { childList: true }); } catch (e) {}
    }
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    injectCss();
    if (!EMBED) {
      if (document.querySelector('.to-top')) document.body.classList.add('has-totop');
      if (!watchMlTop()) {
        var mo = window.MutationObserver ? new MutationObserver(function () {
          if (watchMlTop()) mo.disconnect();
        }) : null;
        if (mo && document.body) { try { mo.observe(document.body, { childList: true }); } catch (e) {} }
        document.addEventListener('DOMContentLoaded', function () { if (watchMlTop() && mo) mo.disconnect(); });
        window.addEventListener('load', function () { if (watchMlTop() && mo) mo.disconnect(); });
        setTimeout(function () { if (watchMlTop() && mo) mo.disconnect(); }, 1500);
      }
      watchPwaBar();
    }
    buildUi();
    bind();
    bindViewport();
    if (!EMBED) { bindDrag(); bindResize(); }
    /* 恢复上次使用的模式（讲题模式依赖具体题目，不恢复）与未发送的草稿 */
    var savedMode = lsGet(LS_MODE);
    if (savedMode && savedMode !== 'explain' && MODE_LABEL[savedMode]) state.mode = savedMode;
    var savedEffort = lsGet(LS_EFFORT);
    if (savedEffort) state.effort = normEffort(savedEffort);
    var savedDraft = lsGet(LS_DRAFT);
    if (savedDraft && inputEl) { inputEl.value = savedDraft.slice(0, 800); autoGrow(); }
    renderAll();
    if (EMBED && PICKER) loadInfo();
    /* 公式：首次渲染时懒加载 vendor/katex，加载完成后把已输出的公式节点升级为 KaTeX；流式输出中的节点（.aist-stream）留给最终渲染 */
    ensureKatex(function () { upgradeMath(document.body); });
    if (window.MutationObserver) {
      var mo = new MutationObserver(function (muts) {
        if (!katexReady()) return;
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            var n = added[j];
            if (n.nodeType !== 1) continue;
            if (n.closest && n.closest('.aist-stream')) continue;
            if (n.hasAttribute && n.hasAttribute('data-aist-tex')) { upgradeOne(n); continue; }
            if (n.querySelector && n.querySelector('[data-aist-tex]')) upgradeMath(n);
          }
        }
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    /* 若页面后续才写入 __AISTUDY_CTX（如刷题页 render），打开时重新读取即可 */
  }
  /* 尽早开始加载 KaTeX：首条回答渲染时就能直接用标准公式排版，不必等升级 */
  try { if (document.head) ensureKatex(); } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.AIStudy = {
    open: openPanel, close: closePanel, toggle: toggle,
    ask: ask, explain: explain,
    mnemonic: function (text) { state.mode = 'mnemonic'; return ask(text, { mode: 'mnemonic' }); },
    practice: function (topic) { state.mode = 'practice'; return ask(topic, { mode: 'practice' }); },
    diagnose: function (note) { state.mode = 'diagnose'; return ask(note || '', { mode: 'diagnose' }); },
    setEffort: function (v) { state.effort = state.admin ? 'max' : normEffort(v); lsSet(LS_EFFORT, state.effort); renderModes(); return state.effort; },
    setCtx: setCtx, refresh: loadInfo, state: state
  };
})();
