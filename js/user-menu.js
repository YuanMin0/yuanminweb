/* ==========================================================================
   页头用户菜单（个人中心入口）
   --------------------------------------------------------------------------
   - 替换原「⏻ 退出」按钮：有账号时显示头像/首字母，无账号时退化为原退出按钮
   - 菜单：邮箱 → 设置（外观/语言/时区）→ 复制帐户 ID → 退出登录
   - 外观支持「跟随系统」；语言目前仅简体中文可用，其余标注即将支持
   ========================================================================== */
(function () {
  'use strict';

  var WB = window.WB = window.WB || {};
  if (WB.userMenu) return;

  var API = '/api';
  var THEME_KEY = 'medilearn.theme';
  var PREFS_KEY = 'medilearn.prefs.v1';

  var LANGS = [
    ['zh-CN', '简体中文', 1], ['zh-TW', '繁體中文', 0], ['en', 'English', 1],
    ['ja', '日本語', 0], ['ko', '한국어', 0], ['de', 'Deutsch', 0],
    ['fr', 'Français', 0], ['es', 'Español', 0], ['it', 'Italiano', 0], ['pt', 'Português', 0]
  ];

  var TZS = [
    ['Asia/Shanghai', '中国标准时间 GMT+8'],
    ['Asia/Hong_Kong', '香港 GMT+8'],
    ['Asia/Taipei', '台北 GMT+8'],
    ['Asia/Tokyo', '东京 GMT+9'],
    ['Asia/Singapore', '新加坡 GMT+8'],
    ['UTC', '协调世界时 UTC']
  ];

  var me = null;          // 当前用户
  var betaClaimed = false; // 是否已领取内测资格
  var menuEl = null;
  var btnEl = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function prefs() {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
      if (p && p.theme) return p;
    } catch (e) {}
    return { theme: 'auto', lang: 'zh-CN', tz: 'Asia/Shanghai' };
  }

  /* 偏好改动先写本机并标记「待同步」：立刻刷新/断网时也不会被服务端旧值覆盖，
     下次打开页面继续补推；同步成功后清掉标记并让 WB.me 的 60 秒缓存失效 */
  var DIRTY_KEY = 'medilearn.prefs.dirty';

  function isDirty() {
    try { return localStorage.getItem(DIRTY_KEY) === '1'; } catch (e) { return false; }
  }
  function setDirty(on) {
    try {
      if (on) localStorage.setItem(DIRTY_KEY, '1');
      else localStorage.removeItem(DIRTY_KEY);
    } catch (e) {}
  }

  function pushPrefs(p) {
    if (!me) return Promise.resolve(null);
    return fetch(API + '/profile', {
      method: 'PATCH',
      credentials: 'include',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ prefs: p })
    }).then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) throw new Error((j && j.error) || 'save failed');
        if (j.user) me = j.user;
        /* 只有本机偏好仍是这次提交的值时才清标记，避免覆盖随后更新的改动 */
        var cur = prefs();
        if (cur.theme === p.theme && cur.lang === p.lang && cur.tz === p.tz) setDirty(false);
        /* 关键：WB.me 有 60 秒缓存，不清掉的话刷新后会用旧 prefs 把刚选的主题覆盖回去 */
        if (WB.me && WB.me.clear) WB.me.clear();
        return j;
      });
  }

  function savePrefs(patch) {
    var p = prefs();
    Object.keys(patch).forEach(function (k) { p[k] = patch[k]; });
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch (e) {}
    if (me) {
      setDirty(true);
      pushPrefs(p).catch(function () { /* 失败保留待同步标记，下次挂载时重试 */ });
    }
    return p;
  }

  /* ---------------- 外观 ---------------- */
  var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function resolvedTheme(v) {
    if (v === 'dark') return 'dark';
    if (v === 'light') return 'light';
    return (mql && mql.matches) ? 'dark' : 'light';
  }

  function applyTheme(v) {
    var t = resolvedTheme(v);
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (mql && mql.addEventListener) {
      mql.removeEventListener('change', onSchemeChange);
      if (v === 'auto') mql.addEventListener('change', onSchemeChange);
    }
    var b = document.querySelector('[data-theme-btn]');
    if (b) {
      b.textContent = t === 'dark' ? '☀' : '◑';
      b.title = t === 'dark' ? '切换到浅色' : '切换到深色';
      b.setAttribute('aria-label', b.title);
    }
  }

  function onSchemeChange() {
    var v = prefs().theme;
    if (v === 'auto') document.documentElement.setAttribute('data-theme', resolvedTheme('auto'));
  }

  /* ---------------- 渲染 ---------------- */
  function initial() {
    if (!me) return '·';
    var s = me.nickname || me.email || '?';
    return s.trim().charAt(0).toUpperCase();
  }

  function paintButton() {
    if (!btnEl) return;
    if (me && me.avatar) {
      btnEl.innerHTML = '<img class="um-ava" src="' + esc(me.avatar) + '" alt="头像">';
      btnEl.classList.add('um-has-img');
    } else {
      btnEl.innerHTML = '<span class="um-ava um-ava-txt">' + esc(initial()) + '</span>';
      btnEl.classList.remove('um-has-img');
    }
  }

  function item(label, sub, opts) {
    opts = opts || {};
    return '<button type="button" class="um-item' + (opts.danger ? ' um-danger' : '') + '"' +
      (opts.action ? ' data-act="' + opts.action + '"' : '') +
      (sub ? ' data-sub="' + sub + '"' : '') + '>' +
      '<span>' + esc(label) + '</span>' +
      (sub ? '<span class="um-arrow">›</span>' : '') +
      '</button>';
  }

  /* 仅管理员账号可见的入口（服务端 /api/auth/me 返回 isAdmin，接口另有校验） */
  function isAdmin() {
    return !!(me && me.isAdmin);
  }

  function buildMenu() {
    var p = prefs();
    var themeLabel = p.theme === 'dark' ? '深色模式' : (p.theme === 'light' ? '浅色模式' : '跟随系统');
    var langLabel = (LANGS.filter(function (l) { return l[0] === p.lang; })[0] || LANGS[0])[1];
    var tzLabel = (TZS.filter(function (t) { return t[0] === p.tz; })[0] || TZS[0])[1];

    var html =
      '<div class="um-head">' +
        '<div class="um-mail">' + esc(me ? me.email : '未登录账号') + '</div>' +
        (me && me.nickname ? '<div class="um-nick">' + esc(me.nickname) + '</div>' : '') +
      '</div>';

    if (me) {
      html += '<div class="um-group"><div class="um-label">设置</div>' +
        item('外观', 'theme') +
        item('语言', 'lang') +
        item('时区', 'tz') +
      '</div>' +
      '<div class="um-group">' +
        item('个人资料', '', { action: 'settings' }) +
        item('复制帐户 ID', '', { action: 'copyid' }) +
      '</div>' +
      '<div class="um-group"><a class="um-item" href="' + (WB.BASE || '') + 'contact.html">' +
        '<span>联系管理员</span><span class="um-arrow">›</span></a></div>' +
      '<div class="um-group"><a class="um-item um-beta" href="' + (WB.BASE || '') + 'beta.html">' +
        '<span>' + (betaClaimed ? '内测人员' : '申请内测资格') + '</span>' +
        '<span class="um-arrow">›</span></a></div>' +
      (isAdmin()
        ? '<div class="um-group"><a class="um-item um-admin" href="' + (WB.BASE || '') + 'admin.html">' +
            '<span>管理后台</span><span class="um-arrow">›</span></a></div>'
        : '');
    }

    html += '<div class="um-group">' +
      item('退出登录', '', { action: 'logout', danger: true }) +
    '</div>';

    return html;
  }

  function subMenu(kind) {
    var p = prefs();
    var rows = [];

    if (kind === 'theme') {
      [['light', '浅色模式'], ['dark', '深色模式'], ['auto', '跟随系统']].forEach(function (o) {
        rows.push('<button type="button" class="um-sub-item" data-theme="' + o[0] + '">' +
          '<span>' + o[1] + '</span>' + (p.theme === o[0] ? '<span class="um-check">✓</span>' : '') + '</button>');
      });
    } else if (kind === 'lang') {
      LANGS.forEach(function (l) {
        rows.push('<button type="button" class="um-sub-item' + (l[2] ? '' : ' um-dis') + '"' +
          (l[2] ? ' data-lang="' + l[0] + '"' : ' disabled') + '>' +
          '<span>' + l[1] + '</span>' +
          (p.lang === l[0] ? '<span class="um-check">✓</span>' : (l[2] ? '' : '<span class="um-soon">即将支持</span>')) +
          '</button>');
      });
    } else {
      TZS.forEach(function (t) {
        rows.push('<button type="button" class="um-sub-item" data-tz="' + t[0] + '">' +
          '<span>' + t[1] + '</span>' + (p.tz === t[0] ? '<span class="um-check">✓</span>' : '') + '</button>');
      });
    }

    return '<div class="um-sub" data-subof="' + kind + '">' + rows.join('') + '</div>';
  }

  function openMenu() {
    cancelCloseSub();
    if (menuEl) return closeMenu();
    if (!me) {
      /* 无账号：沿用原退出逻辑 */
      var days = WB.auth ? WB.auth.daysLeft() : 0;
      if (WB.confirm) {
        WB.confirm({
          title: '退出登录',
          desc: '退出后需要重新输入访问密钥或邮箱密码。' +
            (days ? '（当前状态原本还将保持 ' + days + ' 天）' : ''),
          ok: '退出', cancel: '再想想',
          onOk: function () {
            if (WB.auth) WB.auth.logout();
            location.replace('login.html');
          }
        });
      }
      return;
    }

    menuEl = document.createElement('div');
    menuEl.className = 'um-menu';
    menuEl.innerHTML = buildMenu();
    if (WB.i18n) WB.i18n.apply(menuEl);
    btnEl.parentNode.appendChild(menuEl);
    btnEl.setAttribute('aria-expanded', 'true');
    setTimeout(function () { menuEl && menuEl.classList.add('on'); }, 10);

    menuEl.addEventListener('click', onMenuClick);

    /* 悬停即展开子菜单（触屏设备仍可点击） */
    menuEl.addEventListener('mouseover', function (e) {
      cancelCloseSub();
      var b = e.target.closest('.um-item');
      if (!b) return;
      if (b.hasAttribute('data-sub')) openSub(b, b.getAttribute('data-sub'));
      else closeSub();
    });
    /* 触屏设备不自动收起：手指抬起时浏览器会补发 mouseleave，容易误关 */
    var isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;
    menuEl.addEventListener('mouseleave', function () {
      if (!isTouch) scheduleCloseSub();
    });

    /* 触屏：点一下主菜单项展开后，不因指针离开而立刻收起 */
    menuEl.addEventListener('touchstart', function () { cancelCloseSub(); }, { passive: true });
  }

  function closeMenu() {
    if (!menuEl) return;
    menuEl.classList.remove('on');
    var m = menuEl;
    menuEl = null;
    if (btnEl) btnEl.setAttribute('aria-expanded', 'false');
    setTimeout(function () { m.remove(); }, 140);
  }

  /* 展开某个子菜单（悬停与点击共用） */
  function openSub(btn, kind) {
    if (!menuEl) return;
    var exist = menuEl.querySelector('.um-sub');
    if (exist && exist.getAttribute('data-subof') === kind) return;

    if (exist) exist.remove();
    menuEl.querySelectorAll('.um-item.has-open').forEach(function (x) { x.classList.remove('has-open'); });

    menuEl.insertAdjacentHTML('beforeend', subMenu(kind));
    var sub = menuEl.querySelector('.um-sub');
    if (WB.i18n) WB.i18n.apply(sub);
    var r = btn.getBoundingClientRect();
    var mr = menuEl.getBoundingClientRect();
    sub.style.top = Math.max(0, r.top - mr.top - 6) + 'px';
    btn.classList.add('has-open');
  }

  var closeTimer = 0;

  /* 延迟关闭：手指从主菜单移到子菜单要跨过缝隙，立即关闭会导致点不上 */
  function scheduleCloseSub() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () { closeSub(); }, 260);
  }

  function cancelCloseSub() {
    clearTimeout(closeTimer);
  }

  function closeSub() {
    clearTimeout(closeTimer);
    if (!menuEl) return;
    var sub = menuEl.querySelector('.um-sub');
    if (sub) sub.remove();
    menuEl.querySelectorAll('.um-item.has-open').forEach(function (x) { x.classList.remove('has-open'); });
  }

  function onMenuClick(e) {
    var b = e.target.closest('button');
    if (!b) return;

    if (b.hasAttribute('data-sub')) {
      openSub(b, b.getAttribute('data-sub'));
      return;
    }

    if (b.hasAttribute('data-theme')) {
      var t = b.getAttribute('data-theme');
      savePrefs({ theme: t });
      applyTheme(t);
      refresh();
      return;
    }
    if (b.hasAttribute('data-lang')) {
      /* 必须等服务端保存成功再刷新：否则请求被中断，重载后又被旧值覆盖回中文 */
      var code = b.getAttribute('data-lang');
      var np = prefs();
      np.lang = code;
      try { localStorage.setItem(PREFS_KEY, JSON.stringify(np)); } catch (e) {}
      if (!me) { location.reload(); return; }
      setDirty(true);
      pushPrefs(np).catch(function () {}).then(function () { location.reload(); });
      return;
    }
    if (b.hasAttribute('data-tz')) {
      savePrefs({ tz: b.getAttribute('data-tz') });
      refresh();
      return;
    }

    var act = b.getAttribute('data-act');
    if (act === 'settings') { location.href = (WB.BASE || '') + 'settings.html'; return; }
    if (act === 'copyid') {
      var txt = me.id;
      if (WB.copy) WB.copy(txt, '帐户 ID 已复制');
      else if (navigator.clipboard) navigator.clipboard.writeText(txt);
      return;
    }
    if (act === 'logout') {
      closeMenu();
      fetch(API + '/auth/logout', { method: 'POST', credentials: 'include' }).catch(function () {});
      if (WB.me && WB.me.clear) WB.me.clear();
      if (WB.auth) WB.auth.logout();
      location.replace('login.html');
    }
  }

  function refresh() {
    if (!menuEl) return;
    var scroll = menuEl.scrollTop;
    menuEl.innerHTML = buildMenu();
    if (WB.i18n) WB.i18n.apply(menuEl);
    menuEl.scrollTop = scroll;
  }

  /* ---------------- 样式 ---------------- */
  function injectCss() {
    if (document.getElementById('um-css')) return;
    var css = [
      '.um-wrap{position:relative;display:inline-flex}',
      '.um-btn{display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer}',
      '.um-ava{width:30px;height:30px;border-radius:50%;object-fit:cover;display:block;',
      '  border:1px solid var(--border,#e6eaf0);background:var(--surface-2,#f2f5fa)}',
      '.um-ava-txt{display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;',
      '  color:#fff;background:linear-gradient(135deg,#2563eb,#4f8bff);border-color:transparent}',
      '.um-menu{position:absolute;right:0;top:calc(100% + 10px);width:232px;z-index:8000;',
      '  background:var(--surface,#fff);border:1px solid var(--border,#e6eaf0);border-radius:14px;',
      '  box-shadow:0 18px 46px rgba(20,30,60,.16);padding:6px;opacity:0;transform:translateY(-4px);',
      '  transition:opacity .14s,transform .14s}',
      '.um-menu.on{opacity:1;transform:none}',
      '.um-head{padding:10px 12px 10px;border-bottom:1px solid var(--border,#eef1f5);margin-bottom:4px}',
      '.um-mail{font-size:13px;color:var(--text-2,#4a5260);word-break:break-all;line-height:1.5}',
      '.um-nick{font-size:12px;color:var(--text-3,#8a939e);margin-top:3px}',
      '.um-group{padding:4px 0;border-bottom:1px solid var(--border,#f1f4f8)}',
      '.um-group:last-child{border-bottom:0}',
      '.um-label{font-size:11px;color:var(--text-3,#98a1ad);padding:6px 12px 4px;letter-spacing:.04em}',
      '.um-item{display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;',
      '  padding:9px 12px;border:0;background:transparent;border-radius:9px;cursor:pointer;',
      '  font-size:13.5px;color:var(--text,#1f2328);font-family:inherit;text-align:left}',
      '.um-item:hover,.um-item.has-open{background:var(--surface-2,#f2f5fa)}',
      'a.um-item{text-decoration:none;box-sizing:border-box}',
      '.um-admin{color:#B45309}',
      '.um-beta{color:#2563EB}',
      '.um-beta:hover{background:rgba(37,99,235,.08)}',
      '.um-admin:hover{background:rgba(180,83,9,.08)}',
      '.um-danger{color:#d93036}',
      '.um-arrow{color:var(--text-3,#98a1ad);font-size:15px;line-height:1}',
      '.um-sub{position:absolute;right:calc(100% - 1px);left:auto;min-width:186px;max-height:340px;overflow:auto;',
      '  background:var(--surface,#fff);border:1px solid var(--border,#e6eaf0);border-radius:12px;',
      '  box-shadow:0 16px 40px rgba(20,30,60,.18);padding:5px;z-index:8001}',
      /* 透明连接桥：覆盖子菜单与主菜单之间的缝隙，手指划过不会掉出去 */
      '.um-sub::before{content:"";position:absolute;top:0;bottom:0;right:-10px;width:12px}',
      /* 触屏加大点击区域 */
      '@media (hover:none){.um-item{padding:12px}.um-sub-item{padding:11px 12px}}',
      '.um-sub-item{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;',
      '  padding:8px 11px;border:0;background:transparent;border-radius:8px;cursor:pointer;',
      '  font-size:13px;color:var(--text,#1f2328);font-family:inherit;text-align:left}',
      '.um-sub-item:hover:not(:disabled){background:var(--surface-2,#f2f5fa)}',
      '.um-sub-item.um-dis{color:var(--text-3,#a8b0ba);cursor:not-allowed}',
      '.um-check{color:var(--brand,#2563eb);font-weight:700}',
      '.um-soon{font-size:10.5px;color:var(--text-3,#b6bdc6);background:var(--surface-2,#f2f5fa);',
      '  padding:1px 5px;border-radius:4px}',
      '@media (max-width:760px){.um-sub{min-width:160px}}'
    ].join('');
    var s = document.createElement('style');
    s.id = 'um-css';
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ---------------- 初始化 ---------------- */
  function mount() {
    var tools = document.querySelector('.hdr-tools');
    if (!tools) return;
    var old = tools.querySelector('[data-logout-btn]');
    if (!old) return;

    var wrap = document.createElement('div');
    wrap.className = 'um-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'um-btn icon-btn';
    btn.setAttribute('data-user-btn', '');
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', '账号菜单');
    btn.textContent = '⏻';
    wrap.appendChild(btn);
    old.replaceWith(wrap);

    btnEl = btn;
    injectCss();

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      openMenu();
    });

    document.addEventListener('click', function (e) {
      if (!menuEl) return;
      if (e.target.closest('.um-menu') || e.target.closest('[data-user-btn]')) return;
      closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    /* 拉取用户信息（走 WB.me 的 60 秒缓存，避免每次刷新都打接口） */
    var loadMe = (WB.me ? WB.me() : fetch(API + '/auth/me', { credentials: 'include' })
      .then(function (r) { return r.json(); }));
    loadMe
      .then(function (j) {
        me = (j && j.user) ? j.user : null;
        betaClaimed = !!(j && j.beta && j.beta.claimed);
        if (me && me.prefs) {
          if (isDirty()) {
            /* 本机有尚未同步到账号的偏好改动（如选完主题立刻刷新 / 当时断网）：
               以本机为准并补推，避免被服务端旧值覆盖回去 */
            applyTheme(prefs().theme);
            pushPrefs(prefs()).catch(function () {});
          } else {
            try { localStorage.setItem(PREFS_KEY, JSON.stringify(me.prefs)); } catch (e) {}
            if (me.prefs.theme) applyTheme(me.prefs.theme);
          }
        } else {
          applyTheme(prefs().theme);
        }
        paintButton();
      })
      .catch(function () { paintButton(); });
  }

  WB.userMenu = { mount: mount, applyTheme: applyTheme, prefs: prefs, savePrefs: savePrefs };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
