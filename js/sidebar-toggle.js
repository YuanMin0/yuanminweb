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
      '.dn-toggle{margin-left:6px;padding:5px 11px;border:1px solid rgba(0,0,0,.12);border-radius:999px;' +
      'background:transparent;color:inherit;font:inherit;font-size:12.5px;cursor:pointer;line-height:1.5}' +
      '.dn-toggle:hover{background:rgba(0,0,0,.05)}' +
      '.dn-toggle[aria-expanded="false"]{background:var(--dn-on-bg,rgba(37,99,235,.12));' +
      'color:var(--dn-accent,#1D4ED8);border-color:transparent;font-weight:700}' +
      '#sbFloat{position:fixed;left:10px;bottom:18px;z-index:900;display:none;padding:8px 14px;' +
      'border:1px solid rgba(120,110,90,.28);border-radius:999px;background:rgba(255,255,255,.94);' +
      'color:#3E5F7D;font:700 13px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(70,60,40,.16)}' +
      '@media (max-width:900px){.dn-toggle,#sbFloat{display:none!important}}' +
      '@media print{.dn-toggle,#sbFloat{display:none!important}}';
    document.head.appendChild(css);

    var nav = document.querySelector('.dn-nav');
    var btn;

    if (nav) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dn-toggle';
      nav.appendChild(btn);
    } else {
      btn = document.createElement('button');
      btn.id = 'sbFloat';
      btn.type = 'button';
      btn.textContent = '目录';
      document.body.appendChild(btn);
      btn.style.display = 'inline-block';
    }

    var handle = document.querySelector('.side-handle');

    function apply(collapsed) {
      root.classList.toggle('sb-collapsed', collapsed);
      if (btn.classList.contains('dn-toggle')) {
        btn.textContent = collapsed ? '☰ 展开目录' : '☰ 收起目录';
      } else {
        btn.textContent = '☰ 展开目录';
        btn.style.display = collapsed ? 'inline-block' : 'none';
      }
      btn.title = collapsed ? '展开侧边栏' : '收起侧边栏，正文占满全屏';
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-expanded', String(!collapsed));
      try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
    }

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
