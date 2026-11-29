/* ==========================================================================
   学习数据云端同步
   --------------------------------------------------------------------------
   - 仅对「邮箱账号登录」生效；用访问密钥登录时不参与同步
   - 页面加载时拉取云端数据，与本地做并集合并，再推回云端
   - 之后每 20 秒检查一次变化，页面隐藏/关闭时也会推送
   - 全程静默失败：接口异常不影响本地使用
   ========================================================================== */
(function () {
  'use strict';

  var WB = window.WB = window.WB || {};
  if (WB.cloudSync) return;

  var API = '/api';
  var K = {
    progress: 'medilearn.progress.v1',
    wrong: 'medilearn.wrong.v1',
    fav: 'medilearn.fav.v1',
    log: 'medilearn.quizlog.v1',
    days: 'medilearn.days.v1'
  };

  var DR = 'medilearn.drill.v2|';   /* 刷题页：每科一个键，记录第几题与作答 */

  var lastPushed = '';
  var busy = false;
  var enabled = false;

  function read(k, dft) {
    try {
      var v = localStorage.getItem(k);
      return v ? JSON.parse(v) : dft;
    } catch (e) { return dft; }
  }

  function write(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function snapshot() {
    var o = {};
    Object.keys(K).forEach(function (k) { o[k] = read(K[k], k === 'log' || k === 'days' ? [] : {}); });
    o.drill = drillSnapshot();
    return o;
  }

  /* 收集所有科目的刷题状态 */
  function drillSnapshot() {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(DR) !== 0) continue;
        var v = read(k, null);
        if (v && typeof v === 'object') out[k.slice(DR.length)] = v;
      }
    } catch (e) {}
    return out;
  }

  /* ---------------- 合并 ---------------- */

  /* 二级 map：{ sid: { kid: ts } } */
  function mergeProgress(a, b) {
    var out = {};
    [a, b].forEach(function (src) {
      if (!src || typeof src !== 'object') return;
      Object.keys(src).forEach(function (sid) {
        var m = src[sid];
        if (!m || typeof m !== 'object') return;
        out[sid] = out[sid] || {};
        Object.keys(m).forEach(function (kid) {
          var t = m[kid] || 0;
          if (!out[sid][kid] || t > out[sid][kid]) out[sid][kid] = t;
        });
      });
    });
    return out;
  }

  /* 一级 map：错题/收藏，按 uid 取「次数多 / 时间新」的那份 */
  function mergeMap(a, b) {
    var out = {};
    [a, b].forEach(function (src) {
      if (!src || typeof src !== 'object') return;
      Object.keys(src).forEach(function (id) {
        var cur = out[id], inc = src[id];
        if (!cur) { out[id] = inc; return; }
        if (typeof inc !== 'object' || inc === null) return;
        var ct = cur.times || 0, it = inc.times || 0;
        if (it > ct || (it === ct && (inc.ts || 0) > (cur.ts || 0))) out[id] = inc;
      });
    });
    return out;
  }

  /* 数组：按 ts 或值去重合并 */
  function mergeList(a, b, keyFn, cap) {
    var seen = {};
    var out = [];
    (a || []).concat(b || []).forEach(function (x) {
      var k = keyFn(x);
      if (k === undefined || k === null) return;
      if (seen[k]) return;
      seen[k] = 1;
      out.push(x);
    });
    if (cap) out = out.slice(0, cap);
    return out;
  }

  /* 刷题状态：作答取并集，「第几题」以答题更多的设备为准 */
  function mergeDrill(a, b) {
    var out = {};
    [a, b].forEach(function (src) {
      if (!src || typeof src !== 'object') return;
      Object.keys(src).forEach(function (sid) {
        var x = src[sid];
        if (!x || typeof x !== 'object') return;
        var cur = out[sid];
        if (!cur) { out[sid] = x; return; }
        var ans = {}, checked = {};
        [cur.ans, x.ans].forEach(function (m) {
          if (!m) return;
          Object.keys(m).forEach(function (u) { if (!(u in ans)) ans[u] = m[u]; });
        });
        [cur.checked, x.checked].forEach(function (m) {
          if (!m) return;
          Object.keys(m).forEach(function (u) { checked[u] = 1; });
        });
        var nc = Object.keys(cur.checked || {}).length;
        var nx = Object.keys(x.checked || {}).length;
        var base = nx > nc ? x : cur;
        out[sid] = {
          i: base.i || 0,
          order: base.order || 'seq',
          ch: base.ch || '',
          src: base.src || '',
          wrongOnly: !!base.wrongOnly,
          favOnly: !!base.favOnly,
          ans: ans,
          checked: checked,
          ts: Math.max(cur.ts || 0, x.ts || 0) || Date.now()
        };
      });
    });
    return out;
  }

  function mergeAll(local, remote) {
    return {
      progress: mergeProgress(local.progress, remote.progress),
      wrong: mergeMap(local.wrong, remote.wrong),
      fav: mergeMap(local.fav, remote.fav),
      log: mergeList(local.log, remote.log, function (x) { return x && x.ts ? x.ts : null; }, 300)
        .sort(function (x, y) { return (y.ts || 0) - (x.ts || 0); }),
      days: mergeList(local.days, remote.days, function (x) { return x; }, 400),
      drill: mergeDrill(local.drill, remote.drill)
    };
  }

  /* ---------------- 网络 ---------------- */

  function pull() {
    return fetch(API + '/sync', { credentials: 'include' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
  }

  function push(data) {
    return fetch(API + '/sync', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ data: data })
    }).then(function (r) { return r.json(); });
  }

  /* ---------------- 主流程 ---------------- */

  function init() {
    fetch(API + '/auth/me', { credentials: 'include' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.user) return;          /* 未用账号登录，不参与同步 */
        enabled = true;
        return syncNow(true);
      })
      .catch(function () {});
  }

  function syncNow(initial) {
    if (!enabled || busy) return Promise.resolve();
    busy = true;

    return pull().then(function (j) {
      if (!j || !j.ok) return;
      var local = snapshot();
      var remote = j.data || {};
      var merged = mergeAll(local, remote);

      /* 写回本地 */
      Object.keys(K).forEach(function (k) {
        write(K[k], merged[k]);
      });
      Object.keys(merged.drill || {}).forEach(function (sid) {
        write(DR + sid, merged.drill[sid]);
      });

      var sig = JSON.stringify(merged);
      if (sig !== lastPushed) {
        lastPushed = sig;
        return push(merged).then(function () {
          if (initial && WB.toast) {
            var n = Object.keys(merged.progress || {}).reduce(function (s, sid) {
              return s + Object.keys(merged.progress[sid] || {}).length;
            }, 0);
            if (n) WB.toast('学习记录已同步（' + n + ' 个知识点）', 2000);
          }
        });
      }
    }).catch(function () {
      /* 静默：离线也能正常用 */
    }).then(function () { busy = false; });
  }

  /* 定时与退出时推送 */
  function tick() {
    if (!enabled) return;
    var cur = JSON.stringify(snapshot());
    if (cur !== lastPushed) syncNow(false);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') tick();
  });
  window.addEventListener('pagehide', tick);

  setInterval(tick, 20000);

  WB.cloudSync = {
    syncNow: syncNow,
    kick: function () { lastPushed = ''; return syncNow(false); },
    enabled: function () { return enabled; },
    snapshot: snapshot
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
