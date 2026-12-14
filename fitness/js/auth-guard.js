/* 复用主站登录态：未登录跳主站登录页；登录后在顶栏显示头像 + 昵称 */
(function () {
  try {
    if (window.WB && WB.auth && !WB.auth.isAuthed()) {
      var back = 'fitness/' + (location.pathname.split('/').pop() || 'index.html');
      location.replace('../account.html?next=' + encodeURIComponent(back));
      return;
    }
  } catch (e) {}

  function paintUser(u) {
    var top = document.querySelector('.topbar');
    if (!top || !u) return;
    if (top.querySelector('.fit-user')) return;
    var a = document.createElement('a');
    a.className = 'fit-user';
    a.href = 'profile.html';
    a.title = (u.nickname || '我的') + ' · 查看档案';
    var av = u.avatar
      ? '<img src="' + u.avatar + '" alt="头像">'
      : '<span class="fit-user-txt">' + (u.nickname || u.email || '我').trim().charAt(0).toUpperCase() + '</span>';
    a.innerHTML = av + '<em>' + (u.nickname || '我') + '</em>';
    top.appendChild(a);
  }

  function load() {
    try {
      if (window.WB && typeof WB.me === 'function') {
        Promise.resolve(WB.me()).then(function (u) { if (u) paintUser(u); }).catch(function () {});
      }
      if (!window.WB || typeof WB.me !== 'function') {
        fetch('/api/auth/me', { credentials: 'include' })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j && j.user) paintUser(j.user); })
          .catch(function () {});
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();

  /* 启动云端同步（静默失败不影响本地） */
  try {
    import('./js/cloud.js').then(function (m) { return m.initCloud(); }).catch(function () {});
  } catch (e) {}
})();
