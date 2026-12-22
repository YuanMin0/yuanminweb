/* ==========================================================================
   MediLearn · 高级视觉特效引擎 (FX)
   极光背景 / 滚动揭示 / 光斑跟随 / 涟漪 / 数字滚动 / 视差 / 彩带
   纯原生实现，无依赖；自动尊重 prefers-reduced-motion
   ========================================================================== */
(function () {
  'use strict';

  var WB = window.WB;
  if (!WB) return;

  var reduce = false;
  try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var fx = {};
  WB.fx = fx;

  /* ---------------- 1. 极光背景 ---------------- */
  fx.aurora = function () {
    if (document.querySelector('.fx-bg')) return;
    var d = document.createElement('div');
    d.className = 'fx-bg';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<i></i><i></i><i></i><div class="fx-grid"></div>';
    document.body.insertBefore(d, document.body.firstChild);

    if (reduce) return;
    // 鼠标轻微视差
    var orbs = d.querySelectorAll('i');
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - .5) * 2;
      ty = (e.clientY / window.innerHeight - .5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    function step() {
      cx += (tx - cx) * .06; cy += (ty - cy) * .06;
      for (var i = 0; i < orbs.length; i++) {
        var k = (i + 1) * 9;
        /* 用独立的 translate 属性：既不走重排，也不会覆盖关键帧里的 transform 漂移 */
        orbs[i].style.translate = (cx * k).toFixed(2) + 'px ' + (cy * k).toFixed(2) + 'px';
      }
      if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) raf = requestAnimationFrame(step);
      else raf = 0;
    }
  };

  /* ---------------- 2. 滚动揭示 ---------------- */
  var io = null;
  var revealFailsafe = 0;
  var rvQueue = [];   /* 尚未显现的 .rv 元素（只保留还在 DOM 里的） */

  /* 安全兜底：把当前位于视口内却仍未显现的元素强制显现，
     避免因观察器未回调（隐藏标签页 / 打印 / 老引擎）导致内容永久不可见。
     视口外的元素保持原样，滚动动画不受影响。 */
  function revealVisible() {
    if (!rvQueue.length) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var hit = [];
    /* 先只读（量位置）再统一写（加类）：读写交错会让每次 classList.add 之后的
       getBoundingClientRect 都强制重算样式，元素多时首屏会卡出上百毫秒 */
    for (var i = rvQueue.length - 1; i >= 0; i--) {
      var el = rvQueue[i];
      if (!el.isConnected) { rvQueue.splice(i, 1); continue; }
      if (el.classList.contains('rv-in')) { rvQueue.splice(i, 1); continue; }
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        hit.push(el);
        rvQueue.splice(i, 1);
      }
    }
    for (var k = 0; k < hit.length; k++) hit[k].classList.add('rv-in');
  }
  function dropRv(el) {
    var k = rvQueue.indexOf(el);
    if (k > -1) rvQueue.splice(k, 1);
  }

  fx.reveal = function (root) {
    root = root || document;
    var els = root.querySelectorAll('.rv:not(.rv-in)');
    if (!els.length) return;
    if (reduce || !('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('rv-in');
      rvQueue.length = 0;
      return;
    }
    if (!io) {
      /* 不能用负的底部 rootMargin：页面滚到最底时，落在视口底部那一条带里的元素
         永远进不了观察区，会一直停在 opacity:0。改为整视口 + 低阈值。 */
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('rv-in');
            io.unobserve(en.target);
            dropRv(en.target);
          }
        });
      }, { rootMargin: '0px', threshold: .02 });
    }
    for (var j = 0; j < els.length; j++) {
      io.observe(els[j]);
      if (rvQueue.indexOf(els[j]) < 0) rvQueue.push(els[j]);
    }

    /* 先同步把「已经在视口内」的元素显示出来：
       观察器回调是异步的，页面加载很快时首屏会短暂空白。
       放到下一帧执行：解析期强制同步布局会把整页样式/布局算进同一个长任务（首屏卡 300ms） */
    requestAnimationFrame(function () { revealVisible(); });

    clearTimeout(revealFailsafe);
    revealFailsafe = setTimeout(revealVisible, 600);
    /* 字体/图片加载完成后布局会变，再补一次 */
    if (!fx._revealOnLoad) {
      fx._revealOnLoad = true;
      window.addEventListener('load', function () { revealVisible(); });
      window.addEventListener('resize', function () { revealVisible(); }, { passive: true });
      /* 滚动兜底：个别引擎观察器延迟/漏回调时，滚到附近也保证内容显现（每帧最多一次，只读几何） */
      var rvRaf = 0;
      window.addEventListener('scroll', function () {
        if (rvRaf || !rvQueue.length) return;
        rvRaf = requestAnimationFrame(function () { rvRaf = 0; revealVisible(); });
      }, { passive: true });
    }
  };

  /* ---------------- 3. 光斑跟随 ---------------- */
  fx.spotlight = function (root) {
    root = root || document;
    var els = root.querySelectorAll('.spot:not([data-spot])');
    for (var i = 0; i < els.length; i++) {
      (function (el) {
        el.setAttribute('data-spot', '1');
        var rect = null;   /* 每次进入才量一次，避免每帧强制同步布局 */
        function place(e) {
          if (!rect) rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', (e.clientX - rect.left).toFixed(1) + 'px');
          el.style.setProperty('--my', (e.clientY - rect.top).toFixed(1) + 'px');
        }
        el.addEventListener('mouseenter', function (e) {
          rect = el.getBoundingClientRect();
          place(e);
        }, { passive: true });
        el.addEventListener('mousemove', place, { passive: true });
        el.addEventListener('mouseleave', function () { rect = null; }, { passive: true });
      })(els[i]);
    }
  };

  /* ---------------- 4. 涟漪 ---------------- */
  fx.ripple = function (root) {
    root = root || document;
    /* 多个页面会在 render 里再调一次 fx.init()，这里必须幂等，
       否则 document 上会叠出多个 click 监听，一次点击冒出好几圈涟漪 */
    if (root.__fxRipple) return;
    root.__fxRipple = true;
    root.addEventListener('click', function (e) {
      if (reduce) return;
      var t = e.target.closest ? e.target.closest('.gbtn, .btn, .tab, .tile, .qdot') : null;
      if (!t) return;
      t.classList.add('ripple-host');
      var r = t.getBoundingClientRect();
      var size = Math.max(r.width, r.height);
      var s = document.createElement('span');
      s.className = 'ripple';
      s.style.width = s.style.height = size + 'px';
      s.style.left = (e.clientX - r.left - size / 2) + 'px';
      s.style.top = (e.clientY - r.top - size / 2) + 'px';
      t.appendChild(s);
      setTimeout(function () { s.remove(); }, 660);
    });
  };

  /* ---------------- 5. 数字滚动 ---------------- */
  fx.countUp = function (el, to, opt) {
    opt = opt || {};
    var dur = opt.dur || 900, from = opt.from || 0, dec = opt.dec || 0, suf = opt.suffix || '';
    if (reduce) { el.textContent = to.toFixed(dec) + suf; return; }
    var t0 = 0, done = false;
    /* expo-out：前段冲得快、后段稳稳落位，比三次方更像「数字自己停下来」 */
    function ease(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function settle() {
      if (done) return;
      done = true;
      el.textContent = to.toFixed(dec) + suf;
    }
    function frame(ts) {
      if (done) return;
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      el.textContent = (from + (to - from) * ease(p)).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(frame);
      else settle();
    }
    requestAnimationFrame(frame);
    /* 完成保证：若 rAF 被节流/暂停（后台标签页、省电模式、打印、无头环境），
       定时器兜底写入最终值，确保数字不会停留在初始值。 */
    setTimeout(settle, dur + 120);
  };
  /** 自动扫描 [data-count] 元素 */
  fx.autoCount = function (root) {
    root = root || document;
    var els = root.querySelectorAll('[data-count]:not([data-counted])');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.setAttribute('data-counted', '1');
      var to = parseFloat(el.getAttribute('data-count')) || 0;
      var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      var suf = el.getAttribute('data-suffix') || '';
      (function (el, to, dec, suf) {
        function run() {
          if (el.getAttribute('data-count-run')) return;
          el.setAttribute('data-count-run', '1');
          fx.countUp(el, to, { dec: dec, suffix: suf });
        }
        if (reduce || !('IntersectionObserver' in window)) { run(); return; }
        var ob = new IntersectionObserver(function (en) {
          if (en[0].isIntersecting) { run(); ob.disconnect(); }
        }, { threshold: .3 });
        ob.observe(el);
        /* 安全兜底：观察器未回调时，对已在视口内的元素延时启动计数，
           避免数字长期停留在初始值 0。 */
        setTimeout(function () {
          if (el.getAttribute('data-count-run')) return;
          var r = el.getBoundingClientRect();
          var vh = window.innerHeight || document.documentElement.clientHeight || 0;
          if (r.top < vh && r.bottom > 0) run();
        }, 1200);
      })(el, to, dec, suf);
    }
  };

  /* ---------------- 7. 悬浮操作坞 ---------------- */
  fx.dock = function (items) {
    if (!items || !items.length || document.querySelector('.dock')) return;
    var d = document.createElement('div');
    d.className = 'dock';
    d.innerHTML = items.map(function (it) {
      return '<a class="gbtn gbtn-sm" href="' + it.href + '">' +
        (it.ico ? '<span class="gbtn-ico">' + it.ico + '</span>' : '') +
        '<span>' + WB.esc(it.label) + '</span></a>';
    }).join('');
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.classList.toggle('on', window.scrollY > 260); });

    /* 出现规则：滚过一屏后常驻；向下阅读时自动收起，避免压住正文；
       向上滚一段、鼠标移到屏幕底部、或键盘聚焦时才再次出现。 */
    var lastY = window.scrollY, acc = 0, peekT = null;

    function show() { d.classList.remove('hide'); }
    function hide() { if (d.classList.contains('on')) d.classList.add('hide'); }
    function peek() {
      show();
      clearTimeout(peekT);
      peekT = setTimeout(function () {
        if (!d.matches(':hover') && document.activeElement && !d.contains(document.activeElement)) hide();
      }, 2800);
    }

    function apply() {
      raf = 0;
      var y = window.scrollY, dy = y - lastY;
      lastY = y;
      var on = y > 260;
      d.classList.toggle('on', on);
      if (!on) { acc = 0; show(); return; }
      if (dy > 0) { acc = 0; hide(); }
      else if (dy < 0) {
        acc += -dy;
        if (acc > 90) { acc = 0; peek(); }
      }
    }

    /* 滚动事件比帧还密，合并到每帧算一次，避免一帧内反复读写 class */
    var raf = 0;
    function onScroll() { if (!raf) raf = requestAnimationFrame(apply); }
    window.addEventListener('scroll', onScroll, { passive: true });

    /* 只有指针真的进入底部热区、且坞是收起状态时才处理，
       否则每次 mousemove 都会 clearTimeout 一次，纯属浪费 */
    document.addEventListener('mousemove', function (e) {
      if (e.clientY < window.innerHeight - 130) return;
      if (!d.classList.contains('hide') && d.classList.contains('on')) return;
      clearTimeout(peekT);
      show();
    }, { passive: true });
    d.addEventListener('mouseenter', function () { clearTimeout(peekT); show(); });
    d.addEventListener('focusin', function () { clearTimeout(peekT); show(); });
    onScroll();
  };

  /* ---------------- 8. 彩带庆祝 ---------------- */
  fx.confetti = function (n) {
    if (reduce) return;
    n = n || 46;
    var colors = ['#2563eb', '#0d9488', '#e11d48', '#d97706', '#7c3aed', '#0891b2'];
    for (var i = 0; i < n; i++) {
      var s = document.createElement('span');
      s.className = 'confetti';
      s.style.left = Math.random() * 100 + 'vw';
      s.style.background = colors[(Math.random() * colors.length) | 0];
      s.style.animationDuration = (1.9 + Math.random() * 1.7) + 's';
      s.style.animationDelay = (Math.random() * .5) + 's';
      s.style.opacity = .85;
      document.body.appendChild(s);
      (function (el) { setTimeout(function () { el.remove(); }, 4200); })(s);
    }
  };

  /* ---------------- 9. 卡片 3D 倾斜 ---------------- */
  fx.tilt = function (root) {
    if (reduce) return;
    root = root || document;
    var els = root.querySelectorAll('[data-tilt]:not([data-tilted])');
    for (var i = 0; i < els.length; i++) {
      (function (el) {
        el.setAttribute('data-tilted', '1');
        var max = parseFloat(el.getAttribute('data-tilt')) || 6;
        var rect = null;   /* 进入时量一次，移动中不再读布局 */
        el.addEventListener('mouseenter', function () {
          rect = el.getBoundingClientRect();
        }, { passive: true });
        el.addEventListener('mousemove', function (e) {
          if (!rect) rect = el.getBoundingClientRect();
          var px = (e.clientX - rect.left) / rect.width - .5;
          var py = (e.clientY - rect.top) / rect.height - .5;
          el.style.transform = 'perspective(900px) rotateY(' + (px * max) + 'deg) rotateX(' + (-py * max) + 'deg) translateY(-4px)';
        }, { passive: true });
        el.addEventListener('mouseleave', function () { rect = null; el.style.transform = ''; });
      })(els[i]);
    }
  };

  /* ---------------- 10. 打字机 ---------------- */
  fx.typewriter = function (el, texts, opt) {
    opt = opt || {};
    var speed = opt.speed || 68, pause = opt.pause || 1500;
    if (reduce) { el.textContent = texts[0] || ''; return; }
    var i = 0, j = 0, del = false;
    (function tick() {
      var cur = texts[i % texts.length];
      if (!del) {
        el.textContent = cur.slice(0, ++j);
        if (j >= cur.length) { del = true; return setTimeout(tick, pause); }
        return setTimeout(tick, speed);
      }
      el.textContent = cur.slice(0, --j);
      if (j <= 0) { del = false; i++; return setTimeout(tick, 320); }
      setTimeout(tick, speed / 2.4);
    })();
  };

  /* ---------------- 11. 一键初始化 ---------------- */
  fx.init = function (opts) {
    opts = opts || {};
    fx.aurora();
    fx.ripple(document);
    fx.spotlight(document);
    fx.autoCount(document);
    fx.reveal(document);
    fx.tilt(document);
    if (opts.dock) fx.dock(opts.dock);
  };

  /** 内容动态插入后调用，重新绑定特效 */
  fx.refresh = function () {
    fx.spotlight(document);
    fx.reveal(document);
    fx.autoCount(document);
    fx.tilt(document);
  };
})();

/* ==========================================================================
   阅读进度条 + 回到顶部（全站通用）
   ========================================================================== */
(function () {
  if (typeof document === 'undefined' || document.getElementById('mlProg')) return;

  function init() {
    if (!document.body) return;

    var bar = document.createElement('div');
    bar.id = 'mlProg';
    var top = document.createElement('button');
    top.id = 'mlTop';
    top.type = 'button';
    top.setAttribute('aria-label', '回到顶部');
    top.textContent = '↑';
    document.body.appendChild(bar);
    document.body.appendChild(top);

    /* 可滚动高度缓存：scrollHeight 是布局读取，每帧读会强制同步布局。
       改成内容尺寸变化时才量一次（ResizeObserver 事件驱动）。 */
    var maxScroll = 0;
    function measure() {
      var doc = document.documentElement;
      maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
    }
    if ('ResizeObserver' in window) {
      try { new ResizeObserver(measure).observe(document.body); } catch (e) {}
    }
    window.addEventListener('resize', function () { measure(); onScroll(); }, { passive: true });

    var raf = 0;
    function paint() {
      raf = 0;
      if (!maxScroll) measure();   /* 缓存还没建立时补量一次（只在极少数情况触发） */
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var ratio = maxScroll > 240 ? Math.min(1, y / maxScroll) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      bar.classList.toggle('on', maxScroll > 240 && y > 40);
      top.classList.toggle('on', y > 520);
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(paint); }

    window.addEventListener('scroll', onScroll, { passive: true });
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    measure();
    paint();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
