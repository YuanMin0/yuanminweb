/* MediFit · 云端同步（与学习站同一账号）
   - 复用主站登录态（cookie），把 IndexedDB 里的健身数据同步到 /api/sync（key: fitness）
   - 加载时先拉云端并按「较新优先」合并；本地每次写入后防抖推送
   - 换账号登录时清空上一账号的本地数据，避免串号
   - 静默失败：接口异常不影响本地使用
*/
import { dbAll, dbPut, dbClear, getProfile, DEFAULT_PROFILE } from './db.js?v=3';

const KEY = 'fitness';
const STORES = ['profile', 'plans', 'sessions', 'bodyMetrics', 'nutritionLogs', 'runLogs'];
/* 各 store 的主键字段 */
const KEY_FIELD = {
  profile: 'id', plans: 'id', sessions: 'id',
  bodyMetrics: 'date', nutritionLogs: 'date', runLogs: 'date'
};
const UID_KEY = 'medifit.uid.v1';
const ONBOARD_FLAG = 'medifit.onboard.redirect.v1';

let pushing = false;
let merging = false;
let timer = null;
let ready = false;
let currentUid = null;

function rowKey(store, row) {
  return row ? row[KEY_FIELD[store] || 'id'] : undefined;
}
function rowStamp(row) {
  return +(row && (row.updatedAt || row.savedAt || row.ts) || 0);
}
function sameRow(a, b) {
  try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
}

/* ---------- 用户 ---------- */
async function fetchMe() {
  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), 5000) : 0;
    const r = await fetch('/api/auth/me', {
      credentials: 'include', cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    });
    if (t) clearTimeout(t);
    if (!r.ok) return null;
    const j = await r.json();
    return j && j.ok ? (j.user || null) : null;
  } catch (e) { return null; }
}

/* ---------- 拉取 / 推送 ---------- */
async function pull() {
  try {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = ctrl ? setTimeout(() => ctrl.abort(), 4000) : 0;
    const r = await fetch('/api/sync', {
      credentials: 'include', cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    });
    if (t) clearTimeout(t);
    if (!r.ok) return null;
    const j = await r.json();
    return j && j.ok ? (j.data && j.data[KEY]) : null;
  } catch (e) { return null; }
}

async function snapshot() {
  const data = {};
  for (const s of STORES) data[s] = await dbAll(s);
  return data;
}

export async function pushAll() {
  if (!ready || pushing || merging) return;
  if (!currentUid) return;
  pushing = true;
  try {
    const data = await snapshot();
    await fetch('/api/sync', {
      method: 'PUT',
      credentials: 'include',
      keepalive: true,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ data: { fitness: data } })
    });
  } catch (e) {
    /* 静默失败 */
  } finally {
    pushing = false;
  }
}

/* 立即推送（不等防抖），用于引导完成等关键节点 */
export async function flushPush() {
  clearTimeout(timer);
  await pushAll();
}

export function schedulePush(delay = 1200) {
  if (merging) return;
  clearTimeout(timer);
  timer = setTimeout(pushAll, delay);
}

/* ---------- 合并 ---------- */
/* 规则：
   - profile：本地的 onboardingDone 一旦为 true 不会被远端旧数据冲掉；
     其余情况 updatedAt 较新者胜
   - 其他 store：按主键合并，同一主键 updatedAt 较新者胜；本地独有的保留（随后推回云端）
*/
async function mergeFromCloud(remote) {
  if (!remote) return false;
  merging = true;
  let changed = false;
  try {
    for (const store of STORES) {
      const remoteRows = Array.isArray(remote[store]) ? remote[store] : null;
      if (!remoteRows) continue;
      const localRows = await dbAll(store);
      const localMap = new Map();
      localRows.forEach((r) => { const k = rowKey(store, r); if (k !== undefined) localMap.set(k, r); });

      if (store === 'profile') {
        const lr = localMap.get('me');
        const rr = remoteRows.find((r) => r && r.id === 'me') || remoteRows[0];
        if (!rr) continue;
        let pick = rr;
        if (lr) {
          if (lr.onboardingDone && !rr.onboardingDone) pick = lr;
          else if (rr.onboardingDone && !lr.onboardingDone) pick = rr;
          else if (rowStamp(lr) >= rowStamp(rr)) pick = lr;
        }
        if (pick === rr) {
          const filled = Object.assign({}, DEFAULT_PROFILE, pick);
          if (!lr || !sameRow(lr, filled)) { await dbPut(store, filled); changed = true; }
        }
        continue;
      }

      for (const rr of remoteRows) {
        const k = rowKey(store, rr);
        if (k === undefined) continue;
        const lr = localMap.get(k);
        if (!lr) {
          await dbPut(store, rr);
          changed = true;
        } else if (rowStamp(rr) > rowStamp(lr) && !sameRow(lr, rr)) {
          await dbPut(store, rr);
          changed = true;
        }
      }
    }
  } finally {
    merging = false;
  }
  return changed;
}

/* ---------- 引导检查（防循环） ---------- */
async function checkOnboarding() {
  const here = location.pathname.split('/').pop() || 'index.html';
  if (here === 'onboarding.html' || here === 'onboarding') return;
  let p = null;
  try { p = await getProfile(); } catch (e) { return; }
  if (!p || !p.onboardingDone) {
    /* 老用户（已有训练/体重/饮食数据）不强制重新走引导 */
    try {
      const [sessions, metrics, logs, plans] = await Promise.all([
        dbAll('sessions'), dbAll('bodyMetrics'), dbAll('nutritionLogs'), dbAll('plans')
      ]);
      if (sessions.length || metrics.length || logs.length || plans.length) {
        await dbPut('profile', Object.assign({}, p, { onboardingDone: true, updatedAt: Date.now() }));
        try { sessionStorage.removeItem(ONBOARD_FLAG); } catch (e) {}
        return;
      }
    } catch (e) {}
  }
  if (p && p.onboardingDone) {
    try { sessionStorage.removeItem(ONBOARD_FLAG); } catch (e) {}
    return;
  }
  /* 同一标签页 15 秒内只跳一次，避免「保存失败 → 又被踢回引导 → 再跳」的死循环 */
  try {
    const last = +sessionStorage.getItem(ONBOARD_FLAG) || 0;
    if (Date.now() - last < 15000) return;
    sessionStorage.setItem(ONBOARD_FLAG, String(Date.now()));
  } catch (e) {}
  location.replace('onboarding.html');
}

/* ---------- 启动 ---------- */
let resolveReady = null;
const readyPromise = new Promise((res) => { resolveReady = res; });
let readyDone = false;
function markReady() {
  if (readyDone) return;
  readyDone = true;
  if (resolveReady) resolveReady();
}
/* 首屏最多等 350ms：网络慢时不阻塞页面渲染；云端合并出更新数据时再通知页面刷新 */
const readyTimer = setTimeout(markReady, 350);

async function boot() {
  try {
    /* 并行请求用户信息与云端数据，省一个往返 */
    const [user, remote] = await Promise.all([fetchMe(), pull()]);
    if (!user) {
      /* 未登录：auth-guard 会负责跳转，这里不做同步 */
      ready = true;
      clearTimeout(readyTimer);
      markReady();
      return;
    }
    const uid = String(user.id || user.email || '');
    let prev = '';
    try { prev = localStorage.getItem(UID_KEY) || ''; } catch (e) {}
    if (prev && uid && prev !== uid) {
      /* 同一浏览器换了账号：先清掉上一个账号的数据再拉新账号的云端数据 */
      for (const s of STORES) await dbClear(s);
    }
    try { if (uid) localStorage.setItem(UID_KEY, uid); } catch (e) {}
    currentUid = uid;

    let changed = false;
    if (remote) changed = await mergeFromCloud(remote);
    ready = true;
    clearTimeout(readyTimer);
    markReady();

    /* 云端有更新（新设备首次登录 / 换账号 / 其他设备改过）：通知页面刷新一次 */
    if (changed) {
      try {
        window.dispatchEvent(new CustomEvent('fit:synced', { detail: { changed: true } }));
      } catch (e) {}
    }

    /* 把合并后的本地数据推回云端（补齐本地独有/远端缺失的数据），不阻塞首屏 */
    await pushAll();

    await checkOnboarding();
  } catch (e) {
    ready = true;
    clearTimeout(readyTimer);
    markReady();
  }
}

export const cloudReady = readyPromise;
boot();

/* 每次写入后自动推送（由 db.js 调用） */
window.__fitSync = schedulePush;

/* 页面隐藏 / 离开时补推一次 */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') pushAll();
});
window.addEventListener('pagehide', () => { pushAll(); });
