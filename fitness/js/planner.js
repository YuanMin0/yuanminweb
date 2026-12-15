/* MediFit · 计划生成（规则引擎）
   约束：不使用随机数，同输入必同输出。 */

/** 按每周天数选分化 */
export function pickSplit(days) {
  if (days <= 3) return 'full-body';
  if (days === 4) return 'upper-lower';
  return 'ppl';
}

/** 模板：每天的槽位（role 对应动作 pattern） */
const TEMPLATES = {
  'full-body': [
    { name: '全身 A', slots: ['squat', 'push', 'pull', 'hinge', 'core'] },
    { name: '全身 B', slots: ['hinge', 'push-vertical', 'pull', 'lunge', 'core'] },
    { name: '全身 C', slots: ['squat', 'push', 'pull', 'core'] }
  ],
  'upper-lower': [
    { name: '上肢 A', slots: ['push', 'pull', 'push-vertical', 'pull', 'core'] },
    { name: '下肢 A', slots: ['squat', 'hinge', 'lunge', 'core'] },
    { name: '上肢 B', slots: ['pull', 'push', 'pull', 'push-vertical', 'core'] },
    { name: '下肢 B', slots: ['hinge', 'squat', 'hinge', 'core'] }
  ],
  'ppl': [
    { name: '推', slots: ['push', 'push-vertical', 'push', 'push-vertical', 'core'] },
    { name: '拉', slots: ['pull', 'pull', 'pull', 'core'] },
    { name: '腿', slots: ['squat', 'hinge', 'lunge', 'hinge', 'core'] },
    { name: '上肢', slots: ['push', 'pull', 'push-vertical', 'pull'] },
    { name: '下肢', slots: ['squat', 'hinge', 'lunge', 'core'] }
  ]
};

/** 组次参数：按目标给 */
function prescription(goal, pattern) {
  const isCore = pattern === 'core';
  if (isCore) return { sets: 3, repsLow: 30, repsHigh: 45, unit: 's', rpe: 7, rest: 60 };
  if (goal === 'strength') return { sets: 4, repsLow: 4, repsHigh: 6, rpe: 8, rest: 180 };
  if (goal === 'muscle') return { sets: 4, repsLow: 8, repsHigh: 12, rpe: 8, rest: 90 };
  if (goal === 'fatloss') return { sets: 3, repsLow: 10, repsHigh: 15, rpe: 8, rest: 60 };
  return { sets: 3, repsLow: 8, repsHigh: 12, rpe: 7, rest: 90 };
}

/** 器械是否满足 */
function equipOK(ex, equipment) {
  if (equipment === 'gym') return true;
  if (equipment === 'dumbbell') {
    return ex.equipment.every((e) => ['哑铃', '卧推凳', '单杠'].includes(e));
  }
  return ex.equipment.length === 0;
}

/** 是否与伤病冲突 */
function conflict(ex, injuries) {
  if (!injuries || !injuries.length) return false;
  return (ex.contraIndications || []).some((c) => injuries.includes(c));
}

/** 为某个槽位选动作：固定优先级，无随机 */
function pickFor(slot, pool, profile, used) {
  /* 先排除辅助/孤立动作，避免它们顶掉主项；没有主项时再放宽 */
  const mains = pool.filter((e) => !e.accessory);
  const cands = (mains.length ? mains : pool)
    .filter((e) => e.pattern === slot)
    .filter((e) => equipOK(e, profile.equipment))
    .filter((e) => !conflict(e, profile.injuries))
    .filter((e) => (e.level || []).includes(profile.experience))
    .filter((e) => !used.has(e.id))
    .sort((a, b) => a.difficulty - b.difficulty);
  if (cands.length) return cands[0];
  // 放宽：允许重复 + 允许降级难度
  const relax = pool
    .filter((e) => e.pattern === slot)
    .filter((e) => !conflict(e, profile.injuries))
    .sort((a, b) => a.difficulty - b.difficulty);
  return relax[0] || null;
}

/** 生成一周计划 */
export function generateWeek(profile, exercises, monday) {
  const split = pickSplit(profile.daysPerWeek);
  const tpl = TEMPLATES[split];
  const days = [];
  const usedGlobal = new Set();

  for (let i = 0; i < profile.daysPerWeek; i++) {
    const t = tpl[i % tpl.length];
    const used = new Set();
    const items = [];
    t.slots.forEach((slot) => {
      const ex = pickFor(slot, exercises, profile, used);
      if (!ex) return;
      used.add(ex.id);
      const rx = prescription(profile.goal, ex.pattern);
      items.push({
        exerciseId: ex.id,
        name: ex.name,
        primary: ex.primary,
        sets: rx.sets,
        repsLow: rx.repsLow,
        repsHigh: rx.repsHigh,
        unit: rx.unit || '',
        rpe: rx.rpe,
        restSec: rx.rest,
        weight: null
      });
    });
    days.push({ name: t.name, items, status: 'planned' });
  }

  // 分配到本周日期（周一起，按天连续；休息日留空）
  const out = [];
  for (let d = 0; d < 7; d++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + d);
    const plan = days[d];
    out.push({
      date: localDate(date),
      weekday: d,
      name: plan ? plan.name : '休息',
      items: plan ? plan.items : [],
      status: plan ? 'planned' : 'rest'
    });
  }
  return { split, days: out, generatedBy: 'rule-v1' };
}

/** 本地日期 → YYYY-MM-DD（不能用 toISOString，会按 UTC 偏移一天） */
function localDate(d) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

/** 预计时长（分钟）：组数 × (40s 做 + 休息) */
export function estimateMinutes(day) {
  let sec = 0;
  day.items.forEach((it) => {
    sec += it.sets * (40 + it.restSec);
  });
  return Math.round(sec / 60);
}
