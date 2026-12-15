/* 复用主站登录态（cookie）：
   - 以 /api/auth/me 为准判断是否登录，未登录跳主站登录页，登录后回到本页
   - 登录后在顶栏显示与学习站一致的头像 + 昵称
*/
(function () {
  var FLAG = 'medifit.auth.redirect.v1';

  function nextPath() {
    var file = location.pathname.split('/').pop() || 'index.html';
    return 'fitness/' + file + (location.search || '');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function goLogin() {
    try {
      var last = +sessionStorage.getItem(FLAG) || 0;
      if (Date.now() - last < 10000) return;   /* 防跳转循环 */
      sessionStorage.setItem(FLAG, String(Date.now()));
    } catch (e) {}
    location.replace('../account.html?next=' + encodeURIComponent(nextPath()));
  }

  function paintUser(u) {
    var top = document.querySelector('.topbar');
    if (!top || !u) return;
    var old = top.querySelector('.fit-user');
    if (old) old.remove();
    var name = u.nickname || u.email || '我的';
    var a = document.createElement('a');
    a.className = 'fit-user';
    a.href = 'profile.html';
    a.title = name + (u.email ? ' · ' + u.email : '') + ' · 查看档案';
    a.innerHTML =
      (u.avatar
        ? '<img src="' + esc(u.avatar) + '" alt="头像" referrerpolicy="no-referrer">'
        : '<span class="fit-user-txt">' + esc(name.trim().charAt(0).toUpperCase()) + '</span>')
      + '<em>' + esc(name) + '</em>';
    var img = a.querySelector('img');
    if (img) {
      img.addEventListener('error', function () {
        var sp = document.createElement('span');
        sp.className = 'fit-user-txt';
        sp.textContent = name.trim().charAt(0).toUpperCase();
        img.replaceWith(sp);
      });
    }
    top.appendChild(a);
  }

  function check() {
    fetch('/api/auth/me', { credentials: 'include', cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var u = j && j.ok ? (j.user || null) : null;
        if (u) {
          try { sessionStorage.removeItem(FLAG); } catch (e) {}
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () { paintUser(u); });
          } else {
            paintUser(u);
          }
        } else {
          goLogin();
        }
      })
      .catch(function () {
        /* 网络异常时退回本地令牌判断，避免离线误踢 */
        try {
          if (window.WB && WB.auth && !WB.auth.isAuthed()) goLogin();
        } catch (e) {}
      });
  }

  check();

  /* 云端合并带来更新数据（新设备首次登录 / 换账号 / 其他设备改过）时刷新一次页面，保证显示最新数据 */
  window.addEventListener('fit:synced', function (e) {
    if (!e || !e.detail || !e.detail.changed) return;
    try {
      var K = 'medifit.synced.reload.v1';
      var last = +sessionStorage.getItem(K) || 0;
      if (Date.now() - last < 6000) return;
      sessionStorage.setItem(K, String(Date.now()));
    } catch (err) {}
    location.reload();
  });
})();
