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
    ['我的学习', base + 'wrongbook.html', 'wrong'],
    ['考前速记', base + 'mn/index.html', 'mn']
  ];
  var active = cfg.active || 'mn';

  var css = ''
    + '.docnav{position:sticky;top:0;z-index:200;isolation:isolate;background:rgba(250,246,236,.96);'
    + 'backdrop-filter:saturate(180%) blur(12px);border-bottom:1px solid rgba(0,0,0,.07);'
    + 'font:13.5px/1.4 "黑体","SimHei","Microsoft YaHei",sans-serif;color:#5A5347}'
    + '.docnav-in{max-width:1280px;margin:0 auto;'
+ 'padding:calc(env(safe-area-inset-top,0px) + 9px) 18px 9px;'
+ 'display:flex;align-items:center;gap:8px;flex-wrap:wrap}'
    + '.docnav a{color:inherit;text-decoration:none;transition:color .16s}'
    + '.docnav a:hover{color:#2563EB}'
    + '.docnav .dn-logo{display:inline-flex;align-items:center;gap:6px;font-weight:700;color:#2E2A24}'
    + '.docnav .dn-mark{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;'
    + 'border-radius:6px;background:linear-gradient(135deg,#2563EB,#3B82F6);color:#fff;font-size:12px;font-weight:700}'
    + '.docnav .dn-sep{color:#C9BFA9}'
    + '.docnav .dn-cur{color:#2E2A24;font-weight:600;max-width:40vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.docnav .dn-nav{margin-left:auto;display:flex;align-items:center;gap:2px;flex-wrap:wrap}'
    + '.docnav .dn-nav a{padding:7px 11px;border-radius:8px;font-size:13px;white-space:nowrap;'
+ 'min-height:34px;display:inline-flex;align-items:center}'
    + '.docnav .dn-nav a:hover{background:rgba(37,99,235,.08)}'
    + '.docnav .dn-nav a.on{background:rgba(37,99,235,.12);color:#1D4ED8;font-weight:700}'
    + '.docnav .dn-back{padding:7px 12px;border:1px solid rgba(0,0,0,.10);border-radius:8px;min-height:34px;'
+ 'display:inline-flex;align-items:center;'
    + 'margin-left:6px;background:rgba(255,255,255,.7)}'
    + '.docnav .dn-back:hover{border-color:#2563EB;background:#fff}'
    + '@media(max-width:720px){'
    + '.docnav-in{padding:7px 12px;gap:6px}'
    + '.docnav .dn-nav a{padding:4px 7px;font-size:12.5px}'
    + '.docnav .dn-cur{max-width:46vw}'
    + '.docnav .dn-back{margin-left:0}'
    + '}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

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

  var back = cfg.back === false ? '' : '<a class="dn-back" href="javascript:history.length>1?history.back():location.href=\'' + base + 'index.html\'">← 上一页</a>';

  var bar = document.createElement('header');
  bar.className = 'docnav';
  bar.innerHTML = '<div class="docnav-in">' + crumbs + '<nav class="dn-nav">' + links + back + '</nav></div>';

  document.body.insertBefore(bar, document.body.firstChild);
})();
