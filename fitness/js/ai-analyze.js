/* MediFit · AI 识图 / 数据分析（上传图片或粘贴文字 → 结构化分析 → 调整训练与饮食）
   - 被 coach.html（综合提升计划页）与 js/ai-ball.js（全站悬浮球）共用
   - 图片在浏览器端压缩为最长边 1100px 的 JPEG 再上传（视觉模型单图最多按 384 token 计费，无需原图）；
     密钥只在 Worker，前端不接触
   - 本模块只做：图片压缩、请求、结果渲染（HTML 字符串）、把 AI 给出的白名单调整换算成档案 patch
*/
import { targetKcal, macros } from './calc.js?v=4';
import { vdotFromRace, fmtTime } from './running.js?v=9';

export const KINDS = [
  { k: 'auto', label: '自动识别', ico: '🔍' },
  { k: 'food', label: '饮食照片', ico: '🍱' },
  { k: 'body', label: '体脂体重', ico: '⚖️' },
  { k: 'run', label: '跑步数据', ico: '🏃' },
  { k: 'train', label: '训练记录', ico: '🏋️' }
];
export const KIND_LABEL = { auto: '自动识别', food: '饮食', body: '体脂体重', run: '跑步数据', train: '训练记录', other: '其他' };
export const GOAL_CN = { strength: '力量提升', muscle: '增肌', fatloss: '减脂', maintain: '维持', endurance: '耐力' };
export const ADJ_LABEL = { goal: '训练目标', daysPerWeek: '每周力量天数', sessionMinutes: '单次训练时长', weeklyKm: '周跑量', dietKcal: '每日热量', dietProtein: '每日蛋白' };

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- 图片压缩 ---------- */
function loadImg(url) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => rej(new Error('图片解码失败（HEIC 等格式请先另存为 JPG / PNG 再上传）'));
    im.src = url;
  });
}

/** 把用户选择的图片压缩为 JPEG：dataUrl（上传用，最长边 1100px）+ thumb（对话气泡缩略图） */
export async function compressImage(file, opts = {}) {
  const maxSide = opts.max || 1100;
  const quality = opts.quality || 0.82;
  if (!file || !/^image\//i.test(file.type || '')) throw new Error('请选择图片文件（JPG / PNG / WebP）');
  if (file.size > 25 * 1024 * 1024) throw new Error('图片过大（超过 25 MB），请压缩后再上传');
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height;
    if (!w0 || !h0) throw new Error('无法读取这张图片');
    const scale = Math.min(1, maxSide / Math.max(w0, h0));
    const w = Math.max(1, Math.round(w0 * scale)), h = Math.max(1, Math.round(h0 * scale));
    const cv = document.createElement('canvas');
    cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    let q = quality;
    let dataUrl = cv.toDataURL('image/jpeg', q);
    while (dataUrl.length > 1.6 * 1024 * 1024 && q > 0.5) { q -= 0.1; dataUrl = cv.toDataURL('image/jpeg', q); }
    const ts = Math.min(1, 360 / Math.max(w, h));
    const tw = Math.max(1, Math.round(w * ts)), th = Math.max(1, Math.round(h * ts));
    const tc = document.createElement('canvas');
    tc.width = tw; tc.height = th;
    tc.getContext('2d').drawImage(cv, 0, 0, tw, th);
    return { dataUrl, thumb: tc.toDataURL('image/jpeg', 0.72), w, h, name: file.name || 'image.jpg' };
  } finally {
    try { URL.revokeObjectURL(url); } catch (e) {}
  }
}

/* ---------- 请求 ---------- */
/** POST /api/ai/coach { action:'analyze', facts, kind, note, text, image }；失败抛出带 status 的 Error */
export async function analyzeRequest(payload, signal) {
  let r = null, j = null;
  try {
    r = await fetch('/api/ai/coach', {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(Object.assign({ action: 'analyze' }, payload)), signal
    });
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error('分析超时，请稍后重试');
    throw new Error('网络异常，请检查网络后重试');
  }
  try { j = await r.json(); } catch (e) {}
  if (!r.ok || !j || !j.ok) {
    const msg = (j && j.error) || (r.status === 401 ? '请先登录后使用 AI 助手' : r.status === 429 ? '今日次数已用完或操作太频繁，请稍后再试' : 'AI 分析服务暂时不可用，请稍后重试');
    const err = new Error(msg);
    err.status = r.status;
    throw err;
  }
  return j;
}

/* ---------- 调整项展示与换算 ---------- */
export function adjCurText(key, cur) {
  cur = cur || {};
  if (key === 'goal') return GOAL_CN[cur.goal] || cur.goal || '—';
  if (key === 'daysPerWeek') return cur.daysPerWeek != null ? cur.daysPerWeek + ' 天' : '—';
  if (key === 'sessionMinutes') return cur.sessionMinutes != null ? cur.sessionMinutes + ' 分钟' : '—';
  if (key === 'weeklyKm') return cur.weeklyKm != null ? cur.weeklyKm + ' km' : '—';
  if (key === 'dietKcal') return cur.targetKcal != null ? cur.targetKcal + ' kcal' : '—';
  if (key === 'dietProtein') return cur.proteinG != null ? cur.proteinG + ' g' : '—';
  return '—';
}
export function adjValText(key, v) {
  if (key === 'goal') return GOAL_CN[v] || String(v);
  if (key === 'daysPerWeek') return v + ' 天';
  if (key === 'sessionMinutes') return v + ' 分钟';
  if (key === 'weeklyKm') return v + ' km';
  if (key === 'dietKcal') return v + ' kcal';
  if (key === 'dietProtein') return v + ' g';
  return String(v);
}

/** 把 AI 给出的白名单 changes 换算成档案 patch（热量/蛋白按「相对算法基准的增量」存到 profile.dietAdjust） */
export function buildChangePatch(changes, profile) {
  const patch = {};
  let dKcal = 0, dProt = 0, hasDiet = false;
  for (const c of changes || []) {
    if (!c || !c.key) continue;
    if (c.key === 'goal' && GOAL_CN[c.value]) patch.goal = c.value;
    else if (c.key === 'daysPerWeek') patch.daysPerWeek = c.value;
    else if (c.key === 'sessionMinutes') patch.sessionMinutes = c.value;
    else if (c.key === 'weeklyKm') {
      const rp = Object.assign({}, profile.runPlan || {});
      rp.weeklyKm = c.value;
      patch.runPlan = rp;
    } else if (c.key === 'dietKcal') { hasDiet = true; dKcal = Math.round(c.value - targetKcal(baseProf(profile, patch))); }
    else if (c.key === 'dietProtein') { hasDiet = true; dProt = Math.round(c.value - macros(baseProf(profile, patch)).protein); }
  }
  if (hasDiet) patch.dietAdjust = { kcal: Math.max(-300, Math.min(300, dKcal)), protein: Math.max(-30, Math.min(30, dProt)), at: Date.now() };
  return patch;
}
function baseProf(profile, patch) {
  return Object.assign({}, profile, patch || {}, { dietAdjust: null });
}

/* ---------- 渲染 ---------- */
function num(v) { return typeof v === 'number' && isFinite(v) ? v : null; }

function extractedChips(ex, kind) {
  ex = ex || {};
  const out = [];
  const push = (label, val) => { if (val != null && val !== '') out.push(`<span style="display:inline-flex;gap:4px;align-items:baseline;padding:2px 8px;border-radius:99px;background:var(--bg-2,rgba(255,255,255,.05));border:1px solid var(--line,#32323F);font-size:11.5px;font-weight:700"><em style="font-style:normal;color:var(--muted);font-weight:600">${esc(label)}</em>${esc(val)}</span>`); };
  if (ex.date) push('日期', ex.date.slice(5));
  const d = num(ex.distKm), t = num(ex.timeSec);
  if (d) push('距离', (Math.round(d * 100) / 100) + ' km');
  if (t) push('用时', fmtTime(t));
  if (d && t) push('配速', fmtTime(Math.round(t / d)) + '/km');
  if (num(ex.avgHr)) push('平均心率', ex.avgHr + ' 次/分');
  if (num(ex.maxHr)) push('最高心率', ex.maxHr + ' 次/分');
  if (num(ex.cadence)) push('步频', ex.cadence + ' 步/分');
  if (num(ex.strideM)) push('步幅', ex.strideM + ' m');
  if (num(ex.climbM)) push('爬升', ex.climbM + ' m');
  if (num(ex.load)) push('训练负荷', ex.load);
  if (num(ex.weightKg)) push('体重', ex.weightKg + ' kg');
  if (num(ex.bodyFatPct)) push('体脂率', ex.bodyFatPct + '%');
  if (num(ex.muscleKg)) push('肌肉量', ex.muscleKg + ' kg');
  if (ex.note) push('备注', ex.note);
  if (!out.length) return '';
  return `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">${out.join('')}</div>`;
}

function listBlock(title, arr, color, ordered) {
  if (!arr || !arr.length) return '';
  return `<div style="margin-top:10px"><b style="font-size:12.5px;color:${color}">${title}</b>
    <${ordered ? 'ol' : 'ul'} style="margin:4px 0 0;padding-left:18px;font-size:12.5px;font-weight:600;color:var(--text-2,#B9BCC8);line-height:1.85">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}></div>`;
}

/**
 * 渲染分析结果 HTML。
 * ctx = { cur: { goal, daysPerWeek, sessionMinutes, weeklyKm, targetKcal, proteinG }, refs?: [{t}], actionsHtml?: string, applied?: boolean }
 */
export function renderAnalysis(r, ctx) {
  if (!r) return '';
  ctx = ctx || {};
  const cur = ctx.cur || {};
  const kind = r.kind || 'other';
  const parts = [];

  parts.push(`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
    <span class="badge green">AI 分析</span>
    <span class="badge blue">${esc(KIND_LABEL[kind] || '其他')}</span>
    <b style="font-size:13px">${esc(r.title || '')}</b>
    ${ctx.cached ? '<span class="badge">相同内容 · 复用上次结果</span>' : ''}
    ${ctx.applied ? '<span class="badge green">已采纳调整</span>' : ''}
  </div>`);
  if (r.summary) parts.push(`<div class="note" style="margin-top:8px"><span>🧠</span><span style="font-weight:700;color:var(--text,#F2F3F7)">${esc(r.summary)}</span></div>`);
  const chips = extractedChips(r.extracted, kind);
  if (chips) parts.push(chips);

  /* 饮食明细表 */
  if (r.items && r.items.length) {
    const t = r.totals || {};
    const pct = cur.targetKcal && t.kcal ? Math.round((t.kcal / cur.targetKcal) * 100) : null;
    parts.push(`<div style="margin-top:10px;overflow-x:auto"><table class="tbl" style="width:100%;font-size:12px;margin:0">
      <thead><tr><th style="text-align:left;white-space:nowrap">食物</th><th style="text-align:left;white-space:nowrap">份量</th><th style="text-align:right;white-space:nowrap">热量</th><th style="text-align:right;white-space:nowrap">蛋白</th><th style="text-align:right;white-space:nowrap">碳水</th><th style="text-align:right;white-space:nowrap">脂肪</th></tr></thead>
      <tbody>${r.items.map((x) => `<tr>
        <td style="font-weight:700;color:var(--text,#F2F3F7);white-space:nowrap">${esc(x.name)}</td><td style="color:var(--muted);white-space:nowrap">${esc(x.amount || '—')}</td>
        <td style="text-align:right;font-weight:800;white-space:nowrap">${x.kcal || 0}</td><td style="text-align:right;white-space:nowrap">${x.protein || 0} g</td><td style="text-align:right;white-space:nowrap">${x.carb || 0} g</td><td style="text-align:right;white-space:nowrap">${x.fat || 0} g</td></tr>`).join('')}
        <tr><td style="font-weight:900;color:var(--text,#F2F3F7);white-space:nowrap">合计</td><td></td><td style="text-align:right;font-weight:900;color:var(--fire-2,#CDFF00);white-space:nowrap">${t.kcal || 0} kcal</td><td style="text-align:right;font-weight:800;white-space:nowrap">${t.protein || 0} g</td><td style="text-align:right;font-weight:800;white-space:nowrap">${t.carb || 0} g</td><td style="text-align:right;font-weight:800;white-space:nowrap">${t.fat || 0} g</td></tr>
      </tbody></table></div>`);
    if (pct != null) {
      const restK = Math.max(0, Math.round(cur.targetKcal - (num((ctx.today || {}).kcal) || 0) - (t.kcal || 0)));
      parts.push(`<div style="font-size:11.5px;color:var(--muted);font-weight:600;margin-top:6px;line-height:1.65">本餐约占每日目标 ${cur.targetKcal} kcal 的 <b style="color:var(--text,#F2F3F7)">${pct}%</b>${cur.proteinG ? ` · 蛋白 ${t.protein || 0} g / 目标 ${cur.proteinG} g` : ''}${num((ctx.today || {}).kcal) ? ` · 今日已记录 ${ctx.today.kcal} kcal，剩余约 ${restK} kcal` : ''}</div>`);
    }
  }

  parts.push(listBlock('数据解读', r.findings, 'var(--ice,#4DA3FF)', false));
  parts.push(listBlock('训练调整建议', r.training, '#8FD16A', false));
  parts.push(listBlock('饮食调整建议', r.diet, '#FFC53D', false));

  /* 跑步 7 天安排 */
  if (r.runPlan && r.runPlan.length) {
    const typeColor = (t) => /休息/.test(t) ? 'var(--muted)' : /力量/.test(t) ? 'var(--fire-2,#CDFF00)' : /E |轻松|L |长距离/.test(t) ? 'var(--ice,#4DA3FF)' : '#FFC53D';
    parts.push(`<div style="margin-top:12px"><b style="font-size:12.5px;color:var(--ice,#4DA3FF)">未来 7 天跑步 / 训练安排（AI 建议）</b>
      <div style="margin-top:6px;display:flex;flex-direction:column;gap:6px">${r.runPlan.map((x) => `<div style="display:flex;gap:8px;align-items:flex-start;padding:7px 9px;border:1px solid var(--line,#32323F);border-radius:10px;background:var(--bg-2,rgba(255,255,255,.03))">
        <span class="badge" style="flex:none">${esc(x.day)}</span>
        <div style="min-width:0;flex:1">
          <div style="font-size:12.5px;font-weight:800;color:${typeColor(x.type || '')}">${esc(x.type || '')}</div>
          <div style="font-size:12px;font-weight:600;color:var(--text-2,#B9BCC8);line-height:1.65">${esc(x.detail || '')}</div>
          ${x.why ? `<div style="font-size:11px;font-weight:600;color:var(--muted);line-height:1.55;margin-top:2px">依据：${esc(x.why)}</div>` : ''}
        </div></div>`).join('')}</div></div>`);
  }

  /* 方案调整项 */
  const chs = r.changes || [];
  if (chs.length) {
    parts.push(`<div style="margin-top:12px"><b style="font-size:12.5px;color:var(--fire-2,#CDFF00)">方案调整建议（${chs.length} 项）</b>
      ${chs.map((c) => `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:baseline;margin-top:7px">
        <span class="badge blue">${esc(ADJ_LABEL[c.key] || c.key)}</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--muted);text-decoration:line-through">${esc(adjCurText(c.key, cur))}</span>
        <span style="font-size:12px;color:var(--muted);font-weight:700">→</span>
        <span style="font-size:12.5px;font-weight:800;color:var(--fire-2,#CDFF00)">${esc(adjValText(c.key, c.value))}</span>
        <span style="font-size:11.5px;font-weight:600;color:var(--text-2,#B9BCC8);flex-basis:100%;line-height:1.65">${esc(c.why || '')}</span>
      </div>`).join('')}
      <div style="font-size:11.5px;color:var(--muted);font-weight:600;margin-top:6px;line-height:1.6">采纳后会更新档案，并按新参数重新生成力量 / 跑步 / 饮食方案。</div></div>`);
  }

  if (ctx.refs && ctx.refs.length) {
    parts.push(`<div style="font-size:11px;color:var(--muted);font-weight:600;margin-top:8px;line-height:1.6">📚 参考知识库：${ctx.refs.map((x) => esc(x.t || '')).filter(Boolean).join('、')}</div>`);
  }
  if (ctx.actionsHtml) parts.push(`<div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">${ctx.actionsHtml}</div>`);
  return parts.join('');
}

/* ---------- 跑步记录辅助 ---------- */
/** 从 AI 提取的跑步数据算出可保存的跑步记录字段；缺距离或用时返回 null */
export function runFieldsOf(ex) {
  ex = ex || {};
  const km = num(ex.distKm), sec = num(ex.timeSec);
  if (!km || !sec || km < 0.4 || km > 120 || sec < 30) return null;
  const vd = vdotFromRace(km * 1000, sec);
  if (!isFinite(vd) || vd < 15 || vd > 90) return null;
  return { distKm: Math.round(km * 100) / 100, timeSec: Math.round(sec), paceSec: Math.round(sec / km), vdot: Math.round(vd * 10) / 10 };
}
