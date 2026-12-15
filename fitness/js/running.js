/* MediFit · 跑步 VDOT 计算（丹尼尔斯公式）
   VO2(v) = -4.60 + 0.182258 v + 0.000104 v^2   (v: m/min)
   %VO2max(t) = 0.8 + 0.1894393 e^(-0.012778 t) + 0.2989558 e^(-0.1932605 t)  (t: min)
   VDOT = VO2(v) / %VO2max(t)
   训练配速：E 63–73% / M 81.5% / T 88% / I 97.5% / R 107.2%
*/
export const DISTS = [
  { key: 'm1500', label: '1500 米', m: 1500 },
  { key: 'mile', label: '1 英里', m: 1609.34 },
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

/** 解析时间输入：25:30 / 1:50:00 / 45（分钟） */
export function parseTime(str) {
  const parts = String(str || '').trim().split(':').map((x) => Number(x));
  if (parts.some((n) => !isFinite(n) || n < 0)) return null;
  if (parts.length === 1) return parts[0] * 60;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}
