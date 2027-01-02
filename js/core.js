/* ==========================================================================
   MediLearn · 核心运行时
   数据注册表 / 本地存储 / 主题 / 内容渲染 / Markdown 导出 / 通用 UI
   无依赖、无构建，file:// 直接打开亦可运行
   ========================================================================== */
(function () {
  'use strict';

  /* 复用已存在的命名空间（auth.js 可能已在 <head> 中先于本文件加载），
     不能直接覆盖，否则会丢掉先前挂载的 WB.auth。 */
  var WB = window.WB || (window.WB = {});

  /* ---------------- 当前用户（60 秒本地缓存） ----------------
     全站统一入口：页头菜单 / 内测欢迎页 / 设置页都走这里，避免每次刷新都打
     /api/auth/me。换头像、改昵称、登录登出后调用 WB.me.clear() 让缓存失效。 */
  var ME_KEY = 'medilearn.me.v1';
  var ME_TTL = 60000;

  WB.me = function (opts) {
    var force = !!(opts && opts.force);
    if (!force) {
      try {
        var c = JSON.parse(localStorage.getItem(ME_KEY) || 'null');
        if (c && c.ts && (Date.now() - c.ts) < ME_TTL && c.data) {
          return Promise.resolve(c.data);
        }
      } catch (e) {}
    }
    return fetch('/api/auth/me', { credentials: 'include', cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        try { localStorage.setItem(ME_KEY, JSON.stringify({ ts: Date.now(), data: j })); } catch (e) {}
        return j;
      });
  };
  WB.me.clear = function () {
    try { localStorage.removeItem(ME_KEY); } catch (e) {}
  };

  /* ---------------- 数据注册表 ---------------- */
  var _subjects = [];

  WB.register = function (s) {
    if (!s || !s.id) return;
    indexSubject(s);
    _subjects.push(s);
    _subjects.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    return s;
  };

  /* 为科目追加章节（用于「往年真题精析」等外挂模块），并重建索引与统计 */
  WB.registerExam = function (sid, chapters) {
    var s = WB.getSubject(sid);
    if (!s || !chapters || !chapters.length) return null;
    chapters.forEach(function (ch) { ch._exam = true; s.chapters.push(ch); });
    indexSubject(s);
    return s;
  };

  /* 预计算科目索引：章节 id、知识点 id、计数、扁平索引 */
  function indexSubject(s) {
    var kIndex = {}, chapters = s.chapters || [], n = 0, q = 0, qc = 0;
    chapters.forEach(function (ch, ci) {
      ch.id = ch.id || (s.id + '-c' + (ci + 1));
      (ch.knowledge || []).forEach(function (k, ki) {
        k.id = k.id || (ch.id + '-k' + (ki + 1));
        k.chapterId = ch.id;
        k.chapterTitle = ch.title;
        k.subjectId = s.id;
        k.subjectName = s.name;
        /* 个别科目的知识点暂无题目（数据里省略了 quiz 字段），统一补成空数组，
           避免 subject / knowledge 等页面直接读 k.quiz.length 时报错 */
        if (!Array.isArray(k.quiz)) k.quiz = [];
        k._ci = ci;
        k._ki = ki;
        kIndex[k.id] = k;
        n++;
        (k.quiz || []).forEach(function (x) {
          q++;
          /* choice = 单选 + 多选：刷题页只出这类题，必须单独计数 */
          if (x.type === 'single' || x.type === 'multiple') qc++;
        });
      });
    });
    s._kIndex = kIndex;
    /* 外部 HTML 科目（ext）内容在独立页面里，chapters 恒为空，
       不能按 chapters 重算计数，否则卡片会退化成「资料型 0 份资料」。
       这类科目保留注册时声明的 _count。 */
    if (!s.ext) s._count = { chapters: chapters.length, knowledge: n, quiz: q, choice: qc };
    else if (!s._count) s._count = { chapters: 0, knowledge: 0, quiz: 0, choice: 0 };
    return s;
  }

  /* 科目大类：航医 / 预防 / 临床 / 护理 / 公共 */
  WB.CATS = [
    { id: 'all', name: '全部科目' },
    { id: 'dayi1', name: '大一下' },
    { id: 'daer1', name: '大二上' },
    { id: 'daer2', name: '大二下' },
    { id: 'dasan1', name: '大三上' },
    { id: 'dasan2', name: '大三下' },
    { id: 'other', name: '其他' }
  ];
  WB.catOf = function (s) { return (s && s.sem) || 'other'; };

  /* 没加载全文时（首页），退回 data/_meta.js 的轻量元数据 */
  WB.meta = function () { return window.WB_META || []; };
  WB.usingMeta = function () { return _subjects.length === 0 && !!window.WB_META; };
  WB.subjects = function () { return _subjects.length ? _subjects.slice() : WB.meta().slice(); };
  WB.getSubject = function (id) {
    for (var i = 0; i < _subjects.length; i++) if (_subjects[i].id === id) return _subjects[i];
    return null;
  };
  WB.getKnowledge = function (sid, kid) {
    var s = WB.getSubject(sid);
    return s && s._kIndex[kid] ? s._kIndex[kid] : null;
  };
  /** 扁平化某科目的全部知识点（按章节顺序），带 prev/next 链接 */
  WB.flatKnowledge = function (sid) {
    var s = WB.getSubject(sid);
    if (!s) return [];
    var out = [];
    s.chapters.forEach(function (ch) { (ch.knowledge || []).forEach(function (k) { out.push(k); }); });
    return out;
  };
  /** 科目卡进度条：比细环更直观，带「已学 x / y」与完成态 */
  WB.subjectProgress = function (s) {
    var total = (s._count && s._count.knowledge) || 0;
    var done = 0;
    try { done = WB.store.learnedCount(s.id) || 0; } catch (e) {}
    var pct = total ? Math.round(done / total * 100) : 0;
    var full = pct >= 100;
    var label = full ? '已完成' : (done ? '已学 ' + done + ' / ' + total : '未开始');
    return '<div class="subj-prog' + (full ? ' done' : '') + '">' +
      '<div class="subj-prog-row">' +
        '<span class="subj-prog-lab">' + label + '</span>' +
        '<b class="subj-prog-pct">' + (full ? '✓' : pct + '%') + '</b>' +
      '</div>' +
      '<div class="subj-prog-bar"><i style="width:' + pct + '%"></i></div>' +
    '</div>';
  };

  WB.stats = function () {
    var list = WB.subjects();
    /* 有的页面只加载了 26 个有题库的科目，_meta 里才是全站科目数，
       两者取大，避免页脚「26 个科目」和首页「43 科目」打架 */
    var n = Math.max(list.length, WB.meta().length);
    var t = { subjects: n, chapters: 0, knowledge: 0, quiz: 0 };
    list.forEach(function (s) {
      if (!s._count) return;
      t.chapters += s._count.chapters; t.knowledge += s._count.knowledge; t.quiz += s._count.quiz;
    });
    return t;
  };

  /* ---------------- URL 参数 ---------------- */
  WB.qs = function (name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  };
  WB.link = function (page, params) {
    var q = [];
    for (var k in params) if (params[k] !== undefined && params[k] !== null && params[k] !== '')
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
    return page + (q.length ? '?' + q.join('&') : '');
  };

  /* 科目「刷题」入口地址；返回空串表示该科目没有可用的刷题入口。
     - extAlt：独立刷题页，体验与 drill 一致，直接跳转
     - ext：外部文档页（如劳动卫生学），题在文档里、没有逐题判分交互，
            不提供「刷题」入口，避免点了却不是题目
     - 其余：通用刷题页 drill.html?s=科目id */
  WB.drillHref = function (s) {
    if (!s) return '';
    if (s.extAlt) return s.extAlt;
    /* 有独立题库的文档页科目（如劳动卫生学）：仍可刷题，同时保留「打开 →」看知识点 */
    if (s.drill) return WB.link('drill.html', { s: s.id });
    if (s.ext) return '';
    return (s._count && s._count.quiz > 0) ? WB.link('drill.html', { s: s.id }) : '';
  };

  /* ---------------- 工具 ---------------- */
  WB.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  /** 允许内联 <b> <em> <code> <br> <mark> <sub> <sup> 的轻量富文本
   *  v1.5.265：重点标注分级配色 + 公式/统计符号自动排版（WB.typeset） */
  WB.rich = function (s, opt) {
    var disp = !!(opt && opt.display);
    /* v1.5.271：数据里的 \( ... \) / \[ ... \] 是标准 TeX（由 KaTeX 渲染）。
       先整体抽出来换成私用区占位符，避免被 markdown 与 WB.typeset 改写，最后再还原成 <span class="tex-m">。 */
    var texStore = [];
    var s0 = String(s == null ? '' : s);
    if (s0.indexOf('\\(') > -1 || s0.indexOf('\\[') > -1) {
      s0 = s0.replace(/\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g, function (m) {
        texStore.push(m);
        return '\uE000' + String.fromCharCode(0xE100 + texStore.length - 1) + '\uE001';
      });
    }
    /* 数据里常用 &lt; &gt; &amp; 表示 < > &（静态速记页直接写入 HTML 需要这样写），
       这里先还原实体再统一转义，避免页面上显示成「&lt;」字样；裸 <b> 等标签仍会被放行 */
    var src = String(s0 == null ? '' : s0)
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
    var out = WB.esc(src);
    out = out.replace(/&lt;(\/?)(b|strong|em|i|code|br|mark|sub|sup)\s*\/?&gt;/g, '<$1$2>');
    out = out.replace(/\[\[([^\]]+)\]\]/g, '<code>$1</code>');
    /* 强调/重点/口诀先换成占位符再统一做公式排版：这样「= **0.649**」「**h² = …**」
       这类跨标记边界的公式不会被切断；排完版再还原成标签 */
    var slots = [];
    function keep(html) { slots.push(html); return '\u0001' + (slots.length - 1) + '\u0002'; }
    /* **重点**：短关键词（≤16 字）用荧光笔高亮；长句用绛红字 + 荧光下划线，避免整段发黄。
       v1.5.265：兼容文献式写法（加粗里套 *斜体*、***斜体* 开头/结尾），避免残留星号 */
    out = out.replace(/\*\*\*([^*]+?)\*(?!\*)/g, '**<em>$1</em>');
    out = out.replace(/\*([^*\s][^*]*?)\*\*\*/g, '<em>$1</em>**');
    out = out.replace(/\*\*((?:[^*]|\*(?!\*))+?)\*\*/g, function (_, t) {
      var plain = t.replace(/<[^>]+>/g, '').replace(/\*/g, '').trim();
      if (!plain) return t;
      var body = t.replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>');
      body = WB.typeset(body, disp);
      if (plain.length <= 16) return keep('<mark class="hl-y">' + body + '</mark>');
      return keep('<strong class="k-hl">' + body + '</strong>');
    });
    /* 单独成对的 *斜体*（期刊名、外文术语）→ <em> */
    out = out.replace(/(^|[^*])\*([^*\s][^*\n]{0,80}?)\*(?!\*)/g, '$1<em>$2</em>');
    /* ==重点==：最高级别，荧光黄底 + 深红加粗字（允许中间夹单个 =，如「==数据量达 ZB（=1024 PB）级==」） */
    out = out.replace(/==((?:[^=]|=(?!=))+?)==/g, function (_, t) {
      return keep('<mark class="hl">' + WB.typeset(t, disp) + '</mark>');
    });
    /* 「…」口诀 / 引述：靛紫色，与重点色区分 */
    out = out.replace(/「([^「」<>]{1,60})」/g, function (_, t) {
      return keep('<span class="qm">「' + WB.typeset(t, false) + '」</span>');
    });
    TS_SLOTS = slots;
    out = WB.typeset(out, disp);
    TS_SLOTS = null;
    for (var k = 0; k < 4 && out.indexOf('\u0001') > -1; k++) {
      out = out.replace(/\u0001(\d+)\u0002/g, function (_, i) { return slots[+i]; });
    }
    if (texStore.length) {
      out = out.replace(/\uE000([\uE100-\uF8FF])\uE001/g, function (_, ch) {
        var raw = texStore[ch.charCodeAt(0) - 0xE100] || '';
        raw = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
        return '<span class="tex-m">' + WB.esc(raw) + '</span>';
      });
    }
    return out;
  };

  /* ---------------- 数学 / 统计公式排版（v1.5.265） ----------------
     把正文里的公式与阈值排成标准数学样式：
       BMI = 体重(kg)/身高(m)²      χ² = Σ(A−T)²/T      > 265 μmol/L      P < 0.05
     规则：变量斜体、数字与单位直立、运算符两侧留白且不拆行、下标/上标、根号上划线、
           独立成行的公式居中成块并对顶层分式做上下堆叠（分子 / 分母）。
     只在文本节点上处理，不碰标签、代码块与属性。 */
  var TS_STOP = '，。；、：！？,!?;:\n\r\t「」『』“”‘’《》…';
  var TS_ANCHOR = '=＝<>＜＞≤≥≠≈±×÷→√Σ^_';
  var TS_MATHCH = /[A-Za-z0-9Α-Ωα-ω\u0300-\u036f\u2080-\u209c.·+\-−*/=＝<>＜＞≤≥≠≈±×÷→√Σ^_()\[\]|%‰°℃′″²³¹⁰⁴⁵⁶⁷⁸⁹ ]/;
  var TS_MATHFULL = /[（）【】]/;
  /** 全角括号/方头括号只在独立公式块里进公式；行内遇到全角括号即断开（中文括号多为注释） */
  function tsMch(c, full) { return TS_MATHCH.test(c) || (!!full && TS_MATHFULL.test(c)); }
  /** 当前正在排版的占位符表（WB.rich 里设置）；只有很短的强调片段才允许被公式跨过 */
  var TS_SLOTS = null;
  function tsSlotOk(idx) {
    var h = TS_SLOTS && TS_SLOTS[idx];
    if (h == null) return false;
    var p = String(h).replace(/<[^>]+>/g, '').trim();
    return p.length <= 14;
  }
  var TS_UNIT = /^(?:kg|mg|μg|ng|g|L|mL|ml|dL|μL|cm|mm|μm|nm|m|s|h|min|d|U|IU|kcal|kJ|kPa|mmHg|cmH2O|dB|Hz|bpm|mol|mmol|μmol|nmol)$/;
  function tsCJK(c) { return (c >= '\u4e00' && c <= '\u9fff') || (c >= '\u3400' && c <= '\u4dbf'); }
  function tsEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function tsDecode(s) { return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'); }

  /** 以锚点（= < > ≤ ≥ ± × ÷ → √ Σ ^ _ 等）为中心，向两侧扩展出完整的公式片段 */
  function tsSpan(raw, i, full) {
    var n = raw.length, l = i, r = i, k;
    while (l > 0) {
      var c = raw[l - 1];
      if (c === '\u0002') {
        var b0 = raw.lastIndexOf('\u0001', l - 1);
        if (b0 > -1 && b0 < l - 1) { if (tsSlotOk(+raw.slice(b0 + 1, l - 1))) { l = b0; continue; } break; }
      }
      if (TS_STOP.indexOf(c) > -1) break;
      if (c === ' ') {
        k = l - 1; while (k > 0 && raw[k - 1] === ' ') k--;
        if (k > 0 && /[A-Za-z0-9Α-Ωα-ω\u0300-\u036f\u2080-\u209c%)²³¹⁰⁴⁵⁶⁷⁸⁹=<>≤≥≠≈+\-−×÷/*→\u0001]/.test(raw[k - 1])) { l = k; continue; }
        break;
      }
      if (tsCJK(c)) {
        k = l; while (k > 0 && tsCJK(raw[k - 1])) k--;
        /* 行内允许很短的 CJK 操作数（体重、总人数），独立公式块放宽到 5 字 */
        if (l - k > (full ? 5 : 4) || (k > 0 && raw[k - 1] === ' ')) break;
        l = k; continue;
      }
      if (!tsMch(c, full)) break;
      l--;
    }
    while (r < n - 1) {
      var d = raw[r + 1];
      if (d === '\u0001') {
        var e0 = raw.indexOf('\u0002', r + 1);
        if (e0 > r + 1) { if (tsSlotOk(+raw.slice(r + 2, e0))) { r = e0; continue; } break; }
      }
      if (TS_STOP.indexOf(d) > -1) break;
      if (d === ' ') {
        k = r + 1; while (k < n - 1 && raw[k + 1] === ' ') k++;
        if (k < n - 1 && /[A-Za-z0-9Α-Ωα-ω\u2080-\u209c(（\[【√Σ=<>≤≥≠≈+\-−×÷/*→\u0001]/.test(raw[k + 1])) { r = k; continue; }
        break;
      }
      if (tsCJK(d)) {
        k = r + 1; while (k < n - 1 && tsCJK(raw[k + 1])) k++;
        if (k - r > (full ? 5 : 4) || raw[r] === ' ') break;
        r = k; continue;
      }
      if (!tsMch(d, full)) break;
      r++;
    }
    return [l, r + 1];
  }

  function tsSplitTop(s, chars) {
    var parts = [], depth = 0, last = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if ('(（[【'.indexOf(c) > -1) depth++;
      else if (')）]】'.indexOf(c) > -1) depth = Math.max(0, depth - 1);
      else if (depth === 0 && chars.indexOf(c) > -1) { parts.push(s.slice(last, i)); last = i + 1; }
    }
    parts.push(s.slice(last));
    return parts;
  }
  function tsStripOuter(s) {
    s = s.trim();
    while (s.length > 2) {
      var a = s.charAt(0), b = s.charAt(s.length - 1);
      if ((a === '（' && b === '）') || (a === '(' && b === ')')) {
        var d = 0, ok = true;
        for (var i = 0; i < s.length - 1; i++) {
          var c = s.charAt(i);
          if (c === '（' || c === '(') d++;
          else if (c === '）' || c === ')') { d--; if (d === 0) { ok = false; break; } }
        }
        if (!ok) break;
        s = s.slice(1, -1).trim();
      } else break;
    }
    return s;
  }
  /** 独立公式的顶层分式：A/B（A、B 不太长、不是单位/缩写）→ 上下堆叠 */
  function tsFrac(s) {
    var parts = tsSplitTop(s, '/');
    if (parts.length !== 2) return null;
    var a = tsStripOuter(parts[0]), b = tsStripOuter(parts[1]);
    if (!a || !b || a.length > 28 || b.length > 28) return null;
    if (TS_UNIT.test(b) || TS_UNIT.test(a)) return null;
    if (/^[A-Za-zμ]+$/.test(b) && /^[A-Za-z0-9²³¹⁰⁴⁵⁶⁷⁸⁹]+$/.test(a)) return null;   /* kg/m²、AST/ALT 这类缩写不堆叠 */
    return { a: a, b: b };
  }
  function tsTokens(s) {
    var out = '', i = 0, n = s.length, m;
    while (i < n) {
      var c = s.charAt(i), rest = s.slice(i);
      if (c === '\u0001') { var ee = s.indexOf('\u0002', i); if (ee > i) { out += s.slice(i, ee + 1); i = ee + 1; continue; } }
      if (c === '_' || c === '^') {
        m = /^([_^])(\{[^}]*\}|\([^()]*\)|[A-Za-z0-9\u0300-\u036f]+)/.exec(rest);
        if (m) {
          var inner = m[2];
          if (inner.charAt(0) === '{' || inner.charAt(0) === '(') inner = inner.slice(1, -1);
          out += c === '_' ? '<sub>' + tsTokens(inner) + '</sub>' : '<sup>' + tsTokens(inner) + '</sup>';
          i += m[0].length; continue;
        }
        out += tsEsc(c); i++; continue;
      }
      if (/[A-Za-zνχ]/.test(c)) {
        m = /^(MS|SS|ν|F|χ²|df)(组间|组内|处理|区组|误差|总|回归|残差|剩余|校正)/.exec(rest);
        if (m) {
          out += (m[1] === 'MS' || m[1] === 'SS' || m[1] === 'df' ? '<span class="mw">' + m[1] + '</span>' : '<i class="v">' + m[1] + '</i>') + '<sub>' + m[2] + '</sub>';
          i += m[0].length; continue;
        }
      }
      if (c === '√') {
        var rj = i + 1;
        while (s.charAt(rj) === ' ') rj++;
        var rOpen = s.charAt(rj), rend = -1;
        if (rOpen === '(' || rOpen === '[') {
          var rClose = rOpen === '(' ? ')' : ']', dd = 0;
          for (var kk = rj; kk < n; kk++) {
            var ch3 = s.charAt(kk);
            if (ch3 === rOpen) dd++;
            else if (ch3 === rClose) { dd--; if (dd === 0) { rend = kk; break; } }
          }
          if (rend > rj) {
            out += '<span class="sqrt"><span class="sr">√</span><span class="rd">' + tsTokens(s.slice(rj + 1, rend)) + '</span></span>';
            i = rend + 1; continue;
          }
        }
        /* 无括号：取紧随其后的乘积项，如 √n、√2、√ p(1−p)/n、√ π0(1−π0)/n */
        m = /^[A-Za-z0-9\u0300-\u036f\u2080-\u209cΑ-Ωα-ω.²³¹⁰⁴⁵⁶⁷⁸⁹]+/.exec(s.slice(rj));
        if (m) {
          var rk = rj + m[0].length;
          for (;;) {
            var ck = s.charAt(rk);
            if (ck === '(' || ck === '[') {
              var ckClose = ck === '(' ? ')' : ']', d2 = 0, e2 = rk;
              for (; e2 < n; e2++) { var c4 = s.charAt(e2); if (c4 === ck) d2++; else if (c4 === ckClose) { d2--; if (d2 === 0) break; } }
              if (e2 < n && e2 > rk) { rk = e2 + 1; continue; }
              break;
            }
            if (ck === '·' || ck === '×') { rk++; continue; }
            if (ck === '/') {
              var m2 = /^\/[A-Za-z0-9\u0300-\u036f\u2080-\u209cΑ-Ωα-ω]+/.exec(s.slice(rk));
              if (m2) { rk += m2[0].length; continue; }
              var m3 = /^\/\([^()]*\)/.exec(s.slice(rk));
              if (m3) { rk += m3[0].length; continue; }
            }
            break;
          }
          out += '<span class="sqrt"><span class="sr">√</span><span class="rd">' + tsTokens(s.slice(rj, rk)) + '</span></span>';
          i = rk; continue;
        }
        out += '<span class="sr">√</span>'; i++; continue;
      }
      if (c === 'Σ') { out += '<span class="mop">Σ</span>'; i++; continue; }
      if ('=<>≤≥≠≈±×÷→'.indexOf(c) > -1) {
        out += '<span class="op">' + (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c) + '</span>'; i++; continue;
      }
      if (c === '+' || c === '−' || c === '-' || c === '*') {
        var prev = out.replace(/<[^>]+>/g, '').replace(/\s+$/, '').slice(-1);
        var unary = (c === '-' || c === '−' || c === '+') && (!prev || /[=<>(（\[,−+\-×÷√]/.test(prev));
        out += '<span class="op' + (unary ? ' op-u' : '') + '">' + (c === '-' ? '−' : tsEsc(c)) + '</span>'; i++; continue;
      }
      if (c === '/') { out += '<span class="op op-sl">/</span>'; i++; continue; }
      if (/[α-ω]/.test(c)) {
        m = /^[α-ω][0-9]{1,2}/.exec(rest);
        if (m) { out += '<i class="g">' + c + '</i><sub>' + m[0].slice(1) + '</sub>'; i += m[0].length; continue; }
        out += '<i class="g">' + c + '</i>'; i++; continue;
      }
      if (/[Α-Ω]/.test(c)) { out += '<span class="mup">' + c + '</span>'; i++; continue; }
      if (/[A-Za-z]/.test(c)) {
        m = /^[A-Za-z][A-Za-z0-9\u0300-\u036f]*/.exec(rest);
        var w = m[0], base = w.replace(/[\u0300-\u036f]/g, '');
        /* p0、H0、n1、X2 这类「字母 + 数字」在公式里是下标；P60 这类页码引用除外 */
        var dm = /^([A-Za-z])([0-9]{1,2})$/.exec(w);
        if (dm && !TS_UNIT.test(w) && !(dm[1] === 'P' && dm[2].length >= 2)) {
          out += '<i class="v">' + dm[1] + '</i><sub>' + dm[2] + '</sub>'; i += w.length; continue;
        }
        if (base.length === 1 && (!TS_UNIT.test(base) || /^[²³¹⁰⁴⁵⁶⁷⁸⁹_^]/.test(rest.slice(w.length)))) out += '<i class="v">' + w + '</i>';
        else out += '<span class="mw">' + w + '</span>';
        i += w.length; continue;
      }
      if (c === '&') { out += '&amp;'; i++; continue; }
      if (c === '<') { out += '&lt;'; i++; continue; }
      if (c === '>') { out += '&gt;'; i++; continue; }
      out += c; i++;
    }
    return out;
  }
  function tsPart(s, display) {
    s = String(s || '').trim();
    if (!s) return '';
    if (display) {
      var fr = tsFrac(s);
      if (fr) return '<span class="frac"><span class="fn">' + tsPart(fr.a, true) + '</span><span class="fd">' + tsPart(fr.b, true) + '</span></span>';
    }
    return tsTokens(s);
  }
  function tsRender(src, display) {
    var s = String(src || '').replace(/＝/g, '=').replace(/＜/g, '<').replace(/＞/g, '>').replace(/＋/g, '+').trim();
    if (display) s = s.replace(/（/g, '(').replace(/）/g, ')').replace(/【/g, '[').replace(/】/g, ']');
    if (!s) return '';
    if (display) {
      var eq = tsSplitTop(s, '=');
      if (eq.length > 1) {
        return eq.map(function (p) { return tsPart(p, true); }).join('<span class="op">=</span>');
      }
    }
    return tsPart(s, display);
  }
  var TS_UNITRE = /^(MS|SS|ν|F|χ²|df)(组间|组内|处理|区组|误差|总|回归|残差|剩余|校正)/;
  /** 「MS组间/SS组内」这类没有运算符但带统计下标缩写的片段：只向右扩展 */
  function tsUnitSpan(raw, i) {
    var n = raw.length, j = i, cjk = 0;
    while (j < n) {
      var c = raw.charAt(j);
      if (TS_STOP.indexOf(c) > -1 || c === ' ') break;
      if (tsCJK(c)) { cjk++; if (cjk > 6) break; j++; continue; }
      if (!tsMch(c, true)) break;
      j++;
    }
    return [i, j];
  }
  function tsText(s, display) {
    if (!s) return s;
    var raw = tsDecode(s);
    var STRONG = '=＝<>＜＞≤≥≠≈±×÷→√Σ';
    var hasStrong = /[=＝<>＜＞≤≥≠≈±×÷→√Σ]/.test(raw);
    if (!hasStrong && !/[_^]/.test(raw) && !/(MS|SS|ν|F|χ²|df)(组间|组内|处理|区组|误差|总|回归|残差|剩余|校正)/.test(raw)) return s;
    var out = '', i = 0, n = raw.length, last = 0;
    while (i < n) {
      var ch = raw.charAt(i);
      var isA = STRONG.indexOf(ch) > -1 || (!hasStrong && (ch === '^' || ch === '_'));
      var isU = !isA && TS_UNITRE.test(raw.slice(i));
      if (isA || isU) {
        var sp = isA ? tsSpan(raw, i, display) : tsUnitSpan(raw, i), seg = raw.slice(sp[0], sp[1]);
        if (sp[0] < last) { sp = [last, sp[1]]; seg = raw.slice(sp[0], sp[1]); }
        if (!display) {
          /* 行内公式：去掉两端悬空/不成对的运算符与括号（「8 层 = 」「→ FC7」这类残段） */
          var s0 = seg, lead = s0.length - s0.replace(/^\s+/, '').length, cutL = lead, cutR = 0, t3;
          s0 = s0.slice(lead);
          while (s0.length > 1 && /^[=＝<>＜＞≤≥≠≈±×÷→+*/]/.test(s0)) { s0 = s0.slice(1); cutL++; }
          while (s0.length > 1 && /[（）]/.test(s0.charAt(0))) {
            var ca0 = (s0.match(/（/g) || []).length, cb0 = (s0.match(/）/g) || []).length;
            if ((s0.charAt(0) === '（' && ca0 > cb0) || (s0.charAt(0) === '）' && cb0 > ca0)) { s0 = s0.slice(1); cutL++; } else break;
          }
          t3 = s0.replace(/\s+$/, ''); cutR += s0.length - t3.length; s0 = t3;
          while (s0.length > 1 && /[=＝<>＜＞≤≥≠≈±×÷→+*/−-]$/.test(s0)) { s0 = s0.slice(0, -1); cutR++; }
          while (s0.length > 1 && /[（）]/.test(s0.charAt(s0.length - 1))) {
            var ca1 = (s0.match(/（/g) || []).length, cb1 = (s0.match(/）/g) || []).length;
            if ((s0.charAt(s0.length - 1) === '）' && cb1 > ca1) || (s0.charAt(s0.length - 1) === '（' && ca1 > cb1)) { s0 = s0.slice(0, -1); cutR++; } else break;
          }
          t3 = s0.replace(/\s+$/, ''); cutR += s0.length - t3.length; s0 = t3;
          if (s0 !== seg) { sp = [sp[0] + cutL, sp[1] - cutR]; seg = s0; }
        }
        var pureOp = /^[\s=＝<>＜＞≤≥≠≈±×÷→+\-−*/]+$/.test(seg);
        if (sp[1] > sp[0] && sp[1] - sp[0] <= 90 && !pureOp &&
            (/[=＝<>＜＞≤≥≠≈±×÷→√Σ^_]/.test(seg) || TS_UNITRE.test(seg))) {
          out += tsEsc(raw.slice(last, sp[0]));
          var tight = !display && seg.replace(/\s/g, '').length <= 18;
          out += '<span class="mth' + (tight ? '' : ' mth-w') + '">' + tsRender(seg, display) + '</span>';
          last = sp[1]; i = sp[1]; continue;
        }
      }
      i++;
    }
    return out + tsEsc(raw.slice(last));
  }
  /** 把一段已转义的 HTML 里的公式文本排好（只动文本节点，跳过 code/pre/svg 等） */
  WB.typeset = function (html, display) {
    var parts = String(html == null ? '' : html).split(/(<[^>]*>)/);
    var skip = 0, out = [], SK = { code: 1, pre: 1, kbd: 1, script: 1, style: 1, svg: 1, textarea: 1 };
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (p.charAt(0) === '<' && p.charAt(p.length - 1) === '>') {
        var m = /^<\s*(\/?)\s*([a-zA-Z0-9]+)/.exec(p);
        var tag = m ? m[2].toLowerCase() : '';
        if (SK[tag]) {
          if (m[1]) skip = Math.max(0, skip - 1);
          else if (p.slice(-2) !== '/>') skip++;
        }
        out.push(p);
      } else {
        out.push(skip > 0 ? p : tsText(p, display));
      }
    }
    return out.join('');
  };
  /** 独立成行的纯公式判定（用于居中成块） */
  WB.isFormulaBlock = function (plain) {
    var t = String(plain == null ? '' : plain).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/==([^=]+)==/g, '$1').trim();
    if (!t || t.length > 64 || !/[=＝]/.test(t)) return false;
    if (/[，。；：、！？,;!?]/.test(t)) return false;
    if (/[「」『』《》]/.test(t)) return false;
    if (/<[a-zA-Z\/]/.test(t)) return false;
    var cjk = (t.match(/[\u4e00-\u9fa5]/g) || []).length;
    if (cjk > 8) return false;
    /* 至少要有数字或拉丁字母/希腊字母；纯中文名的公式（组距 = 全距/组数）需带运算符号 */
    return /[A-Za-z0-9Α-Ωα-ω]/.test(t) || /[\/×÷√Σ²³^_]/.test(t);
  };
  /** 给无标记知识点自动高亮标签里的术语（最多 10 处、每词最多 2 次，只动文本节点）
      v1.5.274：① 跳过公式/代码区（.tex-m/.katex/.mth 等），不把 <mark> 插进 TeX 里拆断 \(...\)；
      ② 中文术语紧跟在实词后不算命中（「总变异分解为」不再把「变异｜分解」标成「变异分解」）；
      ③ 英文缩写按词边界匹配（LINE 不再命中 Linear 里的 Line） */
  WB.hlTerms = function (html, terms) {
    if (!terms || !terms.length) return html;
    var list = terms.slice().sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp(list.map(function (t) { return String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'gi');
    var parts = String(html == null ? '' : html).split(/(<[^>]*>)/);
    var stack = [], skip = 0, out = [], used = {}, left = 10;
    var SK = { code: 1, pre: 1, kbd: 1, script: 1, style: 1, svg: 1, textarea: 1, mark: 1, strong: 1, b: 1, em: 1, i: 1, sub: 1, sup: 1, a: 1 };
    var VOID = { br: 1, hr: 1, img: 1, input: 1, meta: 1, link: 1, wbr: 1 };
    var SKC = /(^|\s)(tex-m|katex|mth|mth-blk|hl|hl-y|k-hl|term|qm)(\s|$)/;
    /* 允许紧贴在术语前面的虚词/动词；其余汉字视为与术语连成一个词，不命中 */
    var OKB = '的地得和与及或在是为对把被将用按由从自经向往于以如称叫即属等之其该各每某种类有无不未非可能须需应会要中上下内外前后时当若则就都也又还而但并且因所让使令给跟同较至到据依凭靠通着了吗呢吧啊做作取求算看选设一二三四五六七八九十这那此些个条项样值例式法步层次倍约近超小于大高低多少几数';
    function isCJK(c) { return c >= '\u4e00' && c <= '\u9fff'; }
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (p.charAt(0) === '<' && p.charAt(p.length - 1) === '>') {
        var m = /^<\s*(\/?)\s*([a-zA-Z0-9]+)/.exec(p);
        var tag = m ? m[2].toLowerCase() : '';
        if (m && !m[1]) {
          var selfClose = p.slice(-2) === '/>' || !!VOID[tag];
          var cls = (p.match(/class\s*=\s*["']([^"']*)["']/) || [])[1] || '';
          var sk = !selfClose && !!(SK[tag] || (cls && SKC.test(cls)));
          if (!selfClose) stack.push(sk);
          if (sk) skip++;
        } else if (m && m[1]) {
          if (stack.length && stack.pop()) skip = Math.max(0, skip - 1);
        }
        out.push(p);
      } else if (skip > 0 || left <= 0) {
        out.push(p);
      } else {
        out.push(p.replace(re, function (hit, off, whole) {
          var key = hit.toLowerCase();
          if (left <= 0 || (used[key] || 0) >= 2) return hit;
          var prev = whole.charAt(off - 1), next = whole.charAt(off + hit.length);
          if (/^[A-Za-z0-9]/.test(hit) && /[A-Za-z0-9_]/.test(prev)) return hit;
          if (/[A-Za-z0-9_]$/.test(hit) && /[A-Za-z0-9_]/.test(next)) return hit;
          if (isCJK(hit.charAt(0)) && isCJK(prev) && OKB.indexOf(prev) < 0) return hit;
          if ((next === '为' || next === '成') && /[解析计断较验择价]/.test(hit.slice(-1))) return hit;
          used[key] = (used[key] || 0) + 1; left--;
          return '<mark class="term">' + hit + '</mark>';
        }));
      }
    }
    return out.join('');
  };
  WB.pct = function (a, b) { return b ? Math.round((a / b) * 100) : 0; };
  WB.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  WB.fmtDate = function (ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + WB.pad(d.getMonth() + 1) + '-' + WB.pad(d.getDate()) +
      ' ' + WB.pad(d.getHours()) + ':' + WB.pad(d.getMinutes());
  };
  WB.fmtDay = function (ts) {
    var d = new Date(ts);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  };
  WB.slug = function (s) {
    return String(s).replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80);
  };
  WB.toast = function (msg, ms) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div'); el.className = 'toast';
      /* 内联关键样式：部分页面未引入 style.css，避免提示条变成裸文字 */
      el.style.cssText = 'position:fixed;left:50%;bottom:92px;transform:translate(-50%,22px);' +
        'background:#0f172a;color:#fff;padding:11px 20px;border-radius:999px;font-size:13.5px;' +
        'font-weight:650;box-shadow:0 12px 32px rgba(15,23,42,.28);opacity:0;pointer-events:none;' +
        'z-index:9999;max-width:90vw;text-align:center;transition:opacity .26s ease,transform .34s cubic-bezier(.22,1,.36,1)';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%, 0)';
    clearTimeout(WB._tt);
    WB._tt = setTimeout(function () {
      el.classList.remove('on');
      el.style.opacity = '0';
      el.style.transform = 'translate(-50%, 22px)';
    }, ms || 2000);
  };

  /* ---------------- 本地存储 ---------------- */
  var K = { prog: 'medilearn.progress.v1', wrong: 'medilearn.wrong.v1', fav: 'medilearn.fav.v1', log: 'medilearn.quizlog.v1', theme: 'medilearn.theme', days: 'medilearn.days.v1' };

  function read(key, dft) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : dft; } catch (e) { return dft; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 隐私模式忽略 */ }
  }

  WB.store = {
    /* 学习进度：{ [sid]: { [kid]: ts } } */
    progress: function () { return read(K.prog, {}); },
    isLearned: function (sid, kid) { var p = read(K.prog, {}); return !!(p[sid] && p[sid][kid]); },
    setLearned: function (sid, kid, on) {
      var p = read(K.prog, {});
      p[sid] = p[sid] || {};
      if (on === false) delete p[sid][kid]; else p[sid][kid] = Date.now();
      write(K.prog, p);
      return !!(p[sid] && p[sid][kid]);
    },
    toggleLearned: function (sid, kid) { return WB.store.setLearned(sid, kid, !WB.store.isLearned(sid, kid)); },
    learnedCount: function (sid) {
      var p = read(K.prog, {});
      return p[sid] ? Object.keys(p[sid]).length : 0;
    },
    subjectPct: function (sid) {
      var s = WB.getSubject(sid);
      return s ? WB.pct(WB.store.learnedCount(sid), s._count.knowledge) : 0;
    },
    /* 做题记录 */
    log: function () { return read(K.log, []); },
    addLog: function (rec) {
      var l = read(K.log, []);
      rec.ts = Date.now();
      l.unshift(rec);
      write(K.log, l.slice(0, 300));
      /* 单独记录「有学习行为的日期」，用于连续天数统计。
         quizlog 只保留最近 300 条，刷得多时几天就滚完，不能用来算连击。 */
      var ds = read(K.days, []);
      var today = new Date().toDateString();
      if (ds[ds.length - 1] !== today) {
        ds.push(today);
        write(K.days, ds.slice(-400));
      }
      return rec;
    },
    /* 连续学习天数：从今天往回数，遇到断档即停 */
    streak: function () {
      var ds = read(K.days, []);
      var set = {};
      ds.forEach(function (x) { set[x] = 1; });
      var d = new Date();
      /* 今天尚未学习不算断档：从昨天往回数。连续两天没学才归零，
         避免用户早上打开页面看到「连续 0 天」而误以为记录丢失。 */
      if (!set[d.toDateString()]) d.setDate(d.getDate() - 1);
      var n = 0;
      while (set[d.toDateString()]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    /* 累计已学知识点 */
    learnedTotal: function () {
      var p = read(K.prog, {}), n = 0;
      Object.keys(p).forEach(function (sid) { n += Object.keys(p[sid] || {}).length; });
      return n;
    },
    /* 待复习错题数 */
    wrongCount: function () { return Object.keys(read(K.wrong, {})).length; },
    /* 错题本 */
    wrong: function () { return read(K.wrong, {}); },
    addWrong: function (q) {
      var w = read(K.wrong, {});
      var it = w[q.uid] || { times: 0, firstTs: Date.now() };
      it.times++;
      it.ts = Date.now();
      it.revOk = 0; delete it.revTs;   /* 再次答错：复习计划从今天重新计时 */
      it.uid = q.uid; it.subjectId = q.subjectId; it.subjectName = q.subjectName;
      it.kid = q.kid; it.kTitle = q.kTitle; it.chapterTitle = q.chapterTitle;
      it.stem = q.stem; it.type = q.type; it.options = q.options || null;
      it.answer = q.answer; it.explain = q.explain || '';
      it.myAnswer = q.myAnswer;
      w[q.uid] = it;
      write(K.wrong, w);
    },
    removeWrong: function (uid) {
      var w = read(K.wrong, {});
      if (w[uid]) { delete w[uid]; write(K.wrong, w); }
    },
    wrongList: function () {
      var w = read(K.wrong, {}), out = [];
      for (var k in w) out.push(w[k]);
      out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      return out;
    },
    /* 错题复习（遗忘曲线）：错误次数越多间隔越长（1/2/4/7/15 天），复习答对一次再延长一档；
       再次答错由 addWrong 重置。到期即视为「今日待复习」。 */
    wrongIntervalDays: function (w) {
      var IV = [1, 2, 4, 7, 15];
      var step = Math.min(Math.max(((w && w.times || 1) - 1) + (w && w.revOk || 0), 0), IV.length - 1);
      return IV[step];
    },
    wrongDueAt: function (w) {
      var base = Math.max((w && w.ts) || 0, (w && w.revTs) || 0);
      return base + WB.store.wrongIntervalDays(w) * 86400000;
    },
    wrongDue: function (w, now) { return WB.store.wrongDueAt(w) <= (now || Date.now()); },
    wrongDueList: function (now) {
      return WB.store.wrongList().filter(function (w) { return WB.store.wrongDue(w, now); });
    },
    /* 错题复习答对一次：记录复习时间与答对次数，下次到期时间顺延一档 */
    markWrongReviewed: function (uid) {
      var w = read(K.wrong, {});
      if (!w[uid]) return false;
      w[uid].revTs = Date.now();
      w[uid].revOk = (w[uid].revOk || 0) + 1;
      write(K.wrong, w);
      return true;
    },
    /* 收藏夹：{ [uid]: 题目快照 }。与错题本分开存储，重置进度不会清空收藏。 */
    fav: function () { return read(K.fav, {}); },
    isFav: function (uid) { return !!read(K.fav, {})[uid]; },
    addFav: function (q) {
      var f = read(K.fav, {});
      f[q.uid] = {
        uid: q.uid,
        subjectId: q.subjectId || '',
        subjectName: q.subjectName || '',
        kid: q.kid || '',
        kTitle: q.kTitle || '',
        chapterTitle: q.chapterTitle || '',
        stem: q.stem || '',
        type: q.type || 'single',
        options: q.options || null,
        answer: q.answer,
        explain: q.explain || '',
        source: q.source || '',
        ts: Date.now()
      };
      write(K.fav, f);
      return f[q.uid];
    },
    removeFav: function (uid) {
      var f = read(K.fav, {});
      if (f[uid]) { delete f[uid]; write(K.fav, f); }
    },
    toggleFav: function (q) {
      if (WB.store.isFav(q.uid)) { WB.store.removeFav(q.uid); return false; }
      WB.store.addFav(q);
      return true;
    },
    favList: function () {
      var f = read(K.fav, {}), out = [];
      for (var k in f) out.push(f[k]);
      out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      return out;
    },
    favCount: function () { return Object.keys(read(K.fav, {})).length; },
    reset: function () {
      write(K.prog, {}); write(K.wrong, {}); write(K.log, []);
    }
  };

  /* ---------------- 主题 ---------------- */
  WB.applyTheme = function (t) {
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    try { localStorage.setItem(K.theme, t); } catch (e) {}
    var b = document.querySelector('[data-theme-btn]');
    if (b) {
      b.textContent = '◑';
      b.title = t === 'dark' ? '切换到浅色' : '切换到深色';
      b.setAttribute('aria-label', b.title);
    }
  };
  WB.initTheme = function () {
    var saved = null;
    try { saved = localStorage.getItem(K.theme); } catch (e) {}
    var t = saved || 'light';
    WB.applyTheme(t);
    var b = document.querySelector('[data-theme-btn]');
    if (b) b.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      /* 走用户偏好的保存逻辑：同步写入 medilearn.prefs.v1 与账号，刷新后不再回到旧主题 */
      if (WB.userMenu && WB.userMenu.savePrefs) {
        WB.userMenu.savePrefs({ theme: next });
        WB.userMenu.applyTheme(next);
      } else {
        WB.applyTheme(next);
      }
    });
  };
  // 首屏防闪：尽早设置
  (function () {
    try {
      var t = localStorage.getItem(K.theme) || 'light';
      document.documentElement.setAttribute('data-theme', t);
    } catch (e) { document.documentElement.setAttribute('data-theme', 'light'); }
  })();

  /* ---------------- 站点外壳（页头 / 页脚） ---------------- */
  /* 主导航：AI → 学习 → 刷题 → 资料 → 考前速记 → 我的。
     健身入口放在首页英雄区按钮（v1.5.262），顶部导航不放，避免过挤；题库/关于等次级入口分别收进「刷题」与页脚。 */
  var NAV = [
    { href: 'ai.html', label: '✦ AI', key: 'ai' },
    { href: 'subjects.html', label: '学习', key: 'subjects' },
    { href: 'drill.html', label: '刷题', key: 'drill' },
    { href: 'materials.html', label: '资料库', key: 'materials' },
    { href: 'mn/index.html', label: '考前速记', key: 'mn' },
    { href: 'wrongbook.html', label: '我的', key: 'me' }
  ];
  WB.mountChrome = function (active) {
    /* doc/<科目>/ 这类子目录页要回退两级，否则导航链接会 404 */
    var B = /\/doc\/[^/]+\//.test(location.pathname) ? '../../'
          : /\/mn\//.test(location.pathname) ? '../'
          : '';
    WB.BASE = B;
    var hdr = document.querySelector('[data-hdr]');
    if (hdr) {
      var links = NAV.map(function (n) {
        var cls = [];
        if (n.key === active) cls.push('on');
        if (n.key === 'drill') cls.push('nav-drill');
        if (n.key === 'ai') cls.push('ai');
        return '<a href="' + B + n.href + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' + n.label + '</a>';
      }).join('');
      hdr.innerHTML =
        '<div class="wrap hdr-in">' +
        '<a class="logo" href="' + B + 'index.html"><span class="logo-mark">✚</span><span>MediLearn</span></a>' +
        '<form class="hdr-find" action="' + B + 'search.html" method="get" role="search">' +
          '<input type="search" name="q" placeholder="搜索知识点、章节…" aria-label="搜索知识点" autocomplete="off">' +
          '<button type="submit" aria-label="搜索">⌕</button>' +
        '</form>' +
        '<a class="hdr-find-btn" href="' + B + 'search.html" title="搜索知识点" aria-label="搜索知识点">⌕</a>' +
        '<nav class="nav" id="site-nav" data-nav>' + links + '</nav>' +
        '<div class="hdr-tools">' +
        '<button class="icon-btn" data-theme-btn title="切换主题" aria-label="切换主题">◑</button>' +
        '<button class="icon-btn" data-logout-btn title="退出登录" aria-label="退出登录">⏻</button>' +
        '<a class="hdr-dl" href="' + B + 'download.html" data-desktop-dl title="下载 Windows 桌面版（离线可用）" aria-label="下载 Windows 桌面版">' +
          '<span class="hdr-dl-i">⤓</span><span class="hdr-dl-t">桌面版</span>' +
        '</a>' +
        '<button class="icon-btn menu-btn" data-menu-btn title="菜单" aria-label="打开菜单" aria-expanded="false" aria-controls="site-nav">☰</button>' +
        '</div></div>';
      /* ---------- 移动端底部标签栏 ---------- */
      if (!document.querySelector('.tabbar')) {
        var pageName = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
        var TABS = [
          { href: 'index.html', label: '首页', ico: '⌂', match: ['index'] },
          { href: 'subjects.html', label: '学习', ico: '▦', match: ['subjects', 'subject', 'knowledge'] },
          { href: 'drill.html', label: '刷题', ico: '✎', match: ['drill', 'bank', 'quiz'] },
          { href: 'materials.html', label: '资料库', ico: '▤', match: ['materials'] },
          { href: 'wrongbook.html', label: '我的', ico: '✦', match: ['wrongbook'] }
        ];
        var wrongN = 0;
        try { wrongN = (WB.store.wrongList() || []).length; } catch (e) {}
        var tb = document.createElement('nav');
        tb.className = 'tabbar';
        tb.setAttribute('aria-label', '主导航');
        tb.innerHTML = TABS.map(function (t) {
          var on = t.match.indexOf(pageName) > -1;
          var badge = (t.href === 'wrongbook.html' && wrongN)
            ? '<i class="tb-badge">' + (wrongN > 99 ? '99+' : wrongN) + '</i>' : '';
          return '<a class="tb' + (on ? ' on' : '') + '" href="' + t.href + '"' +
            (on ? ' aria-current="page"' : '') + '>' +
            '<span class="tb-ico">' + t.ico + '</span>' +
            '<span class="tb-label">' + t.label + '</span>' + badge + '</a>';
        }).join('');
        document.body.appendChild(tb);
        document.body.classList.add('has-tabbar');
      }

      var mb = hdr.querySelector('[data-menu-btn]'), nav = hdr.querySelector('[data-nav]');
      if (mb && nav) {
        var scrim = document.createElement('div');
        scrim.className = 'nav-scrim';
        document.body.appendChild(scrim);
        var setNav = function (open) {
          nav.classList.toggle('open', open);
          scrim.classList.toggle('on', open);
          document.body.classList.toggle('nav-lock', open);
          mb.setAttribute('aria-expanded', open ? 'true' : 'false');
          mb.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
          mb.textContent = open ? '✕' : '☰';
        };
        mb.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
        scrim.addEventListener('click', function () { setNav(false); });
        nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
        window.addEventListener('resize', function () { if (window.innerWidth > 760) setNav(false); });
        window.addEventListener('orientationchange', function () { setNav(false); });
      }
      var lb = hdr.querySelector('[data-logout-btn]');
      if (lb) lb.addEventListener('click', function () {
        var days = WB.auth ? WB.auth.daysLeft() : 0;
        WB.confirm({
          title: '退出登录',
          desc: '退出后需要重新输入访问密钥。' +
            (days ? '（当前登录状态原本还将保持 ' + days + ' 天）' : ''),
          ok: '退出',
          cancel: '再想想',
          onOk: function () {
            if (WB.auth) WB.auth.logout();
            location.replace('login.html');
          }
        });
      });

      /* 界面国际化：英文时替换全站文案（词典见 data/i18n-en.js） */
      (function () {
        if (WB.i18n) { WB.i18n.apply(); return; }
        var s = document.createElement('script');
        s.src = B + 'js/i18n.js';
        document.head.appendChild(s);
      })();

      /* 个人中心菜单：接管右上角按钮（有账号时显示头像与设置项） */
      (function () {
        if (WB.userMenu) { WB.userMenu.mount(); return; }
        var s = document.createElement('script');
        s.src = B + 'js/user-menu.js';
        s.onload = function () { if (WB.userMenu) WB.userMenu.mount(); };
        document.head.appendChild(s);
      })();

      /* 学习数据云端同步：仅对邮箱账号生效 */
      (function () {
        if (WB.cloudSync) return;
        var s = document.createElement('script');
        s.src = B + 'js/cloud-sync.js';
        document.head.appendChild(s);
      })();

      /* 内测成员每日欢迎页 */
      (function () {
        if (window.__betaWelcome) return;
        var s = document.createElement('script');
        s.src = B + 'js/beta-welcome.js';
        document.head.appendChild(s);
      })();

      /* 实名补全提醒：未填真实姓名/年级的用户每天提醒一次 */
      (function () {
        if (window.__rnPrompt) return;
        var s = document.createElement('script');
        s.src = B + 'js/realname-prompt.js';
        document.head.appendChild(s);
      })();
    }
    var ftr = document.querySelector('[data-ftr]');
    if (ftr) {
      var st = WB.stats();
      var col = function (title, links) {
        return '<div class="ftr-col"><h4>' + title + '</h4>' +
          links.map(function (l) {
            return '<a href="' + l[1] + '"' + (l[2] ? ' ' + l[2] : '') + '>' + l[0] + '</a>';
          }).join('') + '</div>';
      };
      ftr.innerHTML =
        '<div class="wrap">' +
          '<div class="ftr-grid">' +
            '<div class="ftr-brand">' +
              '<a class="logo" href="index.html"><span class="logo-mark">✚</span><span>MediLearn</span></a>' +
              '<p>把课程资料整理成结构化知识点，配自测题与错题本，' +
                '串起「看 → 练 → 回顾 → 带走」的学习闭环。</p>' +
              '<div class="ftr-stat">' + st.subjects + ' 个科目 · ' + st.knowledge + ' 个知识点 · ' + st.quiz + ' 道题</div>' +
            '</div>' +
            col('学习', [
              ['总览', 'index.html'],
              ['全部科目', 'subjects.html'],
              ['题库总览', 'bank.html'],
              ['错题本', 'wrongbook.html'],
              ['我的收藏', 'favorites.html'],
              ['使用教程', 'guide.html']
            ]) +
            col('资料', [
              ['资料库', 'materials.html'],
              ['更新日志', '#changelog'],
              ['隐私政策', 'privacy.html'],
              ['安装到桌面', '#install', 'data-pwa-install'],
              ['关于本站', 'about.html']
            ]) +
            '<div class="ftr-col"><h4>联系</h4>' +
              '<a href="contact.html" title="给管理员留言">联系管理员</a>' +
              '<span class="ftr-note">问题反馈 · 内容纠错 · 功能建议</span>' +
              '<span class="ftr-note">本站仅作学习交流使用</span>' +
            '</div>' +
          '</div>' +
          '<div class="ftr-bottom">' +
            '<span>© ' + new Date().getFullYear() + ' MediLearn · 医学学习站</span>' +
            '<span>知识点整理自课程资料，仅供复习参考</span>' +
          '</div>' +
        '</div>';
    }
    WB.initTheme();
  };

  /* ---------------- 进度环 ---------------- */
  WB.ring = function (pct, opts) {
    opts = opts || {};
    var size = opts.size || 52, sw = opts.sw || 5, color = opts.color || 'var(--brand)';
    var r = (size - sw) / 2, c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    var uid = 'g' + Math.random().toString(36).slice(2, 8);
    return '<div class="ring' + (opts.lg ? ' ring-lg' : '') + '" style="width:' + size + 'px;height:' + size + 'px;flex:0 0 ' + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '">' +
      '<defs><linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + color + '"/><stop offset="100%" stop-color="' + color + '" stop-opacity=".55"/>' +
      '</linearGradient></defs>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--surface-3)" stroke-width="' + sw + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#' + uid + ')" stroke-width="' + sw +
      '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"/>' +
      '</svg><div class="ring-txt">' + pct + '%</div></div>';
  };

  /* ---------------- 内容块渲染 ---------------- */
  WB.renderBlocks = function (blocks) {
    if (!blocks) return '';
    return blocks.map(function (b) {
      switch (b.type) {
        case 'h':
          return '<h' + (b.level || 3) + ' id="' + WB.esc(b.id || WB.slug(b.text)) + '">' + WB.rich(b.text) + '</h' + (b.level || 3) + '>';
        case 'p':
          /* 独立成行的纯公式 → 居中公式块（分式上下堆叠） */
          if (WB.isFormulaBlock(b.text)) return '<div class="mth-blk">' + WB.rich(b.text, { display: true }) + '</div>';
          return '<p>' + WB.rich(b.text) + '</p>';
        case 'list':
        case 'ul':
          var tag = b.ordered ? 'ol' : 'ul';
          return '<' + tag + '>' + (b.items || []).map(function (i) { return '<li>' + WB.rich(i) + '</li>'; }).join('') + '</' + tag + '>';
        case 'tip':
          /* 速记类提示（记忆锚点 / 口诀 / 考点提示）→ 绿色提示框；此前该类型块未被渲染，内容会丢失 */
          return '<div class="note note-tip note-tipblk"><div class="note-t">💡 速记提示</div><div class="note-body">' + WB.rich(b.text) + '</div></div>';
        case 'table':
          return '<div class="blk-table"><table>' +
            (b.head ? '<thead><tr>' + b.head.map(function (h) { return '<th>' + WB.rich(h) + '</th>'; }).join('') + '</tr></thead>' : '') +
            '<tbody>' + (b.rows || []).map(function (r) {
              return '<tr>' + r.map(function (c) { return '<td>' + WB.rich(c) + '</td>'; }).join('') + '</tr>';
            }).join('') + '</tbody></table></div>';
        case 'note':
          var icons = { info: 'ℹ', tip: '✓', warn: '⚠', key: '★' };
          var v = b.variant || 'info';
          return '<div class="note note-' + v + '"><div class="note-t">' + (icons[v] || 'ℹ') + ' ' + WB.esc(b.title || '提示') +
            '</div>' + WB.rich(b.text) + '</div>';
        case 'terms':
          return '<div class="term-grid">' + (b.items || []).map(function (t) {
            return '<div class="term">' + (t.en ? '<div class="term-en">' + WB.esc(t.en) + '</div>' : '') +
              '<div class="term-cn">' + WB.rich(t.cn) + '</div>' +
              (t.note ? '<div class="term-no">' + WB.rich(t.note) + '</div>' : '') + '</div>';
          }).join('') + '</div>';
        case 'kv':
          return '<div class="kv">' + (b.items || []).map(function (i) {
            return '<div class="kv-row"><div class="kv-k">' + WB.rich(i.k) + '</div><div>' + WB.rich(i.v) + '</div></div>';
          }).join('') + '</div>';
        case 'svg':
          return '<figure class="fig">' + b.svg + (b.caption ? '<figcaption>' + WB.esc(b.caption) + '</figcaption>' : '') + '</figure>';
        case 'img':
        case 'figure':
          return '<figure class="fig fig-img"><img loading="lazy" decoding="async" src="' + WB.esc(b.src) + '" alt="' + WB.esc(b.alt || b.caption || '') + '"' +
            (b.w && b.h ? ' width="' + b.w + '" height="' + b.h + '"' : '') + '>' +
            (b.caption ? '<figcaption>' + WB.rich(b.caption) + '</figcaption>' : '') + '</figure>';
        case 'code':
          return '<div class="blk-table"><pre style="margin:0;padding:14px 16px;font-family:var(--font-mono);font-size:13px;overflow:auto"><code>' + WB.esc(b.text) + '</code></pre></div>';
        case 'quote':
          return '<blockquote style="margin:0 0 18px;padding:10px 18px;border-left:3px solid var(--border-2);color:var(--text-2)">' + WB.rich(b.text) + '</blockquote>';
        case 'viz':
          return '<div class="viz-slot" data-viz="' + WB.esc(b.kind) + '"></div>';
        default:
          return '';
      }
    }).join('');
  };

  /* 从内容块提取目录（h3） */
  WB.outline = function (blocks) {
    var out = [];
    (blocks || []).forEach(function (b) {
      if (b.type === 'h' && (b.level || 3) === 3) out.push({ id: b.id || WB.slug(b.text), text: b.text });
    });
    return out;
  };

  /* ---------------- Markdown 导出 ---------------- */
  function blocksToMd(blocks) {
    var L = [];
    (blocks || []).forEach(function (b) {
      switch (b.type) {
        case 'h': L.push('', '#'.repeat(b.level || 3) + ' ' + plain(b.text), ''); break;
        case 'p': L.push(plain(b.text), ''); break;
        case 'list':
        case 'ul':
          (b.items || []).forEach(function (i, idx) { L.push((b.ordered ? (idx + 1) + '. ' : '- ') + plain(i)); });
          L.push(''); break;
        case 'tip':
          L.push('> **速记提示**：' + plain(b.text), ''); break;
        case 'table':
          if (b.head) { L.push('| ' + b.head.map(plain).join(' | ') + ' |'); L.push('|' + b.head.map(function () { return ' --- '; }).join('|') + '|'); }
          (b.rows || []).forEach(function (r) { L.push('| ' + r.map(plain).join(' | ') + ' |'); });
          L.push(''); break;
        case 'note':
          L.push('> **' + (b.title || '提示') + '**：' + plain(b.text), ''); break;
        case 'terms':
          (b.items || []).forEach(function (t) {
            L.push('- **' + (t.en || t.cn) + '**' + (t.en ? ' — ' + t.cn : '') + (t.note ? '（' + t.note + '）' : ''));
          });
          L.push(''); break;
        case 'kv':
          (b.items || []).forEach(function (i) { L.push('- **' + plain(i.k) + '**：' + plain(i.v)); });
          L.push(''); break;
        case 'svg': L.push('> [图示] ' + (b.caption || ''), ''); break;
        case 'img': case 'figure': L.push('> [图片] ' + (b.caption || b.alt || b.src || ''), ''); break;
        case 'code': L.push('```', b.text, '```', ''); break;
        case 'quote': L.push('> ' + plain(b.text), ''); break;
        case 'viz': L.push('> [交互图示] 见网页版', ''); break;
      }
    });
    return L.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function plain(s) {
    return String(s == null ? '' : s)
      .replace(/<br\s*\/?>/g, ' ')
      .replace(/\[\[([^\]]+)\]\]/g, '`$1`')
      .replace(/\*\*([^*]+)\*\*/g, '**$1**');
  }
  WB.knowledgeToMd = function (k, opt) {
    opt = opt || {};
    var L = [];
    L.push('# ' + k.title);
    L.push('');
    L.push('> 科目：' + k.subjectName + ' ｜ 章节：' + k.chapterTitle + (k.tags && k.tags.length ? ' ｜ 标签：' + k.tags.join('、') : ''));
    L.push('');
    if (k.summary) { L.push('**概要**：' + plain(k.summary), ''); }
    L.push('---', '');
    L.push(blocksToMd(k.content));
    if (opt.withQuiz && (k.quiz || []).length) {
      L.push('', '---', '', '## 自测练习', '');
      k.quiz.forEach(function (q, i) {
        L.push('**' + (i + 1) + '. ' + plain(q.stem) + '**');
        if (q.options) q.options.forEach(function (o, oi) { L.push('- ' + 'ABCDEF'[oi] + '. ' + plain(o)); });
        L.push('');
      });
      L.push('## 参考答案', '');
      k.quiz.forEach(function (q, i) {
        L.push((i + 1) + '. **' + fmtAnswer(q) + '**' + (q.explain ? ' — ' + plain(q.explain) : ''));
      });
    }
    L.push('', '---', '', '_本文档由 MediLearn 医学学习站导出_');
    return L.join('\n');
  };
  WB.subjectToMd = function (s, opt) {
    opt = opt || {};
    var L = ['# ' + s.name + ' · 知识点全册', '', '> ' + (s.desc || ''), '',
      '- 章节数：' + s._count.chapters, '- 知识点：' + s._count.knowledge, '- 练习题：' + s._count.quiz, '', '---', ''];
    s.chapters.forEach(function (ch, ci) {
      L.push('', '# 第 ' + (ci + 1) + ' 章　' + ch.title, '');
      if (ch.desc) L.push('_' + plain(ch.desc) + '_', '');
      (ch.knowledge || []).forEach(function (k, ki) {
        L.push('', '## ' + (ci + 1) + '.' + (ki + 1) + '　' + k.title, '');
        if (k.summary) L.push('**概要**：' + plain(k.summary), '');
        L.push(blocksToMd(k.content));
        if (opt.withQuiz && (k.quiz || []).length) {
          L.push('', '### 自测练习', '');
          k.quiz.forEach(function (q, i) {
            L.push('**' + (i + 1) + '. ' + plain(q.stem) + '**');
            if (q.options) q.options.forEach(function (o, oi) { L.push('- ' + 'ABCDEF'[oi] + '. ' + plain(o)); });
            L.push('');
          });
          L.push('### 参考答案', '');
          k.quiz.forEach(function (q, i) {
            L.push((i + 1) + '. **' + fmtAnswer(q) + '**' + (q.explain ? ' — ' + plain(q.explain) : ''));
          });
        }
        L.push('', '---');
      });
    });
    L.push('', '_本册由 MediLearn 医学学习站导出_');
    return L.join('\n');
  };
  WB.fmtAnswer = fmtAnswer;
  function fmtAnswer(q) {
    if (q.type === 'single') return 'ABCDEF'[(q.answer || 0)];
    if (q.type === 'multiple') return (q.answer || []).map(function (i) { return 'ABCDEF'[i]; }).join('');
    if (q.type === 'judge') return q.answer ? '正确' : '错误';
    return (q.answer || []).join(' / ');
  }

  WB.download = function (filename, text, mime) {
    var type = mime || 'text/markdown;charset=utf-8';
    var head = /html/i.test(type) ? '' : '\ufeff';
    var blob = new Blob([head + text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 300);
  };
  WB.copy = function (text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { WB.toast(okMsg || '已复制到剪贴板'); },
        function () { WB.toast('复制失败，请手动选择'); });
    } else { WB.toast('当前环境不支持自动复制'); }
  };

  /* ---------------- 全站搜索 ---------------- */
  WB.search = function (q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return [];
    var res = [];
    _subjects.forEach(function (s) {
      s.chapters.forEach(function (ch) {
        (ch.knowledge || []).forEach(function (k) {
          var hay = (k.title + ' ' + (k.summary || '') + ' ' + (k.tags || []).join(' ') + ' ' +
            JSON.stringify(k.content || [])).toLowerCase();
          if (hay.indexOf(q) > -1) {
            var i = hay.indexOf(q);
            res.push({ subject: s, k: k, snippet: makeSnippet(hay, i) });
          }
        });
      });
    });
    return res.slice(0, 40);
  };
  function makeSnippet(hay, i) {
    var a = Math.max(0, i - 26), b = Math.min(hay.length, i + 46);
    return (a > 0 ? '…' : '') + hay.slice(a, b).replace(/[{}[\]"]/g, ' ').replace(/\s+/g, ' ') + (b < hay.length ? '…' : '');
  }

  /* ---------------- 遮罩显隐 ----------------
     .mask 默认 opacity:0 / pointer-events:none，必须加上 .on 才可见可点。
     仅用 requestAnimationFrame 会在 rAF 被节流时（后台标签页、省电模式、
     打印、部分引擎）导致弹窗永远不显示，故用 setTimeout 兜底。 */
  function showMask(mask) {
    var done = false;
    function on() { if (done) return; done = true; mask.classList.add('on'); }
    requestAnimationFrame(on);
    setTimeout(on, 60);
  }

  /* ---------------- 下载选择弹窗 ---------------- */
  WB.downloadModal = function (title, opts) {
    // opts: [{icon, label, desc, run}]
    var mask = document.createElement('div');
    mask.className = 'mask';
    mask.innerHTML = '<div class="modal"><h3>' + WB.esc(title) + '</h3>' +
      '<p class="small muted">选择导出方式。Markdown 便于二次编辑与导入笔记软件；打印可另存为 PDF。</p>' +
      '<div data-opts></div><div class="mt-3 row" style="justify-content:flex-end"><button class="btn" data-close>取消</button></div></div>';
    var box = mask.querySelector('[data-opts]');
    opts.forEach(function (o, i) {
      var d = document.createElement('div');
      d.className = 'dl-opt';
      d.innerHTML = '<div class="dl-ico">' + o.icon + '</div><div style="min-width:0"><div style="font-weight:700">' + WB.esc(o.label) +
        '</div><div class="small muted">' + WB.esc(o.desc) + '</div></div>';
      d.addEventListener('click', function () { mask.remove(); o.run(); });
      box.appendChild(d);
    });
    mask.querySelector('[data-close]').addEventListener('click', function () { mask.remove(); });
    mask.addEventListener('click', function (e) { if (e.target === mask) mask.remove(); });
    document.body.appendChild(mask);
    showMask(mask);
  };

  /* ---------------- 通用确认弹窗 ---------------- */
  WB.confirm = function (opts) {
    opts = opts || {};
    var mask = document.createElement('div');
    mask.className = 'mask';
    mask.innerHTML = '<div class="modal"><h3>' + WB.esc(opts.title || '请确认') + '</h3>' +
      (opts.desc ? '<p class="small muted">' + WB.esc(opts.desc) + '</p>' : '') +
      '<div class="mt-3 row" style="justify-content:flex-end">' +
      '<button class="btn" data-no>' + WB.esc(opts.cancel || '取消') + '</button>' +
      '<button class="btn btn-primary" data-yes>' + WB.esc(opts.ok || '确定') + '</button>' +
      '</div></div>';
    function close() {
      mask.classList.remove('on');
      setTimeout(function () { if (mask.parentNode) mask.remove(); }, 260);
    }
    mask.querySelector('[data-no]').addEventListener('click', close);
    mask.querySelector('[data-yes]').addEventListener('click', function () {
      close();
      if (opts.onOk) opts.onOk();
    });
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
    document.body.appendChild(mask);
    showMask(mask);
    var y = mask.querySelector('[data-yes]');
    if (y) y.focus();
  };

  /* ---------------- 面包屑 ---------------- */
  WB.crumb = function (items) {
    return '<div class="crumb">' + items.map(function (it, i) {
      var s = i ? '<span class="sep">/</span>' : '';
      return s + (it.href ? '<a href="' + it.href + '">' + WB.esc(it.text) + '</a>' : '<span>' + WB.esc(it.text) + '</span>');
    }).join('') + '</div>';
  };

  /* ---------------- 判定答案是否正确 ---------------- */
  WB.isCorrect = function (q, ans) {
    if (q.type === 'single') return ans === q.answer;
    if (q.type === 'multiple') {
      if (!Array.isArray(ans)) return false;
      var a = ans.slice().sort().join(','), b = (q.answer || []).slice().sort().join(',');
      return a === b;
    }
    if (q.type === 'judge') return ans === q.answer;
    if (q.type === 'fill') {
      var t = String(ans == null ? '' : ans).trim().toLowerCase().replace(/\s+/g, '');
      if (!t) return false;
      return (q.answer || []).some(function (a) { return String(a).trim().toLowerCase().replace(/\s+/g, '') === t; });
    }
    return false;
  };
  WB.typeLabel = function (t) {
    return {
      single: '单选题', multiple: '多选题', judge: '判断题', fill: '填空题',
      term: '名词解释', short: '简答题', essay: '论述题'
    }[t] || '题目';
  };
  /* 主观题：无法自动判分，靠自评 */
  WB.isSubjective = function (t) { return t === 'term' || t === 'short' || t === 'essay'; };
  /* 考频 / 重难点 / 年份 标记 → chip HTML
     q.freq  ∈ '高频' | '中频' | '低频'（也可直接写次数，如 '5 次'）
     q.level ∈ '重点' | '难点' | '易错'（可数组）
     q.years = [2023, 2022, ...] */
  WB.quizTags = function (q) {
    var h = '', f = q.freq || '', lv = q.level || '', ys = q.years || [];
    if (f) {
      var cls = /高/.test(f) ? 'chip-hot' : (/中/.test(f) ? 'chip-mid' : 'chip-low');
      h += '<span class="chip ' + cls + '">考频 ' + WB.esc(f) + '</span>';
    }
    (Array.isArray(lv) ? lv : (lv ? [lv] : [])).forEach(function (v) {
      var c = /难/.test(v) ? 'chip-diff' : (/易/.test(v) ? 'chip-mid' : 'chip-key');
      h += '<span class="chip ' + c + '">' + WB.esc(v) + '</span>';
    });
    if (ys && ys.length) {
      h += '<span class="chip chip-year">' + ys.slice(0, 6).map(function (y) { return WB.esc(String(y)); }).join(' · ') + '</span>';
    }
    if (q.tested) {
      var tc = /原题/.test(q.tested) ? 'chip-hot' : (/考点/.test(q.tested) ? 'chip-mid' : 'chip-low');
      h += '<span class="chip ' + tc + '" title="' + WB.esc(q.tested) + '">' + WB.esc(q.tested.replace(/（.*?）/, '')) + '</span>';
    }
    return h;
  };
  /* ---------------- 题目来源分类 ----------------
     刷题页按「来源」筛选：只来自 PPT 的一组、只来自真题的一组……
     规则集中在 core，新增题目无需改数据，按 source 文本自动归类。 */
  WB.SRC_TYPES = [
    { id: 'ppt', name: 'PPT课件' },
    { id: 'exam', name: '往年真题' },
    { id: 'bank', name: '习题题库' },
    { id: 'textbook', name: '教材' },
    { id: 'notes', name: '复习资料' },
    { id: 'mix', name: '综合来源' },
    { id: 'other', name: '其他' }
  ];
  WB.srcType = function (q) {
    var s = String((q && q.source) || '');
    if (!s) return 'other';
    var isExam = /真题|往年|期末|考过|回忆版|在线考试|考研/.test(s);
    var isPpt = /PPT|课件|幻灯片|授课/.test(s);
    var isBank = /习题集|题库|在线自测|学习指导|练习册/.test(s);
    var isBook = /教材|人卫|人民卫生/.test(s);
    var isNotes = /复习|讲义|重点|名解|知识点|笔记|总结|要点|整理/.test(s);
    if (isExam) return 'exam';
    /* 同时命中两类以上（如「复习要点 + 课程 PPT」）归入综合来源，
       保证「PPT课件」这一组里全部是纯课件题。 */
    var kinds = (isPpt ? 1 : 0) + (isBank ? 1 : 0) + (isBook ? 1 : 0) + (isNotes ? 1 : 0);
    if (kinds >= 2) return 'mix';
    if (isPpt) return 'ppt';
    if (isBank) return 'bank';
    if (isBook) return 'textbook';
    if (isNotes) return 'notes';
    if (/^第\s*\d+\s*章/.test(s)) return 'notes';
    return 'other';
  };
  WB.srcName = function (id) {
    for (var i = 0; i < WB.SRC_TYPES.length; i++) if (WB.SRC_TYPES[i].id === id) return WB.SRC_TYPES[i].name;
    return '其他';
  };

  /* perm 可选：显示位次 → 原始下标 的映射数组；用于选项乱序后仍输出正确的字母标号 */
  function letterOf(i, perm) {
    var d = perm ? perm.indexOf(i) : i;
    return d > -1 && d < 6 ? 'ABCDEF'[d] : '?';
  }
  function lettersOf(arr, perm) {
    return (arr || []).map(function (i) { return letterOf(i, perm); }).sort().join('、');
  }
  WB.answerText = function (q, perm) {
    if (q.type === 'single') return letterOf(q.answer, perm) + '. ' + plain((q.options || [])[q.answer] || '');
    if (q.type === 'multiple') return lettersOf(q.answer, perm);
    if (q.type === 'judge') return q.answer ? '正确' : '错误';
    return (q.answer || []).join(' / ');
  };
  WB.myAnswerText = function (q, ans, perm) {
    if (ans === undefined || ans === null || ans === '' || (Array.isArray(ans) && !ans.length)) return '（未作答）';
    if (q.type === 'single') return letterOf(ans, perm) + '. ' + plain((q.options || [])[ans] || '');
    if (q.type === 'multiple') return lettersOf(ans, perm);
    if (q.type === 'judge') return ans ? '正确' : '错误';
    return String(ans);
  };
  /* 不带字母标号的答案文本：选项顺序被打乱过、或不在同一页面时使用，避免字母误导。
     注意：旧版题库页（bank.html）写入错题本时 myAnswer 存的是展示字符串（如 "AB"、"A"），
     这里对非数组 / 非数字做兼容，避免 wrongbook 渲染整页抛错变空白。 */
  WB.answerPlain = function (q, ans) {
    var arr = arguments.length > 1 ? ans : q.answer;
    if (arr === undefined || arr === null || arr === '' || (Array.isArray(arr) && !arr.length)) return '（未作答）';
    if (q.type === 'single') {
      if (typeof arr === 'number') return plain((q.options || [])[arr] || '');
      return plain(String(arr));
    }
    if (q.type === 'multiple') {
      if (Array.isArray(arr)) return arr.map(function (i) { return plain((q.options || [])[i] || ''); }).join('；');
      return plain(String(arr));
    }
    if (q.type === 'judge') {
      if (arr === true || arr === 1 || arr === '1' || arr === '正确' || arr === '对' || arr === '√') return '正确';
      if (arr === false || arr === 0 || arr === '0' || arr === '错误' || arr === '错' || arr === '×') return '错误';
      return String(arr);
    }
    if (q.type === 'fill') return Array.isArray(arr) ? arr.join(' / ') : String(arr);
    if (arr === true) return '已作答';
    if (arr === false) return '（未作答）';
    return String(arr == null ? '' : arr);
  };
  WB.plain = plain;

  /* ---------------- 空状态 ---------------- */
  /* 空状态插画：用 SVG 而不是 emoji，随主题变色 */
  var EMPTY_ART = {
    search:
      '<svg viewBox="0 0 148 124" fill="none" aria-hidden="true">' +
        '<circle cx="70" cy="60" r="42" fill="var(--brand-soft)" opacity=".7"/>' +
        '<rect x="43" y="24" width="46" height="60" rx="9" fill="var(--surface)" stroke="var(--border-2)" stroke-width="2"/>' +
        '<path d="M54 40h24M54 51h24M54 62h15" stroke="var(--border-2)" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="94" cy="73" r="17" fill="var(--surface)" stroke="var(--brand)" stroke-width="3"/>' +
        '<path d="M106 85l9 9" stroke="var(--brand)" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="28" cy="32" r="3" fill="var(--brand)" opacity=".45"/>' +
        '<circle cx="116" cy="34" r="2.4" fill="var(--violet)" opacity=".55"/>' +
        '<circle cx="34" cy="92" r="2" fill="var(--teal)" opacity=".5"/>' +
      '</svg>',
    done:
      '<svg viewBox="0 0 148 124" fill="none" aria-hidden="true">' +
        '<circle cx="74" cy="62" r="40" fill="var(--ok-soft)" opacity=".8"/>' +
        '<circle cx="74" cy="62" r="28" fill="var(--surface)" stroke="var(--ok)" stroke-width="3"/>' +
        '<path d="M62 62l9 9 17-18" stroke="var(--ok)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M26 44l4 4M120 40l4-4M118 90l-4-4M30 92l-4 4" stroke="var(--ok)" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>' +
      '</svg>',
    book:
      '<svg viewBox="0 0 148 124" fill="none" aria-hidden="true">' +
        '<circle cx="72" cy="62" r="42" fill="var(--violet-soft)" opacity=".7"/>' +
        '<path d="M40 40c10-5 22-5 32 0 10-5 22-5 32 0v44c-10-5-22-5-32 0-10-5-22-5-32 0V40z" fill="var(--surface)" stroke="var(--border-2)" stroke-width="2"/>' +
        '<path d="M72 40v44" stroke="var(--border-2)" stroke-width="2"/>' +
        '<path d="M50 52h12M50 62h12M86 52h12M86 62h12" stroke="var(--border-2)" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="118" cy="36" r="2.6" fill="var(--violet)" opacity=".6"/>' +
        '<circle cx="30" cy="86" r="2.2" fill="var(--brand)" opacity=".5"/>' +
      '</svg>'
  };

  WB.empty = function (icon, title, desc, actionHtml, kind) {
    var art = kind && EMPTY_ART[kind]
      ? '<div class="empty-art">' + EMPTY_ART[kind] + '</div>'
      : '<div class="ico">' + icon + '</div>';
    return '<div class="empty">' + art +
      '<div class="empty-title">' + WB.esc(title) + '</div>' +
      '<div class="empty-desc">' + WB.esc(desc || '') + '</div>' +
      (actionHtml ? '<div class="empty-act">' + actionHtml + '</div>' : '') + '</div>';
  };
})();
/* 每日活跃上报：登录状态下每天一次，失败静默（桌面版 app:// 协议不上报） */
(function () {
  try {
    if (!/^https?:$/.test(location.protocol)) return;
    var d = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    if (localStorage.getItem('medilearn.act.v1') === d) return;
    fetch('/api/activity', { method: 'POST', credentials: 'include' }).then(function (r) {
      if (r && r.ok) {   try { localStorage.setItem('medilearn.act.v1', d); } catch (e) {} }
    }).catch(function () {});
  } catch (e) {}
})();
/* 数学公式（KaTeX）按需渲染（v1.5.271）：
   页面 DOM 中出现 \( ... \) 或 \[ ... \] 时才加载 vendor/katex，渲染后自动监听后续动态内容 */
(function () {
  if (window.__WB_KATEX__) return;
  window.__WB_KATEX__ = 1;
  var BASE = (function () {
    var p = location.pathname || '';
    return /\/mn\//.test(p) ? '../vendor/katex/' : 'vendor/katex/';
  })();
  var K = null, timer = null, pending = [];
  function loadCss() {
    if (document.getElementById('katex-css')) return;
    var l = document.createElement('link');
    l.id = 'katex-css'; l.rel = 'stylesheet'; l.href = BASE + 'katex.min.css';
    document.head.appendChild(l);
  }
  function loadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = function () { cb(null); };
    s.onerror = function () { cb(new Error('load fail')); };
    document.head.appendChild(s);
  }
  function hasTex(node) {
    if (!node) return false;
    var t = node.textContent || '';
    return t.indexOf('\\(') > -1 || t.indexOf('\\[') > -1;
  }
  function render(root) {
    if (!root || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: 'ignore',
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'option']
      });
    } catch (e) {}
  }
  function ensure(cb) {
    if (K && K.ready) { cb(); return; }
    if (K && K.loading) { K.queue.push(cb); return; }
    K = { loading: true, ready: false, queue: [cb] };
    loadCss();
    loadScript(BASE + 'katex.min.js', function (e1) {
      if (e1) { K.loading = false; K.queue = []; return; }
      loadScript(BASE + 'auto-render.min.js', function (e2) {
        K.loading = false; K.ready = !e2;
        var q = K.queue; K.queue = [];
        for (var i = 0; i < q.length; i++) { try { q[i](); } catch (e) {} }
      });
    });
  }
  function flush() {
    timer = null;
    var nodes = pending; pending = [];
    if (!nodes.length) return;
    ensure(function () {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n && n.isConnected && hasTex(n)) render(n);
      }
    });
  }
  function schedule(node) {
    if (!node || !hasTex(node)) return;
    pending.push(node);
    if (!timer) timer = setTimeout(flush, 40);
  }
  if (window.WB) window.WB.typesetMath = function (root) { schedule(root || document.body); };
  function start() {
    var body = document.body;
    if (!body) return;
    if (hasTex(body)) schedule(body);
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type !== 'childList') continue;
        for (var j = 0; j < m.addedNodes.length; j++) {
          var n = m.addedNodes[j];
          if (n.nodeType === 1 && hasTex(n)) { schedule(n); break; }
        }
      }
    });
    mo.observe(body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
