// 移动端 AI 助手输入唤起 / 软键盘适配验证（CDP + 本地静态服务 + fetch mock + 真实触摸事件）
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9651;
const HTTP_PORT = 8801;
const PROF = path.join(__dirname, '_mob_prof_' + Date.now());
function log(s) { console.log(String(s)); }
function ok(cond, name, extra) { log((cond ? 'PASS ' : 'FAIL ') + name + (cond || !extra ? '' : ' | ' + extra)); if (!cond) process.exitCode = 1; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const fp = path.join(ROOT, p);
  if (!fp.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(fp, (e, buf) => {
    if (e) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('content-type', MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream');
    res.end(buf);
  });
});

const MOCK = `(() => {
  try { localStorage.setItem('medilearn.auth.v1', JSON.stringify({ ts: Date.now(), exp: Date.now() + 30 * 86400000, sig: 'test' })); } catch (e) {}
  window.__calls = [];
  const orig = window.fetch.bind(window);
  window.fetch = function (url, opt) {
    const u = String(url);
    if (u.indexOf('/api/ai/study') < 0) {
      if (u.indexOf('/api/auth/me') >= 0) return Promise.resolve(new Response(JSON.stringify({ ok: true, user: { id: 'u1', email: 'u1@example.com', nickname: '小姚', avatar: '', bio: '', realNameAt: Date.now(), prefs: { theme: 'auto', lang: 'zh-CN', tz: 'Asia/Shanghai' } } }), { status: 200, headers: { 'content-type': 'application/json' } }));
      if (u.indexOf('/api/sync') >= 0) return Promise.resolve(new Response(JSON.stringify({ ok: true, data: {}, ts: {} }), { status: 200, headers: { 'content-type': 'application/json' } }));
      return orig(url, opt);
    }
    let body = null; try { body = opt && opt.body ? JSON.parse(opt.body) : null; } catch (e) {}
    if (body) window.__calls.push(body);
    const json = (o) => Promise.resolve(new Response(JSON.stringify(Object.assign({ ok: true }, o)), { status: 200, headers: { 'content-type': 'application/json' } }));
    if (!body || (opt && opt.method === 'GET')) {
      return json({ enabled: true, limit: 20, used: 2, remaining: 18, unlimited: false, history: [], memory: [], subjects: [{ id: 'cardiology', name: '心血管系统' }],
        profile: { nick: '', stage: '', goal: '', style: 'std', mnemonic: false, example: false, focus: '' },
        portrait: { learned: 0, wrong: 0, weakSubjects: [], weakPoints: [] }, wrong: [], wrongTotal: 0, wrongClearedAt: 0, stat: null, statTs: 0 });
    }
    if (body.action === 'statput') return json({ stat: body.stat, statTs: body.ts || Date.now() });
    if (body.action === 'wsync') return json({ wrong: [], wrongTotal: 0, wrongClearedAt: 0 });
    return json({ mode: body.mode || 'qa', answer: '测试回答', tips: [], followups: [], refs: [], remembered: [], limit: 20, used: 3, remaining: 17, unlimited: false });
  };
})();`;

function getJSON(url) {
  return new Promise((res, rej) => {
    http.get(url, (r) => { let s = ''; r.on('data', (d) => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(e); } }); }).on('error', rej);
  });
}

(async () => {
  await new Promise((r) => srv.listen(HTTP_PORT, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + HTTP_PORT + '/';
  const proc = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROF, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--window-size=1100,900', 'about:blank'], { stdio: 'ignore' });
  let ws;
  try {
    let ver = null;
    for (let i = 0; i < 40; i++) { try { ver = await getJSON('http://127.0.0.1:' + PORT + '/json/version'); break; } catch (e) { await sleep(250); } }
    if (!ver) throw new Error('edge not ready');
    const targets = await getJSON('http://127.0.0.1:' + PORT + '/json/list');
    const tgt = targets.find((t) => t.type === 'page');
    ws = new WebSocket(tgt.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0; const pend = new Map();
    ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    async function ev(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true });
      if (r.result && r.result.exceptionDetails) throw new Error('eval error: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 400));
      return r.result && r.result.result ? r.result.result.value : undefined;
    }
    async function shot(name) {
      const m = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(__dirname, name), Buffer.from(m.result.data, 'base64'));
    }
    async function tap(sel) {
      let r = JSON.parse(await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return 'null'; const b = el.getBoundingClientRect(); return JSON.stringify({ x: b.left + b.width / 2, y: b.top + b.height / 2 }); })()`));
      if (!r) throw new Error('tap: no el ' + sel);
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x, y: r.y, id: 1 }] });
      await sleep(40);
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    const state = async () => JSON.parse(await ev(`(() => {
      const p = document.querySelector('#aistPanel'); const i = document.querySelector('#aistInput'); const b = document.querySelector('#aistBall');
      const pr = p ? p.getBoundingClientRect() : null;
      return JSON.stringify({
        open: !!(p && p.classList.contains('open')), kb: !!(p && p.classList.contains('kb')),
        active: document.activeElement ? (document.activeElement.id || document.activeElement.tagName) : '',
        inputFocus: !!(i && document.activeElement === i),
        ballOn: !!(b && b.classList.contains('on')),
        panelBottom: pr ? Math.round(window.innerHeight - pr.bottom) : -1, panelTop: pr ? Math.round(pr.top) : -1,
        panelH: pr ? Math.round(pr.height) : -1, panelW: pr ? Math.round(pr.width) : -1,
        kbVar: p ? p.style.getPropertyValue('--aist-kb') : '', kbhVar: p ? p.style.getPropertyValue('--aist-kbh') : '',
        sugs: p ? getComputedStyle(p.querySelector('#aistSugs') || p).display : '',
        foot: p ? getComputedStyle(p.querySelector('.aist-foot') || p).display : '',
        sw: document.documentElement.scrollWidth, iw: window.innerWidth,
        vis: p ? getComputedStyle(p).visibility : '', op: p ? getComputedStyle(p).opacity : ''
      });
    })()`));

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });
    await send('Page.navigate', { url: BASE + 'index.html?z=' + Date.now() });
    await sleep(2600);
    await ev(`(() => { document.querySelectorAll('.rn-mask,.rn-wrap,.rn-modal,.pwa-bar,.cl-mask').forEach(x => x.remove()); return true; })()`);
    await sleep(700);

    // 0) 初始：球可见、面板隐藏、无焦点
    let s0 = await state();
    ok(s0.open === false && s0.inputFocus === false && s0.ballOn === false, 'initial: panel closed, no focus', JSON.stringify(s0));
    const ballVisible = await ev(`(() => { const b = document.querySelector('#aistBall'); if (!b) return false; const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; })()`);
    ok(ballVisible === true, 'AI ball visible on mobile');

    // 1) 触摸点击悬浮球 → 面板打开且同步聚焦输入框（无需再点输入框）
    const dbg = await ev(`(() => { const b = document.querySelector('#aistBall'); const r = b.getBoundingClientRect(); const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return JSON.stringify({ r: { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }, top: el ? (el.id || el.className || el.tagName) : 'none', ball: b.outerHTML.slice(0, 80), overlays: Array.from(document.querySelectorAll('body > *')).filter(x => { const cs = getComputedStyle(x); return cs.position === 'fixed' && cs.display !== 'none'; }).map(x => (x.id || x.className) + ':' + getComputedStyle(x).zIndex) }); })()`);
    log('DEBUG ' + dbg);
    await tap('#aistBall');
    await sleep(260);
    let s1 = await state();
    ok(s1.open === true && s1.inputFocus === true, 'tap ball -> panel opens AND input auto-focused', JSON.stringify({ open: s1.open, active: s1.active, vis: s1.vis }));
    ok(s1.panelBottom >= 0 && s1.panelTop >= 0 && s1.sw <= s1.iw + 1 && s1.panelW <= s1.iw, 'mobile panel fits viewport without horizontal overflow', JSON.stringify({ bottom: s1.panelBottom, top: s1.panelTop, w: s1.panelW, sw: s1.sw }));
    ok(s1.kb === false && s1.sugs !== 'none', 'keyboard-closed state keeps suggestions visible', JSON.stringify({ kb: s1.kb, sugs: s1.sugs }));
    await shot('_mobile_ai_open.png');

    // 2) 模拟软键盘弹出：visualViewport 高度缩小 + offsetTop 变化
    await ev(`(() => {
      const fake = new EventTarget();
      fake.height = 480; fake.width = 390; fake.offsetTop = 0; fake.offsetLeft = 0; fake.scale = 1; fake.pageTop = 0;
      window.__fakeVV = fake;
      try { Object.defineProperty(window, 'visualViewport', { configurable: true, get: () => fake }); } catch (e) { window.__vvErr = String(e); }
      fake.dispatchEvent(new Event('resize'));
      window.dispatchEvent(new Event('resize'));
      return true;
    })()`);
    await sleep(320);
    let s2 = await state();
    ok(s2.kb === true && s2.kbVar === '364px' && s2.kbhVar === '464px', 'visualViewport shrink -> .kb applied with kb=364 / height=464', JSON.stringify({ kb: s2.kb, kbVar: s2.kbVar, kbhVar: s2.kbhVar, vvErr: await ev('window.__vvErr || ""') }));
    ok(s2.sugs === 'none' && s2.foot === 'none', 'keyboard-open hides suggestions and footer', JSON.stringify({ sugs: s2.sugs, foot: s2.foot }));
    ok(s2.inputFocus === true && s2.panelBottom === 372, 'keyboard-open: input still focused, panel bottom = kb+8 = 372', JSON.stringify({ active: s2.active, bottom: s2.panelBottom }));
    const rectKb = JSON.parse(await ev(`(() => { const p = document.querySelector('#aistPanel'); const r = p.getBoundingClientRect(); const i = document.querySelector('#aistInput').getBoundingClientRect(); const f = document.querySelector('#aistForm').getBoundingClientRect(); return JSON.stringify({ top: Math.round(r.top), h: Math.round(r.height), bottom: Math.round(r.bottom), ih: window.innerHeight, inputBottom: Math.round(i.bottom), formBottom: Math.round(f.bottom), inputVisible: i.top >= r.top && i.bottom <= r.bottom + 1 }); })()`));
    ok(rectKb.bottom <= 480 && rectKb.inputVisible && rectKb.formBottom <= 480, 'keyboard-open: panel & input sit above 480px visual area', JSON.stringify(rectKb));
    await shot('_mobile_ai_kb.png');

    // 3) 键盘收起 → .kb 移除、恢复原布局
    await ev(`(() => { const f = window.__fakeVV; f.height = 844; f.offsetTop = 0; f.dispatchEvent(new Event('resize')); window.dispatchEvent(new Event('resize')); return true; })()`);
    await sleep(320);
    let s3 = await state();
    ok(s3.kb === false && s3.kbVar === '' && s3.sugs !== 'none', 'keyboard closed -> .kb cleared, layout restored', JSON.stringify({ kb: s3.kb, kbVar: s3.kbVar, sugs: s3.sugs }));

    // 4) 点击关闭 → 面板关闭 + 输入框失焦（收起键盘）
    await tap('.aist-x');
    await sleep(320);
    let s4 = await state();
    ok(s4.open === false && s4.inputFocus === false && s4.kb === false && s4.ballOn === false, 'close button -> panel closes, input blurred', JSON.stringify({ open: s4.open, active: s4.active, kb: s4.kb }));

    // 5) 重新打开后输入并发送：流式期间输入框不强制重新聚焦（移动端不弹键盘）
    await tap('#aistBall');
    await sleep(250);
    let s5 = await state();
    if (!s5.inputFocus) log('DEBUG5 ' + JSON.stringify(await ev(`(() => { const a = document.activeElement; const p = document.querySelector('#aistPanel'); return { active: a ? (a.id || a.className || a.tagName) : '', cls: p.className, vis: getComputedStyle(p).visibility, open: window.AIStudy.state.open, ballCls: document.querySelector('#aistBall').className, rect: JSON.parse(JSON.stringify(p.getBoundingClientRect())) }; })()`)));
    ok(s5.open === true && s5.inputFocus === true, 'reopen -> auto focus again', JSON.stringify({ active: s5.active }));
    await ev(`(() => { const i = document.querySelector('#aistInput'); i.value = '心衰怎么分度？'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#aistForm').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); return true; })()`);
    await sleep(900);
    const s5b = await state();
    ok(s5b.open === true, 'sending keeps panel open', JSON.stringify({ open: s5b.open }));
    await ev(`(() => { const i = document.querySelector('#aistInput'); i.blur(); return true; })()`);
    await sleep(500);
    const s5c = await state();
    ok(s5c.inputFocus === false, 'mobile: after stream ends input is not force-refocused (no keyboard pop-up)', JSON.stringify({ active: s5c.active }));

    // 6) 桌面端：点击悬浮球聚焦，且不应用 .kb
    await send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 900, deviceScaleFactor: 1, mobile: false });
    await ev(`(() => { window.AIStudy.close(); return true; })()`);
    await sleep(300);
    const bpos = JSON.parse(await ev(`(() => { const b = document.querySelector('#aistBall'); const r = b.getBoundingClientRect(); return JSON.stringify({ x: r.left + r.width / 2, y: r.top + r.height / 2 }); })()`));
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: bpos.x, y: bpos.y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: bpos.x, y: bpos.y, button: 'left', clickCount: 1 });
    await sleep(260);
    const s6 = await state();
    ok(s6.open === true && s6.inputFocus === true && s6.kb === false, 'desktop: click ball focuses input, no kb mode', JSON.stringify({ open: s6.open, active: s6.active, kb: s6.kb }));

    // 7) 嵌入模式（ai.html）：面板可见但不抢焦点
    await send('Page.navigate', { url: BASE + 'ai.html?z=' + Date.now() });
    await sleep(1800);
    await ev(`(() => { document.querySelectorAll('.rn-mask,.rn-wrap,.rn-modal,.pwa-bar,.cl-mask').forEach(x => x.remove()); return true; })()`);
    await sleep(300);
    const s7 = JSON.parse(await ev(`(() => { const p = document.querySelector('#aistPanel'); const i = document.querySelector('#aistInput'); return JSON.stringify({ embed: p.classList.contains('embed'), open: p.classList.contains('open'), focus: document.activeElement === i, ball: !!document.querySelector('#aistBall'), kb: p.classList.contains('kb') }); })()`));
    ok(s7.embed === true && s7.open === true && s7.focus === false && s7.ball === false, 'embedded ai.html: no auto focus, no ball', JSON.stringify(s7));

    log('MOBILE AI UI ' + (process.exitCode ? 'WITH FAILURES' : 'ALL OK'));
  } catch (e) {
    log('ERROR ' + (e && e.stack || e));
    process.exitCode = 1;
  } finally {
    try { if (ws) ws.close(); } catch (e) {}
    try { proc.kill(); } catch (e) {}
    srv.close();
  }
})();
