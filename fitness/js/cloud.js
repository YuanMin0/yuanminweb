/* MediFit · 云端同步
   - 复用主站登录态，把 IndexedDB 里的健身数据同步到 /api/sync（key: fitness）
   - 页面加载时先拉云端；本地每次写入后防抖推送
   - 静默失败：接口异常不影响本地使用
*/
import { dbAll, dbPut, dbClear, getProfile } from './db.js';

const KEY = 'fitness';
const STORES = ['profile', 'plans', 'sessions', 'bodyMetrics', 'nutritionLogs', 'runLogs'];

let pushing = false;
let timer = null;
let ready = false;

async function pull() {
  const r = await fetch('/api/sync', { credentials: 'include', cache: 'no-store' });
  if (!r.ok) return null;
  const j = await r.json();
  return j && j.ok ? (j.data && j.data[KEY]) : null;
}

async function snapshot() {
  const data = {};
  for (const s of STORES) data[s] = await dbAll(s);
  return data;
}

async function pushAll() {
  if (pushing || !ready) return;
  pushing = true;
  try {
    const data = await snapshot();
    await fetch('/api/sync', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ data: { fitness: data } })
    });
  } catch (e) {
    /* 静默失败 */
  } finally {
    pushing = false;
  }
}

export function schedulePush(delay = 1200) {
  clearTimeout(timer);
  timer = setTimeout(pushAll, delay);
}

/* 合并：云端有数据则以云端为准覆盖本地；本地没有而云端有时也覆盖 */
async function mergeFromCloud(remote) {
  if (!remote) return false;
  let changed = false;
  for (const s of STORES) {
    const arr = remote[s];
    if (Array.isArray(arr) && arr.length) {
      await dbClear(s);
      for (const row of arr) await dbPut(s, row);
      changed = true;
    }
  }
  return changed;
}

export async function initCloud() {
  try {
    const remote = await pull();
    if (remote) {
      await mergeFromCloud(remote);
    }
    ready = true;
    /* 首次把本地（或刚合并的）数据推一次，保证云端有 */
    schedulePush(800);
  } catch (e) {
    ready = true;
  }
}

/* 每次写入后自动推送（由 db.js 调用） */
window.__fitSync = schedulePush;

/* 页面隐藏时补推一次 */
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') pushAll();
});
window.addEventListener('pagehide', () => { pushAll(); });

/* 模块被 import 时自动启动 */
initCloud();

/* 首次进入：没填过基本信息 → 去引导页 */
getProfile().then((p) => {
  var here = (location.pathname.split('/').pop() || 'index.html');
  if (here === 'onboarding.html') return;
  if (!p || !p.onboardingDone) location.replace('onboarding.html');
}).catch(function () {});
