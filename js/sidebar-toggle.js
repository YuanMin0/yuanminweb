/* ==========================================================================
   侧边栏收起 / 展开
   --------------------------------------------------------------------------
   - 按钮贴在侧栏右缘、垂直居中；收起后半透明贴在左侧
   - 位置每帧按侧栏实际盒子重算（rAF + ResizeObserver），不依赖单次测量
   - 侧栏没有盒子（窄屏隐藏）时按钮自动隐藏，不会飘到左上角
   - 页面自带 .side-handle 时沿用它，不重复造按钮
   - 状态记在 localStorage，刷新后保持；快捷键 [ 切换
   ========================================================================== */
(function () {
  'use strict';
  if (window.__sbToggle) return;
  window.__sbToggle = 1;

  var KEY = 'medilearn.sidebar.collapsed';
  var root = document.documentElement;

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var sb = document.querySelector('.sidebar');
    var layout = document.querySelector('.layout');
    if (!sb || !layout) return;

    /* 页面自带的收起控件：统一隐藏，改用本脚本这一个按钮 */
    var handle = document.querySelector('#sideHandle, #sideCollapse, #sideToggle, .side-handle, .side-collapse, .side-toggle');

    var css = document.createElement('style');
    css.id = 'sb-toggle-css';
    css.textContent =
      '@property --sbw{syntax:"<length>";inherits:false;initial-value:290px}' +
      '@media(min-width:901px){.layout{grid-template-columns:var(--sbw,290px) minmax(0,1fr)!important;' +
      'transition:--sbw .34s cubic-bezier(.4,0,.2,1),gap .34s cubic-bezier(.4,0,.2,1)}}' +
      'html.sb-collapsed .layout,body.side-collapsed .layout{--sbw:0px!important;gap:0!important}' +
      '.sidebar{transition:opacity .22s ease,transform .3s cubic-bezier(.4,0,.2,1)}' +
      'html.sb-collapsed .sidebar{opacity:0;transform:translateX(-14px);pointer-events:none;overflow:hidden}' +
      '#sbEdge{position:fixed;left:0;top:50%;z-index:901;width:26px;height:56px;' +
      'display:flex;align-items:center;justify-content:center;padding:0;' +
      'border:1px solid rgba(120,110,90,.26);border-left:0;border-radius:0 10px 10px 0;' +
      'background:#fff;color:#3E5F7D;font:700 13px/1 system-ui,sans-serif;cursor:pointer;' +
      'box-shadow:0 4px 14px rgba(70,60,40,.13);' +
      'transition:background .18s ease,color .18s ease,opacity .22s ease,transform .3s cubic-bezier(.4,0,.2,1)}' +
      '#sbEdge:hover{background:#5B84A8;color:#fff}' +
      'html[data-theme="dark"] #sbEdge{background:#1b2740;color:#a9c6dc;border-color:#2b3850;box-shadow:0 4px 14px rgba(0,0,0,.4)}' +
      'html[data-theme="dark"] #sbEdge:hover{background:#2b3f5c;color:#e9eefb}' +
      'html.sb-collapsed #sbEdge,body.side-collapsed #sbEdge{opacity:.72;border-radius:999px;' +
      'border-left:1px solid rgba(120,110,90,.26)}' +
      'html.sb-collapsed #sbEdge:hover,body.side-collapsed #sbEdge:hover{opacity:1}' +
      '.side-handle,.side-collapse,.side-toggle,.side-fab{display:none!important}' +
      'body.focus-mode #sbEdge{display:none!important}' +
      '@media print{#sbEdge{display:none!important}}';
    document.head.appendChild(css);

    var btn = document.createElement('button');
    btn.id = 'sbEdge';
    btn.type = 'button';
    btn.textContent = '‹';
    btn.title = '收起目录';
    btn.setAttribute('aria-label', '收起目录');
    document.body.appendChild(btn);

    /* ---- 定位：每次都按侧栏真实盒子算，盒子无效就隐藏 ---- */
    var lastLeft = -1, lastTop = -1;

    function isCollapsed() {
      return root.classList.contains('sb-collapsed') || document.body.classList.contains('side-collapsed');
    }

    function placeEdge() {
      if (!btn) return;
      var collapsed = isCollapsed();

      /* 收起状态：贴左边、垂直居中，不依赖侧栏盒子 */
      if (collapsed) {
        btn.style.display = 'flex';
        var l0 = 2, t0 = Math.round(window.innerHeight / 2);
        if (l0 !== lastLeft || t0 !== lastTop) {
          btn.style.left = l0 + 'px';
          btn.style.top = t0 + 'px';
          lastLeft = l0; lastTop = t0;
        }
        return;
      }

      var r = sb.getBoundingClientRect();
      /* 窄屏侧栏被隐藏、或还没布局：按钮一起藏起来，绝不放左上角 */
      if (!r.width || r.width < 40 || !r.height) {
        if (btn.style.display !== 'none') btn.style.display = 'none';
        return;
      }
      if (btn.style.display !== 'flex') btn.style.display = 'flex';

      /* 侧栏露出的部分太少（还在首屏下方）就先不显示，避免按钮飘在正文上 */
      var visTop = Math.max(r.top, 0);
      var visBottom = Math.min(r.bottom, window.innerHeight);
      var visH = visBottom - visTop;
      if (visH < 100) {
        if (btn.style.display !== 'none') btn.style.display = 'none';
        return;
      }
      if (btn.style.display !== 'flex') btn.style.display = 'flex';

      var left = Math.max(0, Math.round(r.right) - 1);
      /* 贴在侧栏可见部分的垂直中点，并留出上下余量 */
      var top = visTop + visH / 2;
      top = Math.max(visTop + 40, Math.min(top, visBottom - 40));

      if (left !== lastLeft || Math.round(top) !== lastTop) {
        btn.style.left = left + 'px';
        btn.style.top = Math.round(top) + 'px';
        lastLeft = left; lastTop = Math.round(top);
      }
    }

    /* 前 2 秒逐帧盯：字体、导航条注入、图片加载都会改变布局 */
    var t0 = Date.now();
    function loop() {
      placeEdge();
      if (Date.now() - t0 < 2000) requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    if (window.ResizeObserver) {
      try {
        new ResizeObserver(placeEdge).observe(sb);
        new ResizeObserver(placeEdge).observe(layout);
      } catch (e) {}
    }
    window.addEventListener('load', placeEdge);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeEdge);

    window.addEventListener('resize', function () { setTimeout(placeEdge, 60); });

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; placeEdge(); });
    }, { passive: true });

    /* ---- 状态 ---- */
    function apply(collapsed) {
      root.classList.toggle('sb-collapsed', collapsed);
      if (btn) {
        btn.textContent = collapsed ? '›' : '‹';
        btn.title = collapsed ? '展开目录' : '收起目录';
        btn.setAttribute('aria-label', btn.title);
        btn.setAttribute('aria-expanded', String(!collapsed));
      }
      lastLeft = -1; lastTop = -1;      /* 强制重算位置 */
      placeEdge();
      try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
    }

    function toggle() {
      if (handle) { handle.click(); setTimeout(syncFromHandle, 40); return; }
      apply(!root.classList.contains('sb-collapsed'));
    }

    /* 页面自带拉手时，按钮文案跟随它的状态（仅在自建按钮存在时用） */
    function syncFromHandle() {
      var collapsed = document.body.classList.contains('side-collapsed');
      if (btn) {
        btn.textContent = collapsed ? '›' : '‹';
        btn.title = collapsed ? '展开目录' : '收起目录';
        btn.setAttribute('aria-label', btn.title);
        btn.setAttribute('aria-expanded', String(!collapsed));
      }
      lastLeft = -1; lastTop = -1;
      placeEdge();
    }

    btn.addEventListener('click', toggle);
    if (handle) {
      syncFromHandle();
      document.body.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.side-handle')) setTimeout(syncFromHandle, 40);
      });
    } else {
      var init = false;
      try { init = localStorage.getItem(KEY) === '1'; } catch (e) {}
      apply(init);
    }

    document.addEventListener('keydown', function (e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === '[') { e.preventDefault(); toggle(); }
    });
  });



    /* 回到顶部：所有速记页统一，自带样式不依赖页面 CSS */
    (function () {
      if (document.querySelector('.to-top') || document.getElementById('sbToTop')) return;
      var st = document.createElement('style');
      st.textContent =
        '#sbToTop{position:fixed;right:22px;bottom:22px;z-index:900;width:54px;height:54px;display:grid;' +
        'place-items:center;padding:0;border:1px solid rgba(255,255,255,.22);border-radius:50%;cursor:pointer;' +
        'color:#fff;background:linear-gradient(150deg,rgba(122,156,22,.92),rgba(233,19,121,.86));' +
        'box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 18px 40px -16px rgba(61,79,8,.7);' +
        'opacity:0;transform:translateY(18px) scale(.88);pointer-events:none;' +
        'transition:opacity .4s ease,transform .45s cubic-bezier(.22,1,.36,1)}' +
        '#sbToTop.show{opacity:1;transform:none;pointer-events:auto}' +
        '#sbToTop svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}' +
        '#sbToTop circle{fill:none;stroke-width:3}' +
        '#sbToTop .ring-bg{stroke:rgba(255,255,255,.2)}' +
        '#sbToTop .ring-fg{stroke:#fff;stroke-linecap:round;stroke-dasharray:151;stroke-dashoffset:151}' +
        '#sbToTop .arrow{font:700 18px/1 var(--font-heading,system-ui)}' +
        'body.focus-mode #sbToTop{display:none!important}' +
        '@media print{#sbToTop{display:none!important}}';
      document.head.appendChild(st);

      var b = document.createElement('button');
      b.id = 'sbToTop';
      b.type = 'button';
      b.setAttribute('aria-label', '回到顶部');
      b.title = '回到顶部';
      b.innerHTML = '<svg viewBox="0 0 54 54" aria-hidden="true">' +
        '<circle class="ring-bg" cx="27" cy="27" r="24"></circle>' +
        '<circle class="ring-fg" cx="27" cy="27" r="24"></circle></svg>' +
        '<span class="arrow">↑</span>';
      document.body.appendChild(b);

      var ring = b.querySelector('.ring-fg');
      function upd() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
        b.classList.toggle('show', window.scrollY > 360);
        if (ring) ring.style.strokeDashoffset = String(151 - 151 * p);
      }
      b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      window.addEventListener('scroll', upd, { passive: true });
      upd();
    })();
})();
