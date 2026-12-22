/* ==========================================================================
   文档页统一导航条（速记 / 速背 / 独立资料页）
   --------------------------------------------------------------------------
   用法：页面 <body> 后插入
     <script>window.DOCNAV={subject:'器官系统基础IV',subjectId:'organ3',page:'考前速记',base:'../'};</script>
     <script src="../js/docnav.js"></script>
   生成：面包屑（MediLearn / 科目 / 本页） + 站内导航 + 返回上一页
   ========================================================================== */
(function () {
  'use strict';
  if (document.querySelector('.docnav')) return;

  var cfg = window.DOCNAV || {};
  var base = cfg.base || '';
  var subject = cfg.subject || (document.title.split('|')[0] || '').trim();
  var page = cfg.page || '文档';
  var sid = cfg.subjectId || '';
  var subjectHref = sid ? base + 'subject.html?s=' + encodeURIComponent(sid) : '';

  var NAV = [
    ['学习', base + 'subjects.html', 'subjects'],
    ['刷题', base + 'drill.html', 'drill'],
    ['资料库', base + 'materials.html', 'materials'],
    ['考前速记', base + 'mn/index.html', 'mn'],
    ['我的', base + 'wrongbook.html', 'me']
  ];
  var active = cfg.active || 'mn';
  var th = cfg.theme || {};
  var autoHide = cfg.autoHide !== false;

  var css = ''
    + '.docnav{position:fixed;top:0;left:0;right:0;z-index:200;isolation:isolate;'
+ 'background:var(--dn-bg,rgba(250,246,236,.96));'
    + 'backdrop-filter:saturate(180%) blur(12px);border-bottom:1px solid rgba(0,0,0,.07);'
+ 'transition:transform .3s cubic-bezier(.4,0,.2,1),box-shadow .3s;will-change:transform'
    + 'font:13.5px/1.4 "黑体","SimHei","Microsoft YaHei",sans-serif;color:var(--dn-ink,#5A5347)}'
    + '.docnav-in{max-width:1280px;margin:0 auto;'
+ 'padding:calc(env(safe-area-inset-top,0px) + 9px) 18px 9px;'
+ 'display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '.docnav.hide{transform:translateY(-100%);box-shadow:none}'
    + 'html{scroll-padding-top:calc(var(--dn-h,52px) + 8px)}'
    + '.sidebar{top:calc(var(--dn-h,52px) + 10px)!important;' +
       'max-height:calc(100vh - var(--dn-h,52px) - 20px)!important}'
+ '.docnav a{color:inherit;text-decoration:none;transition:color .16s}'
    + '.docnav a:hover{color:var(--dn-accent,#2563EB)}'
    + '.docnav .dn-logo{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#2E2A24}'
    + '.docnav .dn-mark{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;'
    + 'border-radius:6px;background:linear-gradient(135deg,#2563EB,#3B82F6);color:#fff;font-size:12px;font-weight:700}'
    + '.docnav .dn-sep{color:#C9BFA9}'
    + '.docnav .dn-cur{color:#2E2A24;font-weight:600;max-width:40vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.docnav .dn-nav{margin-left:auto;display:flex;align-items:center;gap:2px;flex-wrap:wrap}'
    + '.docnav .dn-nav a{padding:7px 11px;border-radius:8px;font-size:13px;white-space:nowrap;'
+ 'min-height:34px;display:inline-flex;align-items:center}'
    + '.docnav .dn-nav a:hover{background:rgba(0,0,0,.05)}'
    + '.docnav .dn-nav a.on{background:var(--dn-on-bg,rgba(37,99,235,.12));color:var(--dn-accent,#1D4ED8);font-weight:700}'
    + '.docnav .dn-back{padding:7px 12px;border:1px solid rgba(0,0,0,.10);border-radius:8px;min-height:34px;'
+ 'display:inline-flex;align-items:center;'
    + 'margin-left:6px;background:rgba(255,255,255,.7)}'
    + '.docnav .dn-back:hover{border-color:var(--dn-accent,#2563EB);background:#fff}'
    + '@media(max-width:720px){'
    + '.docnav-in{padding:7px 12px;gap:6px}'
    + '.docnav .dn-nav a{padding:4px 7px;font-size:12.5px}'
    + '.docnav .dn-cur{max-width:46vw}'
    + '.docnav .dn-back{margin-left:0}'
    + '}'
    + 'html[data-theme="dark"] .docnav{background:rgba(16,23,38,.94);border-bottom-color:rgba(255,255,255,.08);color:#c9d5e8}'
    + 'html[data-theme="dark"] .docnav .dn-logo,html[data-theme="dark"] .docnav .dn-cur{color:#e9eefb}'
    + 'html[data-theme="dark"] .docnav .dn-sep{color:#5b6b86}'
    + 'html[data-theme="dark"] .docnav a:hover{color:#8fb3cc}'
    + 'html[data-theme="dark"] .docnav .dn-nav a:hover{background:rgba(255,255,255,.07)}'
    + 'html[data-theme="dark"] .docnav .dn-nav a.on{background:rgba(143,179,204,.18);color:#a9c6dc}'
    + 'html[data-theme="dark"] .docnav .dn-back{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.14);color:#c9d5e8}'
    + 'html[data-theme="dark"] .docnav .dn-back:hover{background:#1b2740;border-color:#8fb3cc;color:#e9eefb}'
    + 'html[data-theme="dark"] .docnav .dn-find input{background:rgba(255,255,255,.06);color:#e2e8f5;border-color:rgba(255,255,255,.14)}'
    + 'html[data-theme="dark"] .docnav .dn-find input::placeholder{color:#8fa0ba}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* 每页配色 */
  if (th.bg || th.ink || th.accent) {
    var r = document.documentElement.style;
    if (th.bg) r.setProperty('--dn-bg', th.bg);
    if (th.ink) r.setProperty('--dn-ink', th.ink);
    if (th.accent) r.setProperty('--dn-accent', th.accent);
    if (th.mark) r.setProperty('--dn-mark', th.mark);
    if (th.onBg) r.setProperty('--dn-on-bg', th.onBg);
  }

  var links = NAV.map(function (n) {
    return '<a href="' + n[1] + '"' + (n[2] === active ? ' class="on"' : '') + '>' + n[0] + '</a>';
  }).join('');

  var crumbs = '<a class="dn-logo" href="' + base + 'index.html">'
      + '<span class="dn-mark" aria-hidden="true">'
      + '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
      + '</span>MediLearn</a>';
  if (subject) {
    crumbs += '<span class="dn-sep">/</span>';
    crumbs += subjectHref
      ? '<a href="' + subjectHref + '">' + subject + '</a>'
      : '<span>' + subject + '</span>';
  }
  crumbs += '<span class="dn-sep">/</span><span class="dn-cur">' + page + '</span>';
  crumbs += '<label class="dn-find">'
    + '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>'
    + '<input type="search" placeholder="搜索知识点…" aria-label="搜索知识点" data-dn-q></label>';

  var back = cfg.back === false ? '' : '<a class="dn-back" href="javascript:history.length>1?history.back():location.href=\'' + base + 'index.html\'">← 上一页</a>';

  var bar = document.createElement('header');
  bar.className = 'docnav';
  bar.innerHTML = '<div class="docnav-in">' + crumbs + '<nav class="dn-nav">' + links + back + '</nav></div>';

  document.body.insertBefore(bar, document.body.firstChild);

  /* 记录导航条实际高度，供侧栏吸附与锚点定位使用 */
  function setNavHeight() {
    var h = Math.round(bar.getBoundingClientRect().height) || 52;
    document.documentElement.style.setProperty('--dn-h', h + 'px');
  }
  setNavHeight();
  window.addEventListener('resize', setNavHeight);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setNavHeight);

  var qEl = bar.querySelector('[data-dn-q]');
  if (qEl) {
    qEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var v = qEl.value.trim();
        if (v) location.href = base + 'search.html?q=' + encodeURIComponent(v);
      }
    });
  }

  /* 固定定位后手动占位，避免遮挡首屏 */
  function reserve(){
    var h = bar.offsetHeight || 0;
    document.body.style.paddingTop = h + 'px';
  }
  reserve();
  window.addEventListener('resize', reserve);
  window.addEventListener('load', reserve);

  /* 5 秒无操作自动收起；下滑隐藏，上滑 / 回到顶部再出现 */
  if (!autoHide) { scheduleNoop(); return; }
  var hidden = false, lastY = window.scrollY, timer = null;

  function showBar(){
    if (!hidden) return;
    bar.classList.remove('hide');
    hidden = false;
  }
  function hideBar(){
    if (hidden) return;
    bar.classList.add('hide');
    hidden = true;
  }
  function scheduleHide(){
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.scrollY > 60) hideBar();
    }, 5000);
  }

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y <= 40) { showBar(); scheduleHide(); }
    else if (y > lastY + 4) { hideBar(); }
    else if (y < lastY - 4) { showBar(); scheduleHide(); }
    lastY = y;
  }, { passive: true });

  /* 鼠标靠近顶部或聚焦到导航内时也出现 */
  document.addEventListener('pointermove', function (e) {
    if (e.clientY < 72) showBar();
  }, { passive: true });
  bar.addEventListener('focusin', showBar);

  scheduleHide();

  function scheduleNoop(){}
})();

/* 侧边栏收起按钮：有 .sidebar 的页面自动加载 */
(function () {
  function load() {
    if (window.__sbToggle || document.querySelector('script[data-sb-toggle]')) return;
    if (!document.querySelector('.sidebar')) return;
    var src = (window.DOCNAV && window.DOCNAV.base || '') + 'js/sidebar-toggle.js';
    var el = document.createElement('script');
    el.src = src;
    el.setAttribute('data-sb-toggle', '1');
    document.head.appendChild(el);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
