/* 速记页锚点精确跳转（配合 .chapter 的 content-visibility:auto）
   章节被跳过渲染时高度是占位估算值，原生锚点会跳偏。
   这里在跳转前先把目标之前的章节按真实高度渲染出来，再滚到准确位置。
   浏览器不支持 content-visibility 时完全交给原生锚点，不做任何接管。 */
(function () {
  if (!('contentVisibility' in document.documentElement.style)) return;
  var CH = 'section.chapter';

  function revealUpTo(el) {
    var chs = document.querySelectorAll(CH);
    if (!chs.length) return false;
    var hit = false;
    for (var i = 0; i < chs.length; i++) {
      var c = chs[i];
      var before = c === el || c.contains(el) || (c.compareDocumentPosition(el) & 4);
      if (!before) break;
      hit = true;
      if (c.style.contentVisibility !== 'visible') c.style.contentVisibility = 'visible';
    }
    return hit;
  }

  function jump(id, smooth) {
    if (!id) return false;
    var el = document.getElementById(id);
    if (!el) return false;
    if (!revealUpTo(el)) return false;
    /* 强制同步布局，拿到目标真实位置 */
    void document.documentElement.offsetHeight;
    var m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    var y = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - m));
    /* 目录/深链点击统一平滑滚动（与考前速记模板的 scroll-behavior:smooth 一致）；
       系统开启「减少动态效果」时直接落位。远距离也保持平滑，避免点击目录像整页跳转。 */
    var reduce = false;
    try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    var useSmooth = !!smooth && !reduce;
    try { window.scrollTo({ top: y, behavior: useSmooth ? 'smooth' : 'instant' }); }
    catch (e) { window.scrollTo(0, y); }
    return true;
  }

  function idOf(hash) {
    try { return decodeURIComponent((hash || '').slice(1)); } catch (e) { return (hash || '').slice(1); }
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    if (a.getAttribute('data-no-anchor') !== null) return;
    var id = idOf(a.getAttribute('href'));
    if (!id || id === 'top') return;
    if (jump(id, true)) {
      e.preventDefault();
      try { history.pushState(null, '', '#' + id); } catch (err) {}
    }
  });

  window.addEventListener('hashchange', function () {
    var id = idOf(location.hash);
    if (id) jump(id, false);
  });
  window.addEventListener('popstate', function () {
    var id = idOf(location.hash);
    if (id) jump(id, false);
  });

  function initial() {
    if (location.hash && location.hash.length > 1) jump(idOf(location.hash), false);
  }
  initial();
  window.addEventListener('load', function () {
    if (location.hash && location.hash.length > 1) jump(idOf(location.hash), false);
  });
})();
