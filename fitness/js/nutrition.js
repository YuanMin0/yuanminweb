/* MediFit · 配餐算法（《健身营养全书》原则落地）
   - 蛋白按体重 g/kg（减脂 2.3 / 增肌 1.9 / 力量 1.8 / 耐力 1.6）
   - 训练日碳水充足；休息日碳水 −25%、脂肪补足热量（总热量不变）
   - 蛋白分到 5 餐（早 25% / 加餐 10% / 午 30% / 加餐 10% / 晚 25%）
   - 从食物库按模板选食物：先定蛋白食物份数，再按剩余热量缩放主食
   纯函数：同输入必同输出；variant 用于「换一套」。 */

import { macros, pPerKgFor } from './calc.js?v=4';

const SLOT_TPL = [
  {
    key: 'breakfast', share: 0.25, pShare: 0.25,
    items: [
      { role: 'staple', ids: ['oats', 'whole-bread', 'millet-porridge', 'corn'], base: 1 },
      { role: 'protein', ids: ['egg', 'egg-boiled', 'soy-milk'], base: 1 },
      { role: 'dairy', ids: ['milk', 'lowfat-milk', 'skim-milk'], base: 1 },
      { role: 'fruit', ids: ['banana', 'apple', 'orange', 'kiwi'], base: 1 }
    ]
  },
  {
    key: 'snack1', share: 0.10, pShare: 0.10,
    items: [
      { role: 'fruit', ids: ['banana', 'apple', 'orange', 'pear'], base: 1, scale: true },
      { role: 'nut', ids: ['almond', 'walnut', 'cashew', 'peanut'], base: 1 }
    ]
  },
  {
    key: 'lunch', share: 0.30, pShare: 0.30,
    items: [
      { role: 'staple', ids: ['rice', 'brown-rice', 'noodles', 'pasta'], base: 1, scale: true },
      { role: 'protein', ids: ['chicken-breast', 'beef', 'pork-tenderloin', 'salmon', 'shrimp'], base: 1 },
      { role: 'veg', ids: ['broccoli', 'spinach', 'bokchoy', 'lettuce'], base: 1 },
      { role: 'fat', ids: ['almond', 'walnut'], base: 0, optional: true }
    ]
  },
  {
    key: 'snack2', share: 0.10, pShare: 0.10,
    items: [
      { role: 'dairy', ids: ['yogurt', 'greek-yogurt', 'plain-yogurt', 'milk'], base: 1 },
      { role: 'fruit', ids: ['banana', 'apple', 'pear', 'blueberry'], base: 1, scale: true }
    ]
  },
  {
    key: 'dinner', share: 0.25, pShare: 0.25,
    items: [
      { role: 'staple', ids: ['rice', 'sweet-potato', 'brown-rice', 'corn', 'quinoa'], base: 1, scale: true },
      { role: 'protein', ids: ['beef', 'chicken-breast', 'cod', 'bass', 'tofu'], base: 1 },
      { role: 'veg', ids: ['spinach', 'broccoli', 'cabbage', 'tomato'], base: 1 },
      { role: 'fat', ids: ['peanut', 'cashew'], base: 0, optional: true }
    ]
  }
];

function roundHalf(x) { return Math.round(x * 2) / 2; }
function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

/** 今日宏量目标：按训练日 / 休息日 / 跑步日区分碳水（热量与蛋白沿用 calc.js 的规则） */
export function dayTargets(profile, opts = {}) {
  const w = Number(profile.weight) || 70;
  const m = macros(profile);
  const protein = m.protein;
  /* 实际蛋白系数：考虑 AI 方案微调后的蛋白目标 */
  const pPerKg = Math.round((protein / w) * 10) / 10;
  let fat = m.fat;
  let carb = m.carb;
  const isRest = !opts.training && !opts.run;
  if (isRest) {
    /* 休息日：碳水 −25%，但不少于 2.5 g/kg（低碳水时不再硬减）；脂肪补足，总热量不变 */
    const carbRest = Math.min(carb, Math.max(Math.round(carb * 0.75), Math.round(w * 2.5)));
    fat = Math.max(Math.round(w * 0.7), Math.round((m.kcal - protein * 4 - carbRest * 4) / 9));
    carb = carbRest;
  }
  const target = m.kcal;
  const dayType = opts.run ? 'run' : opts.training ? 'train' : 'rest';
  return {
    kcal: target, protein, fat, carb, pPerKg, dayType,
    dayLabel: dayType === 'run' ? '跑步日' : dayType === 'train' ? '训练日' : '休息日',
    carbPct: Math.round((carb * 4 / target) * 100),
    pPct: Math.round((protein * 4 / target) * 100),
    fPct: Math.round((fat * 9 / target) * 100)
  };
}

function seedOf(dateStr, variant) {
  let s = (variant || 0) * 7 + 3;
  const str = String(dateStr || '');
  for (let i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 100000;
  return s;
}

/** 生成一天的配餐建议
   返回 { targets, meals: [{ slot, items: [{foodId, servings}], kcal, p, f, c }], total } */
export function buildDayMeals(profile, foods, opts = {}) {
  const targets = dayTargets(profile, opts);
  const byId = new Map(foods.map((f) => [f.id, f]));
  const seed = seedOf(opts.date || '', opts.variant || 0);
  const pick = (ids, i) => {
    const ok = ids.filter((id) => byId.has(id));
    return ok.length ? ok[(seed + i) % ok.length] : ids[0];
  };

  const meals = SLOT_TPL.map((tpl, si) => {
    const slotP = targets.protein * tpl.pShare;
    const slotF = targets.fat * tpl.share;
    const slotC = targets.carb * tpl.share;
    /* 1. 选食物 */
    const items = tpl.items.map((it, ii) => {
      const id = pick(it.ids, si * 3 + ii);
      const food = byId.get(id);
      return { id, food, role: it.role, scale: !!it.scale, optional: !!it.optional, servings: it.base };
    }).filter((x) => x.food);
    const sumOf = (key, list) => list.reduce((n, x) => n + (x.food[key] || 0) * x.servings, 0);
    const live = () => items.filter((x) => x.servings > 0);

    /* 2. 先定蛋白食物份数：让本餐蛋白接近目标 */
    const prot = items.find((x) => x.role === 'protein');
    if (prot) {
      const others = items.filter((x) => x !== prot && !x.optional);
      const need = Math.max(0, slotP - sumOf('pPerServing', others));
      prot.servings = clamp(roundHalf(need / Math.max(1, prot.food.pPerServing)), 0.5, 4);
    }
    /* 3. 再按碳水目标缩放主食 / 水果（蛋白与脂肪分别由第 2、4 步补足，热量自然接近目标） */
    const scaler = items.find((x) => x.scale);
    if (scaler) {
      const others = items.filter((x) => x !== scaler && !x.optional);
      const need = Math.max(0, slotC - sumOf('cPerServing', others));
      scaler.servings = clamp(roundHalf(need / Math.max(1, scaler.food.cPerServing)), 0.5, 6);
    }
    /* 4. 脂肪补充项（坚果）：按脂肪缺口加（向下取半份，避免超标），缺口 ≤6 g 则不加 */
    const fat = items.find((x) => x.role === 'fat');
    if (fat) {
      const others = items.filter((x) => x !== fat);
      const need = slotF - sumOf('fPerServing', others);
      fat.servings = need > 6 ? clamp(Math.floor((need / Math.max(1, fat.food.fPerServing)) * 2) / 2, 0.5, 3) : 0;
    }

    /* 5. 碳水超标（小体重 / 减脂）时：先减水果 / 乳品（每次 0.5 份，最低 0.5），蛋白不够再补蛋白食物 */
    let guard2 = 0;
    while (sumOf('cPerServing', live()) > slotC * 1.18 && guard2 < 4) {
      const it = items.find((x) => (x.role === 'fruit' || x.role === 'dairy') && x.servings > 0.5 && x !== scaler);
      if (!it) break;
      it.servings -= 0.5;
      guard2++;
    }
    if (prot) {
      const needP = slotP - sumOf('pPerServing', items.filter((x) => x !== prot));
      if (needP > 6 && prot.servings < 4) prot.servings = clamp(roundHalf(prot.servings + 0.5), 0.5, 4);
    }

    const fin = live();
    const sum = (key) => Math.round(sumOf(key, fin) * 10) / 10;
    return {
      slot: tpl.key,
      items: fin.map((x) => ({ foodId: x.id, servings: x.servings })),
      kcal: Math.round(sum('kcalPerServing')),
      p: Math.round(sum('pPerServing')),
      f: Math.round(sum('fPerServing')),
      c: Math.round(sum('cPerServing'))
    };
  });

  const total = meals.reduce((a, m) => ({ kcal: a.kcal + m.kcal, p: a.p + m.p, f: a.f + m.f, c: a.c + m.c }), { kcal: 0, p: 0, f: 0, c: 0 });
  return { targets, meals, total };
}

/** 训练日补给方案（《健身营养全书》1.8 补液 / 1.9 咖啡因 / 1.10 酒精 / 4.7 训练顺序）
    - 训练前 30–60 分钟：碳水 0.5–1 g/kg + 蛋白 0.2–0.3 g/kg（低 GI 优先）
    - 训练前咖啡因可选：3–6 mg/kg（上限 300 mg/日），提前约 1 小时
    - 训练中：富钠矿泉水（钠 400–1100 mg/L）；>90 分钟或高温可加 2:1–3:1 稀释果汁
    - 训练后 30–60 分钟：碳水 0.5–1 g/kg + 蛋白 0.3–0.5 g/kg；每丢 1 kg 体重补 1.5 L 水
    - 酒精：男 ≤20 g/日、女 ≤10 g/日；训练后尽量不喝（延长皮质醇、阻碍糖原再生） */
export function fuelPlan(profile, opts = {}) {
  const w = Math.max(35, Math.min(200, Number(profile.weight) || 70));
  const isTrain = !!(opts.training || opts.run);
  const isRun = !!opts.run;
  const female = profile.sex === 'female';
  const preCarbLow = Math.round(w * 0.5), preCarbHigh = Math.round(w * 1.0);
  const preProtLow = Math.round(w * 0.2), preProtHigh = Math.round(w * 0.3);
  const postCarbLow = Math.round(w * 0.5), postCarbHigh = Math.round(w * 1.0);
  const postProtLow = Math.round(w * 0.3), postProtHigh = Math.round(w * 0.5);
  const cafLow = Math.round(w * 3), cafHigh = Math.round(Math.min(w * 6, 300));
  const alcoholG = female ? 10 : 20;
  return {
    weight: w, isTrain, isRun, female,
    pre: { carbLow: preCarbLow, carbHigh: preCarbHigh, protLow: preProtLow, protHigh: preProtHigh },
    post: { carbLow: postCarbLow, carbHigh: postCarbHigh, protLow: postProtLow, protHigh: postProtHigh },
    caffeine: {
      low: cafLow, high: cafHigh, cap: 300,
      cupsLow: Math.max(0.5, Math.round((cafLow / 100) * 2) / 2),
      cupsHigh: Math.max(0.5, Math.round((cafHigh / 100) * 2) / 2)
    },
    waterPerKgLost: 1.5,
    sodiumRange: '400–1100 mg/L',
    alcohol: {
      limitG: alcoholG,
      beerMl: Math.round(alcoholG / (0.05 * 0.789) / 50) * 50,
      wineMl: Math.round(alcoholG / (0.12 * 0.789) / 50) * 50
    }
  };
}
