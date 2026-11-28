
(function () {
  'use strict';
  WB.mountChrome('subjects');

  /* 动效先初始化，避免 .rv 元素一直处于透明状态 */
  try { WB.fx && WB.fx.init(); } catch (e) {}
  /* 兜底：2 秒后仍未显示的内容强制显示（防止动效脚本异常导致白屏） */
  setTimeout(function () {
    var rv = document.querySelectorAll('.rv');
    for (var i = 0; i < rv.length; i++) rv[i].classList.add('on', 'visible');
  }, 2000);

  var DATA = (window.KSEARCH && window.KSEARCH.items) || [];
  var input = document.getElementById('ksInput');
  var listEl = document.getElementById('ksList');
  var sumEl = document.getElementById('ksSum');
  var clearBtn = document.getElementById('ksClear');
  var hotsEl = document.getElementById('ksHots');

  document.getElementById('ksTotal').textContent = DATA.length;

  var HOTS = ['休克', '逆流倍增', '酸碱平衡', '半衰期', '免疫球蛋白', '心力衰竭', '肾糖阈', '心理应激'];
  HOTS.forEach(function (w) {
    var b = document.createElement('button');
    b.className = 'ks-hot'; b.type = 'button'; b.textContent = w;
    b.addEventListener('click', function () { input.value = w; run(w, true); input.focus(); });
    hotsEl.appendChild(b);
  });

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function mark(text, terms) {
    var out = esc(text);
    if (!terms.length) return out;
    var re = new RegExp('(' + terms.map(escRe).join('|') + ')', 'gi');
    return out.replace(re, '<mark>$1</mark>');
  }

  function score(it, terms) {
    var t = it.t || '', d = it.d || '', c = it.c || '', sn = it.sn || '', x = it.x || '', g = it.g || '', kk = it.k || '';
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var w = terms[i];
      var hit = false;
      if (t.indexOf(w) > -1) { s += 6; hit = true; }
      if (kk.indexOf(w) > -1) { s += 4; hit = true; }
      if (g.indexOf(w) > -1) { s += 3; hit = true; }
      if (c.indexOf(w) > -1) { s += 3; hit = true; }
      if (sn.indexOf(w) > -1) { s += 2; hit = true; }
      if (d.indexOf(w) > -1) { s += 2; hit = true; }
      if (x.indexOf(w) > -1) { s += 1; hit = true; }
      if (!hit) return -1;   /* 多关键词取交集 */
    }
    if (t.indexOf(terms[0]) === 0) s += 4;   /* 标题开头命中加权 */
    return s;
  }

  function run(q, fromHot) {
    q = String(q || '').trim();
    clearBtn.classList.toggle('on', !!q);

    var terms = q ? q.split(/\s+/).filter(Boolean) : [];
    if (!terms.length) {
      sumEl.innerHTML = '';
      listEl.innerHTML = '';
      return;
    }

    var hits = [];
    for (var i = 0; i < DATA.length; i++) {
      var sc = score(DATA[i], terms);
      if (sc > 0) hits.push({ it: DATA[i], sc: sc });
    }
    hits.sort(function (a, b) { return b.sc - a.sc; });

    var shown = hits.slice(0, 80);
    sumEl.innerHTML = hits.length
      ? '找到 <b>' + hits.length + '</b> 个相关知识点' + (hits.length > 80 ? '，显示前 80 条' : '')
      : '';

    if (!hits.length) {
      listEl.innerHTML = '<div class="ks-empty"><b>没有找到「' + esc(q) + '」</b>' +
        '<p>换个更短的关键词试试，比如把「肾小管浓缩机制」换成「浓缩」。</p></div>';
      return;
    }

    listEl.innerHTML = shown.map(function (h, idx) {
      var it = h.it;
      return '<a class="ks-card" href="knowledge.html?s=' + encodeURIComponent(it.s) + '&k=' + encodeURIComponent(it.kid) + '"' +
        (idx === 0 ? ' data-first="1"' : '') + '>' +
        '<div class="ks-path"><span class="sb">' + esc(it.sn) + '</span><span class="sep">/</span><span>' + esc(it.c) + '</span></div>' +
        '<h3 class="ks-t">' + mark(it.t, terms) + '</h3>' +
        '<p class="ks-d">' + mark(it.d, terms) + '</p>' +
        '<div class="ks-foot">' +
          '<span class="ks-src">来源：<b>' + esc(it.sn) + '</b> · ' + esc(it.c) + '</span>' +
          (it.g ? '<span class="ks-tag">' + esc(it.g.split(' ').join(' · ')) + '</span>' : '') +
        '</div>' +
      '</a>';
    }).join('');
  }

  var timer = null;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    var v = input.value;
    timer = setTimeout(function () { run(v); }, 120);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var first = listEl.querySelector('[data-first="1"]');
      if (first) location.href = first.getAttribute('href');
    } else if (e.key === 'Escape') {
      input.value = ''; run('');
    }
  });
  clearBtn.addEventListener('click', function () { input.value = ''; run(''); input.focus(); });

  /* URL 里带 q 时直接检索，方便分享 */
  var q0 = WB.qs ? (WB.qs('q') || '') : '';
  if (q0) { input.value = q0; run(q0); }
  else { input.focus(); }

})();
