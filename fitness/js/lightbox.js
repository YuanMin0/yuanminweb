/* MediFit · 图片点击放大预览（所有页面内容区图片） */
(function () {
  if (window.__fitLightbox) return;
  window.__fitLightbox = true;

  var box = null;
  function ensure() {
    if (box) return box;
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lb-close" type="button" aria-label="关闭">×</button><img alt=""><div class="lb-cap"></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target !== box.querySelector('img')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    return box;
  }
  function open(src, alt, cap) {
    var b = ensure();
    var img = b.querySelector('img');
    img.src = src;
    img.alt = alt || '';
    b.querySelector('.lb-cap').textContent = cap || alt || '';
    b.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
  }
  function close() {
    if (!box) return;
    box.classList.remove('on');
    document.documentElement.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest ? e.target.closest('img') : null;
    if (!img) return;
    if (img.closest('.fit-user') || img.closest('.lightbox')) return;
    if (!img.closest('main')) return;
    var cap = '';
    var fig = img.closest('figure');
    if (fig) {
      var fc = fig.querySelector('figcaption');
      if (fc) cap = fc.textContent.trim();
    }
    open(img.currentSrc || img.src, img.alt, cap);
  });
})();
