/* MediFit · AI 健身助手悬浮球
   - 全站 fitness 页面通用：右下角悬浮球，点击打开咨询面板，直接提问
   - 自动读取本机档案与近期训练 / 跑步 / 饮食记录，组装为事实 JSON 发给 /api/ai/coach（question 模式）
   - 不接触密钥；未登录 / 额度用尽 / 失败均有提示
*/
import { getProfile, dbAll } from './db.js?v=3';
import { summary } from './calc.js?v=3';
import { buildPersonalBrief, GOAL_CN, LEVEL_CN, INJURY_CN } from './personal.js?v=3';
import { generateWeek } from './planner.js?v=4';
import { pacesForVdot, fmtPace } from './running.js?v=9';
import { getRunDay } from './week.js?v=8';
import { dayTargets } from './nutrition.js?v=3';

const AI_RULES = [
  '周跑量增幅不超过 10%，每 3–4 周安排 1 周减量；赛前最后两周降量不降强度',
  '力量训练每周 2–3 次可放在轻松日或跑步后；大重量下肢日前 24 小时不跑长距离',
  '增肌期蛋白 1.6–2.2 g/kg/天、热量盈余约 10–15%；减脂期缺口约 15–20% 并保持高蛋白',
  '训练日与跑步日碳水上调、休息日碳水下调，脂肪补足',
  '睡眠 7–9 小时；练后 30–60 分钟补碳水 + 蛋白',
  '质量课每周不超过 2 次；出现持续疼痛先减量并咨询医生'
];
const RUN_GOAL_LABEL = { km3: '3 公里', '5k': '5 公里', '10k': '10 公里', half: '半程马拉松', marathon: '全程马拉松' };
const RUN_GOAL_TOTAL = { km3: 20, '5k': 20, '10k': 20, half: 16, marathon: 18 };
const CHIPS = ['根据我的情况给点建议', '下周训练怎么安排？', '蛋白吃不够怎么补？', '膝盖不舒服怎么调？'];
const STORE_KEY = 'medifit.aiBall.v1';

function p2(n) { return String(n).padStart(2, '0'); }
function localDate(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function addDays(ds, n) { const a = ds.split('-').map(Number); return localDate(new Date(a[0], a[1] - 1, a[2] + n)); }
function mondayOf() { const d = new Date(); const wd = (d.getDay() + 6) % 7; return new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

let _exercises = null;
async function loadExercises() {
  if (_exercises) return _exercises;
  try { _exercises = await fetch('./data/exercises.json').then((r) => r.json()); } catch (e) { _exercises = []; }
  return _exercises;
}

/* ---------- 事实数据（与综合提升计划页 buildFacts 同口径，全部来自已算好的算法结果） ---------- */
async function buildFacts() {
  const profile = await getProfile();
  const sessions = (await dbAll('sessions')).filter((s) => s && s.done && s.date);
  const runLogs = (await dbAll('runLogs')).filter((r) => r && r.date && !r.deleted && r.distKm && r.timeSec).sort((a, b) => b.date.localeCompare(a.date));
  const dietLogs = await dbAll('nutritionLogs');
  const exercises = await loadExercises();
  const today = localDate(new Date());
  const s = summary(profile);
  const brief = buildPersonalBrief(profile);
  const rp = profile.runPlan || null;
  const vdot = (rp && Number(rp.vdot)) || (profile.runCalc && Number(profile.runCalc.vdot)) || null;
  const paces = vdot ? pacesForVdot(vdot) : null;

  let daysToRace = null, weekNo = null, totalWeeks = null;
  if (rp && rp.startMonday) {
    totalWeeks = RUN_GOAL_TOTAL[rp.goal] || 20;
    weekNo = Math.floor(Math.round((mondayOf() - new Date(rp.startMonday + 'T12:00:00')) / 86400000) / 7) + 1;
    if (rp.raceDate) {
      const rd = new Date(rp.raceDate + 'T12:00:00');
      const t0 = new Date(today + 'T12:00:00');
      if (!isNaN(rd.getTime())) daysToRace = Math.round((rd - t0) / 86400000);
    }
  }

  /* 本周 7 天安排：力量（generateWeek）+ 跑步课（getRunDay）+ 当日饮食目标（dayTargets） */
  const mon = mondayOf();
  const week = generateWeek(profile, exercises, mon);
  const WD = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  const weekArr = [];
  for (let i = 0; i < 7; i++) {
    const ds = addDays(localDate(mon), i);
    const wd = week.days.find((x) => x.date === ds) || { name: '休息', items: [], status: 'rest' };
    const strength = wd.status === 'planned' && wd.items.length
      ? `${wd.name}：${wd.items.map((it) => `${it.name} ${it.sets}×${it.repsLow}${it.unit === 's' ? '–' + it.repsHigh + ' 秒' : '–' + it.repsHigh}`).join('、')}`
      : '休息';
    let runTxt = '无';
    try { const rd = getRunDay(profile, ds); if (rd && rd.day) runTxt = rd.day.text; } catch (e) {}
    const diet = dayTargets(profile, { training: strength !== '休息', run: runTxt !== '无' });
    weekArr.push({ day: WD[i], strength, run: runTxt, dietKcal: diet.kcal, carbG: diet.carb, proteinG: diet.protein, fatG: diet.fat });
  }

  /* 力量：近 14 天 */
  const d14 = addDays(today, -13);
  const recent = sessions.filter((x) => x.date >= d14 && x.date <= today);
  const volOf = (arr) => (arr || []).reduce((n, it) => n + (it.sets || []).filter((x) => x.done && x.weight > 0 && x.reps > 0).reduce((a, x) => a + x.weight * x.reps, 0), 0);
  const exMap = new Map();
  recent.forEach((se) => (se.items || []).forEach((it) => {
    if (!it || !it.done || !it.name) return;
    const cur = exMap.get(it.name) || { name: it.name, bestWeightKg: 0, bestReps: 0, lastDate: '' };
    (it.sets || []).forEach((x) => {
      if (x.done && x.weight > 0 && (x.weight > cur.bestWeightKg || (x.weight === cur.bestWeightKg && (x.reps || 0) > cur.bestReps))) {
        cur.bestWeightKg = x.weight; cur.bestReps = x.reps || 0;
      }
    });
    if (se.date > cur.lastDate) cur.lastDate = se.date;
    exMap.set(it.name, cur);
  }));
  const topExercises = [...exMap.values()].filter((x) => x.bestWeightKg > 0).sort((a, b) => b.bestWeightKg - a.bestWeightKg).slice(0, 6);
  const totalMinutes = Math.round(recent.reduce((n, se) => n + (Number(se.durationSec) > 0 ? Number(se.durationSec) : 0), 0) / 60);

  /* 跑步：近 8 周 */
  const d56 = addDays(today, -55);
  const rlogs = runLogs.filter((r) => r.date >= d56 && r.date <= today);
  const km8w = rlogs.reduce((a, r) => a + r.distKm, 0);
  const bestVdot = rlogs.reduce((m, r) => Math.max(m, Number(r.vdot) || 0), 0);
  const lr = rlogs[0];
  const lastRun = lr ? { date: lr.date, distKm: Math.round(lr.distKm * 100) / 100, pace: fmtPace(lr.timeSec / lr.distKm) + '/km', feel: lr.feel || '' } : null;

  /* 饮食：近 7 天 */
  const byDate = new Map((dietLogs || []).filter((x) => x && x.date).map((x) => [x.date, x]));
  let loggedDays = 0, kSum = 0, kDays = 0, pSum = 0, pDays = 0, wSum = 0, wDays = 0;
  for (let i = 6; i >= 0; i--) {
    const l = byDate.get(addDays(today, -i));
    if (!l) continue;
    const t = l.totals || {};
    const k = Number(t.kcal) || 0, p = Number(t.p) || 0, w = Number(l.waterMl) || 0;
    if (k > 0 || p > 0 || w > 0) loggedDays++;
    if (k > 0) { kSum += k; kDays++; }
    if (p > 0) { pSum += p; pDays++; }
    if (w > 0) { wSum += w; wDays++; }
  }

  const p = profile;
  return {
    date: today,
    who: {
      sex: p.sex === 'female' ? '女' : '男', age: Number(p.age) || null, heightCm: Number(p.height) || null, weightKg: Number(p.weight) || null,
      bmi: s.bmi, bmiLabel: s.bmiLabel.text, goal: GOAL_CN[p.goal] || p.goal,
      goalCode: p.goal || '', sessionMinutes: Number(p.sessionMinutes) || 60,
      split: brief.training.splitName, daysPerWeek: brief.training.days, equipment: brief.training.equipName,
      level: LEVEL_CN[brief.level] || brief.level, injuries: (p.injuries || []).map((k) => INJURY_CN[k] || k)
    },
    run: {
      goal: rp ? (RUN_GOAL_LABEL[rp.goal] || '') : '', weeklyKm: rp ? Number(rp.weeklyKm) || null : null, vdot: vdot || null,
      paces: paces ? {
        E: fmtPace(paces.E_fast) + '–' + fmtPace(paces.E_slow) + '/km', M: fmtPace(paces.M) + '/km', T: fmtPace(paces.T) + '/km',
        I: fmtPace(paces.I) + '/km', R: fmtPace(paces.R) + '/km'
      } : null,
      race: (rp && rp.raceName) || '', raceDate: (rp && rp.raceDate) || '',
      daysToRace, weekNo, totalWeeks
    },
    nutrition: {
      tdee: s.tdee, targetKcal: s.target, proteinG: s.macros.protein, carbG: s.macros.carb, fatG: s.macros.fat,
      proteinPerKg: brief.diet.pPerKg
    },
    checkin: {
      restingHr: Number(p.restingHr) || null, maxHr: Number(p.maxHr) || null,
      runAvgHr: null, cadence: null, strideM: null, climbM: null, load: null
    },
    week: weekArr,
    history: {
      strength: {
        sessions14d: recent.length, days14d: new Set(recent.map((x) => x.date)).size,
        totalVolumeKg: Math.round(recent.reduce((n, x) => n + volOf(x.items), 0)), totalMinutes, topExercises
      },
      run: { logs8w: rlogs.length, km8w: Math.round(km8w * 10) / 10, bestVdot: Math.round(bestVdot * 10) / 10, lastRun },
      diet: {
        loggedDays7d: loggedDays, avgKcal: kDays ? Math.round(kSum / kDays) : null,
        avgProteinG: pDays ? Math.round(pSum / pDays) : null, avgWaterMl: wDays ? Math.round(wSum / wDays) : null
      }
    },
    rules: AI_RULES
  };
}

/* ---------- 样式（内联注入，避免改共享 CSS 版本号） ---------- */
const CSS = `
#aiBall{position:fixed;right:16px;bottom:calc(78px + env(safe-area-inset-bottom));z-index:9500;width:54px;height:54px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(135deg,#CDFF00,#9BE000);color:#0A0A0E;font-size:24px;line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(205,255,0,.28),0 2px 8px rgba(0,0,0,.5);transition:transform .16s cubic-bezier(.2,.8,.3,1),box-shadow .16s;padding:0;font-family:inherit}
#aiBall:hover{transform:translateY(-2px) scale(1.04)}
#aiBall:active{transform:scale(.96)}
#aiBall::after{content:'AI';position:absolute;bottom:-4px;right:-3px;background:#101017;color:#CDFF00;border:1px solid #3A3A4A;font-size:9px;font-weight:800;padding:1px 4px;border-radius:6px;letter-spacing:.04em;line-height:1.4}
#aiBallMask{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9501;display:none}
#aiPanel{position:fixed;z-index:9502;left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom));height:min(72vh,560px);display:none;flex-direction:column;background:var(--surface,#141419);border:1px solid var(--line-2,#3A3A4A);border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.6);overflow:hidden;color:var(--text,#F2F3F7);font-family:inherit}
#aiPanel.open,#aiBallMask.open{display:flex}
#aiBallMask.open{display:block}
@media (min-width:900px){
  #aiBall{right:24px;bottom:24px;width:58px;height:58px;font-size:26px}
  #aiPanel{left:auto;right:24px;bottom:92px;width:392px;height:560px;max-height:calc(100vh - 120px)}
}
@media print{#aiBall,#aiPanel,#aiBallMask{display:none !important}}
.aib-head{display:flex;align-items:center;gap:8px;padding:11px 12px;border-bottom:1px solid var(--line,#32323F);background:var(--surface-2,#1A1A21);flex-shrink:0}
.aib-ico{width:30px;height:30px;border-radius:9px;background:rgba(205,255,0,.14);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0}
.aib-title{display:flex;flex-direction:column;min-width:0;flex:1}
.aib-title b{font-size:13.5px;letter-spacing:.02em}
.aib-title em{font-style:normal;font-size:10.5px;color:var(--muted,#7A7E8C);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.aib-badge{font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:99px;border:1px solid var(--line-2,#3A3A4A);color:var(--ice,#4DA3FF);white-space:nowrap}
.aib-badge.green{color:#8FD16A;border-color:rgba(143,209,106,.5)}
.aib-badge.yellow{color:var(--gold,#FFC53D);border-color:rgba(255,197,61,.5)}
.aib-x{background:none;border:0;color:var(--muted,#7A7E8C);font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:8px}
.aib-x:hover{color:var(--text,#F2F3F7);background:rgba(255,255,255,.06)}
.aib-clear{background:none;border:1px solid var(--line-2,#3A3A4A);color:var(--muted,#7A7E8C);font-size:10.5px;font-weight:800;padding:3px 8px;border-radius:99px;cursor:pointer;font-family:inherit;white-space:nowrap}
.aib-clear:hover{color:var(--text,#F2F3F7);border-color:var(--fire,#CDFF00)}
.aib-body{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.aib-msg{max-width:88%;font-size:12.5px;line-height:1.75;font-weight:600;border-radius:12px;padding:9px 11px;word-break:break-word}
.aib-msg.ai{align-self:flex-start;background:var(--surface-2,#1A1A21);border:1px solid var(--line,#32323F);color:var(--text-2,#B9BCC8)}
.aib-msg.ai b{color:var(--text,#F2F3F7)}
.aib-msg.me{align-self:flex-end;background:linear-gradient(135deg,#CDFF00,#B4E600);color:#0A0A0E;font-weight:800}
.aib-msg.err{border-color:rgba(229,50,45,.5);color:#FF9A96}
.aib-tips{margin:6px 0 0;padding-left:17px;font-size:12px;line-height:1.75;color:var(--text-2,#B9BCC8)}
.aib-meta{font-size:10.5px;color:var(--muted,#7A7E8C);font-weight:600;margin-top:5px;line-height:1.55;word-break:break-word}
.aib-meta.mem{color:#8FD16A}
.aib-load{display:inline-flex;align-items:center;gap:6px;color:var(--muted,#7A7E8C)}
.aib-load i{width:6px;height:6px;border-radius:50%;background:var(--fire,#CDFF00);animation:aibPulse 1s ease-in-out infinite alternate}
@keyframes aibPulse{from{opacity:.25}to{opacity:1}}
.aib-link{color:var(--ice,#4DA3FF);font-weight:800;text-decoration:underline}
.aib-retry{margin-left:6px;background:none;border:1px solid var(--line-2,#3A3A4A);color:var(--text,#F2F3F7);font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;cursor:pointer}
.aib-chips{display:flex;gap:6px;padding:8px 10px 0;overflow-x:auto;flex-shrink:0;scrollbar-width:none}
.aib-chips::-webkit-scrollbar{display:none}
.aib-chip{flex-shrink:0;background:var(--surface-2,#1A1A21);border:1px solid var(--line-2,#3A3A4A);color:var(--text-2,#B9BCC8);font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:99px;cursor:pointer;white-space:nowrap;font-family:inherit}
.aib-chip:hover{border-color:var(--fire,#CDFF00);color:var(--fire,#CDFF00)}
.aib-chip:disabled{opacity:.45;cursor:not-allowed}
.aib-foot{display:flex;gap:6px;padding:8px 10px;flex-shrink:0}
.aib-input{flex:1;min-width:0;background:var(--bg-2,#101017);border:1px solid var(--line-2,#3A3A4A);border-radius:10px;color:var(--text,#F2F3F7);font-family:inherit;font-size:13.5px;font-weight:600;padding:9px 11px;outline:none}
.aib-input:focus{border-color:var(--fire,#CDFF00);box-shadow:0 0 0 3px rgba(205,255,0,.14)}
.aib-input::placeholder{color:#5A5E6B}
.aib-send{background:linear-gradient(135deg,#CDFF00,#B4E600);color:#0A0A0E;border:0;border-radius:10px;font-family:inherit;font-size:13px;font-weight:800;padding:0 14px;cursor:pointer;white-space:nowrap}
.aib-send:disabled{opacity:.5;cursor:not-allowed}
.aib-tip{font-size:10.5px;color:var(--muted,#7A7E8C);font-weight:600;padding:0 12px 9px;line-height:1.5;flex-shrink:0}
`;

/* ---------- 状态与渲染 ---------- */
const state = { open: false, asking: false, quota: null, unlimited: false, remaining: null, limit: 10, enabled: true, msgs: [], memory: [] };
let root = null, els = {};

function injectUi() {
  const st = document.createElement('style');
  st.id = 'aiBallStyle';
  st.textContent = CSS;
  document.head.appendChild(st);

  const mask = document.createElement('div');
  mask.id = 'aiBallMask';
  const ball = document.createElement('button');
  ball.id = 'aiBall';
  ball.type = 'button';
  ball.title = 'AI 健身助手 · 点击直接咨询';
  ball.setAttribute('aria-label', '打开 AI 健身助手');
  ball.textContent = '🤖';
  const panel = document.createElement('div');
  panel.id = 'aiPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'AI 健身助手');
  panel.innerHTML = `
    <div class="aib-head">
      <span class="aib-ico">🤖</span>
      <div class="aib-title"><b>AI 健身助手</b><em id="aiBallSub">已读取你的档案与近期记录</em></div>
      <span class="aib-badge" id="aiBallQuota" hidden></span>
      <button class="aib-clear" id="aiBallClear" type="button" title="清空对话与 AI 记忆">清空</button>
      <button class="aib-x" id="aiBallClose" type="button" aria-label="关闭">×</button>
    </div>
    <div class="aib-body" id="aiBallBody"></div>
    <div class="aib-chips" id="aiBallChips"></div>
    <div class="aib-foot">
      <input class="aib-input" id="aiBallInput" type="text" maxlength="200" placeholder="问点什么，例如：下周训练怎么安排？" autocomplete="off">
      <button class="aib-send" id="aiBallSend" type="button">发送</button>
    </div>
    <div class="aib-tip">🤖 内容由外部大模型结合你的数据与站内知识库生成，仅供参考，不构成医疗建议 · 每次提问计 1 次额度 · 会记住你提到的偏好，点「清空」可清除</div>`;
  document.body.appendChild(mask);
  document.body.appendChild(ball);
  document.body.appendChild(panel);
  root = { mask, ball, panel };
  els = {
    body: panel.querySelector('#aiBallBody'), chips: panel.querySelector('#aiBallChips'), input: panel.querySelector('#aiBallInput'),
    send: panel.querySelector('#aiBallSend'), quota: panel.querySelector('#aiBallQuota'), close: panel.querySelector('#aiBallClose'), sub: panel.querySelector('#aiBallSub'),
    clear: panel.querySelector('#aiBallClear')
  };

  ball.addEventListener('click', () => (state.open ? closePanel() : openPanel()));
  mask.addEventListener('click', closePanel);
  els.close.addEventListener('click', closePanel);
  els.clear.addEventListener('click', clearChat);
  els.send.addEventListener('click', () => { submit(els.input.value); });
  els.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(els.input.value); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.open) closePanel(); });
}

function quotaText() {
  if (!state.enabled) return { txt: '未启用', cls: '' };
  if (state.unlimited) return { txt: '不限次数', cls: 'green' };
  if (state.remaining === null) return { txt: `每日 ${state.limit} 次`, cls: '' };
  return { txt: `今日剩余 ${state.remaining} / ${state.limit} 次`, cls: state.remaining > 0 ? '' : 'yellow' };
}

function paintQuota() {
  if (!els.quota) return;
  const q = quotaText();
  els.quota.textContent = q.txt;
  els.quota.className = 'aib-badge ' + q.cls;
  els.quota.hidden = false;
}

function paintChips() {
  const off = state.asking || !state.enabled || (!state.unlimited && state.remaining !== null && state.remaining <= 0);
  els.chips.innerHTML = CHIPS.map((c) => `<button class="aib-chip" type="button" data-aib-chip="${esc(c)}" ${off ? 'disabled' : ''}>${esc(c)}</button>`).join('');
}

function scrollBottom() { if (els.body) els.body.scrollTop = els.body.scrollHeight; }

function paintMsgs() {
  if (!els.body) return;
  const html = state.msgs.map((m) => {
    if (m.role === 'user') return `<div class="aib-msg me">${esc(m.text)}</div>`;
    if (m.loading) return `<div class="aib-msg ai"><span class="aib-load"><i></i><i></i><i></i> AI 正在思考…</span></div>`;
    const tips = m.tips && m.tips.length ? `<ul class="aib-tips">${m.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
    const refs = m.refs && m.refs.length ? `<div class="aib-meta">📚 参考：${esc(m.refs.map((r) => r.t || '').filter(Boolean).join('、'))}</div>` : '';
    const mem = m.mem && m.mem.length ? `<div class="aib-meta mem">📝 已记住：${esc(m.mem.join('；'))}</div>` : '';
    const retry = m.retry ? `<button class="aib-retry" type="button" data-aib-retry="${esc(m.retry)}">重试</button>` : '';
    const link = m.link ? `<a class="aib-link" href="${esc(m.link)}">去登录 →</a>` : '';
    return `<div class="aib-msg ai${m.err ? ' err' : ''}">${esc(m.text)}${link}${retry}${tips}${refs}${mem}</div>`;
  }).join('');
  els.body.innerHTML = html;
  paintChips();
  scrollBottom();
  saveMsgs();
}

/* 会话保持：同一标签页内切换页面 / 关闭面板后再打开，对话仍在（sessionStorage，最多保留最近 14 条）；
   服务端另有账号级记忆（最近对话 + 长期偏好），换设备 / 清缓存后打开面板也能续上 */
function saveMsgs() {
  try {
    const keep = state.msgs.filter((m) => !m.loading && m.text).map((m) => ({ role: m.role, text: m.text, tips: m.tips || [], refs: m.refs || [], mem: m.mem || [], err: !!m.err, greet: !!m.greet }));
    sessionStorage.setItem(STORE_KEY, JSON.stringify(keep.slice(-14)));
  } catch (e) {}
}
function loadSaved() {
  try {
    const arr = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
    if (Array.isArray(arr) && arr.length) {
      state.msgs = arr.filter((m) => m && (m.role === 'user' || m.role === 'ai') && typeof m.text === 'string').map((m) => ({
        role: m.role, text: m.text, tips: Array.isArray(m.tips) ? m.tips : [], refs: Array.isArray(m.refs) ? m.refs : [], mem: Array.isArray(m.mem) ? m.mem : [], err: !!m.err, greet: !!m.greet
      }));
    }
  } catch (e) {}
}
function paintSub() {
  if (!els.sub) return;
  const n = (state.memory || []).length;
  els.sub.textContent = n ? `已记住 ${n} 条偏好` : '已读取你的档案与近期记录';
}
function clearChat() {
  try { sessionStorage.removeItem(STORE_KEY); } catch (e) {}
  state.memory = [];
  paintSub();
  /* 同步清除服务端保存的对话记录与长期记忆（失败不影响本地清空） */
  fetch('/api/ai/coach', { method: 'POST', credentials: 'include', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'clear' }) }).catch(() => {});
  welcome();
  try { els.input.focus(); } catch (e) {}
}

function welcome() {
  state.msgs = [{ role: 'ai', text: '我是你的 AI 健身助手，已读取你的档案、本周训练 / 跑步 / 饮食安排与近期记录。可以直接问我训练安排、动作选择、饮食配比、跑步配速或恢复问题。', greet: true }];
  paintMsgs();
}

function openPanel() {
  state.open = true;
  root.panel.classList.add('open');
  root.mask.classList.add('open');
  if (!state.msgs.length) welcome();
  loadQuota();
  paintMsgs();
  setTimeout(() => { try { els.input.focus(); } catch (e) {} }, 60);
}
function closePanel() {
  state.open = false;
  root.panel.classList.remove('open');
  root.mask.classList.remove('open');
}

async function loadQuota() {
  try {
    const r = await fetch('/api/ai/coach', { credentials: 'include', cache: 'no-store' });
    if (!r.ok) { if (r.status === 401) { state.enabled = true; paintQuota(); } return; }
    const j = await r.json();
    if (!j || !j.ok) return;
    state.enabled = !!j.enabled; state.limit = j.limit || state.limit;
    state.unlimited = !!j.unlimited; state.remaining = j.unlimited ? -1 : j.remaining;
    state.quota = true;
    state.memory = Array.isArray(j.memory) ? j.memory : [];
    paintSub();
    /* 账号级记忆：本页还没开始对话时，恢复服务端保存的最近对话（跨设备 / 刷新 / 新标签页） */
    const onlyGreet = !state.msgs.length || (state.msgs.length === 1 && state.msgs[0].greet);
    if (Array.isArray(j.history) && j.history.length && onlyGreet && !state.asking) {
      state.msgs = j.history.filter((m) => m && (m.role === 'user' || m.role === 'ai') && m.text).map((m) => ({
        role: m.role === 'user' ? 'user' : 'ai', text: String(m.text || ''), tips: Array.isArray(m.tips) ? m.tips : []
      }));
      if (state.msgs.length) { paintMsgs(); paintSub(); }
    }
    paintQuota();
    paintChips();
  } catch (e) {}
}

async function submit(raw) {
  const q = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim().slice(0, 200);
  if (!q) { try { els.input.focus(); } catch (e) {} return; }
  if (state.asking) return;
  if (!state.enabled) { state.msgs.push({ role: 'ai', text: 'AI 助手尚未启用，请稍后再试。', err: true }); paintMsgs(); return; }
  if (!state.unlimited && state.remaining !== null && state.remaining <= 0) {
    state.msgs.push({ role: 'ai', text: `今日 AI 助手次数已用完（每天 ${state.limit} 次），明天再来。`, err: true });
    paintMsgs(); return;
  }
  els.input.value = '';
  state.asking = true;
  /* 多轮上下文：把最近 4 条有效对话（不含欢迎语 / 失败消息）一起发给服务端，追问「那这个呢」也能接上 */
  const history = state.msgs
    .filter((m) => !m.loading && !m.err && !m.greet && m.text)
    .slice(-4)
    .map((m) => ({ role: m.role === 'user' ? 'user' : 'ai', text: m.text }));
  state.msgs.push({ role: 'user', text: q });
  const pending = { role: 'ai', loading: true };
  state.msgs.push(pending);
  paintMsgs();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    let facts = null;
    try { facts = await buildFacts(); } catch (e) { facts = null; }
    if (!facts) {
      pending.loading = false; pending.err = true; pending.text = '读取本机档案失败，请刷新页面后重试。'; pending.retry = q;
      paintMsgs(); return;
    }
    const payload = { facts, question: q };
    if (history.length) payload.history = history;
    const r = await fetch('/api/ai/coach', {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload), signal: ctrl.signal
    });
    let j = null;
    try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j || !j.ok) {
      pending.loading = false; pending.err = true;
      pending.text = (j && j.error) || (r.status === 401 ? '请先登录后使用 AI 助手' : 'AI 服务暂时不可用，请稍后重试');
      if (r.status === 401) pending.link = '../account.html?next=' + encodeURIComponent('fitness/' + (location.pathname.split('/').pop() || 'index.html'));
      if (r.status === 429 && !state.unlimited) { state.remaining = 0; paintQuota(); }
      if (r.status === 502 || r.status === 429) pending.retry = q;
    } else {
      pending.loading = false;
      pending.text = j.answer || '';
      pending.tips = Array.isArray(j.tips) ? j.tips : [];
      pending.refs = Array.isArray(j.refs) ? j.refs.slice(0, 4) : [];
      pending.mem = Array.isArray(j.remembered) ? j.remembered : [];
      if (pending.mem.length) {
        state.memory = Array.isArray(state.memory) ? state.memory : [];
        pending.mem.forEach((x) => { if (x && !state.memory.includes(x)) state.memory.push(x); });
        paintSub();
      }
      state.limit = j.limit || state.limit;
      if (j.unlimited) { state.unlimited = true; state.remaining = -1; } else if (typeof j.remaining === 'number') state.remaining = j.remaining;
      paintQuota();
    }
  } catch (e) {
    pending.loading = false; pending.err = true; pending.retry = q;
    pending.text = (e && e.name === 'AbortError') ? 'AI 助手响应超时，请稍后重试' : '网络异常，请检查网络后重试';
  } finally {
    clearTimeout(timer);
    state.asking = false;
    paintMsgs();
  }
}

function bindDelegates() {
  document.addEventListener('click', (e) => {
    const chip = e.target.closest && e.target.closest('[data-aib-chip]');
    if (chip) { e.preventDefault(); if (!chip.disabled) submit(chip.getAttribute('data-aib-chip') || ''); return; }
    const rt = e.target.closest && e.target.closest('[data-aib-retry]');
    if (rt) {
      e.preventDefault();
      const q = rt.getAttribute('data-aib-retry') || '';
      /* 移除失败的问答对后重发 */
      for (let i = state.msgs.length - 1; i >= 0; i--) {
        if (state.msgs[i].role === 'ai' && state.msgs[i].err) { state.msgs.splice(i, 1); break; }
      }
      for (let i = state.msgs.length - 1; i >= 0; i--) {
        if (state.msgs[i].role === 'user' && state.msgs[i].text === q) { state.msgs.splice(i, 1); break; }
      }
      submit(q);
    }
  });
}

loadSaved();
injectUi();
bindDelegates();
