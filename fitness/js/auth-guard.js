/* 复用主站登录态：未登录跳主站登录页，登录后回到本页 */
(function () {
  try {
    if (window.WB && WB.auth && !WB.auth.isAuthed()) {
      var back = 'fitness/' + (location.pathname.split('/').pop() || 'index.html');
      location.replace('../account.html?next=' + encodeURIComponent(back));
    }
  } catch (e) {}
})();
