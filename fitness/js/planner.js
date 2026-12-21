/* MediFit · 计划生成（规则引擎）
   约束：不使用随机数；同输入必同输出；加入「周变体」与「经验水平匹配」，
   让不同周/不同天有变化，同时保持动作选择的科学性。 */
import { levelOf } from './calc.js?v=4';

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

/** 组次参数：按目标 × 训练水平（levelOf）给
   新手：减 1 组、RPE 降 1、休息 +30 秒（先把技术练熟）；高级（非减脂）：加 1 组 */
export function prescription(goal, pattern, profile) {
  const isCore = pattern === 'core';
  if (isCore) return { sets: 3, repsLow: 30, repsHigh: 45, unit: 's', rpe: 7, rest: 60 };
  let rx;
  if (goal === 'strength') rx = { sets: 4, repsLow: 4, repsHigh: 6, rpe: 8, rest: 180 };
  else if (goal === 'muscle') rx = { sets: 4, repsLow: 8, repsHigh: 12, rpe: 8, rest: 90 };
  else if (goal === 'fatloss') rx = { sets: 3, repsLow: 10, repsHigh: 15, rpe: 8, rest: 60 };
  else if (goal === 'endurance') rx = { sets: 3, repsLow: 12, repsHigh: 15, rpe: 7, rest: 60 };
  else if (goal === 'maintain') rx = { sets: 3, repsLow: 8, repsHigh: 12, rpe: 7, rest: 90 };
  else rx = { sets: 3, repsLow: 8, repsHigh: 12, rpe: 7, rest: 90 };
  const lvl = levelOf(profile);
  if (lvl === 'novice') {
    rx.sets = Math.max(2, rx.sets - 1);
    rx.rpe = Math.max(6, rx.rpe - 1);
    rx.rest += 30;
  } else if (lvl === 'advanced' && goal !== 'fatloss') {
    rx.sets += 1;
  }
  return rx;
}

/** 单次时长对应的动作数上限：≤40 分钟 4 个、≤60 分钟 5 个、更长 6 个 */
export function maxItemsFor(profile) {
  const m = Number((profile || {}).sessionMinutes) || 60;
  return m <= 40 ? 4 : m <= 60 ? 5 : 6;
}

/** 器械是否满足 */
function equipOK(ex, equipment) {
  const eq = ex.equipment || [];
  if (equipment === 'gym') return true;
  if (equipment === 'dumbbell') {
    return eq.every((e) => ['哑铃', '卧推凳', '单杠'].includes(e));
  }
  /* 仅自重：无器械或单杠 */
  return eq.every((e) => ['单杠'].includes(e));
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

/* 槽位没有合适动作时的降级顺序 */
const FALLBACK = {
  'push-vertical': ['push'],
  'push': ['push-vertical'],
  'squat': ['lunge', 'hinge'],
  'lunge': ['squat'],
  'hinge': ['squat'],
  'pull': ['core'],
  'core': ['pull']
};

/** 某槽位的候选动作（严格遵守器械 / 伤病 / 经验 / 不重复） */
function candidatesFor(slot, pool, profile, used, allowAccessory) {
  const mains = pool.filter((e) => !e.accessory);
  const src = (!allowAccessory && mains.length) ? mains : pool;
  return src
    .filter((e) => e.pattern === slot)
    .filter((e) => equipOK(e, profile.equipment))
    .filter((e) => !conflict(e, profile.injuries))
    .filter((e) => (e.level || []).includes(profile.experience))
    .filter((e) => !used.has(e.id));
}

/** 为某个槽位选动作：按难度匹配度排序，再按周序号轮换，保证每周有变化但不失科学性 */
function pickFor(slot, pool, profile, used, seed, slotIndex, dayIndex) {
  const target = targetDifficulty(profile.experience);
  const trySlot = (sl) => {
    let base = candidatesFor(sl, pool, profile, used, false);
    if (!base.length) base = candidatesFor(sl, pool, profile, used, true);
    if (!base.length) return null;
    const scored = base
      .map((e) => ({ e, d: Math.abs(e.difficulty - target), id: e.id }))
      .sort((a, b) => (a.d - b.d) || (b.e.difficulty - a.e.difficulty) || a.id.localeCompare(b.id));
    const best = scored[0].d;
    /* 只在与最佳匹配度相差不超过 1 的候选里轮换，避免为了变化选到不合适的动作 */
    const rotate = scored.filter((x) => x.d <= best + 1).map((x) => x.e);
    return rotate[(seed + slotIndex * 2 + dayIndex) % rotate.length] || scored[0].e;
  };

  let ex = trySlot(slot);
  if (ex) return ex;
  /* 槽位无候选（如伤病/器械受限）→ 用相关模式降级 */
  for (const fb of (FALLBACK[slot] || [])) {
    ex = trySlot(fb);
    if (ex) return ex;
  }
  /* 最后放宽：允许降级经验，但仍遵守器械、伤病与不重复 */
  const relax = pool
    .filter((e) => e.pattern === slot)
    .filter((e) => equipOK(e, profile.equipment))
    .filter((e) => !conflict(e, profile.injuries))
    .filter((e) => !used.has(e.id))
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

  /* 先为每个训练日生成动作（动作数按单次时长截断） */
  const maxItems = maxItemsFor(profile);
  const sessions = trainDays.map((wd, di) => {
    const t = tpl[di % tpl.length];
    const used = new Set();
    const items = [];
    const slots = t.slots.length > maxItems ? t.slots.slice(0, maxItems) : t.slots;
    slots.forEach((slot, si) => {
      const ex = pickFor(slot, exercises, profile, used, seed, si, di);
      if (!ex) return;
      used.add(ex.id);
      const rx = prescription(profile.goal, ex.pattern, profile);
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
