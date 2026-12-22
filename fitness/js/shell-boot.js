/* MediFit 首屏防跳动（v1）
   这些页面的正文由模块脚本异步渲染，空容器先绘制出来再被撑开会造成明显布局跳动。
   做法：解析到本脚本时先把 main.shell 隐藏，等模块第一次写入内容后的下一帧再显示；
   最多等 900ms 兜底，脚本异常时也不会一直空白。 */
(function () {
  var de = document.documentElement;
  var sh = document.querySelector('main.shell');
  if (!sh || !window.MutationObserver) return;
  de.classList.add('fit-boot');
  var done = false;
  function reveal() {
    if (done) return;
    done = true;
    de.classList.remove('fit-boot');
  }
  var fallback = setTimeout(reveal, 900);
  var mo = new MutationObserver(function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (done) return;
        clearTimeout(fallback);
        mo.disconnect();
        reveal();
      });
    });
  });
  mo.observe(sh, { childList: true, subtree: true, characterData: true });
})();
