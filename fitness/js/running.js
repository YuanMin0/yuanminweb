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

/** 解析时间输入：25:30 / 1:50:00 / 45（分钟） */
export function parseTime(str) {
  const parts = String(str || '').trim().split(':').map((x) => Number(x));
  if (parts.some((n) => !isFinite(n) || n < 0)) return null;
  if (parts.length === 1) return parts[0] * 60;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}
