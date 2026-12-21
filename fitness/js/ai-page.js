/* MediFit · AI 智能模块页（ai.html）
   - ① AI 助手对话：由 js/ai-ball.js 以嵌入模式提供（本页有 #aiChatMount 容器，不显示悬浮球）
   - ② AI 教练点评 + 智能调整方案：POST /api/ai/coach（点评 / 追问 / action:'adjust'）
   - ③ AI 识图 / 数据解读：上传图片或粘贴数据 → analyzeRequest → 采纳调整 / 更新配速 / 保存跑步记录 / 更新体重体脂
   - 所有 AI 调用都经 Worker /api/ai/coach 代理，前端不接触密钥；事实数据与悬浮球共用 buildFacts
*/
import { cloudReady } from './cloud.js?v=3';
await cloudReady;
import { getProfile, saveProfile, dbAll, dbPut } from './db.js?v=3';
import { summary } from './calc.js?v=4';
import { fmtTime } from './running.js?v=9';
import { $, toast } from './ui.js';
import { KINDS, ADJ_LABEL, esc, compressImage, analyzeRequest, renderAnalysis, buildChangePatch, adjCurText, adjValText, runFieldsOf } from './ai-analyze.js?v=2';
import { buildFacts } from './ai-ball.js?v=7';

let profile = await getProfile();
const dietLogs = await dbAll('nutritionLogs');

function localDate(d) { const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function mondayStr() { const d = new Date(); const wd = (d.getDay() + 6) % 7; return localDate(new Date(d.getFullYear(), d.getMonth(), d.getDate() - wd)); }
/* 周跑量调整写入档案时的兜底：已有跑步计划才更新 runPlan，同时同步 profile.coach.km（综合计划页预填用） */
function fixRunPatch(patch) {
  if (!patch.runPlan) return patch;
  const base = profile.runPlan || {};
  const c = profile.coach || {};
  const rp = Object.assign({}, base, patch.runPlan);
  if (!rp.goal) rp.goal = c.goal || '5k';
  if (!rp.vdot) { const v = c.vdot || (profile.runCalc && profile.runCalc.vdot); if (v) rp.vdot = Number(v); }
  if (rp.weeklyKm != null) patch.coach = Object.assign({}, c, { km: rp.weeklyKm });
  if (rp.vdot) {
    if (!rp.startMonday) rp.startMonday = mondayStr();
    if (!rp.setAt) rp.setAt = Date.now();
    patch.runPlan = rp;
  } else {
    delete patch.runPlan;
  }
  return patch;
}

/* AI 教练点评状态（外部 API，经 Worker /api/ai/coach 代理） */
const aiState = { status: 'idle', result: null, error: '', limit: 10, remaining: null, unlimited: false, cached: false, enabled: true, quotaLoaded: false, followups: [], asking: false, memory: [], refs: [], adjust: { status: 'idle', result: null, error: '', applied: false } };
/* AI 识图 / 数据分析状态 */
const visionState = { status: 'idle', att: null, kind: 'auto', note: '', text: '', result: null, refs: [], error: '', remembered: [], cached: false, applied: false, savedRun: false, savedBody: false, usedRun: false, cur: null };

/* ---------- 额度 / 记忆（与嵌入的 AI 助手对话同步） ---------- */
function canRunAi() { return aiState.enabled && (aiState.unlimited || aiState.remaining === null || aiState.remaining > 0); }
function broadcastQuota() {
  try {
    window.dispatchEvent(new CustomEvent('mf-ai-quota', { detail: { src: 'page', enabled: aiState.enabled, limit: aiState.limit, unlimited: aiState.unlimited, remaining: aiState.remaining, memory: aiState.memory } }));
  } catch (e) {}
}
function applyQuota(j) {
  if (!j) return;
  if (j.enabled != null) aiState.enabled = !!j.enabled;
  if (j.limit) aiState.limit = j.limit;
  if (j.unlimited != null) aiState.unlimited = !!j.unlimited;
  if (typeof j.remaining === 'number') aiState.remaining = j.unlimited ? -1 : j.remaining;
  if (Array.isArray(j.memory)) aiState.memory = j.memory;
  paintAi(); paintVision();
}
window.addEventListener('mf-ai-quota', (e) => {
  const d = (e && e.detail) || {};
  if (d.src === 'page') return;
  applyQuota(d);
});
window.addEventListener('mf-ai-cleared', (e) => {
  const d = (e && e.detail) || {};
  if (d.src === 'page') return;
  aiState.memory = [];
  paintAi();
});
function quotaBadge(badge) {
  if (!badge) return;
  if (!aiState.enabled) { badge.textContent = '未启用'; badge.className = 'badge'; }
  else if (aiState.unlimited) { badge.textContent = '不限次数'; badge.className = 'badge green'; }
  else if (aiState.remaining === null) { badge.textContent = `每日 ${aiState.limit} 次`; badge.className = 'badge blue'; }
  else { badge.textContent = `今日剩余 ${aiState.remaining} / ${aiState.limit} 次`; badge.className = 'badge ' + (aiState.remaining > 0 ? 'blue' : 'yellow'); }
  badge.hidden = false;
}

/* 当前档案参数（用于展示 AI 调整建议的「原值 → 新值」） */
function curVals() {
  const s = summary(profile);
  return {
    goal: profile.goal,
    daysPerWeek: Number(profile.daysPerWeek) || 3,
    sessionMinutes: Number(profile.sessionMinutes) || 60,
    weeklyKm: (profile.runPlan && Number(profile.runPlan.weeklyKm)) || (profile.coach && Number(profile.coach.km)) || null,
    targetKcal: s.target,
    proteinG: s.macros.protein
  };
}

/* ============================================================
   ② AI 教练点评 + 智能调整方案
   ============================================================ */
function paintAi() {
  const el = $('#aiCoachBody');
  if (!el) return;
  quotaBadge($('#aiQuotaBadge'));
  const disclaimer = '<p style="font-size:11.5px;color:var(--muted);font-weight:600;margin-top:10px;line-height:1.65">🤖 以上内容由外部大模型结合你的身体与训练数据、站内知识库（蒸馏自教材与文献的健身原理）生成，仅供参考，不构成医疗建议；如有伤病或不适请咨询医生。</p>';
  const btn = (label) => `<button class="btn sm primary" type="button" data-ai-run ${aiState.status === 'loading' ? 'disabled' : ''}>${label}</button>`;
  const canRun = canRunAi();

  if (aiState.status === 'loading') {
    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="badge blue">AI 思考中</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--text-2)">正在阅读你的档案、本周安排与近期记录，约需 10–25 秒…</span>
      </div>
      <div class="bar" style="margin-top:10px"><i style="width:60%;animation:aiPulse 1.2s ease-in-out infinite alternate"></i></div>
      <style>@keyframes aiPulse{from{opacity:.35}to{opacity:1}}</style>`;
    return;
  }
  if (aiState.status === 'done' && aiState.result) {
    const r = aiState.result;
    const list = (arr, ordered) => arr && arr.length
      ? `<${ordered ? 'ol' : 'ul'} style="margin:0;padding-left:18px;font-size:12.5px;font-weight:600;color:var(--text-2);line-height:1.85">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`
      : '';
    const block = (title, arr, ordered, color) => arr && arr.length
      ? `<div style="margin-top:10px"><b style="font-size:12.5px;color:${color}">${title}</b>${list(arr, ordered)}</div>` : '';
    /* 继续追问：围绕本次点评再问，回答同样只基于事实数据；每次追问计 1 次额度 */
    const askOff = !canRun || aiState.asking;
    const chips = ['下周跑量要加吗？', '哪天适合安排长距离？', '蛋白吃不够怎么补？', '出差 3 天怎么练？'];
    const fups = aiState.followups || [];
    const mem = aiState.memory || [];
    const followHtml = `
      <div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <b style="font-size:12.5px">💬 继续追问</b>
          <span style="font-size:11.5px;color:var(--muted);font-weight:600">AI 会结合点评、站内知识库与你的数据回答 · 每次追问计 1 次额度</span>
          ${mem.length ? `<span class="no-print" style="font-size:11px;color:var(--muted);font-weight:600" title="${esc(mem.join('；'))}">🧠 已记住 ${mem.length} 条偏好 <button class="btn sm no-print" type="button" data-ai-forget style="padding:1px 8px;font-size:11px;margin-left:2px">忘记</button></span>` : ''}
        </div>
        <div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px">
          ${chips.map((c) => `<button class="btn sm" type="button" data-ai-ask="${esc(c)}" ${askOff ? 'disabled style="opacity:.5"' : ''}>${esc(c)}</button>`).join('')}
        </div>
        ${fups.map((f, i) => `
          <div style="margin-top:10px">
            <div style="font-size:12.5px;font-weight:700;color:var(--text)">问：${esc(f.q)}</div>
            ${f.status === 'loading'
              ? '<div style="font-size:12px;color:var(--muted);font-weight:600;margin-top:4px">AI 正在思考…</div>'
              : f.status === 'error'
                ? `<div class="note" style="border-color:rgba(229,50,45,.45);margin-top:4px"><span>⚠️</span><span>${esc(f.error || '回答失败')}</span><button class="btn sm no-print" type="button" data-ai-retry="${i}" ${askOff ? 'disabled style="opacity:.5"' : ''}>重试</button></div>`
                : `<div style="font-size:12.5px;font-weight:600;color:var(--text-2);line-height:1.8;margin-top:4px">${esc(f.a)}</div>
                   ${f.tips && f.tips.length ? `<ul style="margin:4px 0 0;padding-left:18px;font-size:12px;font-weight:600;color:var(--text-2);line-height:1.8">${f.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
                   ${f.refs && f.refs.length ? `<div style="font-size:11px;color:var(--muted);font-weight:600;margin-top:4px;line-height:1.6">📚 参考：${f.refs.map((r) => esc(r.t || '')).filter(Boolean).join('、')}</div>` : ''}
                   ${f.mem && f.mem.length ? `<div style="font-size:11px;color:#8FD16A;font-weight:600;margin-top:2px;line-height:1.6">📝 已记住：${f.mem.map((x) => esc(x)).join('；')}</div>` : ''}`}
          </div>`).join('')}
        <div class="no-print" style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;align-items:center">
          <input id="aiAskInput" class="input" type="text" maxlength="200" placeholder="输入你的问题，例如：下周膝盖有点不舒服怎么调？" style="flex:1;min-width:180px${askOff ? ';opacity:.55' : ''}" ${askOff ? 'disabled' : ''}>
          <button class="btn sm primary" type="button" data-ai-send ${askOff ? 'disabled style="opacity:.55"' : ''}>${aiState.asking ? '思考中…' : '发送'}</button>
        </div>
        ${!canRun ? '<div style="font-size:11.5px;color:var(--muted);font-weight:600;margin-top:6px">今日次数已用完，明天再来；追问与点评共用每日额度。</div>' : ''}
      </div>`;
    el.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
        <span class="badge green">AI 教练点评</span>
        <span class="badge">基于 ${localDate(new Date())} 的计划数据</span>
        ${aiState.cached ? '<span class="badge">数据未变 · 复用上次点评</span>' : ''}
        <span style="flex:1"></span>
        <span class="no-print">${canRun ? btn('重新生成') : ''}</span>
      </div>
      <div class="note" style="margin-bottom:4px"><span>🧠</span><span style="font-weight:700;color:var(--text)">${esc(r.summary || '')}</span></div>
      ${block('做得不错', r.highlights, false, '#8FD16A')}
      ${block('下周建议', r.nextWeek, true, 'var(--ice)')}
      ${block('需要留意', r.watchouts, false, '#FFC53D')}
      ${aiState.refs && aiState.refs.length ? `<div style="font-size:11px;color:var(--muted);font-weight:600;margin-top:8px;line-height:1.6">📚 参考知识库：${aiState.refs.map((x) => esc(x.t || '')).filter(Boolean).join('、')}</div>` : ''}
      ${adjustHtml(canRun)}
      ${followHtml}
      ${disclaimer}`;
    return;
  }
  if (aiState.status === 'error') {
    el.innerHTML = `
      <div class="note" style="border-color:rgba(229,50,45,.45)"><span>⚠️</span><span>${esc(aiState.error || '生成失败')}</span></div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
        ${canRun ? btn('重试') : '<span class="badge yellow">今日次数已用完</span>'}
        <span style="font-size:11.5px;color:var(--muted);font-weight:600">${!aiState.enabled ? '管理员配置 AI_API_KEY 后即可使用。' : (canRun ? '如果反复失败，可能是模型服务繁忙，稍后再试。' : '今天的次数用完了，明天再来；已有的训练计划不受影响。')}</span>
      </div>`;
    return;
  }
  /* idle */
  el.innerHTML = `
    <p style="font-size:12.5px;font-weight:600;color:var(--text-2);line-height:1.75">
      让 AI 教练读一遍你的档案、本周安排与近期训练 / 跑步 / 饮食记录，给出<b>本周亮点、下周可执行建议和风险提醒</b>，还能根据执行数据<b>智能调整方案</b>。
      只发送身体与训练数据（年龄、身高体重、目标、周安排、近 14 天力量 / 近 8 周跑步 / 近 7 天饮食汇总），<b>不发送邮箱与昵称</b>。
    </p>
    <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
      ${canRun ? btn('✨ 生成 AI 教练点评') : (aiState.enabled ? '<span class="badge yellow">今日次数已用完，明天再来</span>' : '<span class="badge">AI 教练尚未启用</span>')}
      ${aiState.enabled && !aiState.unlimited && aiState.remaining !== null ? `<span style="font-size:11.5px;color:var(--muted);font-weight:600">每天 ${aiState.limit} 次 · 相同数据 12 小时内重复查看不扣次数</span>` : ''}
      <a class="btn sm" href="coach.html">🧭 去综合提升计划页填写 / 更新数据 →</a>
    </div>
    ${adjustHtml(canRun)}`;
}

function adjVal(key, v) { return adjValText(key, v); }

/* 智能调整方案：AI 只提出白名单参数（目标 / 每周天数 / 单次时长 / 周跑量 / 热量 / 蛋白），采纳后写回档案 */
function adjustHtml(canRun) {
  const st = aiState.adjust || { status: 'idle', result: null, error: '', applied: false };
  const off = !canRun || st.status === 'loading' || aiState.asking;
  const dis = off ? 'disabled style="opacity:.55"' : '';
  if (st.status === 'loading') {
    return `<div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="badge blue">AI 评估中</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--text-2)">正在根据你的执行数据评估是否需要调整方案，约需 10–25 秒…</span>
      </div>
    </div>`;
  }
  if (st.status === 'error') {
    return `<div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
      <div class="note" style="border-color:rgba(229,50,45,.45)"><span>⚠️</span><span>${esc(st.error || '评估失败')}</span><button class="btn sm no-print" type="button" data-ai-adjust ${dis}>重试</button></div>
    </div>`;
  }
  if (st.status === 'done' && st.result) {
    const r = st.result;
    const chs = r.changes || [];
    const cur0 = st.cur || curVals();
    const rows = chs.map((c) => `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:baseline;margin-top:8px">
        <span class="badge blue">${esc(ADJ_LABEL[c.key] || c.key)}</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--muted);text-decoration:line-through">${esc(adjCurText(c.key, cur0))}</span>
        <span style="font-size:12px;color:var(--muted);font-weight:700">→</span>
        <span style="font-size:12.5px;font-weight:800;color:var(--fire-2)">${esc(adjVal(c.key, c.value))}</span>
        <span style="font-size:11.5px;font-weight:600;color:var(--text-2);flex-basis:100%;line-height:1.65">${esc(c.why || '')}</span>
      </div>`).join('');
    const list = (arr, ordered) => arr && arr.length
      ? `<${ordered ? 'ol' : 'ul'} style="margin:4px 0 0;padding-left:18px;font-size:12.5px;font-weight:600;color:var(--text-2);line-height:1.85">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`
      : '';
    return `<div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <b style="font-size:12.5px">🤖 AI 方案调整建议</b>
        ${chs.length ? `<span class="badge yellow">建议调整 ${chs.length} 项</span>` : '<span class="badge green">当前方案无需调整</span>'}
        <span style="flex:1"></span>
        <span class="no-print">${chs.length ? (st.applied
          ? '<span class="badge green">已采纳 · 档案已更新</span> <a class="btn sm" href="coach.html">🧭 去综合提升计划页重新生成 →</a>'
          : `<button class="btn sm primary" type="button" data-ai-apply ${aiState.asking ? 'disabled style="opacity:.55"' : ''}>✅ 采纳并更新档案</button>`) : ''}</span>
      </div>
      <div class="note" style="margin-bottom:2px"><span>🧠</span><span style="font-weight:700;color:var(--text)">${esc(r.summary || '')}</span></div>
      ${chs.length ? `<div style="margin-top:6px"><b style="font-size:12.5px;color:var(--ice)">调整项（采纳后会写入档案，综合计划页按新参数重新生成整套力量 / 跑步 / 饮食方案）</b>${rows}</div>` : ''}
      ${r.method && r.method.length ? `<div style="margin-top:10px"><b style="font-size:12.5px;color:#8FD16A">科学训练方法</b>${list(r.method, true)}</div>` : ''}
      ${r.keep && r.keep.length ? `<div style="margin-top:10px"><b style="font-size:12.5px;color:var(--muted)">保持不变</b>${list(r.keep, false)}</div>` : ''}
      <div class="no-print" style="margin-top:8px"><button class="btn sm" type="button" data-ai-adjust ${dis}>重新评估</button></div>
    </div>`;
  }
  return `<div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)">
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <b style="font-size:12.5px">🤖 智能调整方案</b>
      <span style="font-size:11.5px;color:var(--muted);font-weight:600;flex:1;min-width:180px">AI 根据你的执行数据判断是否调整 训练目标 / 每周天数 / 单次时长 / 周跑量 / 热量 / 蛋白，并给出科学训练方法；采纳后写入档案 · 计 1 次额度</span>
      <span class="no-print"><button class="btn sm" type="button" data-ai-adjust ${dis}>🤖 让 AI 评估并调整方案</button></span>
    </div>
  </div>`;
}

async function runAiCoach() {
  if (aiState.status === 'loading') return;
  let facts = null;
  try { facts = await buildFacts(); } catch (e) { facts = null; }
  if (!facts) return toast('读取档案失败，请刷新页面后重试');
  aiState.status = 'loading'; aiState.error = ''; aiState.followups = []; aiState.asking = false;
  paintAi();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const r = await fetch('/api/ai/coach', {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ facts }), signal: ctrl.signal
    });
    let j = null;
    try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j || !j.ok) {
      aiState.status = 'error';
      aiState.error = (j && j.error) || (r.status === 401 ? '请先登录后使用 AI 教练' : 'AI 服务暂时不可用，请稍后重试');
      if (r.status === 429 && !aiState.unlimited) aiState.remaining = 0;
      paintAi();
      return;
    }
    aiState.result = j.result; aiState.cached = !!j.cached; aiState.status = 'done';
    aiState.refs = Array.isArray(j.refs) ? j.refs.slice(0, 4) : [];
    aiState.limit = j.limit || aiState.limit;
    if (j.unlimited) { aiState.unlimited = true; aiState.remaining = -1; } else if (typeof j.remaining === 'number') aiState.remaining = j.remaining;
    paintAi();
  } catch (e) {
    aiState.status = 'error';
    aiState.error = (e && e.name === 'AbortError') ? 'AI 教练响应超时，请稍后重试' : '网络异常，请检查网络后重试';
    paintAi();
  } finally {
    clearTimeout(timer);
    broadcastQuota();
  }
}

async function runAiAdjust() {
  const st = aiState.adjust || (aiState.adjust = { status: 'idle', result: null, error: '', applied: false });
  if (st.status === 'loading' || aiState.asking) return;
  if (!aiState.enabled) return toast('AI 教练尚未启用');
  if (!aiState.unlimited && aiState.remaining !== null && aiState.remaining <= 0) return toast('今日 AI 教练次数已用完，明天再来');
  let facts = null;
  try { facts = await buildFacts(); } catch (e) { facts = null; }
  if (!facts) return toast('读取档案失败，请刷新页面后重试');
  st.status = 'loading'; st.error = ''; st.applied = false; st.cur = curVals();
  paintAi();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const payload = { facts, action: 'adjust' };
    if (aiState.result) payload.result = aiState.result;
    const r = await fetch('/api/ai/coach', {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload), signal: ctrl.signal
    });
    let j = null;
    try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j || !j.ok) {
      st.status = 'error';
      st.error = (j && j.error) || (r.status === 401 ? '请先登录后使用 AI 教练' : 'AI 服务暂时不可用，请稍后重试');
      if (r.status === 429 && !aiState.unlimited) aiState.remaining = 0;
    } else {
      st.result = j.result; st.status = 'done';
      aiState.limit = j.limit || aiState.limit;
      if (j.unlimited) { aiState.unlimited = true; aiState.remaining = -1; } else if (typeof j.remaining === 'number') aiState.remaining = j.remaining;
    }
  } catch (e) {
    st.status = 'error';
    st.error = (e && e.name === 'AbortError') ? 'AI 教练响应超时，请稍后重试' : '网络异常，请检查网络后重试';
  } finally {
    clearTimeout(timer);
    paintAi();
    broadcastQuota();
  }
}

/* 采纳 AI 调整：把白名单参数写回档案（周跑量同步写入 profile.coach.km，综合计划页重新生成时自动带入） */
async function applyAiAdjust() {
  const st = aiState.adjust;
  const adj = st && st.status === 'done' ? st.result : null;
  const chs = (adj && adj.changes) || [];
  if (!chs.length || st.applied) return;
  const patch = fixRunPatch(buildChangePatch(chs, profile));
  if (!Object.keys(patch).length) return;
  try { profile = await saveProfile(patch); } catch (e) { return toast('保存失败，请稍后重试'); }
  st.applied = true;
  const names = chs.map((c) => `${ADJ_LABEL[c.key] || c.key} → ${adjVal(c.key, c.value)}`).join('，');
  toast(`已采纳 ${chs.length} 项调整（${names}），档案已更新`);
  paintAi();
}

/* 围绕本次点评继续追问：POST /api/ai/coach { facts, result, question }，每次计 1 次额度（命中缓存不扣） */
async function askAi(question) {
  const q = String(question == null ? '' : question).replace(/\s+/g, ' ').trim().slice(0, 200);
  if (!q) return toast('请输入问题');
  if (aiState.asking) return toast('AI 正在思考，请稍候');
  if (!aiState.enabled) return toast('AI 教练尚未启用');
  if (!aiState.unlimited && aiState.remaining !== null && aiState.remaining <= 0) return toast('今日 AI 教练次数已用完，明天再来');
  if (!aiState.result) return toast('请先生成 AI 教练点评');
  let facts = null;
  try { facts = await buildFacts(); } catch (e) { facts = null; }
  if (!facts) return toast('读取档案失败，请刷新页面后重试');
  /* 多轮上下文：带上最近几轮已完成的追问，AI 能接住「那这个呢」这类指代 */
  const hist = [];
  (aiState.followups || []).slice(-4).forEach((f) => {
    if (f && f.status === 'done' && f.a) { hist.push({ role: 'user', text: f.q }); hist.push({ role: 'ai', text: f.a }); }
  });
  const item = { q, a: '', tips: [], refs: [], mem: [], status: 'loading', error: '' };
  aiState.followups.push(item);
  aiState.asking = true;
  paintAi();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  try {
    const r = await fetch('/api/ai/coach', {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(hist.length ? { facts, result: aiState.result, question: q, history: hist.slice(-4) } : { facts, result: aiState.result, question: q }), signal: ctrl.signal
    });
    let j = null;
    try { j = await r.json(); } catch (e) {}
    if (!r.ok || !j || !j.ok) {
      item.status = 'error';
      item.error = (j && j.error) || (r.status === 401 ? '请先登录后使用 AI 教练' : 'AI 服务暂时不可用，请稍后重试');
      if (r.status === 429 && !aiState.unlimited) aiState.remaining = 0;
    } else {
      item.a = j.answer || ''; item.tips = Array.isArray(j.tips) ? j.tips : []; item.status = 'done';
      item.refs = Array.isArray(j.refs) ? j.refs.slice(0, 4) : [];
      item.mem = Array.isArray(j.remembered) ? j.remembered : [];
      if (item.mem.length) {
        aiState.memory = Array.isArray(aiState.memory) ? aiState.memory : [];
        item.mem.forEach((x) => { if (x && !aiState.memory.includes(x)) aiState.memory.push(x); });
      }
      aiState.limit = j.limit || aiState.limit;
      if (j.unlimited) { aiState.unlimited = true; aiState.remaining = -1; } else if (typeof j.remaining === 'number') aiState.remaining = j.remaining;
    }
  } catch (e) {
    item.status = 'error';
    item.error = (e && e.name === 'AbortError') ? 'AI 教练响应超时，请稍后重试' : '网络异常，请检查网络后重试';
  } finally {
    clearTimeout(timer);
    aiState.asking = false;
    paintAi();
    broadcastQuota();
  }
}

/* ============================================================
   ③ AI 识图 / 数据解读
   ============================================================ */
function visionToday() {
  const today = localDate(new Date());
  const l = (dietLogs || []).find((x) => x && x.date === today);
  const t = l && l.totals ? l.totals : {};
  return { kcal: Math.round(Number(t.kcal) || 0), protein: Math.round(Number(t.p) || 0) };
}
function visionResultHtml() {
  const r = visionState.result;
  if (!r) return '';
  const st = visionState;
  const rf = runFieldsOf(r.extracted);
  const ex = r.extracted || {};
  const acts = [];
  if (r.changes && r.changes.length && !st.applied) acts.push('<button class="btn sm primary" type="button" data-vi-act="apply">✅ 采纳调整并更新档案</button>');
  if (st.applied) acts.push('<span class="badge green">已采纳调整</span><a class="btn sm" href="coach.html">🧭 去综合提升计划页重新生成 →</a>');
  if (rf) {
    acts.push(st.usedRun ? '<span class="badge green">已按成绩更新配速与计划</span>' : '<button class="btn sm" type="button" data-vi-act="runuse">📈 按这次成绩更新配速与计划</button>');
    acts.push(st.savedRun ? '<span class="badge green">已保存为跑步记录</span>' : '<button class="btn sm" type="button" data-vi-act="runlog">💾 保存为跑步记录</button>');
  }
  if (ex.weightKg || ex.bodyFatPct) {
    acts.push(st.savedBody ? '<span class="badge green">已更新体重 / 体脂</span>' : '<button class="btn sm" type="button" data-vi-act="body">⚖️ 更新体重 / 体脂到档案</button>');
  }
  if (r.kind === 'run' && !rf) acts.push('<a class="btn sm" href="run.html">去跑步页手动记录 →</a>');
  return renderAnalysis(r, {
    cur: st.cur || curVals(), today: visionToday(), refs: st.refs, cached: st.cached, applied: st.applied,
    actionsHtml: acts.join('')
  });
}
function paintVision() {
  const el = $('#aiVisionBody');
  if (!el) return;
  quotaBadge($('#aiVisionBadge'));
  const st = visionState;
  const canRun = canRunAi();
  const busy = st.status === 'loading';
  const dis = (!canRun || busy) ? 'disabled style="opacity:.55"' : '';
  const kinds = KINDS.map((x) => `<button class="btn sm ${st.kind === x.k ? 'primary' : ''}" type="button" data-vi-kind="${x.k}" ${busy ? 'disabled' : ''}>${x.ico} ${x.label}</button>`).join('');
  const attHtml = st.att
    ? `<div style="display:flex;gap:8px;align-items:center;margin-top:8px;padding:6px;border:1px solid var(--line);border-radius:10px;background:var(--bg-2,rgba(255,255,255,.03))">
        <img src="${st.att.thumb}" alt="预览" style="width:52px;height:52px;object-fit:cover;border-radius:8px;flex:none">
        <div style="min-width:0;flex:1;font-size:12px;font-weight:700;color:var(--text-2)">已选择图片<span style="display:block;font-size:11px;color:var(--muted);font-weight:600">${esc(st.att.name || '')} · ${st.att.w}×${st.att.h}</span></div>
        <button class="btn sm" type="button" data-vi-act="rmimg" ${busy ? 'disabled' : ''}>移除</button>
      </div>`
    : '';
  let resultHtml = '';
  if (busy) {
    resultHtml = `<div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="badge blue">AI 分析中</span>
      <span style="font-size:12.5px;font-weight:700;color:var(--text-2)">正在识别图片 / 数据并生成训练与饮食建议，约需 10–30 秒…</span></div></div>`;
  } else if (st.status === 'error') {
    resultHtml = `<div class="note" style="border-color:rgba(229,50,45,.45);margin-top:12px;align-items:flex-start"><span>⚠️</span><span style="flex:1;min-width:0">${esc(st.error || '分析失败')}<span style="display:block;font-size:11.5px;color:var(--muted);margin-top:3px;line-height:1.6">可以点「重试」；若仍失败，请换一张更清晰的图片，或在下方补充文字说明（例如「今天午餐」「8 公里节奏跑」）再分析。</span></span><button class="btn sm no-print" type="button" data-vi-act="go" ${canRun && !busy ? '' : 'disabled'} style="flex:none">重试</button></div>`;
  } else if (st.status === 'done' && st.result) {
    resultHtml = `<div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--line)">${visionResultHtml()}
      ${st.remembered && st.remembered.length ? `<div style="font-size:11px;color:#8FD16A;font-weight:600;margin-top:6px;line-height:1.6">📝 已记住：${st.remembered.map((x) => esc(x)).join('；')}</div>` : ''}
      <div class="no-print" style="margin-top:8px"><button class="btn sm" type="button" data-vi-act="clear" ${busy ? 'disabled' : ''}>清空这次分析</button></div></div>`;
  }
  el.innerHTML = `
    <p style="font-size:12.5px;font-weight:600;color:var(--text-2);line-height:1.75;margin-bottom:10px">
      上传一张<b>饮食照片 / 体脂秤或体重截图 / 跑步 App 截图 / 训练记录截图</b>，或者直接粘贴跑步数据文字，
      AI 会读取其中的数据、结合你的档案与本周安排给出<b>训练与饮食调整建议</b>，还能为跑步数据排出<b>未来 7 天安排</b>。
      图片只发送压缩后的画面与身体 / 训练数据，<b>不发送邮箱与昵称</b>；每次分析计 1 次额度，相同内容 12 小时内复用不扣次数。
    </p>
    <div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px">${kinds}</div>
    <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
      <label class="btn sm primary" style="cursor:pointer;margin:0">📷 选择图片<input id="aiVisionFile" type="file" accept="image/*" style="display:none" ${busy ? 'disabled' : ''}></label>
      <span style="font-size:11.5px;color:var(--muted);font-weight:600">支持 JPG / PNG / WebP，自动压缩到最长边 1100px；也可以直接 Ctrl+V 粘贴截图</span>
    </div>
    ${attHtml}
    <textarea id="aiVisionText" class="input" rows="2" maxlength="800" placeholder="也可以直接粘贴/输入数据，例如：今天跑了 8 公里 45 分 20 秒，平均心率 152，步频 176，爬升 32 米；或：午餐两碗米饭一份鸡胸肉" style="width:100%;margin-top:8px;font-weight:600;resize:vertical${busy ? ';opacity:.55' : ''}" ${busy ? 'disabled' : ''}>${esc(st.text || '')}</textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px">
      <input id="aiVisionNote" class="input" type="text" maxlength="160" placeholder="补充说明（选填），例如：按 10 公里目标安排 / 这是我今天的午餐" style="flex:1;min-width:200px" value="${esc(st.note || '')}" ${busy ? 'disabled' : ''}>
      <button class="btn primary" type="button" data-vi-act="go" ${dis}>${busy ? '分析中…' : '✨ 开始分析'}</button>
    </div>
    ${!canRun ? '<div style="font-size:11.5px;color:var(--muted);font-weight:600;margin-top:6px">今日 AI 次数已用完，明天再来；识图分析、点评与追问共用每日额度。</div>' : ''}
    ${resultHtml}`;
  /* 文本框内容不触发重绘，避免输入时丢焦点 */
  const ta = $('#aiVisionText');
  if (ta) ta.addEventListener('input', () => { visionState.text = ta.value; });
  const nt = $('#aiVisionNote');
  if (nt) nt.addEventListener('input', () => { visionState.note = nt.value; });
}
async function visionSetFile(file) {
  if (!file) return;
  if (visionState.status === 'loading') return;
  try {
    const att = await compressImage(file);
    visionState.att = att;
    paintVision();
  } catch (e) {
    toast((e && e.message) || '图片处理失败');
  }
}
async function runVisionAnalyze() {
  if (visionState.status === 'loading') return;
  const text = String(visionState.text || '').trim();
  const note = String(visionState.note || '').trim();
  if (!visionState.att && text.length < 2) return toast('请先选择图片或粘贴数据文字');
  if (!aiState.enabled) return toast('AI 助手尚未启用');
  if (!aiState.unlimited && aiState.remaining !== null && aiState.remaining <= 0) return toast('今日 AI 次数已用完，明天再来');
  let facts = null;
  try { facts = await buildFacts(); } catch (e) { facts = null; }
  if (!facts) return toast('读取档案失败，请刷新页面后重试');
  visionState.status = 'loading'; visionState.error = ''; visionState.applied = false; visionState.savedRun = false; visionState.savedBody = false; visionState.usedRun = false; visionState.cur = curVals();
  paintVision();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 90000);
  try {
    const payload = { facts, kind: visionState.kind, note, text };
    if (visionState.att) payload.image = visionState.att.dataUrl;
    const j = await analyzeRequest(payload, ctrl.signal);
    visionState.result = j.result; visionState.status = 'done';
    visionState.refs = Array.isArray(j.refs) ? j.refs.slice(0, 4) : [];
    visionState.cached = !!j.cached;
    visionState.remembered = Array.isArray(j.remembered) ? j.remembered : [];
    if (visionState.remembered.length) {
      visionState.remembered.forEach((x) => { if (x && !(aiState.memory || []).includes(x)) (aiState.memory = aiState.memory || []).push(x); });
    }
    aiState.limit = j.limit || aiState.limit;
    if (j.unlimited) { aiState.unlimited = true; aiState.remaining = -1; } else if (typeof j.remaining === 'number') aiState.remaining = j.remaining;
  } catch (e) {
    visionState.status = 'error';
    visionState.error = (e && e.message) || '分析失败，请稍后重试';
    if (e && e.status === 429 && !aiState.unlimited) aiState.remaining = 0;
  } finally {
    clearTimeout(timer);
    paintVision(); paintAi();
    broadcastQuota();
  }
}
async function visionApply() {
  const r = visionState.result;
  if (!r || !r.changes || !r.changes.length || visionState.applied) return;
  const chs = r.changes;
  const patch = fixRunPatch(buildChangePatch(chs, profile));
  if (!Object.keys(patch).length) return;
  try { profile = await saveProfile(patch); } catch (e) { return toast('保存失败，请稍后重试'); }
  visionState.applied = true;
  const names = chs.map((c) => `${ADJ_LABEL[c.key] || c.key} → ${adjValText(c.key, c.value)}`).join('，');
  toast(`已采纳 ${chs.length} 项调整（${names}），档案已更新`);
  paintVision(); paintAi();
}
async function visionRunUse() {
  const r = visionState.result;
  const ex = (r && r.extracted) || {};
  const f = runFieldsOf(ex);
  if (!f) return toast('没有识别到完整的距离与用时');
  const rp0 = profile.runPlan;
  const c = Object.assign({}, profile.coach || {}, { dist: f.distKm, time: fmtTime(f.timeSec), vdot: f.vdot, updatedAt: Date.now() });
  if (ex.avgHr) c.avgHr = ex.avgHr;
  if (ex.maxHr) c.runMaxHr = ex.maxHr;
  if (ex.cadence) c.cad = ex.cadence;
  if (ex.strideM) c.stride = ex.strideM;
  if (ex.climbM != null) c.climb = ex.climbM;
  if (ex.load) c.load = ex.load;
  const patch = { runCalc: { vdot: f.vdot, dist: String(f.distKm), time: fmtTime(f.timeSec), updatedAt: Date.now() }, coach: c };
  if (rp0 && rp0.goal && rp0.weeklyKm && rp0.startMonday) patch.runPlan = Object.assign({}, rp0, { vdot: f.vdot });
  try { profile = await saveProfile(patch); } catch (e) { return toast('保存失败，请稍后重试'); }
  try { localStorage.setItem('medifit.runCalc.v1', JSON.stringify({ vdot: f.vdot, dist: String(f.distKm), time: fmtTime(f.timeSec) })); } catch (e) {}
  visionState.usedRun = true;
  toast(`已按 ${f.distKm} km · VDOT ${f.vdot} 更新跑步能力与配速`);
  paintVision(); paintAi();
}
async function visionRunLog() {
  const r = visionState.result;
  const ex = (r && r.extracted) || {};
  const f = runFieldsOf(ex);
  if (!f) return toast('没有识别到完整的距离与用时，无法保存');
  const date = (ex.date && /^\d{4}-\d{2}-\d{2}$/.test(ex.date)) ? ex.date : localDate(new Date());
  try {
    await dbPut('runLogs', { date, distKey: 'custom', distKm: f.distKm, timeSec: f.timeSec, paceSec: f.paceSec, vdot: f.vdot, feel: '', note: 'AI 识图导入', updatedAt: Date.now() });
    visionState.savedRun = true;
    toast(`已保存到跑步记录（${date} · ${f.distKm} km · VDOT ${f.vdot}）`);
  } catch (e) { toast('保存失败，请稍后重试'); }
  paintVision();
}
async function visionSaveBody() {
  const r = visionState.result;
  const ex = (r && r.extracted) || {};
  const patch = {};
  if (ex.weightKg) patch.weight = ex.weightKg;
  if (ex.bodyFatPct) patch.bodyFat = ex.bodyFatPct;
  if (!Object.keys(patch).length) return toast('没有识别到体重或体脂数据');
  try {
    const old = (await dbAll('bodyMetrics')).find((x) => x && x.date === localDate(new Date())) || {};
    const row = Object.assign({}, old, { date: localDate(new Date()), updatedAt: Date.now() });
    if (ex.weightKg) row.weight = ex.weightKg;
    if (ex.bodyFatPct) row.bodyFat = ex.bodyFatPct;
    if (ex.muscleKg) row.muscle = ex.muscleKg;
    await dbPut('bodyMetrics', row);
  } catch (e) {}
  try { profile = await saveProfile(patch); } catch (e) {}
  visionState.savedBody = true;
  toast('已更新体重 / 体脂到档案与身体指标，热量与营养目标已按新体重重新计算');
  paintVision(); paintAi();
}
async function visionAct(act) {
  if (act === 'go') return runVisionAnalyze();
  if (act === 'apply') return visionApply();
  if (act === 'runuse') return visionRunUse();
  if (act === 'runlog') return visionRunLog();
  if (act === 'body') return visionSaveBody();
  if (act === 'rmimg') { visionState.att = null; paintVision(); return; }
  if (act === 'clear') { Object.assign(visionState, { status: 'idle', att: null, kind: 'auto', note: '', text: '', result: null, refs: [], error: '', remembered: [], cached: false, applied: false, savedRun: false, savedBody: false, usedRun: false, cur: null }); paintVision(); }
}

/* ---------- 事件委托 ---------- */
$('#aiCoachCard').addEventListener('click', (e) => {
  const b = e.target.closest('[data-ai-run]');
  if (b) { e.preventDefault(); runAiCoach(); return; }
  const chip = e.target.closest('[data-ai-ask]');
  if (chip) { e.preventDefault(); if (!chip.disabled) askAi(chip.getAttribute('data-ai-ask') || ''); return; }
  const send = e.target.closest('[data-ai-send]');
  if (send) {
    e.preventDefault();
    const inp = $('#aiAskInput');
    if (inp) askAi(inp.value);
    return;
  }
  const adj = e.target.closest('[data-ai-adjust]');
  if (adj) { e.preventDefault(); if (!adj.disabled) runAiAdjust(); return; }
  const ap = e.target.closest('[data-ai-apply]');
  if (ap) { e.preventDefault(); if (!ap.disabled) applyAiAdjust(); return; }
  const forget = e.target.closest('[data-ai-forget]');
  if (forget) {
    e.preventDefault();
    fetch('/api/ai/coach', { method: 'POST', credentials: 'include', cache: 'no-store', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'clear' }) })
      .then((r) => r.json()).then((j) => {
        if (j && j.ok) {
          aiState.memory = [];
          try { window.dispatchEvent(new CustomEvent('mf-ai-cleared', { detail: { src: 'page' } })); } catch (err) {}
          paintAi(); toast('已清除 AI 记忆与历史对话');
        } else toast('清除失败，请稍后重试');
      }).catch(() => toast('网络异常，请稍后重试'));
    return;
  }
  const retry = e.target.closest('[data-ai-retry]');
  if (retry) {
    e.preventDefault();
    const i = Number(retry.getAttribute('data-ai-retry'));
    const f = aiState.followups[i];
    if (f) { aiState.followups.splice(i, 1); askAi(f.q); }
  }
});
$('#aiCoachCard').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || !e.target || e.target.id !== 'aiAskInput') return;
  e.preventDefault();
  askAi(e.target.value);
});
$('#aiVisionCard').addEventListener('click', (e) => {
  const vk = e.target.closest('[data-vi-kind]');
  if (vk) { e.preventDefault(); if (visionState.status === 'loading') return; visionState.kind = vk.getAttribute('data-vi-kind') || 'auto'; paintVision(); return; }
  const va = e.target.closest('[data-vi-act]');
  if (va) { e.preventDefault(); if (!va.disabled) visionAct(va.getAttribute('data-vi-act') || ''); return; }
});
$('#aiVisionCard').addEventListener('change', (e) => {
  if (e.target && e.target.id === 'aiVisionFile') {
    const f = e.target.files && e.target.files[0];
    if (f) visionSetFile(f);
    e.target.value = '';
  }
});
/* 粘贴截图：焦点不在对话面板里时，把图片交给识图区 */
document.addEventListener('paste', (e) => {
  const t = e.target;
  if (t && t.closest && t.closest('#aiPanel')) return;
  const cd = e.clipboardData;
  if (!cd || !cd.items) return;
  for (const it of cd.items) {
    if (it.type && it.type.indexOf('image/') === 0) {
      const f = it.getAsFile();
      if (f) { e.preventDefault(); visionSetFile(f); return; }
    }
  }
});

/* 进入页面查询一次剩余次数（失败静默） */
(async function loadAiQuota() {
  try {
    const r = await fetch('/api/ai/coach', { credentials: 'include', cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (!j || !j.ok) return;
    applyQuota(j);
    aiState.quotaLoaded = true;
    broadcastQuota();
  } catch (e) {}
})();

paintAi();
paintVision();
