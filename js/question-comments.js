/* ==========================================================================
   题目评论（刷题页 · 答后可见）
   --------------------------------------------------------------------------
   - 挂载点 qid = subjectId|kid|hash(stem)：题目顺序变了也不会串评论
   - 未作答只显示「讨论 N」，不返回内容
   - 支持二级回复（像抖音那样，回复挂在主楼下）
   - 发布走乐观更新：点完立刻出现在列表里，不等接口返回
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
    + '.cmt-item.review{opacity:.82;border-style:dashed}'
    + '.cmt-item.sending{opacity:.55}'
    + '.cmt-item.reply{padding:8px 10px;background:rgba(255,255,255,.62);border-width:2px}'
    + '.cmt-av{width:34px;height:34px;border-radius:50%;border:2px solid #0B1220;object-fit:cover;'
    + 'background:#FFFDF0;flex:none;display:grid;place-items:center;font-weight:900;font-size:14px;color:#0B1220}'
    + '.cmt-item.reply .cmt-av{width:26px;height:26px;font-size:12px}'
    + '.cmt-main{flex:1;min-width:0}'
    + '.cmt-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:#44506A}'
    + '.cmt-nick{font-weight:900;color:#0B1220;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.cmt-tag{padding:1px 7px;border-radius:6px;background:#E8F0FF;border:1px solid #B9CDF0;'
    + 'font-size:11px;font-weight:700;color:#2B4A78}'
    + '.cmt-feat{padding:1px 7px;border-radius:6px;background:#FFB020;border:1px solid #0B1220;'
    + 'font-size:11px;font-weight:900;color:#0B1220}'
    + '.cmt-review{padding:1px 7px;border-radius:6px;background:#E8F0FF;border:1px dashed #7A93C0;'
    + 'font-size:11px;font-weight:700;color:#2B4A78}'
    + '.cmt-text{margin-top:5px;font-size:14px;line-height:1.78;white-space:pre-wrap;word-break:break-word;color:#1B2436}'
    + '.cmt-item.reply .cmt-text{font-size:13.5px}'
    + '.cmt-act{display:flex;gap:14px;margin-top:7px;font-size:12.5px;color:#5B6B80}'
    + '.cmt-act button{background:none;border:0;padding:2px 0;cursor:pointer;color:inherit;font:inherit;font-weight:700}'
    + '.cmt-act button.on{color:#FF3B6B}'
    + '.cmt-replies{margin-top:9px;padding-left:12px;border-left:2px solid rgba(11,18,32,.14);'
    + 'display:flex;flex-direction:column;gap:8px}'
    + '.cmt-rbox{display:flex;gap:7px;margin-top:8px}'
    + '.cmt-rbox[hidden]{display:none}'
    + '.cmt-rbox input{flex:1;min-width:0;padding:6px 10px;border:2px solid rgba(11,18,32,.2);'
    + 'border-radius:999px;font:13px/1.5 inherit;background:#fff}'
    + '.cmt-rbox input:focus{outline:none;border-color:#1E9BFF}'
    + '.cmt-rbox button{padding:5px 14px;border:2px solid #0B1220;border-radius:999px;background:#F0FF0A;'
    + 'font:900 12.5px/1.4 inherit;cursor:pointer}'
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
    var ch = (c.nickname || '同').slice(0, 1);
    if (c.avatar) {
      /* data-ch 是破图兜底用的首字（旧头像地址可能已失效） */
      return '<img class="cmt-av" src="' + esc(c.avatar) + '" alt="" loading="lazy" data-ch="' + esc(ch) + '">';
    }
    return '<span class="cmt-av" aria-hidden="true">' + esc(ch) + '</span>';
  }

  function itemHtml(c, isReply) {
    var replies = (!isReply && c.replies && c.replies.length)
      ? '<div class="cmt-replies">' + c.replies.map(function (r) { return itemHtml(r, true); }).join('') + '</div>'
      : '';

    var cls = 'cmt-item'
      + (c.featured ? ' feat' : '')
      + (c.underReview ? ' review' : '')
      + (c.sending ? ' sending' : '')
      + (isReply ? ' reply' : '');

    return '<div class="' + cls + '" data-id="' + c.id + '">' +
      avatarHtml(c) +
      '<div class="cmt-main">' +
        '<div class="cmt-meta">' +
          '<span class="cmt-nick">' + esc(c.nickname) + '</span>' +
          (c.featured ? '<span class="cmt-feat">神评</span>' : '') +
          (c.underReview ? '<span class="cmt-review">审核中</span>' : '') +
          (c.sending ? '<span class="cmt-review">发送中</span>' : '') +
          '<span class="cmt-tag">' + esc(c.typeName) + '</span>' +
          '<span>' + ago(c.ts) + '</span>' +
        '</div>' +
        '<div class="cmt-text">' + esc(c.body) + '</div>' +
        '<div class="cmt-act">' +
          '<button type="button" data-vote="1" class="' + (c.myVote === 1 ? 'on' : '') + '">👍 <b>' + c.up + '</b></button>' +
          '<button type="button" data-vote="-1" class="' + (c.myVote === -1 ? 'on' : '') + '">👎 <b>' + c.down + '</b></button>' +
          (c.sending ? '' : '<button type="button" data-reply="1">回复</button>') +
          (c.mine && !c.sending ? '<button type="button" data-del="1">删除</button>' : '') +
        '</div>' +
        (c.sending ? '' : '<div class="cmt-rbox" hidden>' +
          '<input maxlength="300" placeholder="回复 ' + esc(c.nickname) + '…" aria-label="回复内容">' +
          '<button type="button" class="cmt-rsend">发送</button></div>') +
        replies +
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
      '<span class="cmt-hint">发布后即刻可见；高危内容会先隐藏待审</span></div>' +
    '</div>';
  }

  var state = { q: null, sort: 'top', type: 'supplement', items: [], answered: false, total: 0 };

  function mount(q, checked, tries) {
    var box = document.getElementById('cmtBox');
    if (!box) return;
    injectCss();
    /* 头像加载失败（历史地址失效 / 网络异常）时退回首字，不留破图 */
    if (!box.dataset.avFb) {
      box.dataset.avFb = '1';
      box.addEventListener('error', function (e) {
        var img = e.target;
        if (!img || img.className !== 'cmt-av') return;
        var s = document.createElement('span');
        s.className = 'cmt-av';
        s.setAttribute('aria-hidden', 'true');
        s.textContent = img.getAttribute('data-ch') || '同';
        if (img.parentNode) img.parentNode.replaceChild(s, img);
      }, true);
    }
    state.q = q;
    state.answered = false;
    var attempt = tries || 0;
    var qid = qidOf(q);
    box.dataset.qid = qid;
    if (!attempt) {
      box.innerHTML = '<div class="cmt-head"><span class="cmt-title">💬 讨论 <b class="cmt-n">—</b></span>' +
        '<span class="cmt-tip">加载中…</span></div>';
    }

    /* 先把攒着的答题记录刷上去，否则刚答完的题会被判成「未作答」 */
    flushAnswer().then(function () {
      return fetch('/api/comments?qid=' + encodeURIComponent(qid) + '&sort=' + state.sort, { credentials: 'include' })
        .then(function (r) { return r.json(); });
    })
      .then(function (j) {
        if (box.dataset.qid !== qid) return;
        if (!j || !j.ok) { box.innerHTML = ''; return; }
        state.answered = !!j.answered;
        state.total = j.total || 0;
        state.items = j.items || [];
        render(box);
        /* 刚答完题时接口可能还没落库：补记一次再拉，最多重试 2 次 */
        if (checked && !j.answered && attempt < 2) {
          markAnswered(q, false);
          flushAnswer().then(function () {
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
      ? '<div class="cmt-list">' + state.items.map(function (c) { return itemHtml(c, false); }).join('') + '</div>'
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
    if (send) send.addEventListener('click', function () { submitTop(box, send); });

    box.querySelectorAll('[data-vote]').forEach(function (b) {
      b.addEventListener('click', function () { vote(box, b); });
    });

    box.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { remove(box, b); });
    });

    /* 回复：展开输入框，同一时间只开一个 */
    box.querySelectorAll('[data-reply]').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.closest('.cmt-item');
        if (!item) return;
        var rbox = item.querySelector('.cmt-rbox');
        if (!rbox) return;
        var willShow = rbox.hidden;
        box.querySelectorAll('.cmt-rbox').forEach(function (x) { x.hidden = true; });
        rbox.hidden = !willShow;
        if (willShow) {
          var inp = rbox.querySelector('input');
          if (inp) { inp.value = ''; inp.focus(); }
        }
      });
    });

    box.querySelectorAll('.cmt-rsend').forEach(function (b) {
      b.addEventListener('click', function () {
        var item = b.closest('.cmt-item');
        if (item) submitReply(box, item);
      });
    });

    box.querySelectorAll('.cmt-rbox input').forEach(function (inp) {
      inp.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var item = inp.closest('.cmt-item');
        if (item) submitReply(box, item);
      });
    });
  }

  function tempId() { return 't' + Date.now() + Math.floor(Math.random() * 1000); }

  function submitTop(box, btn) {
    var ta = box.querySelector('textarea');
    var text = (ta && ta.value || '').trim();
    if (text.length < 2) { toast('内容太短'); return; }

    /* 乐观更新：先插进列表，接口回来再替换 */
    var temp = {
      id: tempId(), nickname: '我', avatar: '', type: state.type, typeName: TYPE_NAME[state.type],
      body: text, up: 0, down: 0, featured: false, ts: Date.now(), mine: true, myVote: 0,
      sending: true, replies: []
    };
    state.items.unshift(temp);
    state.total += 1;
    if (ta) ta.value = '';
    render(box);

    fetch('/api/comments', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ qid: qidOf(state.q), sid: state.q.subjectId, type: state.type, body: text })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var i = state.items.indexOf(temp);
      if (j && j.ok && j.item) {
        if (i > -1) state.items[i] = j.item;
        render(box);
        toast(j.review === 'pending' ? '已发布，审核中' : '已发布');
      } else {
        if (i > -1) { state.items.splice(i, 1); state.total = Math.max(0, state.total - 1); }
        render(box);
        toast((j && j.error) || '发布失败');
      }
    }).catch(function () {
      var i = state.items.indexOf(temp);
      if (i > -1) { state.items.splice(i, 1); state.total = Math.max(0, state.total - 1); }
      render(box);
      toast('网络异常，稍后再试');
    });
  }

  function submitReply(box, itemEl) {
    var parentId = parseInt(itemEl.getAttribute('data-id'), 10);
    if (!parentId) return;
    var rbox = itemEl.querySelector('.cmt-rbox');
    var inp = rbox && rbox.querySelector('input');
    var text = (inp && inp.value || '').trim();
    if (!text) { toast('说点什么'); return; }

    var parent = findById(state.items, parentId);
    if (!parent) return;

    var temp = {
      id: tempId(), nickname: '我', avatar: '', type: 'supplement', typeName: '回复',
      body: text, up: 0, down: 0, featured: false, ts: Date.now(), mine: true, myVote: 0,
      sending: true, parentId: parentId
    };
    parent.replies = parent.replies || [];
    parent.replies.push(temp);
    if (inp) inp.value = '';
    state.total += 1;
    render(box);

    fetch('/api/comments', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        qid: qidOf(state.q), sid: state.q.subjectId, type: 'supplement',
        body: text, parentId: parentId
      })
    }).then(function (r) { return r.json(); }).then(function (j) {
      var p = findById(state.items, parentId);
      var idx = p && p.replies ? p.replies.indexOf(temp) : -1;
      if (j && j.ok && j.item) {
        if (idx > -1) p.replies[idx] = j.item;
        render(box);
      } else {
        if (idx > -1) { p.replies.splice(idx, 1); state.total = Math.max(0, state.total - 1); }
        render(box);
        toast((j && j.error) || '回复失败');
      }
    }).catch(function () {
      var p = findById(state.items, parentId);
      var idx = p && p.replies ? p.replies.indexOf(temp) : -1;
      if (idx > -1) { p.replies.splice(idx, 1); state.total = Math.max(0, state.total - 1); }
      render(box);
      toast('网络异常，稍后再试');
    });
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function findInReplies(list, id) {
    for (var i = 0; i < list.length; i++) {
      var rs = list[i].replies || [];
      for (var k = 0; k < rs.length; k++) if (rs[k].id === id) return rs[k];
    }
    return null;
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
      var c = findById(state.items, id) || findInReplies(state.items, id);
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
      state.items = state.items.filter(function (x) {
        if (x.id === id) return false;
        if (x.replies) x.replies = x.replies.filter(function (r) { return r.id !== id; });
        return true;
      });
      state.total = Math.max(0, state.total - 1);
      render(box);
    }).catch(function () {});
  }

  /* ── 答题记录批量上报 ──────────────────────────────────────────────
     每题一次请求太费额度：攒够 10 条或 15 秒批量发一次，D1 端用 batch 一次写完。
     打开讨论前会先 flush，保证「答完立刻能看评论」不会误判成未作答。 */
  var ansQueue = [];
  var ansTimer = 0;
  var ansFlushing = null;

  function flushAnswer() {
    if (ansFlushing) return ansFlushing;
    if (!ansQueue.length) return Promise.resolve();
    var batch = ansQueue.splice(0, ansQueue.length);
    if (ansTimer) { clearTimeout(ansTimer); ansTimer = 0; }
    ansFlushing = fetch('/api/answer', {
      method: 'POST', credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: batch })
    }).then(function (r) { return r.json(); })
      .then(function (j) {
        ansFlushing = null;
        if (!j || !j.ok) throw new Error('answer failed');
        return j;
      })
      .catch(function () {
        /* 失败放回队首，下次再试，避免记录丢失 */
        ansQueue = batch.concat(ansQueue);
        ansFlushing = null;
        return null;
      });
    return ansFlushing;
  }

  function markAnswered(q, correct) {
    var item = { qid: qidOf(q), correct: !!correct };
    for (var i = 0; i < ansQueue.length; i++) {
      if (ansQueue[i].qid === item.qid) { ansQueue[i] = item; return Promise.resolve(); }
    }
    ansQueue.push(item);
    if (ansQueue.length >= 10) return flushAnswer();
    if (!ansTimer) {
      ansTimer = setTimeout(function () { ansTimer = 0; flushAnswer(); }, 15000);
    }
    return Promise.resolve();
  }

  /* 关页面 / 切后台时用 sendBeacon 把剩下的补发，避免丢记录 */
  function beaconAnswer() {
    if (!ansQueue.length || !navigator.sendBeacon) return;
    try {
      var body = new Blob([JSON.stringify({ items: ansQueue })], { type: 'application/json' });
      if (navigator.sendBeacon('/api/answer', body)) ansQueue = [];
    } catch (e) {}
  }
  window.addEventListener('pagehide', beaconAnswer);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') beaconAnswer();
  });

  function toast(msg) {
    if (window.WB && WB.toast) WB.toast(msg);
  }

  WB.cmt = { qidOf: qidOf, mount: mount, markAnswered: markAnswered };
})();
