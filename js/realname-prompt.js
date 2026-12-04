/* ==========================================================================
   实名补全提醒
   --------------------------------------------------------------------------
   - 已登录、但还没填真实姓名/年级的用户，每天首次进站提醒一次
   - 可点「稍后再说」关闭，当天不再弹；设置页不弹（正在填）
   - 真实姓名只用于正确率排行榜，不在评论区等公开位置展示
   ========================================================================== */
(function () {
  'use strict';
  if (window.__rnPrompt) return;
  window.__rnPrompt = 1;

  var KEY = 'medilearn.realname.prompt';
  var d = new Date();
  var today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();

  function done() { try { localStorage.setItem(KEY, today); } catch (e) {} }
  function seen() { try { return localStorage.getItem(KEY) === today; } catch (e) { return false; } }

  if (seen()) return;
  /* 设置页、管理后台不弹（后台要能直接操作，别被遮挡） */
  if (/(settings|admin)\.html$/.test(location.pathname)) return;

  function show() {
    var css = document.createElement('style');
    css.textContent = `
      #rnMask{position:fixed;inset:0;z-index:9990;display:grid;place-items:center;padding:20px;
        background:rgba(10,16,28,.5);opacity:0;transition:opacity .25s}
      #rnMask.on{opacity:1}
      .rn-box{width:min(420px,100%);background:#fff;border-radius:18px;padding:26px 24px 20px;
        box-shadow:0 26px 70px rgba(8,16,32,.3);transform:translateY(14px) scale(.98);
        transition:transform .3s cubic-bezier(.2,.9,.2,1)}
      #rnMask.on .rn-box{transform:none}
      .rn-badge{display:inline-block;padding:3px 9px;border-radius:999px;background:#eff5ff;color:#1d4ed8;
        font-size:11px;font-weight:700;letter-spacing:.04em}
      .rn-t{margin:12px 0 8px;font-size:19px;font-weight:700;color:#0f172a}
      .rn-d{font-size:13.5px;line-height:1.85;color:#5b6570;margin:0}
      .rn-d b{color:#0f172a}
      .rn-warn{margin-top:12px;padding:10px 12px;border-radius:10px;background:#fffbeb;
        border:1px solid #fde68a;color:#92400e;font-size:12.5px;line-height:1.75}
      .rn-btns{display:flex;gap:10px;margin-top:18px}
      .rn-btns button{flex:1;padding:11px 0;border-radius:10px;font:inherit;font-size:14px;
        font-weight:600;cursor:pointer;border:1px solid #e6eaf0;background:#fff;color:#5b6570;
        transition:background .16s}
      .rn-btns button:hover{background:#f5f7fb}
      .rn-btns .rn-go{background:#2563eb;border-color:#2563eb;color:#fff}
      .rn-btns .rn-go:hover{filter:brightness(1.06);background:#2563eb}
      @media (prefers-color-scheme:dark){
        .rn-box{background:#151b26}
        .rn-badge{background:#1b2b45;color:#8fb4ff}
        .rn-t{color:#f0f5fb}
        .rn-d{color:#a8b4c6}
        .rn-d b{color:#f0f5fb}
        .rn-warn{background:#2a2213;border-color:#4a3a18;color:#e5c07b}
        .rn-btns button{background:#1c2532;border-color:#2a3646;color:#a8b4c6}
        .rn-btns button:hover{background:#232e3d}
        .rn-btns .rn-go{background:#2563eb;border-color:#2563eb;color:#fff}
      }
    `;
    document.head.appendChild(css);

    var mask = document.createElement('div');
    mask.id = 'rnMask';
    mask.innerHTML =
      '<div class="rn-box" role="dialog" aria-modal="true" aria-labelledby="rnT">' +
        '<span class="rn-badge">需要补全实名</span>' +
        '<h2 class="rn-t" id="rnT">补全实名信息</h2>' +
        '<p class="rn-d">本站仅面向<b>本校在读学生</b>开放，注册需要填写真实姓名和入学年级，' +
        '用于核验本校身份、防止校外人员注册。请填本人真实姓名（2–4 个汉字），不要乱填。' +
        '真实姓名<b>只有你自己能看到</b>，是否在排行榜显示由你决定。</p>' +
        '<div class="rn-warn">填写后不能自行修改，如需更正请联系管理员。</div>' +
        '<div class="rn-btns">' +
          '<button type="button" class="rn-later">以后再说</button>' +
          '<button type="button" class="rn-go">去填写</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(mask);
    requestAnimationFrame(function () { mask.classList.add('on'); });

    function close() {
      done();
      mask.classList.remove('on');
      setTimeout(function () { mask.remove(); css.remove(); }, 320);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    mask.querySelector('.rn-later').addEventListener('click', close);
    mask.querySelector('.rn-go').addEventListener('click', function () {
      done();
      location.href = (window.WB && WB.BASE ? WB.BASE : '') + 'settings.html#realname';
    });
    mask.addEventListener('click', function (e) { if (e.target === mask) close(); });
    document.addEventListener('keydown', onKey);
  }

  function init() {
    if (!window.WB || !WB.me) return;
    WB.me().then(function (j) {
      var u = j && j.user;
      if (!u) return;             /* 未登录不打扰 */
      if (u.realNameAt) return;   /* 已实名不再弹 */
      show();
    }).catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 900); });
  } else {
    setTimeout(init, 900);
  }
})();
