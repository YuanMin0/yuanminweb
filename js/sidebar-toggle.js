/* ==========================================================================
   侧边栏收起 / 展开
   --------------------------------------------------------------------------
   - 按钮放在顶部文档导航条（.dn-nav）里，不占正文、不会被裁切
   - 没有导航条时退回左上角浮动按钮
   - 收起后正文占满整行，状态记在 localStorage，刷新后保持
   - 快捷键 [ 切换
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

    var css = document.createElement('style');
    css.id = 'sb-toggle-css';
    css.textContent =
      '@property --sbw{syntax:"<length>";inherits:false;initial-value:290px}' +
      '.layout{grid-template-columns:var(--sbw,290px) minmax(0,1fr)!important;' +
      'transition:--sbw .34s cubic-bezier(.4,0,.2,1),gap .34s cubic-bezier(.4,0,.2,1)}' +
      'html.sb-collapsed .layout{--sbw:0px!important;gap:0!important}' +
      '.sidebar{transition:opacity .24s ease,transform .34s cubic-bezier(.4,0,.2,1);will-change:transform,opacity}' +
      'html.sb-collapsed .sidebar{opacity:0;transform:translateX(-16px);pointer-events:none;overflow:hidden}' +
      '#sbEdge{position:fixed;top:50%;left:0;transform:translateY(-50%);z-index:901;width:26px;height:56px;' +
      'display:flex;align-items:center;justify-content:center;padding:0;border:1px solid rgba(120,110,90,.25);' +
      'border-left:0;border-radius:0 10px 10px 0;background:rgba(255,255,255,.92);color:#3E5F7D;' +
      'font:700 14px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(70,60,40,.14);' +
      'transition:left .34s cubic-bezier(.4,0,.2,1),opacity .24s ease,background .18s ease}' +
      '#sbEdge:hover{background:#5B84A8;color:#fff}' +
      'html.sb-collapsed #sbEdge{opacity:.45}' +
      'html.sb-collapsed #sbEdge:hover{opacity:1}' +
      '@media (max-width:900px){#sbEdge{display:none!important}}' +
      '@media print{#sbEdge{display:none!important}}';
    document.head.appendChild(css);

    /* 侧栏右缘中部的收起把手 */
    var btn = document.createElement('button');
    btn.id = 'sbEdge';
    btn.type = 'button';
    btn.textContent = '‹';
    document.body.appendChild(btn);

    var collapsed0 = false;
    try { collapsed0 = localStorage.getItem(KEY) === '1'; } catch (e) {}

    function placeEdge() {
      if (!btn) return;
      var collapsed = document.documentElement.classList.contains('sb-collapsed');
      if (collapsed) {
        btn.style.left = '2px';
        btn.style.top = Math.round(window.innerHeight / 2) + 'px';
        return;
      }
      var r = sb.getBoundingClientRect();
      /* 紧贴侧栏右缘，不留缝 */
      btn.style.left = Math.max(0, Math.round(r.right) - 1) + 'px';
      /* 贴在侧栏「可见部分」的垂直中点，且不高于侧栏顶部 */
      var visTop = Math.max(r.top, 0);
      var visH = Math.min(r.bottom, window.innerHeight) - visTop;
      var top = visTop + Math.max(0, visH) / 2;
      top = Math.max(visTop + 40, Math.min(top, window.innerHeight - 60));
      btn.style.top = Math.round(top) + 'px';
    }

    var handle = document.querySelector('.side-handle');

    function apply(collapsed) {
      root.classList.toggle('sb-collapsed', collapsed);
      btn.textContent = collapsed ? '›' : '‹';
      btn.title = collapsed ? '展开目录' : '收起目录';
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-expanded', String(!collapsed));
      placeEdge();
      try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
    }

    window.addEventListener('resize', function () { setTimeout(placeEdge, 60); });
    var __pt = false;
    window.addEventListener('scroll', function () {
      if (__pt) return; __pt = true;
      requestAnimationFrame(function () { __pt = false; placeEdge(); });
    }, { passive: true });
    setTimeout(placeEdge, 120);

    var init = false;
    try { init = localStorage.getItem(KEY) === '1'; } catch (e) {}
    apply(init);

    btn.addEventListener('click', function () {
      if (handle) { handle.click(); syncFromHandle(); return; }
      apply(!root.classList.contains('sb-collapsed'));
    });

    /* 页面自带拉手时，按钮文案跟随它的状态 */
    function syncFromHandle() {
      var collapsed = document.body.classList.contains('side-collapsed');
      if (btn.classList.contains('dn-toggle')) {
        btn.textContent = collapsed ? '☰ 展开目录' : '☰ 收起目录';
      }
      btn.setAttribute('aria-expanded', String(!collapsed));
    }
    if (handle) {
      syncFromHandle();
      document.body.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.side-handle')) setTimeout(syncFromHandle, 30);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === '[') { e.preventDefault(); apply(!root.classList.contains('sb-collapsed')); }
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
