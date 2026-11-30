/* ==========================================================================
   内测成员每日欢迎页
   --------------------------------------------------------------------------
   - 仅对已领取内测资格（/api/beta/status claimed=true）的账号显示
   - 每天第一次打开任意页面弹出一次，localStorage 记录日期
   - 全屏金色特效：光晕、粒子、流光字、徽章、第 N 天
   - 点击任意处或 6 秒后关闭；不支持动画时直接跳过
   ========================================================================== */
(function () {
  'use strict';
  if (window.__betaWelcome) return;
  window.__betaWelcome = 1;

  var KEY = 'medilearn.beta.welcome';
  var today = new Date();
  var day = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');

  function seen() {
    try { return localStorage.getItem(KEY) === day; } catch (e) { return false; }
  }
  function mark() {
    try { localStorage.setItem(KEY, day); } catch (e) {}
  }

  function greet() {
    var h = new Date().getHours();
    if (h < 5) return '夜深了，还在坚持';
    if (h < 9) return '早上好';
    if (h < 12) return '上午好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function show(claimedAt) {
    var n = 1;
    if (claimedAt) {
      n = Math.max(1, Math.floor((Date.now() - claimedAt) / 86400000) + 1);
    }

    var css = document.createElement('style');
    css.textContent = `
      #bwMask{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;
        background:radial-gradient(120% 90% at 50% 0%,#1B2A4A 0%,#0C1424 55%,#070C16 100%);
        opacity:0;transition:opacity .5s ease;overflow:hidden}
      #bwMask.on{opacity:1}
      #bwMask::before{content:'';position:absolute;width:120vmax;height:120vmax;
        background:radial-gradient(circle,rgba(217,167,94,.22) 0%,rgba(217,167,94,0) 55%);
        animation:bwSpin 18s linear infinite}
      @keyframes bwSpin{to{transform:rotate(360deg)}}
      .bw-card{position:relative;z-index:2;text-align:center;padding:38px 46px;border-radius:22px;
        background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));
        border:1px solid rgba(217,167,94,.38);backdrop-filter:blur(14px);
        box-shadow:0 30px 80px -30px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.18);
        transform:translateY(18px) scale(.96);opacity:0;
        animation:bwIn .7s cubic-bezier(.22,1,.36,1) .12s forwards}
      @keyframes bwIn{to{transform:none;opacity:1}}
      .bw-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 14px;border-radius:999px;
        background:linear-gradient(120deg,#F5D9A0,#D9A75E);color:#3A2A12;
        font:700 12.5px/1 var(--font-head,system-ui);letter-spacing:.06em}
      .bw-title{margin:20px 0 6px;font:700 clamp(26px,4vw,40px)/1.25 var(--font-head,"Songti SC",serif);
        background:linear-gradient(100deg,#FFF6E0 20%,#E8C078 45%,#FFF6E0 70%);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        background-size:220% 100%;animation:bwShine 4.5s linear infinite}
      @keyframes bwShine{to{background-position:-220% 0}}
      .bw-sub{color:#D8C9A6;font:15px/1.9 var(--font-kai,serif);margin-top:4px}
      .bw-day{margin-top:18px;color:#9FB6D0;font:13px/1.7 var(--font-kai,serif)}
      .bw-day b{color:#F5D9A0;font-size:19px;font-family:var(--font-head,serif)}
      .bw-line{width:120px;height:1px;margin:18px auto 0;
        background:linear-gradient(90deg,transparent,rgba(217,167,94,.75),transparent)}
      .bw-tip{margin-top:16px;color:#6E7F98;font-size:11.5px}
      .bw-dot{position:absolute;width:5px;height:5px;border-radius:50%;background:#F5D9A0;opacity:.65;
        animation:bwFloat linear infinite}
      @keyframes bwFloat{0%{transform:translateY(0) scale(1);opacity:0}
        15%{opacity:.75}100%{transform:translateY(-160px) scale(.4);opacity:0}}
      @media (prefers-reduced-motion:reduce){.bw-card,.bw-title,#bwMask::before{animation:none}}
    `;
    document.head.appendChild(css);

    var mask = document.createElement('div');
    mask.id = 'bwMask';
    mask.innerHTML =
      '<div class="bw-card">' +
        '<span class="bw-badge">★ 内测成员</span>' +
        '<h2 class="bw-title">' + greet() + '，元泯</h2>' +
        '<p class="bw-sub">感谢你参与 MediLearn 内测<br>你的每一条反馈，都在让这个站变得更好</p>' +
        '<div class="bw-day">连续陪伴 <b>' + n + '</b> 天</div>' +
        '<div class="bw-line"></div>' +
        '<p class="bw-tip">点击任意处继续</p>' +
      '</div>';

    /* 金色粒子 */
    for (var i = 0; i < 18; i++) {
      var d = document.createElement('i');
      d.className = 'bw-dot';
      d.style.left = (Math.random() * 100).toFixed(1) + '%';
      d.style.top = (60 + Math.random() * 40).toFixed(1) + '%';
      d.style.animationDuration = (4 + Math.random() * 5).toFixed(1) + 's';
      d.style.animationDelay = (Math.random() * 4).toFixed(1) + 's';
      mask.appendChild(d);
    }

    document.body.appendChild(mask);
    requestAnimationFrame(function () { mask.classList.add('on'); });

    function close() {
      mask.classList.remove('on');
      setTimeout(function () { mask.remove(); css.remove(); }, 520);
      mark();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') close(); }
    mask.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    setTimeout(close, 6000);
  }

  function init() {
    if (seen()) return;
    fetch('/api/beta/status', { credentials: 'include' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.ok && j.claimed) show(j.claimedAt);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else setTimeout(init, 600);
})();
