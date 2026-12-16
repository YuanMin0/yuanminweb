/* MediFit · 周计划读取与调整
   - 统一读取：规则生成的周计划 + 周变体 + 自定义单日计划 + 「未训练」顺延
   - 提供：setSkipped / setWeekVariant / saveDayPlan / resetDayPlan
*/
import { dbAll, dbPut } from './db.js?v=3';
import { generateWeek, applySkips } from './planner.js?v=4';
import { buildPlan } from './running.js?v=8';

function localDate(d) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

/** 读取指定周的完整计划（含所有调整） */
export async function getWeek(profile, exercises, monday) {
  const mondayStr = localDate(monday);
  const [rows, sessions] = await Promise.all([dbAll('plans'), dbAll('sessions')]);
  let variant = 0;
  const skipped = new Set();
  const customDays = new Map();

  rows.forEach((r) => {
    if (!r || !r.id || r.deleted) return;
    if (r.id === 'weekvar-' + mondayStr) variant = r.variant || 0;
    else if (r.id.startsWith('skip-') && r.date) skipped.add(r.date);
    else if (r.id.startsWith('day-') && r.date) customDays.set(r.date, r);
  });

  /* 已经完成打卡的日期不算「未训练」 */
  sessions.forEach((s) => { if (s && s.date) skipped.delete(s.date); });

  const week = generateWeek(profile, exercises, monday, { variant });
  applySkips(week, skipped);

  /* 自定义单日计划覆盖算法结果（未训练日除外） */
  week.days.forEach((d) => {
    const c = customDays.get(d.date);
    if (!c || d.skipped) return;
    if (Array.isArray(c.items) && c.items.length) {
      d.items = c.items;
      d.name = c.name || d.name;
      d.custom = true;
      if (d.status === 'rest') d.status = 'planned';
    }
  });

  week.monday = mondayStr;
  week.skipped = skipped;
  return week;
}

/** 标记 / 恢复某天为「未训练」（用墓碑记录，保证多端同步时删除也能生效） */
export async function setSkipped(date, on) {
  if (on) {
    await dbPut('plans', { id: 'skip-' + date, date, skipped: true, savedAt: Date.now() });
  } else {
    await dbPut('plans', { id: 'skip-' + date, date, deleted: true, savedAt: Date.now() });
  }
}

/** 切换周计划变体（换一套） */
export async function setWeekVariant(mondayStr, variant) {
  await dbPut('plans', { id: 'weekvar-' + mondayStr, monday: mondayStr, variant, savedAt: Date.now() });
}

/** 保存单日自定义计划 */
export async function saveDayPlan(date, name, items) {
  await dbPut('plans', {
    id: 'day-' + date, date, name, items, generatedBy: 'manual', savedAt: Date.now()
  });
}

/** 清除单日自定义计划（恢复算法计划，用墓碑记录同步删除） */
export async function resetDayPlan(date) {
  await dbPut('plans', { id: 'day-' + date, date, deleted: true, savedAt: Date.now() });
}

/** 读取某天的最终计划（供 session.html 使用） */
export async function getDay(profile, exercises, monday, date) {
  const week = await getWeek(profile, exercises, monday);
  return week.days.find((d) => d.date === date) || null;
}

/** 读取某天的跑步课（来自档案里已保存的 20 周跑步计划），没有则返回 null */
export function getRunDay(profile, dateStr) {
  const rp = profile && profile.runPlan;
  if (!rp || !rp.startMonday || !rp.weeklyKm || !rp.vdot) return null;
  const sp = String(rp.startMonday).split('-').map(Number);
  const dp = String(dateStr).split('-').map(Number);
  if (sp.length !== 3 || dp.length !== 3) return null;
  const start = new Date(sp[0], sp[1] - 1, sp[2]);
  const dt = new Date(dp[0], dp[1] - 1, dp[2]);
  const diff = Math.round((dt - start) / 86400000);
  const weekNo = Math.floor(diff / 7) + 1;
  const plan = buildPlan(rp.goal, rp.weeklyKm, rp.vdot);
  const total = plan.total || 20;
  if (weekNo < 1 || weekNo > total) return null;
  const w = plan.weeks[weekNo - 1];
  const wd = (dt.getDay() + 6) % 7;   /* 0 = 周一 */
  const day = w.days && w.days[wd];
  if (!day) return null;
  return {
    weekNo, total, phase: w.phase, phaseName: w.phaseName,
    km: w.km, day, goal: plan.goal, race: plan.race
  };
}

/** 跑步计划进度与比赛日倒计时（比赛日固定在最后一周周日）
   返回 null 表示尚未设置跑步计划；否则 { weekNo, total, goal, race, startMonday, raceDate, daysToRace, pct, phase, phaseName, km, weeksLeft, taperKm } */
export function runPlanInfo(profile, dateStr) {
  const rp = profile && profile.runPlan;
  if (!rp || !rp.startMonday || !rp.weeklyKm || !rp.vdot) return null;
  const sp = String(rp.startMonday).split('-').map(Number);
  const dp = String(dateStr || localDate(new Date())).split('-').map(Number);
  if (sp.length !== 3 || dp.length !== 3) return null;
  const start = new Date(sp[0], sp[1] - 1, sp[2]);
  const dt = new Date(dp[0], dp[1] - 1, dp[2]);
  if (isNaN(start.getTime()) || isNaN(dt.getTime())) return null;
  const plan = buildPlan(rp.goal, rp.weeklyKm, rp.vdot);
  const total = plan.total || 20;
  const span = total * 7 - 1;
  const raceDate = new Date(sp[0], sp[1] - 1, sp[2] + span);
  const diff = Math.round((dt - start) / 86400000);
  const weekNo = Math.floor(diff / 7) + 1;
  const daysToRace = Math.round((raceDate - dt) / 86400000);
  const pct = Math.max(0, Math.min(100, Math.round((diff / span) * 100)));
  const w = plan.weeks[Math.max(0, Math.min(total - 1, weekNo - 1))];
  return {
    weekNo, total, goal: plan.goal, race: plan.race,
    startMonday: rp.startMonday, raceDate: localDate(raceDate),
    daysToRace, pct, phase: w.phase, phaseName: w.phaseName, km: w.km,
    weeksLeft: Math.max(0, total - Math.max(1, weekNo) + 1),
    taperKm: [
      plan.weeks[total - 2] ? plan.weeks[total - 2].km : null,
      plan.weeks[total - 1] ? plan.weeks[total - 1].km : null
    ]
  };
}

export { localDate };
