/* MediFit · 跑步 VDOT 计算（丹尼尔斯公式）
   VO2(v) = -4.60 + 0.182258 v + 0.000104 v^2   (v: m/min)
   %VO2max(t) = 0.8 + 0.1894393 e^(-0.012778 t) + 0.2989558 e^(-0.1932605 t)  (t: min)
   VDOT = VO2(v) / %VO2max(t)
   训练配速：E 63–73% / M 81.5% / T 88% / I 97.5% / R 107.2%
*/
export const DISTS = [
  { key: 'm1500', label: '1500 米', m: 1500 },
  { key: 'mile', label: '1 英里', m: 1609.34 },
  { key: 'km3', label: '3 公里', m: 3000 },
  { key: 'km5', label: '5 公里', m: 5000 },
  { key: 'km10', label: '10 公里', m: 10000 },
  { key: 'half', label: '半程马拉松', m: 21097.5 },
  { key: 'marathon', label: '全程马拉松', m: 42195 }
];

export function vo2(v) { return -4.60 + 0.182258 * v + 0.000104 * v * v; }
export function pct(t) {
  return 0.8 + 0.1894393 * Math.exp(-0.012778 * t) + 0.2989558 * Math.exp(-0.1932605 * t);
}
export function vdotFromRace(distM, timeSec) {
  const t = timeSec / 60;
  return vo2(distM / t) / pct(t);
}
export function vForVo2(target) {
  const a = 0.000104, b = 0.182258, c = -(4.60 + target);
  return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
}
export function paceSec(v) { return 1000 / v * 60; }

export function pacesForVdot(vd) {
  const at = (p) => Math.round(paceSec(vForVo2(vd * p)));
  return {
    E_slow: at(0.63), E_fast: at(0.73),
    M: at(0.815), T: at(0.88), I: at(0.975), R: at(1.072)
  };
}

export function raceTimesForVdot(vd) {
  const out = {};
  DISTS.forEach((d) => {
    let lo = 120, hi = 40000;
    for (let i = 0; i < 70; i++) {
      const mid = (lo + hi) / 2;
      if (vdotFromRace(d.m, mid) > vd) lo = mid; else hi = mid;
    }
    out[d.key] = Math.round(lo);
  });
  return out;
}

/** 秒/公里 → m:ss */
export function fmtPace(sec) {
  const s = Math.round(sec);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

/** 秒 → h:mm:ss 或 mm:ss */
export function fmtTime(sec) {
  const s = Math.round(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + ss : m + ':' + ss;
}

/* ---------- 训练量红线（《丹尼尔斯经典跑步训练法》第4、13、14章）
   L：周跑量 <64 km ≤30%，≥64 km ≤ min(25%, 150 分钟)
   M：≤ min(29 km, 110 分钟, 周跑量 >64 km 取 20% / ≤64 km 取 30%)
   T：≤ 10% 周跑量；I：≤ min(10 km, 8% 周跑量)；R：≤ min(8 km, 5% 周跑量) */
export function volumeCaps(weeklyKm, vdot) {
  const w = Math.max(0, Number(weeklyKm) || 0);
  const p = vdot ? pacesForVdot(vdot) : null;
  const min150 = p ? (150 * 60) / ((p.E_slow + p.E_fast) / 2) : null;
  const lCap = w < 64 ? 0.30 * w : Math.min(0.25 * w, min150 || Infinity);
  const mRatio = w > 64 ? 0.20 : 0.30;
  const m110 = p ? (110 * 60) / p.M : null;
  const mCap = Math.min(29, mRatio * w, m110 || Infinity);
  const tTempo = p ? (20 * 60) / p.T : null;
  return {
    w, min150, lCap,
    lRule: w < 64 ? '≤ 30% 周跑量' : '≤ min(25% 周跑量, 150 分钟)',
    mRatio, m110, mCap,
    tCap: 0.10 * w, tTempo,
    iCap: Math.min(10, 0.08 * w),
    rCap: Math.min(8, 0.05 * w)
  };
}

/* ---------- 由目标全马成绩反推训练配速（第14章）
   T = M − 9.375 秒/公里；I = T − 6 秒/400 米；R = I − 3 秒/200 米 */
export function pacesFromMarathon(marathonSec) {
  const m = marathonSec / 42.195;
  const t = m - 9.375;
  const i = t - 15;
  const r = i - 15;
  return { M: m, T: t, I: i, R: r, I400: i * 0.4, R200: r * 0.2, R400: r * 0.4 };
}

/* ---------- 停跑后 VDOT 衰减（第15章）
   锚点：5 天 1.000；无交叉 28 天 0.931、42 天 0.889、70 天 0.800（≈−20% 上限）
         有交叉 42 天 0.944，70 天按 0.86 外推
   体重修正：D =（停跑前体重 × 停跑前 VDOT）÷ 现在体重；恢复 VDOT = D × FVDOT */
export function detrain(days, cross, preWeight, preVdot, curWeight) {
  const d = Math.max(0, Number(days) || 0);
  const anchors = cross
    ? [[5, 1.0], [42, 0.944], [70, 0.86]]
    : [[5, 1.0], [28, 0.931], [42, 0.889], [70, 0.80]];
  let f;
  if (d <= 5) f = 1;
  else {
    f = anchors[anchors.length - 1][1];
    for (let i = 1; i < anchors.length; i++) {
      const d0 = anchors[i - 1][0], f0 = anchors[i - 1][1];
      const d1 = anchors[i][0], f1 = anchors[i][1];
      if (d <= d1) { f = f0 + ((f1 - f0) * (d - d0)) / (d1 - d0); break; }
    }
  }
  f = Math.round(f * 1000) / 1000;
  const wAdj = preWeight > 0 && curWeight > 0 ? (preWeight * preVdot) / curWeight : preVdot;
  let stages;
  if (d <= 5) stages = [{ label: '直接恢复常规训练', pct: 1 }];
  else if (d <= 28) stages = [{ label: '恢复前 1/2', pct: 0.5 }, { label: '恢复后 1/2', pct: 0.75 }];
  else if (d <= 56) stages = [{ label: '前 1/3', pct: 0.33 }, { label: '中 1/3', pct: 0.5 }, { label: '后 1/3', pct: 0.75 }];
  else stages = [{ label: '前 1/3（保守）', pct: 0.25 }, { label: '中 1/3（保守）', pct: 0.40 }, { label: '后 1/3（保守）', pct: 0.60 }];
  return { f, wAdj, vdotNow: wAdj * f, stages, extrapolated: cross && d > 42 };
}

/* E 日具体处方：按分钟数换算公里数与 E 配速区间 */
function eDayText(p, min) {
  const avg = (p.E_fast + p.E_slow) / 2;
  const km = (min * 60) / avg;
  return `E 跑 ${min} 分钟（约 ${(Math.round(km * 10) / 10).toFixed(1)} km，配速 ${fmtPace(p.E_fast)}–${fmtPace(p.E_slow)}/km）`;
}

/* ---------- 5K / 10K 20 周训练计划（《丹尼尔斯经典跑步训练法》第10章 四阶段）
   原书课表为图片，这里按文字规则生成：
   阶段一（4 周）E + ST，L ≤ min(30% 周跑量, 60 分钟)
   阶段二（6 周，3 周循环×2）R → T/R → M+R+I，R ≤ 5% 周跑量
   阶段三（6 周）I 为主（≤ min(8% 周跑量, 10 km)）+ T/R + L
   阶段四（4 周）T 为主 + 少量 R，最后一周比赛、减量
   配速全部来自 VDOT；每堂课的量都按周跑量比例封顶。 */
export function build5k10kPlan(goal, weeklyKm, vdot) {
  const W = Math.max(25, Math.min(160, Number(weeklyKm) || 40));
  const vd = Math.max(20, Math.min(90, Number(vdot) || 50));
  const p = pacesForVdot(vd);
  const is3k = goal === 'km3';
  const is5k = goal !== '10k' && !is3k;
  const race = is3k ? '3 公里' : (is5k ? '5 公里' : '10 公里');
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const ePace = (p.E_slow + p.E_fast) / 2;

  /* 阶段一 L 跑：30% 周跑量 与 60 分钟 E 配速的较小值；之后按 30% 上限 */
  const l1 = Math.min(0.30 * W, (60 * 60) / ePace);
  const l2 = 0.30 * W;

  /* R 课：总量 ≤ min(5% W, 8 km)，单次 ≤2 分钟 → 200 / 400 m 重复 */
  const rBudget = Math.min(0.05 * W, 8);
  const rA = rBudget >= 2.4
    ? `6×400 m R（${fmtPace(p.R * 0.4)}/400 m，休 400 m 慢跑）`
    : rBudget >= 1.6
      ? `8×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`
      : `6×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`;
  const rB = rBudget >= 2.0
    ? `5×400 m R（${fmtPace(p.R * 0.4)}/400 m，休 400 m 慢跑）`
    : `8×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`;

  /* I 课：总量 ≤ min(8% W, 10 km)，按预算选 1000 / 800 / 600 m 重复 */
  const iBudget = Math.min(0.08 * W, 10);
  let iMain;
  if (iBudget >= 4) {
    const n = Math.min(8, Math.floor(iBudget));
    iMain = `${n}×1000 m I（${fmtPace(p.I)}/km，休 2–3 分钟慢跑）`;
  } else if (iBudget >= 2.4) {
    const n = Math.floor(iBudget / 0.8);
    iMain = `${n}×800 m I（${fmtPace(p.I * 0.8)}/800 m，休 2–3 分钟慢跑）`;
  } else {
    const n = Math.max(3, Math.floor(iBudget / 0.6));
    iMain = `${n}×600 m I（${fmtPace(p.I * 0.6)}/600 m，休 2 分钟慢跑）`;
  }
  const iLight = iBudget >= 3.2
    ? `4×800 m I（${fmtPace(p.I * 0.8)}/800 m，休 2 分钟慢跑）`
    : `4×600 m I（${fmtPace(p.I * 0.6)}/600 m，休 2 分钟慢跑）`;

  /* T / M */
  const t20 = `20 分钟 T（约 ${f1((20 * 60) / p.T)} km，${fmtPace(p.T)}/km）`;
  const mKm = Math.round(Math.min(0.20 * W, 29));
  const weeks = [];

  /* 周内排布：周一 E · 周二 Q1 · 周三 E · 周四 Q2 · 周五 E · 周六 Q3 · 周日 L */
  const E30 = eDayText(p, 30), E35 = eDayText(p, 35), E40 = eDayText(p, 40);
  const EDAY = E30;
  const mkDays = (q1, q2, q3, l) => [
    { t: 'E', text: E30 },
    { t: 'Q1', text: q1 === 'E 跑' ? E40 : q1 },
    { t: 'E', text: E40 },
    { t: 'Q2', text: q2 === 'E 跑' ? E30 : q2 },
    { t: 'E', text: E30 },
    { t: 'Q3', text: q3 === 'E 跑' ? E35 : q3 },
    { t: 'L', text: l }
  ];
  const add = (w) => { w.days = mkDays(w.q1, w.q2, w.q3, w.l); weeks.push(w); };

  /* 阶段一：4 周 */
  for (let n = 1; n <= 4; n++) {
    add({
      n, phase: 1, phaseName: '基础（E + 跨步）',
      km: Math.round(W),
      q1: 'E 跑 + 8–10×ST（10–15 秒轻快跑，休 45 秒）',
      q2: 'E 跑', q3: 'E 跑',
      l: `L 跑 ${f1(l1)} km（E 配速）`
    });
  }

  /* 阶段二：6 周，3 周循环 ×2 */
  const km2 = Math.round(W * 1.1);
  for (let n = 5; n <= 10; n++) {
    const c = (n - 5) % 3;
    if (c === 0) {
      add({ n, phase: 2, phaseName: '重复跑（R）', km: km2, q1: rA, q2: rB, q3: 'E 跑', l: `L 跑 ${f1(l2)} km（E 配速）` });
    } else if (c === 1) {
      add({ n, phase: 2, phaseName: '重复跑（R）', km: km2, q1: rA, q2: `${t20} + 4×200 m R`, q3: 'E 跑', l: `L 跑 ${f1(l2)} km（E 配速）` });
    } else {
      add({ n, phase: 2, phaseName: '重复跑（R）', km: km2, q1: `${mKm} km M 配速（${fmtPace(p.M)}/km）`, q2: rA, q3: iLight, l: `L 跑 ${f1(l2)} km（E 配速）` });
    }
  }

  /* 阶段三：6 周，I 为主 */
  const km3 = Math.round(W * 1.2);
  for (let n = 11; n <= 16; n++) {
    const q3 = (n % 2 === 1)
      ? '5×3 分钟 H（休 2 分钟慢跑）'
      : `T 20 分钟 + 4×2 分钟 H（休 1 分钟）+ 4×200 m R`;
    add({
      n, phase: 3, phaseName: '间歇（I）', km: km3,
      q1: iMain,
      q2: `${t20} + 4×200 m R`,
      q3,
      l: `L 跑 ${f1(0.25 * W)} km（E 配速）`
    });
  }

  /* 阶段四：4 周，T 为主 → 比赛 */
  add({ n: 17, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W), q1: `${t20} + 4×200 m R`, q2: `3×1.6 km T（休 2 分钟）`, q3: rB, l: `L 跑 ${f1(0.25 * W)} km（E 配速）` });
  add({ n: 18, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W), q1: `${t20} + 4×200 m R`, q2: t20, q3: `4×400 m R（${fmtPace(p.R * 0.4)}/400 m）`, l: `L 跑 ${f1(0.25 * W)} km（E 配速）` });
  add({ n: 19, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W * 0.85), q1: `${t20} + 4×200 m R`, q2: '15 分钟 T（约 ' + f1((15 * 60) / p.T) + ' km）', q3: '6×200 m R（减量）', l: `L 跑 ${f1(0.25 * W * 0.8)} km（E 配速）` });
  add({ n: 20, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W * 0.6), q1: '15 分钟 T + 4×200 m R（赛前 4–5 天）', q2: `🏁 ${race} 比赛`, q3: '—', l: '赛前 2–3 个 E 日；赛后每 3 km 安排 1 个 E 日' });
  /* 比赛周：周二 Q1，周日比赛，其余 E 跑 */
  weeks[weeks.length - 1].days = [
    { t: 'E', text: EDAY },
    { t: 'Q1', text: '15 分钟 T + 4×200 m R（赛前 4–5 天）' },
    { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY },
    { t: 'RACE', text: `🏁 ${race} 比赛` }
  ];

  return {
    goal: is3k ? 'km3' : (is5k ? '5k' : '10k'), race, weeklyKm: W, vdot: vd, paces: p, total: 20,
    weeks,
    notes: [
      is3k
        ? '3 公里按第 9–10 章（1500–3200 米 / 5–10 公里）四阶段规则生成 20 周课表：基础 → 重复跑（R）→ 间歇（I）→ 门槛（T）+ 比赛。'
        : 'Q 课量按周跑量比例封顶：R ≤ 5%、I ≤ 8%（且 ≤10 km）、T ≤ 10%、M ≤ 20%、L ≤ 30%。',
      '阶段二每 3 周一个循环（R → T/R → M+R+I）；阶段三每周 2 次 I 为上限，有比赛就把比赛当一次 Q。',
      '赛前 2–3 个 E 日；赛后按距离每 3 km 安排 1 个 E 日（3 公里 → 1–2 天，5 km → 2 天，10 km → 3 天）。'
    ]
  };
}

/* ---------- 半程马拉松 16 周训练计划（《丹尼尔斯经典跑步训练法》第13章 四阶段）
   阶段一（4 周）E + 跨步，L = min(25% 周跑量, 150 分钟)
   阶段二（4 周）R（≤5% 周跑量、≤8 km）+ T（≤10% 周跑量，每段休 1 分钟）+ M（≤20% 周跑量、≤29 km）
   阶段三（4 周）I（≤ min(10 km, 8% 周跑量)）+ T + R + L
   阶段四（4 周）T 为主 + 少量 R，最后一周比赛、减量 */
export function buildHalfPlan(weeklyKm, vdot) {
  const W = Math.max(25, Math.min(160, Number(weeklyKm) || 40));
  const vd = Math.max(20, Math.min(90, Number(vdot) || 50));
  const p = pacesForVdot(vd);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const race = '半程马拉松';
  const ePace = (p.E_slow + p.E_fast) / 2;
  const l1 = Math.min(0.25 * W, (150 * 60) / ePace);
  const l2 = 0.25 * W;

  /* R 课：≤ min(5% W, 8 km) */
  const rBudget = Math.min(0.05 * W, 8);
  const rA = rBudget >= 2.4 ? `6×400 m R（${fmtPace(p.R * 0.4)}/400 m，休 400 m 慢跑）`
    : rBudget >= 1.6 ? `8×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`
      : `6×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`;
  const rB = rBudget >= 2.0 ? `5×400 m R（${fmtPace(p.R * 0.4)}/400 m，休 400 m 慢跑）`
    : `8×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`;

  /* T 课：≤ 10% W（半马计划至少 6.4 km 的目标，周跑量不足时按 10% 封顶） */
  const tBudget = Math.min(0.10 * W, 24);
  const tS = tBudget >= 8 ? `5×1.6 km T（${fmtPace(p.T * 1.6)}/1.6 km，每段休 1 分钟）`
    : tBudget >= 6.4 ? `4×1.6 km T（${fmtPace(p.T * 1.6)}/1.6 km，每段休 1 分钟）`
      : tBudget >= 4 ? `${Math.floor(tBudget)}×1 km T（${fmtPace(p.T)}/km，每段休 1 分钟）`
        : `${Math.max(2, Math.floor(tBudget / 0.8))}×800 m T（${fmtPace(p.T * 0.8)}/800 m，每段休 1 分钟）`;
  const t20 = `20 分钟 T（约 ${f1((20 * 60) / p.T)} km，${fmtPace(p.T)}/km）`;
  const mKm = Math.round(Math.min(0.20 * W, 29));
  const mS = `${mKm} km M 配速（${fmtPace(p.M)}/km）`;

  /* I 课：≤ min(8% W, 10 km) */
  const iBudget = Math.min(0.08 * W, 10);
  let iMain;
  if (iBudget >= 4) iMain = `${Math.min(8, Math.floor(iBudget))}×1000 m I（${fmtPace(p.I)}/km，休 2–3 分钟慢跑）`;
  else if (iBudget >= 2.4) iMain = `${Math.floor(iBudget / 0.8)}×800 m I（${fmtPace(p.I * 0.8)}/800 m，休 2–3 分钟慢跑）`;
  else iMain = `${Math.max(3, Math.floor(iBudget / 0.6))}×600 m I（${fmtPace(p.I * 0.6)}/600 m，休 2 分钟慢跑）`;

  const E30 = eDayText(p, 30), E35 = eDayText(p, 35), E40 = eDayText(p, 40);
  const EDAY = E30;
  const mkDays = (q1, q2, q3, l) => [
    { t: 'E', text: E30 },
    { t: 'Q1', text: q1 === 'E 跑' ? E40 : q1 },
    { t: 'E', text: E40 },
    { t: 'Q2', text: q2 === 'E 跑' ? E30 : q2 },
    { t: 'E', text: E30 },
    { t: 'Q3', text: q3 === 'E 跑' ? E35 : q3 },
    { t: 'L', text: l }
  ];
  const weeks = [];
  const add = (w) => { w.days = mkDays(w.q1, w.q2, w.q3, w.l); weeks.push(w); };
  const L2 = `L 跑 ${f1(l2)} km（E 配速）`;

  /* 阶段一：4 周 */
  for (let n = 1; n <= 4; n++) {
    add({
      n, phase: 1, phaseName: '基础（E + 跨步）', km: Math.round(W),
      q1: 'E 跑 + 10×ST（10–15 秒，休 45 秒）', q2: 'E 跑', q3: 'E 跑',
      l: `L 跑 ${f1(l1)} km（E 配速）`
    });
  }
  /* 阶段二：4 周 */
  const km2 = Math.round(W * 1.1);
  add({ n: 5, phase: 2, phaseName: '重复跑 + 门槛（R + T）', km: km2, q1: rA, q2: tS, q3: 'E 跑', l: L2 });
  add({ n: 6, phase: 2, phaseName: '重复跑 + 门槛（R + T）', km: km2, q1: rA, q2: mS, q3: 'E 跑', l: L2 });
  add({ n: 7, phase: 2, phaseName: '重复跑 + 门槛（R + T）', km: km2, q1: rA, q2: `${tS} + 4×200 m R`, q3: 'E 跑', l: L2 });
  add({ n: 8, phase: 2, phaseName: '重复跑 + 门槛（R + T）', km: km2, q1: mS, q2: rA, q3: 'E 跑', l: L2 });

  /* 阶段三：4 周 */
  const km3 = Math.round(W * 1.2);
  const L3 = `L 跑 ${f1(0.25 * W)} km（E 配速）`;
  add({ n: 9, phase: 3, phaseName: '间歇（I）+ 门槛', km: km3, q1: iMain, q2: `${tS} + 4×200 m R`, q3: 'E 跑', l: L3 });
  add({ n: 10, phase: 3, phaseName: '间歇（I）+ 门槛', km: km3, q1: iMain, q2: tS, q3: 'E 跑', l: L3 });
  add({ n: 11, phase: 3, phaseName: '间歇（I）+ 门槛', km: km3, q1: iMain, q2: `${tS} + 4×200 m R`, q3: 'E 跑', l: L3 });
  add({ n: 12, phase: 3, phaseName: '间歇（I）+ 门槛', km: km3, q1: '5×3 分钟 H（休 2 分钟慢跑）', q2: tS, q3: 'E 跑', l: L3 });

  /* 阶段四：4 周，T 为主 → 比赛 */
  add({ n: 13, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W), q1: `${tS} + 4×200 m R`, q2: `3×1.6 km T（${fmtPace(p.T * 1.6)}/1.6 km，休 2 分钟）`, q3: 'E 跑', l: L3 });
  add({ n: 14, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W), q1: `${t20} + 4×200 m R`, q2: t20, q3: rB, l: L3 });
  add({ n: 15, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W * 0.85), q1: `${t20} + 4×200 m R`, q2: '15 分钟 T（约 ' + f1((15 * 60) / p.T) + ' km）', q3: '4×200 m R（减量）', l: `L 跑 ${f1(0.25 * W * 0.8)} km（E 配速）` });
  add({ n: 16, phase: 4, phaseName: '门槛（T）+ 比赛', km: Math.round(W * 0.6), q1: '15 分钟 T + 4×200 m R（赛前 4–5 天）', q2: `🏁 ${race} 比赛`, q3: '—', l: '赛前 2–3 个 E 日；赛后每 3 km 安排 1 个 E 日' });
  weeks[weeks.length - 1].days = [
    { t: 'E', text: EDAY },
    { t: 'Q1', text: '15 分钟 T + 4×200 m R（赛前 4–5 天）' },
    { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY },
    { t: 'RACE', text: `🏁 ${race} 比赛` }
  ];

  return {
    goal: 'half', race, weeklyKm: W, vdot: vd, paces: p, total: 16,
    weeks,
    notes: [
      '半马配速接近 T 配速：精英几乎就是 T 配速，普通跑者比自己的 T 配速每公里慢约 5–7 秒。',
      'Q 课量按周跑量比例封顶：R ≤ 5%（≤8 km）、T ≤ 10%、I ≤ 8%（≤10 km）、M ≤ 20%（≤29 km）、L ≤ 25%（≤150 分钟）。',
      '赛前 2–3 个 E 日；赛后每 3 km 安排 1 个 E 日（半马 → 7 天轻松跑）。'
    ]
  };
}

/* ---------- 全程马拉松 18 周 2Q 计划（《丹尼尔斯经典跑步训练法》第14章）
   每周 2 次 Q（周四 Q2、周日 Q1），其余为 E 日累计跑量；周跑量 = 峰值 P 的 80–100%，每 6 周第 6 周减量
   课量上限：M ≤ min(20–30% W, 29 km)、T ≤ 10% W、I ≤ min(8% W, 10 km)、R ≤ min(5% W, 8 km)、L ≤ 30%/25% 或 150 分钟 */
export function buildFullPlan(weeklyKm, vdot) {
  const P = Math.max(30, Math.min(160, Number(weeklyKm) || 60));
  const vd = Math.max(20, Math.min(90, Number(vdot) || 50));
  const p = pacesForVdot(vd);
  const f1 = (x) => (Math.round(x * 10) / 10).toFixed(1);
  const race = '全程马拉松';
  const ePace = (p.E_slow + p.E_fast) / 2;

  const mCap = (w) => Math.round(Math.min(29, (w > 64 ? 0.20 : 0.30) * w));
  const lCap = (w) => (w < 64 ? 0.30 * w : Math.min(0.25 * w, (150 * 60) / ePace));
  const tSess = (w) => {
    const b = Math.min(0.10 * w, 24);
    return b >= 8 ? `5×1.6 km T（${fmtPace(p.T * 1.6)}/1.6 km，每段休 1 分钟）`
      : b >= 6.4 ? `4×1.6 km T（${fmtPace(p.T * 1.6)}/1.6 km，每段休 1 分钟）`
        : b >= 4 ? `${Math.floor(b)}×1 km T（${fmtPace(p.T)}/km，每段休 1 分钟）`
          : `${Math.max(2, Math.floor(b / 0.8))}×800 m T（${fmtPace(p.T * 0.8)}/800 m，每段休 1 分钟）`;
  };
  const rSess = (w) => {
    const b = Math.min(0.05 * w, 8);
    return b >= 2.4 ? `6×400 m R（${fmtPace(p.R * 0.4)}/400 m，休 400 m 慢跑）`
      : b >= 1.6 ? `8×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`
        : `6×200 m R（${fmtPace(p.R * 0.2)}/200 m，休 200 m 慢跑）`;
  };
  const iSess = (w) => {
    const b = Math.min(0.08 * w, 10);
    if (b >= 4) return `${Math.min(8, Math.floor(b))}×1000 m I（${fmtPace(p.I)}/km，休 2–3 分钟慢跑）`;
    if (b >= 2.4) return `${Math.floor(b / 0.8)}×800 m I（${fmtPace(p.I * 0.8)}/800 m，休 2–3 分钟慢跑）`;
    return `${Math.max(3, Math.floor(b / 0.6))}×600 m I（${fmtPace(p.I * 0.6)}/600 m，休 2 分钟慢跑）`;
  };
  const t20 = `20 分钟 T（约 ${f1((20 * 60) / p.T)} km，${fmtPace(p.T)}/km）`;
  const t15 = `15 分钟 T（约 ${f1((15 * 60) / p.T)} km）`;

  const PAT = [0.85, 0.9, 0.95, 1.0, 0.9, 0.8];
  const E30 = eDayText(p, 30), E35 = eDayText(p, 35), E40 = eDayText(p, 40);
  const EDAY = E30;
  const weeks = [];
  const add = (n, phase, phaseName, q1Fn, q2Fn) => {
    const km = n === 18 ? Math.round(P * 0.55) : n === 17 ? Math.round(P * 0.7) : Math.round(P * PAT[(n - 1) % 6]);
    const m = mCap(km);
    const l = lCap(km);
    const ctx = {
      km, m, l,
      mTxt: `M 跑 ${m} km（${fmtPace(p.M)}/km）`,
      lTxt: `L 跑 ${f1(l)} km（E 配速）`,
      t: tSess(km), r: rSess(km), i: iSess(km)
    };
    const q1 = q1Fn(ctx);
    const q2 = q2Fn(ctx);
    const w = { n, phase, phaseName, km, q1, q2, q3: '—', l: q1.includes('L 跑') ? '—' : ctx.lTxt };
    if (n === 18) w.l = '赛前 2–3 个 E 日；赛后每 3 km 安排 1 个 E 日';
    if (n === 18) {
      w.days = [
        { t: 'E', text: EDAY }, { t: 'Q1', text: '15 分钟 T + 4×200 m R（赛前 4–5 天）' },
        { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY }, { t: 'E', text: EDAY },
        { t: 'RACE', text: `🏁 ${race} 比赛` }
      ];
    } else {
      /* 2Q：周四 Q2、周日 Q1，其余 E 日 */
      w.days = [
        { t: 'E', text: E30 }, { t: 'E', text: E30 }, { t: 'E', text: E30 },
        { t: 'Q2', text: q2 }, { t: 'E', text: E30 }, { t: 'E', text: E30 },
        { t: 'Q1', text: q1 }
      ];
    }
    weeks.push(w);
  };

  /* 阶段一：1–6 周（基础 + 适应） */
  add(1, 1, '基础 + 适应', (c) => c.mTxt, (c) => c.t);
  add(2, 1, '基础 + 适应', (c) => c.mTxt, (c) => c.t);
  add(3, 1, '基础 + 适应', (c) => `${c.mTxt} + 4×1.6 km T`, (c) => c.r);
  add(4, 1, '基础 + 适应', (c) => c.i, (c) => c.t);
  add(5, 1, '基础 + 适应', (c) => `${c.lTxt} + 4×ST`, (c) => c.r);
  add(6, 1, '基础 + 适应（减量）', () => t20, () => '4×200 m R');

  /* 阶段二：7–12 周（强化） */
  add(7, 2, '强化（M + T + I）', (c) => c.mTxt, (c) => c.t);
  add(8, 2, '强化（M + T + I）', (c) => `${c.mTxt} + 4×1.6 km T`, (c) => c.r);
  add(9, 2, '强化（M + T + I）', (c) => `${c.lTxt} + 4×ST`, (c) => c.t);
  add(10, 2, '强化（M + T + I）', (c) => c.i, (c) => c.t);
  add(11, 2, '强化（M + T + I）', (c) => c.mTxt, (c) => `${c.t} + 4×200 m R`);
  add(12, 2, '强化（M + T + I）· 减量', () => t20, (c) => c.r);

  /* 阶段三：13–18 周（专项 + 减量 + 比赛） */
  add(13, 3, '专项 + 比赛', (c) => c.mTxt, (c) => c.i);
  add(14, 3, '专项 + 比赛', (c) => `${c.mTxt} + 4×1.6 km T`, (c) => c.t);
  add(15, 3, '专项 + 比赛', (c) => `${c.lTxt} + 4×ST`, (c) => c.r);
  add(16, 3, '专项 + 比赛', (c) => `M 跑 ${Math.max(8, Math.round(c.m * 0.8))} km（${fmtPace(p.M)}/km）`, () => t20);
  add(17, 3, '专项 + 比赛（减量）', () => `${t15} + 4×200 m R`, () => '4×200 m R');
  add(18, 3, '专项 + 比赛', () => '15 分钟 T + 4×200 m R（赛前 4–5 天）', () => `🏁 ${race} 比赛`);

  return {
    goal: 'marathon', race, weeklyKm: P, vdot: vd, paces: p, total: 18,
    weeks,
    notes: [
      '2Q 计划：每周 2 次 Q（周四 Q2、周日 Q1），Q 日之间隔 2–3 个 E 日，其余 E 日用来累计周跑量。',
      '周跑量按峰值 P 的 80–100% 安排，每 6 周第 6 周减量；赛前 2 周开始减量（第 17 周 0.7P、比赛周 0.55P）。',
      '课量封顶：M ≤ min(20–30% 周跑量, 29 km)、T ≤ 10%、I ≤ 8%（≤10 km）、R ≤ 5%（≤8 km）、L ≤ 30%/25% 或 150 分钟。'
    ]
  };
}

/** 统一入口：goal = 'km3' | '5k' | '10k' | 'half' | 'marathon' */
export function buildPlan(goal, weeklyKm, vdot) {
  if (goal === 'half') return buildHalfPlan(weeklyKm, vdot);
  if (goal === 'marathon') return buildFullPlan(weeklyKm, vdot);
  return build5k10kPlan(goal, weeklyKm, vdot);
}

/* ---------- 用户自定比赛日（raceDate）：比赛日落在最后一周，计划开始周按比赛日倒推 ---------- */
function _ymd(d) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function _parseYmd(s) {
  const a = String(s || '').split('-').map(Number);
  if (a.length !== 3 || a.some((n) => !isFinite(n))) return null;
  const d = new Date(a[0], a[1] - 1, a[2]);
  return isNaN(d.getTime()) ? null : d;
}
/** 按比赛日对齐的计划开始周一：比赛周周一往前推 (total-1) 周（total 默认 20） */
export function startMondayForRace(raceDate, total) {
  const race = _parseYmd(raceDate);
  if (!race) return null;
  const totalW = total || 20;
  const mon = new Date(race.getFullYear(), race.getMonth(), race.getDate() - ((race.getDay() + 6) % 7));
  return _ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() - (totalW - 1) * 7));
}
/** 把自定比赛日写进计划：最后一周的 RACE 标记移到 raceDate 当天（原 RACE 日改为赛前放松），并按 raceName 改名 */
export function applyRace(plan, raceDate, raceName) {
  const race = _parseYmd(raceDate);
  if (!race || !plan || !plan.weeks) return plan;
  const total = plan.total || 20;
  const start = _parseYmd(startMondayForRace(raceDate, total));
  if (!start) return plan;
  const di = Math.round((race - start) / 86400000) - (total - 1) * 7;  /* 0 = 周一 … 6 = 周日 */
  if (di < 0 || di > 6) return plan;
  const weeks = plan.weeks.slice();
  const w = weeks[total - 1];
  if (!w || !w.days) return plan;
  const label = `🏁 ${raceName ? raceName + ' 比赛' : plan.race + ' 比赛'}`;
  const days = w.days.map((d, i) => {
    if (i === di) return { t: 'RACE', text: label };
    if (d.t === 'RACE') return { t: 'E', text: '赛前放松：E 跑 20–30 分钟或休息，睡够吃够' };
    return d;
  });
  weeks[total - 1] = Object.assign({}, w, { days });
  return Object.assign({}, plan, { weeks, raceDate: _ymd(race), raceName: raceName || plan.race });
}

/** 解析时间输入：25:30 / 1:50:00 / 45（分钟） */
export function parseTime(str) {
  const parts = String(str || '').trim().split(':').map((x) => Number(x));
  if (parts.some((n) => !isFinite(n) || n < 0)) return null;
  if (parts.length === 1) return parts[0] * 60;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}
