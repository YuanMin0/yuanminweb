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



    /* 目录上移：宽屏下侧栏变成顶部横向章节条 */
    (function () {
      if (window.innerWidth < 901) return;
      var sb = document.querySelector('.sidebar');
      var lay = document.querySelector('.layout');
      if (!sb || !lay) return;
      document.body.classList.add('topnav');
      var st = document.createElement('style');
      st.textContent =
        'body.topnav .layout{display:block!important;width:min(1180px,calc(100% - 40px))!important}' +
        'body.topnav .sidebar{position:sticky!important;top:calc(var(--dn-h,52px) + 8px)!important;' +
          'z-index:60;max-height:none!important;overflow:visible!important;display:flex!important;' +
          'flex-wrap:wrap;gap:6px;padding:9px 10px!important;margin-bottom:18px;border-radius:12px}' +
        'body.topnav .sidebar .sidebar-title,body.topnav .sidebar .nav-note,' +
        'body.topnav .sidebar .nav-legend,body.topnav .sidebar .nav-sub,' +
        'body.topnav .sidebar .side-head,body.topnav .sidebar .side-search,body.topnav .sidebar .nav-question-bank{display:none!important}' +
        'body.topnav .nav-group{display:inline!important;margin:0!important}' +
        'body.topnav .nav-chapter{display:inline-block!important;padding:6px 13px!important;' +
          'font:600 13.5px/1.4 var(--font-heading,system-ui)!important;border:1px solid rgba(150,140,120,.3);' +
          'border-radius:999px;text-decoration:none;color:var(--ink2,#5A5347)}' +
        'body.topnav .nav-chapter:hover{background:#F3EEE1;color:#3E5F7D}' +
        'body.topnav .nav-chapter.active{background:#3E5F7D;color:#fff;border-color:#3E5F7D}' +
        'body.topnav .nav-qb{margin-left:auto;padding:6px 15px!important;background:#B01060;color:#fff!important;' +
          'border-color:#B01060!important;font-weight:700}' +
        'body.topnav .sbToTopWrap{display:none}';
      document.head.appendChild(st);

      /* 题库入口放到横向条最右（视觉上的“最下面”） */
      if (!document.querySelector('.nav-qb')) {
        var a = document.createElement('a');
        a.className = 'nav-chapter nav-qb';
        a.href = '#question-bank';
        a.textContent = '题库 · 练习 →';
        sb.appendChild(a);
      }

      /* 当前章节高亮 */
      var links = [].slice.call(sb.querySelectorAll('.nav-chapter[href^="#chapter-"]'));
      var secs = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
      window.addEventListener('scroll', function () {
        var y = window.scrollY + 180, cur = -1;
        secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
        links.forEach(function (l, i) { l.classList.toggle('active', i === cur); });
      }, { passive: true });
    })();

    /* 侧栏章节补「知识点」子项：与器官速记页同款 */
    (function () {
      var links = document.querySelectorAll('.sidebar .nav-chapter[href^="#chapter-"]');
      if (!links.length) return;
      var st = document.createElement('style');
      st.textContent = '.nav-sub{margin:2px 0 10px 20px;padding-left:11px;border-left:1px solid rgba(150,140,120,.28)}' +
        '.nav-sub a{display:block;padding:2px 0;font-size:12.5px;line-height:1.55;color:#8C8579;text-decoration:none}' +
        '.nav-sub a:hover{color:#3E5F7D}';
      document.head.appendChild(st);

      links.forEach(function (a) {
        /* 页面已自带知识点子项（如器官速记页）就不再重复注入 */
        var nx = a.nextElementSibling;
        if (nx && nx.classList && nx.classList.contains('nav-sub')) return;
        var sec = document.querySelector(a.getAttribute('href'));
        if (!sec) return;
        var hs = sec.querySelectorAll('.knowledge-block > h3, .kc-h');
        if (!hs.length) return;
        var box = document.createElement('div');
        box.className = 'nav-sub';
        [].slice.call(hs, 0, 12).forEach(function (h) {
          var t = (h.textContent || '').trim();
          if (!t) return;
          var link = document.createElement('a');
          link.href = 'javascript:void(0)';
          link.textContent = t.length > 22 ? t.slice(0, 22) + '…' : t;
          link.title = t;
          link.addEventListener('click', function () {
            h.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
          box.appendChild(link);
        });
        if (box.children.length) a.parentNode.insertBefore(box, a.nextSibling);
      });
    })();

    /* 回到顶部：所有速记页统一，自带样式不依赖页面 CSS */
    (function () {
      if (document.getElementById('sbToTop')) return;
      var b = document.createElement('button');
      b.id = 'sbToTop';
      b.type = 'button';
      b.setAttribute('aria-label', '回到顶部');
      b.title = '回到顶部';
      b.textContent = '↑';
      b.style.cssText = 'position:fixed;right:22px;bottom:22px;z-index:900;width:48px;height:48px;' +
        'border:0;border-radius:50%;cursor:pointer;color:#fff;font:700 18px/1 system-ui;' +
        'background:linear-gradient(150deg,#7A9C16,#E91379);' +
        'box-shadow:0 14px 30px -12px rgba(61,79,8,.65);opacity:0;transform:translateY(12px);' +
        'pointer-events:none;transition:opacity .28s ease,transform .32s cubic-bezier(.22,1,.36,1)';
      document.body.appendChild(b);
      function upd() {
        var on = window.scrollY > 420;
        b.style.opacity = on ? '1' : '0';
        b.style.transform = on ? 'none' : 'translateY(12px)';
        b.style.pointerEvents = on ? 'auto' : 'none';
      }
      b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      window.addEventListener('scroll', upd, { passive: true });
      upd();
    })();
})();
