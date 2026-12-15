/* MediFit · 计划生成（规则引擎）
   约束：不使用随机数；同输入必同输出；加入「周变体」与「经验水平匹配」，
   让不同周/不同天有变化，同时保持动作选择的科学性。 */

/** 按每周天数选分化 */
export function pickSplit(days) {
  if (days <= 3) return 'full-body';
  if (days === 4) return 'upper-lower';
  return 'ppl';
}

/** 一周里安排训练的星期（0=周一） */
const DAY_SLOTS = {
  1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4],
  5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6]
};

/** 模板：每天槽位（role 对应动作 pattern），每个分化有 A/B 两套轮换 */
const TEMPLATES = {
  'full-body': [
    [
      { name: '全身 A', slots: ['squat', 'push', 'pull', 'hinge', 'core'] },
      { name: '全身 B', slots: ['hinge', 'push-vertical', 'pull', 'lunge', 'core'] },
      { name: '全身 C', slots: ['squat', 'push', 'pull', 'core'] }
    ],
    [
      { name: '全身 A', slots: ['hinge', 'push', 'pull', 'squat', 'core'] },
      { name: '全身 B', slots: ['squat', 'push-vertical', 'pull', 'hinge', 'core'] },
      { name: '全身 C', slots: ['lunge', 'push', 'pull', 'core'] }
    ]
  ],
  'upper-lower': [
    [
      { name: '上肢 A', slots: ['push', 'pull', 'push-vertical', 'pull', 'core'] },
      { name: '下肢 A', slots: ['squat', 'hinge', 'lunge', 'core'] },
      { name: '上肢 B', slots: ['pull', 'push', 'pull', 'push-vertical', 'core'] },
      { name: '下肢 B', slots: ['hinge', 'squat', 'hinge', 'core'] }
    ],
    [
      { name: '上肢 A', slots: ['push-vertical', 'pull', 'push', 'pull', 'core'] },
      { name: '下肢 A', slots: ['hinge', 'squat', 'lunge', 'core'] },
      { name: '上肢 B', slots: ['push', 'pull', 'push-vertical', 'pull', 'core'] },
      { name: '下肢 B', slots: ['squat', 'hinge', 'lunge', 'core'] }
    ]
  ],
  'ppl': [
    [
      { name: '推', slots: ['push', 'push-vertical', 'push', 'push-vertical', 'core'] },
      { name: '拉', slots: ['pull', 'pull', 'pull', 'core'] },
      { name: '腿', slots: ['squat', 'hinge', 'lunge', 'hinge', 'core'] },
      { name: '上肢', slots: ['push', 'pull', 'push-vertical', 'pull'] },
      { name: '下肢', slots: ['squat', 'hinge', 'lunge', 'core'] }
    ],
    [
      { name: '推', slots: ['push-vertical', 'push', 'push', 'push-vertical', 'core'] },
      { name: '拉', slots: ['pull', 'pull', 'pull', 'pull', 'core'] },
      { name: '腿', slots: ['hinge', 'squat', 'lunge', 'squat', 'core'] },
      { name: '上肢', slots: ['pull', 'push', 'pull', 'push-vertical'] },
      { name: '下肢', slots: ['hinge', 'squat', 'hinge', 'core'] }
    ]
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

/** 经验对应的目标难度：新手偏基础，进阶偏复合，高级偏大重量/高难 */
function targetDifficulty(exp) {
  if (exp === 'novice') return 2;
  if (exp === 'advanced') return 4;
  return 3;
}

/** 为某个槽位选动作：按难度匹配度排序，再按周序号轮换，保证每周有变化但不失科学性 */
function pickFor(slot, pool, profile, used, seed, slotIndex, dayIndex) {
  const mains = pool.filter((e) => !e.accessory);
  const base = (mains.length ? mains : pool)
    .filter((e) => e.pattern === slot)
    .filter((e) => equipOK(e, profile.equipment))
    .filter((e) => !conflict(e, profile.injuries))
    .filter((e) => (e.level || []).includes(profile.experience))
    .filter((e) => !used.has(e.id));

  if (base.length) {
    const target = targetDifficulty(profile.experience);
    const scored = base
      .map((e) => ({ e, d: Math.abs(e.difficulty - target), id: e.id }))
      .sort((a, b) => (a.d - b.d) || (b.e.difficulty - a.e.difficulty) || a.id.localeCompare(b.id));
    const best = scored[0].d;
    /* 只在与最佳匹配度相差不超过 1 的候选里轮换，避免为了变化选到不合适的动作 */
    const rotate = scored.filter((x) => x.d <= best + 1).map((x) => x.e);
    const pick = rotate[(seed + slotIndex * 2 + dayIndex) % rotate.length];
    return pick || scored[0].e;
  }

  // 放宽：允许重复 + 允许降级难度
  const relax = pool
    .filter((e) => e.pattern === slot)
    .filter((e) => !conflict(e, profile.injuries))
    .sort((a, b) => a.difficulty - b.difficulty);
  return relax[0] || null;
}

/** 本地日期 → YYYY-MM-DD（不能用 toISOString，会按 UTC 偏移一天） */
function localDate(d) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

/** 周序号：用于每周轮换变体与动作 */
function weekSeed(monday, variant) {
  const weeks = Math.floor(monday.getTime() / (7 * 86400000));
  return weeks + (variant || 0);
}

/** 生成一周计划 */
export function generateWeek(profile, exercises, monday, opts = {}) {
  const split = pickSplit(profile.daysPerWeek);
  const variants = TEMPLATES[split];
  const seed = weekSeed(monday, opts.variant);
  const vIdx = ((seed % variants.length) + variants.length) % variants.length;
  const tpl = variants[vIdx];
  const trainDays = DAY_SLOTS[Math.min(7, Math.max(1, profile.daysPerWeek))] || DAY_SLOTS[5];

  /* 先为每个训练日生成动作 */
  const sessions = trainDays.map((wd, di) => {
    const t = tpl[di % tpl.length];
    const used = new Set();
    const items = [];
    t.slots.forEach((slot, si) => {
      const ex = pickFor(slot, exercises, profile, used, seed, si, di);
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
    return { weekday: wd, name: t.name, items };
  });

  /* 分配到周一到周日 */
  const out = [];
  for (let d = 0; d < 7; d++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + d);
    const plan = sessions.find((s) => s.weekday === d);
    out.push({
      date: localDate(date),
      weekday: d,
      name: plan ? plan.name : '休息',
      items: plan ? plan.items : [],
      status: plan ? 'planned' : 'rest'
    });
  }
  return { split, days: out, variant: vIdx, generatedBy: 'rule-v2' };
}

/** 应用「未训练」标记：把被跳过的训练顺延到之后的休息日 */
export function applySkips(week, skippedSet) {
  if (!skippedSet || !skippedSet.size) return week;
  const days = week.days.map((d) => Object.assign({}, d, { items: (d.items || []).slice() }));
  const queue = [];

  days.forEach((d) => {
    if (skippedSet.has(d.date)) {
      if (d.status === 'planned' && d.items.length) {
        queue.push({ name: d.name, items: d.items });
        d.origName = d.name;
      }
      d.skipped = true;
      d.status = 'skipped';
      d.name = '未练';
      d.items = [];
    }
  });

  /* 顺延到后面的休息日（按顺序填空） */
  for (const d of days) {
    if (!queue.length) break;
    if (d.status === 'rest' && !d.skipped) {
      const s = queue.shift();
      d.status = 'planned';
      d.name = s.name;
      d.items = s.items;
      d.moved = true;
    }
  }

  week.days = days;
  week.pending = queue.length;   /* 本周没有空档可顺延的次数 */
  return week;
}

/** 预计时长（分钟）：组数 × (40s 做 + 休息) */
export function estimateMinutes(day) {
  let sec = 0;
  (day.items || []).forEach((it) => {
    sec += it.sets * (40 + it.restSec);
  });
  return Math.round(sec / 60);
}
