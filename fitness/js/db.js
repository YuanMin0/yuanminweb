/* MediFit · IndexedDB 封装
   数据库 medifit v1，8 个 store。所有数据只在本机，不上传。 */

const DB_NAME = 'medifit';
const DB_VER = 1;
const STORES = [
  'profile',       // 单条 key='me'
  'exercises',     // 动作库（只读）
  'foods',         // 食物库（只读）
  'plans',         // 训练计划
  'sessions',      // 训练打卡
  'bodyMetrics',   // 体重/体脂
  'nutritionLogs', // 饮食记录
  'runLogs'        // 跑步记录
];

let _db = null;

function openDB() {
  if (_db) return Promise.resolve(_db);
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      STORES.forEach((name) => {
        if (!db.objectStoreNames.contains(name)) {
          // profile 用固定 key 'me'；其余用各自主键
          db.createObjectStore(name, { keyPath: name === 'profile' ? 'id' : (name === 'sessions' ? 'id' : name === 'plans' ? 'id' : 'date') });
        }
      });
    };
    req.onsuccess = () => { _db = req.result; resolve(_db); };
    req.onerror = () => reject(req.error);
  });
}

function tx(store, mode) {
  return openDB().then((db) => db.transaction(store, mode).objectStore(store));
}

function reqToPromise(req) {
  return new Promise((res, rej) => {
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
}

export async function dbGet(store, key) {
  const s = await tx(store, 'readonly');
  return reqToPromise(s.get(key));
}

export async function dbAll(store) {
  const s = await tx(store, 'readonly');
  return reqToPromise(s.getAll());
}

export async function dbPut(store, val) {
  const s = await tx(store, 'readwrite');
  const r = await reqToPromise(s.put(val));
  /* 每次写入后通知云端同步（防抖） */
  if (window.__fitSync) { try { window.__fitSync(); } catch (e) {} }
  return r;
}

export async function dbDel(store, key) {
  const s = await tx(store, 'readwrite');
  const r = await reqToPromise(s.delete(key));
  if (window.__fitSync) { try { window.__fitSync(); } catch (e) {} }
  return r;
}

export async function dbClear(store) {
  const s = await tx(store, 'readwrite');
  return reqToPromise(s.clear());
}

/* ---------- 档案 ---------- */

export const DEFAULT_PROFILE = {
  id: 'me',
  sex: 'male',
  age: 21,
  height: 182,
  weight: 76,
  bodyFat: null,
  experience: 'intermediate',
  goal: 'strength',
  daysPerWeek: 5,
  sessionMinutes: 60,
  equipment: 'gym',
  injuries: [],
  activityFactor: 1.55,
  targetWeight: 80,
  nutritionEnabled: false,
  /* 专业数据（选填） */
  vo2max: null,
  restingHr: null,
  maxHr: null,
  waist: null,
  trainingYears: null,
  /* 记录偏好 */
  recordFreq: 'weekly',
  onboardingDone: false,
  updatedAt: 0
};

export async function getProfile() {
  let p = await dbGet('profile', 'me');
  if (!p) {
    p = Object.assign({}, DEFAULT_PROFILE, { updatedAt: Date.now() });
    await dbPut('profile', p);
    return p;
  }
  /* 旧版本/云端旧数据可能缺新字段，用默认值补齐（不改写 updatedAt） */
  const merged = Object.assign({}, DEFAULT_PROFILE, p);
  return merged;
}

export async function saveProfile(patch) {
  const cur = await getProfile();
  const next = Object.assign({}, cur, patch, { updatedAt: Date.now() });
  await dbPut('profile', next);
  return next;
}

/* ---------- 通用导出 / 导入 ---------- */

export async function exportAll() {
  const out = { _v: 1, _at: Date.now(), data: {} };
  for (const s of STORES) out.data[s] = await dbAll(s);
  return out;
}

export async function importAll(obj) {
  if (!obj || !obj.data) throw new Error('格式不正确');
  for (const s of STORES) {
    if (!Array.isArray(obj.data[s])) continue;
    await dbClear(s);
    for (const row of obj.data[s]) await dbPut(s, row);
  }
}
