/* ==========================================================================
   题目评论（刷题页 · 答后可见）
   --------------------------------------------------------------------------
   - 挂载点 qid = subjectId|kid|hash(stem)：题目顺序变了也不会串评论
   - 未作答只显示「讨论 N」，不返回内容
   - 赞踩、按赞排序、神评置顶、删除自己的评论
   ========================================================================== */
(function () {
  'use strict';
  if (window.WB && WB.cmt) return;

  var TYPES = [
    ['supplement', '解析补充', '💡'],
    ['mnemonic', '记忆口诀', '🧠'],
    ['pitfall', '易错点', '⚠️'],
    ['question', '疑问', '❓'],
    ['rant', '吐槽', '💬']
  ];
  var TYPE_NAME = {};
  TYPES.forEach(function (t) { TYPE_NAME[t[0]] = t[1]; });

  var CSS = ''
    + '.cmt{margin-top:16px;padding-top:14px;border-top:3px dashed rgba(11,18,32,.3)}'
    + '.cmt-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap}'
    + '.cmt-title{font-weight:900;font-size:15px}'
    + '.cmt-n{display:inline-block;min-width:24px;padding:1px 8px;border-radius:999px;background:#F0FF0A;'
    + 'border:2px solid #0B1220;font-size:12px;text-align:center}'
    + '.cmt-tip{font-size:12.5px;color:#5B6B80;font-weight:700}'
    + '.cmt-sort{margin-left:auto;display:flex;gap:6px}'
    + '.cmt-sort button{padding:3px 10px;border-radius:999px;border:2px solid rgba(11,18,32,.2);'
    + 'background:#fff;font:700 12px/1.4 inherit;cursor:pointer;color:#44506A}'
    + '.cmt-sort button.on{background:#0B1220;border-color:#0B1220;color:#F0FF0A}'
    + '.cmt-list{margin-top:11px;display:flex;flex-direction:column;gap:10px}'
    + '.cmt-item{display:flex;gap:10px;padding:11px 12px;border:2px solid rgba(11,18,32,.16);'
    + 'border-radius:12px;background:rgba(255,255,255,.78)}'
    + '.cmt-item.feat{border-color:#FFB020;background:#FFF9E4;box-shadow:3px 3px 0 rgba(11,18,32,.9)}'
    + '.cmt-av{width:34px;height:34px;border-radius:50%;border:2px solid #0B1220;object-fit:cover;'
    + 'background:#FFFDF0;flex:none;display:grid;place-items:center;font-weight:900;font-size:14px;color:#0B1220}'
    + '.cmt-main{flex:1;min-width:0}'
    + '.cmt-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:#44506A}'
    + '.cmt-nick{font-weight:900;color:#0B1220;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.cmt-tag{padding:1px 7px;border-radius:6px;background:#E8F0FF;border:1px solid #B9CDF0;'
    + 'font-size:11px;font-weight:700;color:#2B4A78}'
    + '.cmt-feat{padding:1px 7px;border-radius:6px;background:#FFB020;border:1px solid #0B1220;'
    + 'font-size:11px;font-weight:900;color:#0B1220}'
    + '.cmt-review{padding:1px 7px;border-radius:6px;background:#E8F0FF;border:1px dashed #7A93C0;'
    + 'font-size:11px;font-weight:700;color:#2B4A78}'
    + '.cmt-item.review{opacity:.82;border-style:dashed}'
    + '.cmt-text{margin-top:5px;font-size:14px;line-height:1.78;white-space:pre-wrap;word-break:break-word;color:#1B2436}'
    + '.cmt-act{display:flex;gap:14px;margin-top:7px;font-size:12.5px;color:#5B6B80}'
    + '.cmt-act button{background:none;border:0;padding:2px 0;cursor:pointer;color:inherit;font:inherit;font-weight:700}'
    + '.cmt-act button.on{color:#FF3B6B}'
    + '.cmt-form{margin-top:12px;padding:11px;border:2px solid rgba(11,18,32,.2);border-radius:12px;background:rgba(255,255,255,.86)}'
    + '.cmt-types{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}'
    + '.cmt-type{padding:3px 10px;border-radius:999px;border:2px solid rgba(11,18,32,.18);background:#fff;'
    + 'font:700 12px/1.5 inherit;cursor:pointer;color:#44506A}'
    + '.cmt-type.on{background:#F0FF0A;border-color:#0B1220;color:#0B1220}'
    + '.cmt-form textarea{width:100%;min-height:66px;padding:9px 11px;border:2px solid rgba(11,18,32,.2);'
    + 'border-radius:10px;font:14px/1.65 inherit;resize:vertical;background:#fff}'
    + '.cmt-form textarea:focus{outline:none;border-color:#1E9BFF}'
    + '.cmt-foot{display:flex;align-items:center;gap:10px;margin-top:8px}'
    + '.cmt-send{padding:7px 18px;border:2px solid #0B1220;border-radius:999px;background:#F0FF0A;'
    + 'font:900 13px/1.4 inherit;cursor:pointer;box-shadow:3px 3px 0 rgba(11,18,32,.9)}'
    + '.cmt-send:disabled{opacity:.55;cursor:default;box-shadow:none}'
    + '.cmt-hint{font-size:12px;color:#5B6B80}'
    + '.cmt-empty{margin-top:10px;font-size:13px;color:#5B6B80;line-height:1.7}'
    + '.cmt-load{margin-top:10px;font-size:13px;color:#5B6B80}'
    + '@media(max-width:560px){.cmt-item{padding:10px}.cmt-av{width:30px;height:30px}}';

  function injectCss() {
    if (document.getElementById('cmtCss')) return;
    var st = document.createElement('style');
    st.id = 'cmtCss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* 题干哈希：题目顺序变了，评论也不会串 */
  function qidOf(q) {
    var t = String((q && q.stem) || ''), h = 2166136261;
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var hex = ('0000000' + (h >>> 0).toString(16)).slice(-8);
    return (q.subjectId || '') + '|' + (q.kid || '') + '|' + hex;
  }

  function ago(ts) {
    if (!ts) return '';
    var d = Date.now() - ts;
    if (d < 60000) return '刚刚';
    if (d < 3600000) return Math.floor(d / 60000) + ' 分钟前';
    if (d < 86400000) return Math.floor(d / 3600000) + ' 小时前';
    if (d < 2592000000) return Math.floor(d / 86400000) + ' 天前';
    var t = new Date(ts);
    return (t.getMonth() + 1) + ' 月 ' + t.getDate() + ' 日';
  }

  function avatarHtml(c) {
    if (c.avatar) return '<img class="cmt-av" src="' + esc(c.avatar) + '" alt="" loading="lazy">';
    var ch = (c.nickname || '同').slice(0, 1);
    return '<span class="cmt-av" aria-hidden="true">' + esc(ch) + '</span>';
  }

  function itemHtml(c) {
    return '<div class="cmt-item' + (c.featured ? ' feat' : '') + (c.underReview ? ' review' : '') + '" data-id="' + c.id + '">' +
      avatarHtml(c) +
      '<div class="cmt-main">' +
        '<div class="cmt-meta">' +
          '<span class="cmt-nick">' + esc(c.nickname) + '</span>' +
          (c.featured ? '<span class="cmt-feat">神评</span>' : '') +
          (c.underReview ? '<span class="cmt-review">审核中</span>' : '') +
          '<span class="cmt-tag">' + esc(c.typeName) + '</span>' +
          '<span>' + ago(c.ts) + '</span>' +
        '</div>' +
        '<div class="cmt-text">' + esc(c.body) + '</div>' +
        '<div class="cmt-act">' +
          '<button type="button" data-vote="1" class="' + (c.myVote === 1 ? 'on' : '') + '">👍 <b>' + c.up + '</b></button>' +
          '<button type="button" data-vote="-1" class="' + (c.myVote === -1 ? 'on' : '') + '">👎 <b>' + c.down + '</b></button>' +
          (c.mine ? '<button type="button" data-del="1">删除</button>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function formHtml() {
    return '<div class="cmt-form">' +
      '<div class="cmt-types">' + TYPES.map(function (t, i) {
        return '<button type="button" class="cmt-type' + (i === 0 ? ' on' : '') + '" data-type="' + t[0] + '">' +
          t[2] + ' ' + t[1] + '</button>';
      }).join('') + '</div>' +
      '<textarea maxlength="800" placeholder="说说你的思路、口诀或易错点…（最多 800 字）"></textarea>' +
      '<div class="cmt-foot"><button type="button" class="cmt-send">发布</button>' +
      '<span class="cmt-hint">发布后即刻可见；涉敏感内容会先审核</span></div>' +
    '</div>';
  }

  var state = { q: null, sort: 'top', type: 'supplement', items: [], answered: false, total: 0 };

  function mount(q, checked, tries) {
    var box = document.getElementById('cmtBox');
    if (!box) return;
    injectCss();
    state.q = q;
    state.answered = false;
    var attempt = tries || 0;
    var qid = qidOf(q);
    box.dataset.qid = qid;
    if (!attempt) {
      box.innerHTML = '<div class="cmt-head"><span class="cmt-title">💬 讨论 <b class="cmt-n">—</b></span>' +
        '<span class="cmt-tip">加载中…</span></div>';
    }

    fetch('/api/comments?qid=' + encodeURIComponent(qid) + '&sort=' + state.sort, { credentials: 'include' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (box.dataset.qid !== qid) return;
        if (!j || !j.ok) { box.innerHTML = ''; return; }
        state.answered = !!j.answered;
        state.total = j.total || 0;
        state.items = j.items || [];
        render(box);
        /* 刚答完题时接口可能还没落库：补记一次再拉，最多重试 2 次 */
        if (checked && !j.answered && attempt < 2) {
          markAnswered(q, false).then(function () {
            setTimeout(function () {
              var b2 = document.getElementById('cmtBox');
              if (b2 && b2.dataset.qid === qid) mount(q, true, attempt + 1);
            }, 260);
          });
        }
      })
      .catch(function () { box.innerHTML = ''; });
  }

  function render(box) {
    var head = '<div class="cmt-head">' +
      '<span class="cmt-title">💬 讨论 <b class="cmt-n">' + (state.total || 0) + '</b></span>' +
      (state.answered
        ? '<span class="cmt-sort">' +
            '<button type="button" data-sort="top" class="' + (state.sort === 'top' ? 'on' : '') + '">最有用</button>' +
            '<button type="button" data-sort="new" class="' + (state.sort === 'new' ? 'on' : '') + '">最新</button>' +
          '</span>'
        : '<span class="cmt-tip">作答后可查看讨论</span>') +
      '</div>';

    if (!state.answered) {
      box.innerHTML = head;
      return;
    }

    var list = state.items.length
      ? '<div class="cmt-list">' + state.items.map(itemHtml).join('') + '</div>'
      : '<div class="cmt-empty">这道题还没有人讨论，来说说你的思路。</div>';

    box.innerHTML = head + list + formHtml();
    bind(box);
  }

  function bind(box) {
    box.querySelectorAll('[data-sort]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sort = b.getAttribute('data-sort');
        mount(state.q, true);
      });
    });

    box.querySelectorAll('.cmt-type').forEach(function (b) {
      b.addEventListener('click', function () {
        state.type = b.getAttribute('data-type');
        box.querySelectorAll('.cmt-type').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });

    var send = box.querySelector('.cmt-send');
    if (send) send.addEventListener('click', function () { submit(box, send); });

    box.querySelectorAll('[data-vote]').forEach(function (b) {
      b.addEventListener('click', function () { vote(box, b); });
    });

    box.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { remove(box, b); });
    });
  }

  function submit(box, btn) {
    var ta = box.querySelector('textarea');
    var text = (ta && ta.value || '').trim();
    if (text.length < 2) { toast('内容太短'); return; }
    btn.disabled = true;
    btn.textContent = '发布中…';
    fetch('/api/comments', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ qid: qidOf(state.q), sid: state.q.subjectId, type: state.type, body: text })
    }).then(function (r) { return r.json(); }).then(function (j) {
      btn.disabled = false;
      btn.textContent = '发布';
      if (!j || !j.ok) { toast((j && j.error) || '发布失败'); return; }
      /* 先发后审：不管机审结果，先把这条插到列表里，作者立刻看到 */
      if (j.item) {
        state.items.unshift(j.item);
        state.total += 1;
        render(box);
        if (j.review === 'pending') toast('已发布，审核中');
        else toast('已发布');
      } else {
        toast('发布失败');
      }
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = '发布';
      toast('网络异常，稍后再试');
    });
  }

  function vote(box, btn) {
    var item = btn.closest('.cmt-item');
    if (!item) return;
    var id = parseInt(item.getAttribute('data-id'), 10);
    var val = parseInt(btn.getAttribute('data-vote'), 10);
    fetch('/api/comment/vote', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: id, value: val })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) { toast((j && j.error) || '操作失败'); return; }
      var c = state.items.filter(function (x) { return x.id === id; })[0];
      if (c) { c.up = j.up; c.down = j.down; c.myVote = j.myVote; }
      render(box);
    }).catch(function () {});
  }

  function remove(box, btn) {
    var item = btn.closest('.cmt-item');
    if (!item) return;
    var id = parseInt(item.getAttribute('data-id'), 10);
    if (!confirm('删除这条评论？')) return;
    fetch('/api/comment/delete', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: id })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) { toast((j && j.error) || '删除失败'); return; }
      state.items = state.items.filter(function (x) { return x.id !== id; });
      state.total = Math.max(0, state.total - 1);
      render(box);
    }).catch(function () {});
  }

  function markAnswered(q, correct) {
    return fetch('/api/answer', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ qid: qidOf(q), correct: !!correct })
    }).catch(function () { return null; });
  }

  function toast(msg) {
    if (window.WB && WB.toast) WB.toast(msg);
  }

  WB.cmt = { qidOf: qidOf, mount: mount, markAnswered: markAnswered };
})();
