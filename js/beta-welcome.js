/* ==========================================================================
   内测成员每日欢迎页
   --------------------------------------------------------------------------
   - 仅对已领取内测资格（/api/beta/status claimed=true）的账号显示
   - 每天第一次打开任意页面弹出一次，localStorage 记录日期
   - 称呼取当前账号昵称（接口实时返回），不再写死
   - 时间轴（抖音开屏式）：
       0.00s  背景亮起，金色光晕扩散、光环外扩
       0.12s  玻璃卡片浮现
       0.56s  徽章弹入 → 0.88s 标题 → 1.24s 副标题
       1.54s  连续天数（数字滚动）→ 1.80s 分割线 → 1.96s 提示
       1.05s  一道高光扫过卡片
       4.40s  从下往上依次消散（每项间隔 80ms，向上位移 + 失焦）
       5.23s  整屏淡出，5.68s 移除
   - 点击任意处 / Esc / Enter 立即进入消散阶段
   ========================================================================== */
(function () {
  'use strict';
  if (window.__betaWelcome) return;
  window.__betaWelcome = 1;

  /* v2：动画改版后换键，让当天已看过旧版的账号也能再看到一次新开屏 */
  var KEY = 'medilearn.beta.welcome.v2';
  var today = new Date();
  var day = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');

  /* 时间轴（毫秒） */
  var T = {
    enter: [560, 880, 1240, 1540, 1800, 1960], /* 徽章/标题/副标题/天数/线/提示 */
    out: 4250,      /* 开始退场 */
    outStep: 150,   /* 相邻元素退场间隔（拉开才有「依次」的感觉） */
    maskOut: 1160,  /* 退场完成后遮罩淡出 */
    total: 1720     /* 彻底移除 */
  };

  function seen() {
    try { return localStorage.getItem(KEY) === day; } catch (e) { return false; }
  }
  function mark() {
    try { localStorage.setItem(KEY, day); } catch (e) {}
  }

  function greet() {
    var h = new Date().getHours();
    if (h < 5) return '夜深了';
    if (h < 9) return '早上好';
    if (h < 12) return '上午好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function show(claimedAt, nickname) {
    window.__bwStart = performance.now();
    var n = 1;
    if (claimedAt) {
      n = Math.max(1, Math.floor((Date.now() - claimedAt) / 86400000) + 1);
    }

    var name = String(nickname || '').trim() || '同学';
    if (name.length > 12) name = name.slice(0, 12) + '…';

    var css = document.createElement('style');
    css.textContent = `
      #bwMask{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;
        background:radial-gradient(120% 90% at 50% 0%,#1B2A4A 0%,#0C1424 55%,#070C16 100%);
        opacity:0;transition:opacity .55s ease;overflow:hidden}
      #bwMask.on{opacity:1}

      /* 背景：中心光晕由小扩散，轻微呼吸 */
      .bw-glow{position:absolute;width:min(86vmin,720px);height:min(86vmin,720px);border-radius:50%;
        background:radial-gradient(circle,rgba(217,167,94,.26) 0%,rgba(217,167,94,.07) 42%,rgba(217,167,94,0) 68%);
        opacity:0;transform:scale(.3);pointer-events:none;
        transition:opacity 1.3s ease,transform 1.5s cubic-bezier(.19,1,.22,1)}
      #bwMask.on .bw-glow{opacity:1;transform:scale(1)}

      /* 背景：两圈金环向外扩散后消失 */
      .bw-ring{position:absolute;width:150px;height:150px;border-radius:50%;pointer-events:none;
        border:1px solid rgba(217,167,94,.55);opacity:0}
      #bwMask.on .bw-ring{animation:bwRing 2.6s cubic-bezier(.16,1,.3,1) .08s forwards}
      #bwMask.on .bw-ring.r2{animation-delay:.42s;border-color:rgba(245,217,160,.3)}
      @keyframes bwRing{0%{opacity:0;transform:scale(.25)}16%{opacity:.75}100%{opacity:0;transform:scale(5.6)}}

      /* 玻璃卡片：先虚后实 */
      .bw-card{position:relative;z-index:2;text-align:center;padding:40px 48px;border-radius:22px;overflow:hidden;
        background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));
        border:1px solid rgba(217,167,94,.38);backdrop-filter:blur(14px);
        box-shadow:0 30px 80px -30px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.18);
        opacity:0;transform:scale(.965) translateY(12px);filter:blur(6px);
        transition:opacity 1s cubic-bezier(.19,1,.22,1),transform 1s cubic-bezier(.19,1,.22,1),filter 1s cubic-bezier(.19,1,.22,1);
        transition-delay:.12s}
      #bwMask.on .bw-card{opacity:1;transform:none;filter:none}

      /* 高光扫过卡片 */
      .bw-sweep{position:absolute;inset:-40%;pointer-events:none;
        background:linear-gradient(104deg,transparent 40%,rgba(255,246,224,.14) 50%,transparent 60%);
        transform:translateX(-75%);opacity:0}
      #bwMask.on .bw-sweep{animation:bwSweep 1.5s ease-out 1.05s 1}
      @keyframes bwSweep{0%{opacity:0;transform:translateX(-75%)}
        18%{opacity:1}100%{opacity:0;transform:translateX(75%)}}

      /* 内容元素：位移 + 失焦 + 渐显，延迟由 --d 控制 */
      .bw-el{opacity:0;transform:translateY(24px);filter:blur(10px);
        transition:opacity .9s cubic-bezier(.19,1,.22,1),transform .9s cubic-bezier(.19,1,.22,1),filter .9s cubic-bezier(.19,1,.22,1);
        transition-delay:var(--d,0ms)}
      .bw-el.in{opacity:1;transform:none;filter:blur(0)}
      /* 退场：向上飘走并失焦（delay 归零，错开完全交给 JS 定时器） */
      .bw-el.out{opacity:0;transform:translateY(-16px);filter:blur(8px);
        transition-duration:.38s;transition-delay:0s}

      /* 元素退完后卡片跟着隐去，避免空壳停留 */
      #bwMask.leaving .bw-card{opacity:0;transition-duration:.5s;transition-delay:1s}

      .bw-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 14px;border-radius:999px;
        background:linear-gradient(120deg,#F5D9A0,#D9A75E);color:#3A2A12;
        font:700 12.5px/1 var(--font-head,system-ui);letter-spacing:.06em}
      .bw-title{margin:20px 0 8px;font:700 clamp(26px,4.2vw,40px)/1.28 var(--font-head,"Songti SC",serif);
        background:linear-gradient(100deg,#FFF6E0 20%,#E8C078 45%,#FFF6E0 70%);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        background-size:220% 100%;animation:bwShine 5s linear infinite}
      @keyframes bwShine{to{background-position:-220% 0}}
      .bw-sub{color:#D8C9A6;font:15px/1.9 var(--font-kai,serif);margin-top:2px}
      .bw-day{margin-top:18px;color:#9FB6D0;font:13px/1.7 var(--font-kai,serif)}
      .bw-day b{color:#F5D9A0;font-size:20px;font-family:var(--font-head,serif);
        font-variant-numeric:tabular-nums;display:inline-block;min-width:1.2em}
      .bw-line{width:120px;height:1px;margin:18px auto 0;transform:scaleX(0);transform-origin:50% 50%;
        background:linear-gradient(90deg,transparent,rgba(245,217,160,.9),transparent);
        box-shadow:0 0 7px rgba(245,217,160,.35)}
      .bw-tip{margin-top:16px;color:#8A9CB5;font-size:11.5px}

      /* 金色粒子：从底部升起 */
      .bw-dot{position:absolute;width:4px;height:4px;border-radius:50%;background:#F5D9A0;opacity:0;
        animation:bwFloat linear infinite;pointer-events:none}
      @keyframes bwFloat{0%{transform:translateY(0) scale(.8);opacity:0}
        12%{opacity:.7}70%{opacity:.5}100%{transform:translateY(-46vh) scale(.3);opacity:0}}

      @media (max-width:560px){
        .bw-card{padding:30px 20px;margin:0 16px}
        .bw-title{font-size:24px}
        .bw-sub{font-size:13px;line-height:1.95}
      }
      @media (prefers-reduced-motion:reduce){
        .bw-el,.bw-card{opacity:1;transform:none;filter:none;transition:none}
        .bw-glow{opacity:1;transform:none;transition:none}
        .bw-ring,.bw-sweep,.bw-dot{display:none}
        .bw-title{animation:none}
      }
    `;
    document.head.appendChild(css);

    var mask = document.createElement('div');
    mask.id = 'bwMask';
    mask.innerHTML =
      '<div class="bw-glow"></div>' +
      '<div class="bw-ring r1"></div>' +
      '<div class="bw-ring r2"></div>' +
      '<div class="bw-card">' +
        '<div class="bw-sweep"></div>' +
        '<span class="bw-el bw-badge">★ 内测成员</span>' +
        '<h2 class="bw-el bw-title">' + esc(greet()) + '，' + esc(name) + '</h2>' +
        '<p class="bw-el bw-sub">感谢你参与 MediLearn 内测<br>你的每一条反馈，都在让这个站变得更好</p>' +
        '<div class="bw-el bw-day">连续陪伴 <b>0</b> 天</div>' +
        '<div class="bw-el bw-line"></div>' +
        '<p class="bw-el bw-tip">点击任意处继续</p>' +
      '</div>';

    document.body.appendChild(mask);

    var els = mask.querySelectorAll('.bw-el');
    for (var i = 0; i < els.length; i++) {
      els[i].style.setProperty('--d', T.enter[i] + 'ms');
    }

    var closed = false;
    var autoT = 0;
    var dayT = 0;

    function close() {
      if (closed) return;
      closed = true;
      clearTimeout(autoT);
      clearTimeout(dayT);
      /* 反序退场：最后出现的先走，逐项错开 */
      for (var k = 0; k < els.length; k++) {
        (function (el, idx) {
          setTimeout(function () { el.classList.add('out'); }, (els.length - 1 - idx) * T.outStep);
        })(els[k], k);
      }
      mask.classList.add('leaving');
      setTimeout(function () { mask.classList.remove('on'); }, T.maskOut);
      setTimeout(function () { mask.remove(); css.remove(); }, T.total);
      mark();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') close(); }

    requestAnimationFrame(function () {
      mask.classList.add('on');
      /* 入场：统一加 in，靠 --d 错开 */
      for (var k = 0; k < els.length; k++) els[k].classList.add('in');

      /* 粒子在亮起后再生成，避免动画提前跑完 */
      for (var p = 0; p < 22; p++) {
        var d = document.createElement('i');
        d.className = 'bw-dot';
        d.style.left = (Math.random() * 100).toFixed(1) + '%';
        d.style.top = (58 + Math.random() * 42).toFixed(1) + '%';
        d.style.animationDuration = (4.5 + Math.random() * 5).toFixed(1) + 's';
        d.style.animationDelay = (Math.random() * 2.6).toFixed(2) + 's';
        mask.appendChild(d);
      }
    });

    /* 天数数字滚动 */
    dayT = setTimeout(function () {
      if (closed) return;
      var num = mask.querySelector('.bw-day b');
      if (!num) return;
      var t0 = performance.now();
      (function step(now) {
        if (closed) return;
        var p = Math.min(1, (now - t0) / 700);
        num.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }, T.enter[3]);

    mask.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    autoT = setTimeout(close, T.out);
  }

  function init() {
    /* 本地调试：?bwtest=1 强制播放（仅 localhost 生效，线上无效） */
    if (/[?&]bwtest\b/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      show(Date.now() - 86400000 * 4, '测试同学');
      return;
    }
    if (seen()) return;

    /* 内测资格已并入 /api/auth/me，且走 60 秒缓存，不再单独请求 /api/beta/status */
    function afterMe(j) {
      if (j && j.ok && j.beta) {
        if (j.beta.claimed) show(j.beta.claimedAt, j.user && j.user.nickname);
        return;
      }
      /* 过渡期兜底：旧接口没有 beta 字段时退回独立接口 */
      fetch('/api/beta/status', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (b) { if (b && b.ok && b.claimed) show(b.claimedAt, b.nickname); })
        .catch(function () {});
    }

    var loadMe = (WB.me ? WB.me() : fetch('/api/auth/me', { credentials: 'include' })
      .then(function (r) { return r.json(); }));
    loadMe.then(afterMe).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else setTimeout(init, 600);
})();
