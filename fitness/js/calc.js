/* MediFit · 指标计算
   全部为纯函数，同输入必同输出，便于校验。 */

/** BMI = 体重(kg) / 身高(m)^2 */
export function bmi(weight, heightCm) {
  const m = heightCm / 100;
  if (!m) return 0;
  return +(weight / (m * m)).toFixed(1);
}

/** 中国成人 BMI 分级（仅粗筛） */
export function bmiLabel(v) {
  if (v < 18.5) return { text: '偏瘦', tone: 'blue' };
  if (v < 24) return { text: '正常', tone: 'green' };
  if (v < 28) return { text: '超重', tone: 'yellow' };
  return { text: '肥胖', tone: 'red' };
}

/** Mifflin-St Jeor 基础代谢 */
export function bmr({ sex, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(sex === 'female' ? base - 161 : base + 5);
}

/** 活动系数 */
export const ACTIVITY = {
  1.2: '久坐（几乎不运动）',
  1.375: '轻度（每周 1–2 次）',
  1.55: '中等（每周 3–5 次）',
  1.725: '高强度（每周 6–7 次）',
  1.9: '极高（体力工作 + 训练）'
};

/** 每日总消耗 */
export function tdee(profile) {
  return Math.round(bmr(profile) * (profile.activityFactor || 1.55));
}

/** 方案微调（来自 AI 分析 / 方案调整的采纳结果）：每日热量与蛋白的绝对增量，限幅防异常 */
export function dietAdjustOf(profile) {
  const a = (profile && profile.dietAdjust) || {};
  const kcal = Math.round(Number(a.kcal) || 0);
  const protein = Math.round(Number(a.protein) || 0);
  return {
    kcal: Math.max(-300, Math.min(300, isFinite(kcal) ? kcal : 0)),
    protein: Math.max(-30, Math.min(30, isFinite(protein) ? protein : 0))
  };
}

/** 目标热量：带下限保护（不低于 BMR×1.1） */
export function targetKcal(profile) {
  const t = tdee(profile);
  const b = bmr(profile);
  let target = t;
  if (profile.goal === 'fatloss') target = t - clamp(t * 0.18, 250, 500);
  else if (profile.goal === 'muscle') target = t + clamp(t * 0.10, 150, 300);
  else if (profile.goal === 'strength') target = t + 100;
  target += dietAdjustOf(profile).kcal;
  return Math.round(Math.max(target, b * 1.1));
}

/** 每公斤体重蛋白质推荐（《健身营养全书》：力量 1.2–2.2、增肌 1.6–2.2、减脂 2.3–3.1 g/kg） */
export const P_PER_KG = { fatloss: 2.3, muscle: 1.9, strength: 1.8, endurance: 1.6, maintain: 1.6 };

/** 训练水平：有 trainingYears 时以年限为准（<1 新手、1–3 中级、≥3 高级），否则用 experience */
export function levelOf(profile) {
  const p = profile || {};
  const y = p.trainingYears;
  if (y !== null && y !== undefined && y !== '' && isFinite(Number(y))) {
    const n = Number(y);
    if (n < 1) return 'novice';
    if (n < 3) return 'intermediate';
    return 'advanced';
  }
  return p.experience || 'intermediate';
}

/** 个人蛋白系数：新手略低（多留热量给恢复）、高级略高，限制在 1.6–2.4 g/kg */
export function pPerKgFor(profile) {
  const base = P_PER_KG[(profile || {}).goal] || 1.6;
  const lvl = levelOf(profile);
  const adj = lvl === 'novice' ? -0.1 : lvl === 'advanced' ? 0.1 : 0;
  return Math.max(1.6, Math.min(2.4, Math.round((base + adj) * 10) / 10));
}

/** 三大宏量（克） */
export function macros(profile) {
  const target = targetKcal(profile);
  const w = profile.weight;
  const pPerKg = pPerKgFor(profile);
  let protein = Math.round(w * pPerKg) + dietAdjustOf(profile).protein;
  protein = Math.max(Math.round(w * 0.8), Math.min(Math.round(w * 3), protein));
  let fat = Math.round(w * 0.9);
  let carb = Math.round((target - protein * 4 - fat * 9) / 4);
  // 碳水为负时先降脂肪到 0.7 g/kg
  if (carb < 0) {
    fat = Math.round(w * 0.7);
    carb = Math.round((target - protein * 4 - fat * 9) / 4);
  }
  return {
    kcal: target,
    protein,
    fat,
    carb: Math.max(carb, 0),
    pKcal: protein * 4,
    fKcal: fat * 9,
    cKcal: Math.max(carb, 0) * 4,
    pPct: Math.round((protein * 4 / target) * 100),
    fPct: Math.round((fat * 9 / target) * 100),
    cPct: Math.round((Math.max(carb, 0) * 4 / target) * 100)
  };
}

/** 目标体重预测（周） */
export function predictWeeks(profile) {
  const t = tdee(profile);
  const target = targetKcal(profile);
  const deltaPerDay = target - t;
  const perWeekKg = (deltaPerDay * 7) / 7700;
  const diff = (profile.targetWeight || profile.weight) - profile.weight;
  if (!profile.targetWeight || Math.abs(diff) < 0.1) {
    return { weeks: 0, perWeekKg: +perWeekKg.toFixed(2), direction: 'maintain' };
  }
  if (perWeekKg === 0) return { weeks: Infinity, perWeekKg: 0, direction: 'none' };
  const weeks = Math.abs(diff / perWeekKg);
  return {
    weeks: Math.round(weeks),
    weeksLow: Math.round(weeks * 1.2),
    weeksHigh: Math.round(weeks * 0.8),
    perWeekKg: +perWeekKg.toFixed(2),
    diff: +diff.toFixed(1),
    direction: diff > 0 ? 'up' : 'down'
  };
}

/** 1RM 估算（Epley） */
export function epley1RM(weight, reps) {
  if (!weight || !reps) return 0;
  return Math.round(weight * (1 + reps / 30));
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

/** 汇总：一次算出页面要的全部数字 */
export function summary(profile) {
  const b = bmr(profile);
  const t = tdee(profile);
  const m = macros(profile);
  const v = bmi(profile.weight, profile.height);
  return {
    bmi: v,
    bmiLabel: bmiLabel(v),
    bmr: b,
    tdee: t,
    target: m.kcal,
    macros: m,
    predict: predictWeeks(profile)
  };
}
