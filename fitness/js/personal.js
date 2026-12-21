/* MediFit · 专属方案（把蒸馏原则按个人档案组合成 训练 / 饮食 / 跑步 / 注意事项）
   纯函数：同输入必同输出。 */
import { summary, levelOf, pPerKgFor } from './calc.js?v=4';
import { dayTargets } from './nutrition.js?v=4';
import { pickSplit, prescription, maxItemsFor } from './planner.js?v=5';

export const GOAL_CN = { strength: '力量提升', muscle: '增肌', fatloss: '减脂', maintain: '维持', endurance: '耐力' };
export const SPLIT_CN = { 'full-body': '全身训练', 'upper-lower': '上下肢分化', ppl: '推拉腿分化' };
export const EQUIP_CN = { gym: '健身房全套', dumbbell: '仅哑铃', bodyweight: '仅自重' };
export const LEVEL_CN = { novice: '新手', intermediate: '进阶', advanced: '高级' };
export const INJURY_CN = {
  'knee-pain': '膝前痛', 'low-back-acute': '腰不适', 'shoulder-impingement': '肩峰撞击', 'shoulder-pain': '肩痛',
  'elbow-pain': '肘痛', 'wrist-pain': '腕痛', 'achilles-pain': '跟腱痛', hernia: '疝气'
};

/** 个人专属方案：训练处方 + 饮食目标 + 跑步建议 + 注意事项 */
export function buildPersonalBrief(profile) {
  const p = profile || {};
  const s = summary(p);
  const lvl = levelOf(p);
  const goal = p.goal || 'strength';
  const split = pickSplit(p.daysPerWeek || 3);
  const rx = prescription(goal, 'push', p);          /* 主项处方（核心动作单独按 3 组 × 30–45 秒） */
  const maxItems = maxItemsFor(p);
  const trainT = dayTargets(p, { training: true, run: false });
  const restT = dayTargets(p, { training: false, run: false });
  /* 实际蛋白系数：考虑 AI 方案微调后的蛋白目标 */
  const pPerKg = Math.round((s.macros.protein / (Number(p.weight) || 1)) * 10) / 10;
  const days = Math.min(7, Math.max(1, Number(p.daysPerWeek) || 3));
  const mins = Number(p.sessionMinutes) || 60;
  const injuries = (p.injuries || []).map((k) => INJURY_CN[k] || k);

  /* 训练方案 */
  const training = {
    split, splitName: SPLIT_CN[split] || split,
    days, mins, maxItems, level: lvl, levelName: LEVEL_CN[lvl] || lvl,
    sets: rx.sets, repsLow: rx.repsLow, repsHigh: rx.repsHigh, rpe: rx.rpe, rest: rx.rest,
    goalName: GOAL_CN[goal] || goal,
    equipName: EQUIP_CN[p.equipment] || EQUIP_CN.gym,
    note: lvl === 'novice'
      ? '新手：每个动作少 1 组、RPE 降 1、组间多休 30 秒，先把动作轨迹练熟再加重量。'
      : lvl === 'advanced'
        ? '高级：主项多 1 组（减脂期除外），按渐进规则每周/每两周加重。'
        : '进阶：按目标组次执行，达到次数上限后再加重。'
  };

  /* 饮食方案 */
  const delta = s.target - s.tdee;
  const diet = {
    tdee: s.tdee, target: s.target, delta,
    protein: s.macros.protein, pPerKg,
    carbTrain: trainT.carb, carbRest: restT.carb,
    fatTrain: trainT.fat, fatRest: restT.fat,
    waterBase: 1300, waterTrain: 1800,
    predict: s.predict
  };

  /* 跑步 / 有氧建议（按目标，来自丹尼尔斯原则） */
  let run;
  if (goal === 'endurance') {
    run = { title: '以跑步为主', text: '每周 4–5 天 E 跑（30–60 分钟，能边跑边聊）+ 2 次 Q 课；力量维持每周 2 次全身 3×8–12，放在轻松日。' };
  } else if (goal === 'fatloss') {
    run = { title: '有氧辅助减脂', text: '每周 2–3 次 E 跑 30–40 分钟（E 配速、能聊天），放在力量训练后或休息日；热量缺口主要靠饮食，不靠加跑量硬扛。' };
  } else {
    run = { title: '有氧不抢恢复', text: '每周 ≤2 次 E 跑 20–30 分钟或快走，安排在力量训练后 / 休息日；深蹲、硬拉日前 24 小时不做长距离跑。' };
  }
  if (p.runPlan && p.runPlan.startMonday) {
    run.hasPlan = true;
    const baseGoal = { 'km3': '3 公里', '5k': '5 公里', '10k': '10 公里', half: '半程马拉松', marathon: '全程马拉松' }[p.runPlan.goal] || '5 公里';
    run.planGoal = p.runPlan.raceName ? `${p.runPlan.raceName}（${baseGoal}${p.runPlan.raceDate ? ' · ' + p.runPlan.raceDate : ''}）` : baseGoal;
    run.planKm = p.runPlan.weeklyKm;
  } else {
    run.hasPlan = false;
  }

  /* 注意事项 */
  const flags = [];
  if (s.bmi < 18.5) flags.push(`BMI ${s.bmi} 偏低：先保证热量盈余与蛋白质（${s.macros.protein} g/天），再追求训练强度。`);
  else if (s.bmi >= 28) flags.push(`BMI ${s.bmi} 偏高：优先低冲击有氧（快走 / 椭圆仪 / 单车）+ 力量，减脂期蛋白提高到 ${pPerKg} g/kg 保肌。`);
  if (injuries.length) flags.push(`已按伤病（${injuries.join('、')}）排除冲突动作，并自动换成同模式替代动作；疼痛加重请停止并咨询医生。`);
  if (p.equipment === 'bodyweight') flags.push('自重模式：动作库限定为徒手 / 单杠动作；可用阻力带、背包负重或减慢离心来进阶。');
  else if (p.equipment === 'dumbbell') flags.push('仅哑铃模式：动作库限定为哑铃 + 卧推凳 + 单杠；渐进加重按哑铃最小增量（常见 2 kg/只）调整。');
  if (!p.vo2max && !p.maxHr) flags.push('尚未填写最大摄氧量 / 最大心率：跑步强度目前按 VDOT 配速执行，补充后可在档案页查看心率区间。');
  if (!run.hasPlan) flags.push('还没有跑步计划：可到跑步页设定 5K/10K（20 周）、半马（16 周）或全马（18 周）课表，今日页会显示当天跑步课。');

  return { profile: p, summary: s, training, diet, run, flags, injuries, level: lvl };
}
