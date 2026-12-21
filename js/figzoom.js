/* MediLearn 图片放大查看：点击知识点配图（figure.fig 内的图片）全屏查看，再点放大/还原，支持拖动查看与 Esc 关闭 */
(function () {
  if (window.__figzoom) return;
  window.__figzoom = 1;
  var css = [
    'figure.fig img{cursor:zoom-in}',
    '#figzoom{position:fixed;inset:0;z-index:10000;background:rgba(6,12,20,.94);display:flex;align-items:center;justify-content:center;font-family:inherit}',
    '#figzoom .fz-scroll{width:100%;height:100%;overflow:auto;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
    '#figzoom img{display:block;width:auto;max-width:none;height:auto;background:#fff;border-radius:8px;box-shadow:0 14px 44px rgba(0,0,0,.55);cursor:zoom-out}',
    '#figzoom.zoom img{cursor:zoom-in}',
    '#figzoom .fz-btn{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:12px;width:40px;height:40px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.18);color:#fff;font-size:22px;line-height:38px;text-align:center;cursor:pointer}',
    '#figzoom .fz-hint{position:absolute;left:0;right:0;bottom:calc(8px + env(safe-area-inset-bottom,0px));text-align:center;color:rgba(255,255,255,.78);font-size:12.5px;line-height:1.5;pointer-events:none;padding:0 12px}',
    'body.fz-open{overflow:hidden}'
  ].join('');
  var style = document.createElement('style');
  style.id = 'figzoom-style';
  style.textContent = css;
  document.head.appendChild(style);

  var ov = null, img = null, sc = null, fitW = 0, zoomW = 0, zoomed = false;

  function onKey(e) { if (e.key === 'Escape' || e.key === 'Esc') close(); }
  function close() {
    if (!ov) return;
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    ov = null; img = null; sc = null;
    document.body.classList.remove('fz-open');
    document.removeEventListener('keydown', onKey);
  }
  function apply() {
    if (!img) return;
    img.style.width = (zoomed ? zoomW : fitW) + 'px';
    ov.classList.toggle('zoom', zoomed);
  }
  function metrics() {
    var vw = window.innerWidth || document.documentElement.clientWidth || 375;
    var natW = (img && img.naturalWidth) || 1000;
    fitW = Math.min(vw - 28, natW);
    zoomW = Math.round(fitW * (vw < 700 ? 2.6 : 1.8));
  }

  function open(src, alt) {
    close();
    ov = document.createElement('div');
    ov.id = 'figzoom';
    sc = document.createElement('div');
    sc.className = 'fz-scroll';
    img = document.createElement('img');
    img.alt = alt || '';
    img.src = src;
    sc.appendChild(img);
    var btn = document.createElement('button');
    btn.className = 'fz-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', '关闭');
    btn.innerHTML = '&times;';
    var hint = document.createElement('div');
    hint.className = 'fz-hint';
    hint.textContent = '点击图片放大 / 还原 · 拖动查看 · 点空白或 ✕ 关闭';
    ov.appendChild(sc); ov.appendChild(btn); ov.appendChild(hint);
    document.body.appendChild(ov);
    document.body.classList.add('fz-open');
    document.addEventListener('keydown', onKey);
    zoomed = false;
    metrics();
    apply();
    img.addEventListener('load', function () { if (img) { metrics(); apply(); } });
    sc.addEventListener('click', function (e) { if (e.target === sc) close(); });
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      zoomed = !zoomed;
      apply();
      if (zoomed) {
        sc.scrollLeft = Math.max(0, (img.offsetWidth - sc.clientWidth) / 2);
        sc.scrollTop = Math.max(0, (img.offsetHeight - sc.clientHeight) / 2);
      }
    });
    btn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (t.closest('#figzoom')) return;
    var fig = t.closest ? t.closest('figure.fig') : null;
    if (!fig) return;
    e.preventDefault();
    open(t.currentSrc || t.src, t.alt);
  });
})();
