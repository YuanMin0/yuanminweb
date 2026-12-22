// 交互与流畅度审计：长任务 / CLS / 滚动揭示 / 主题切换 / 菜单 / 刷题作答 / 速记目录与图片放大 / 搜索
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9665;
const HTTP_PORT = 8815;
const PROF = path.join(__dirname, '_ux_prof_' + Date.now());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(cond, name, extra) { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (cond || !extra ? '' : ' | ' + extra)); }
function info(s) { console.log('INFO ' + s); }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const fp = path.join(ROOT, p);
  if (!fp.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(fp, (e, buf) => {
    if (e) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('content-type', MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream');
    res.setHeader('cache-control', 'no-store');
    res.end(buf);
  });
});

const INJECT = `(() => {
  try { localStorage.setItem('medilearn.auth.v1', JSON.stringify({ ts: Date.now(), exp: Date.now() + 30 * 86400000, sig: 'test' })); } catch (e) {}
  try { if (navigator.serviceWorker && navigator.serviceWorker.register) navigator.serviceWorker.register = function () { return Promise.resolve({}); }; } catch (e) {}
  window.__perf = { lt: [], cls: 0, events: [] };
  try {
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (e.duration > 50) window.__perf.lt.push(Math.round(e.startTime) + ':' + Math.round(e.duration)); }); }).observe({ entryTypes: ['longtask'] });
  } catch (e) {}
  try {
    new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { if (!e.hadRecentInput) { window.__perf.cls += e.value; window.__perf.events.push({ v: +e.value.toFixed(4), t: Math.round(e.startTime), src: (e.sources || []).map(function (s) { const n = s.node; return (n && ((n.nodeName || '') + (n.id ? '#' + n.id : '') + (n.className && typeof n.className === 'string' ? '.' + n.className.trim().split(/\\s+/).slice(0, 2).join('.') : ''))) || '?'; }) }); } }); }).observe({ entryTypes: ['layout-shift'] });
  } catch (e) {}
  const orig = window.fetch.bind(window);
  const J = (o) => Promise.resolve(new Response(JSON.stringify(Object.assign({ ok: true }, o)), { status: 200, headers: { 'content-type': 'application/json' } }));
  window.fetch = function (url, opt) {
    const u = String(url);
    if (u.indexOf('/api/') < 0) return orig(url, opt);
    if (u.indexOf('/api/auth/me') >= 0) return J({ user: { id: 'u1', email: 'u1@example.com', nickname: '小姚', avatar: '', bio: '', realNameAt: Date.now(), prefs: { theme: 'auto', lang: 'zh-CN', tz: 'Asia/Shanghai' } } });
    if (u.indexOf('/api/sync') >= 0) return J({ data: {}, ts: {} });
    if (u.indexOf('/api/ai/study') >= 0) return J({ enabled: true, limit: 20, used: 2, remaining: 18, unlimited: false, history: [], memory: [], subjects: [], profile: { nick: '', stage: '', goal: '', style: 'std', mnemonic: false, example: false, focus: '' }, portrait: { learned: 0, wrong: 0, weakSubjects: [], weakPoints: [] }, wrong: [], wrongTotal: 0, wrongClearedAt: 0, stat: null, statTs: 0, mode: 'qa', answer: '测试回答', tips: [], followups: [], refs: [], remembered: [], items: [] });
    return J({});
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
  const proc = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROF, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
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
    let errs = [];
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
      if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails || {}; errs.push('EXC ' + ((d.exception && (d.exception.description || d.exception.value)) || d.text || '').toString().slice(0, 200)); }
      else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') { errs.push('ERR ' + (m.params.args || []).map((a) => a.value != null ? String(a.value) : (a.description || '')).join(' ').slice(0, 200)); }
    });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    async function ev(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true });
      if (r.result && r.result.exceptionDetails) throw new Error('eval error: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 300));
      return r.result && r.result.result ? r.result.result.value : undefined;
    }
    async function nav(p, wait) {
      errs = [];
      await send('Page.navigate', { url: BASE + p + (p.indexOf('?') >= 0 ? '&' : '?') + '_ux=' + Date.now() });
      await sleep(wait || 1600);
      await ev(`(() => { document.querySelectorAll('.rn-mask,.rn-wrap,.rn-modal,.pwa-bar,.cl-mask').forEach(x => x.remove()); return true; })()`);
      await sleep(150);
    }
    async function scrollThrough() {
      await ev(`(async () => {
        const h = document.documentElement.scrollHeight;
        const step = Math.max(200, Math.round(window.innerHeight * 0.65));
        for (let y = step; y < h - window.innerHeight + step; y += step) {
          window.scrollTo({ top: Math.min(y, h - window.innerHeight), behavior: 'instant' });
          await new Promise(r => setTimeout(r, 90));
        }
        window.scrollTo({ top: h - window.innerHeight, behavior: 'instant' });
        await new Promise(r => setTimeout(r, 300));
        window.scrollTo({ top: 0, behavior: 'instant' });
        return true;
      })()`);
      await sleep(300);
    }
    async function click(sel) {
      return await ev(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return false; el.click(); return true; })()`);
    }

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', { source: INJECT });

    // ================= A. 性能与滚动揭示（桌面 + 移动） =================
    const PERF_PAGES = ['index.html', 'subjects.html', 'subject.html?s=cardiology', 'drill.html?s=cardiology', 'mn/cardiology.html', 'mn/statistics.html', 'ai.html', 'wrongbook.html'];
    for (const vp of [{ name: 'desktop', width: 1280, height: 900, mobile: false }, { name: 'mobile', width: 390, height: 844, mobile: true }]) {
      await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
      for (const p of PERF_PAGES) {
        await nav(p, 1600);
        await scrollThrough();
        const pf = JSON.parse(await ev(`JSON.stringify({ lt: window.__perf.lt, cls: +window.__perf.cls.toFixed(4), ev: window.__perf.events, rvLeft: document.querySelectorAll('.rv:not(.rv-in)').length, rvAll: document.querySelectorAll('.rv').length, sw: document.documentElement.scrollWidth, iw: window.innerWidth, anims: (document.getAnimations ? document.getAnimations().length : 0) })`));
        const tbt = pf.lt.reduce((a, b) => { const d = parseInt(String(b).split(':')[1] || '0', 10); return a + Math.max(0, d - 50); }, 0);
        info(`[${vp.name}] ${p} longtask=${pf.lt.length} [${pf.lt.join(',')}] TBT=${tbt}ms CLS=${pf.cls} rv=${pf.rvAll - pf.rvLeft}/${pf.rvAll} anims=${pf.anims} sw=${pf.sw}/${pf.iw}`);
        if (pf.cls >= 0.05) info('  CLS src ' + JSON.stringify((pf.ev || []).sort((a, b) => b.v - a.v).slice(0, 4)));
        ok(pf.rvLeft === 0, `[${vp.name}] ${p} all .rv revealed after scroll`, 'left=' + pf.rvLeft);
        ok(pf.sw <= pf.iw + 1, `[${vp.name}] ${p} no horizontal overflow after scroll`, pf.sw + '>' + pf.iw);
        ok(pf.cls < 0.25, `[${vp.name}] ${p} CLS acceptable`, 'cls=' + pf.cls);
        ok(errs.length === 0, `[${vp.name}] ${p} no console errors during scroll`, errs.slice(0, 3).join(' ;; '));
      }
    }

    // ================= B. 桌面交互流程 =================
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setTouchEmulationEnabled', { enabled: false });

    // B1 index: 主题切换 + 回到顶部
    await nav('index.html', 1700);
    const th0 = await ev(`document.documentElement.getAttribute('data-theme')`);
    await click('[data-theme-btn]');
    await sleep(200);
    const th1 = await ev(`document.documentElement.getAttribute('data-theme')`);
    await click('[data-theme-btn]');
    await sleep(200);
    const th2 = await ev(`document.documentElement.getAttribute('data-theme')`);
    ok(th0 !== th1 && th2 === th0, 'index: theme toggle flips and restores', JSON.stringify({ th0, th1, th2 }));
    const hasSearch = await ev(`(() => { const i = document.querySelector('.hdr-find input'); return !!(i && i.type === 'search'); })()`);
    ok(hasSearch, 'index: header search input present');
    await ev(`window.scrollTo(0, 1400)`);
    await sleep(450);
    const topOn = await ev(`(() => { const t = document.querySelector('#mlTop'); return !!(t && t.classList.contains('on')); })()`);
    ok(topOn, 'index: #mlTop appears after scroll');
    await click('#mlTop');
    await sleep(1100);
    const yAfter = await ev(`Math.round(window.scrollY)`);
    ok(yAfter < 5, 'index: #mlTop scrolls back to top', 'y=' + yAfter);
    ok(errs.length === 0, 'index desktop: no console errors', errs.slice(0, 3).join(' ;; '));

    // B2 subjects: 分类标签筛选
    await nav('subjects.html', 1600);
    const sub0 = JSON.parse(await ev(`JSON.stringify({ tabs: document.querySelectorAll('.cat-tab').length, cards: document.querySelectorAll('.subj-card, .scard, .card').length })`));
    let catRes = { tabs: sub0.tabs };
    if (sub0.tabs > 1) {
      catRes = JSON.parse(await ev(`(() => { const tabs = document.querySelectorAll('.cat-tab'); tabs[1].click(); const on = document.querySelector('.cat-tab.on'); return JSON.stringify({ tabs: tabs.length, onText: on ? on.textContent.trim().slice(0, 12) : '', cards: document.querySelectorAll('.subj-card, .scard, .card').length }); })()`));
    }
    ok(catRes.tabs === 0 || /./.test(catRes.onText || ''), 'subjects: category tab activates', JSON.stringify(catRes));
    ok(errs.length === 0, 'subjects: no console errors', errs.slice(0, 3).join(' ;; '));

    // B3 subject: 展开全部 / 章节折叠
    await nav('subject.html?s=cardiology', 1700);
    const subj0 = JSON.parse(await ev(`JSON.stringify({ chapters: document.querySelectorAll('.acc .chapter').length, open: document.querySelectorAll('.acc .chapter.open, .acc .chapter-bd:not([hidden])').length, hasExpand: !!document.querySelector('#expandAll') })`));
    if (subj0.hasExpand) {
      await click('#expandAll');
      await sleep(400);
    }
    const subj1 = JSON.parse(await ev(`JSON.stringify({ open: document.querySelectorAll('.acc .chapter.open').length, chapters: document.querySelectorAll('.acc .chapter').length })`));
    ok(subj0.chapters > 0 && subj1.open > 0, 'subject: expand all opens chapters', JSON.stringify({ subj0, subj1 }));
    if (subj1.open > 0) {
      await ev(`(() => { const h = document.querySelector('.acc .chapter.open .chapter-hd, .acc .chapter.open .ch-h, .acc .chapter.open h3, .acc .chapter.open summary'); if (h) h.click(); return !!h; })()`);
      await sleep(350);
      const subj2 = await ev(`document.querySelectorAll('.acc .chapter.open').length`);
      ok(subj2 < subj1.open, 'subject: clicking chapter header collapses it', subj1.open + ' -> ' + subj2);
    }
    ok(errs.length === 0, 'subject: no console errors', errs.slice(0, 3).join(' ;; '));

    // B4 drill: 作答 + 下一题
    await nav('drill.html?s=cardiology', 1800);
    const dr0 = JSON.parse(await ev(`JSON.stringify({ opts: document.querySelectorAll('#stage .opt').length, pos: (document.querySelector('#pos') || {}).textContent || '', stageLen: (document.querySelector('#stage') || {}).innerText ? document.querySelector('#stage').innerText.length : 0 })`));
    ok(dr0.opts > 0, 'drill: question options rendered', JSON.stringify(dr0));
    if (dr0.opts > 0) {
      await click('#stage .opt');
      await sleep(450);
      const dr1 = JSON.parse(await ev(`JSON.stringify({ marked: document.querySelectorAll('#stage .opt.ok, #stage .opt.bad').length, exp: !!document.querySelector('#stage .exp'), next: !!document.querySelector('#nextInline') || !!document.querySelector('#nextBtn'), pos: (document.querySelector('#pos') || {}).textContent || '' })`));
      ok(dr1.marked > 0 && dr1.exp, 'drill: answering reveals verdict + explanation', JSON.stringify(dr1));
      if (dr1.next) {
        await click('#nextInline');
        if (!(await ev(`!!document.querySelector('#nextInline')`))) await click('#nextBtn');
        await sleep(500);
        const dr2 = JSON.parse(await ev(`JSON.stringify({ pos: (document.querySelector('#pos') || {}).textContent || '', opts: document.querySelectorAll('#stage .opt').length })`));
        ok(dr2.pos !== dr0.pos && dr2.opts > 0, 'drill: next question advances', dr0.pos + ' -> ' + dr2.pos);
      }
    }
    ok(errs.length === 0, 'drill: no console errors', errs.slice(0, 3).join(' ;; '));

    // B5 mn/statistics: 目录跳转 + 图片放大
    await nav('mn/statistics.html', 1800);
    const mn0 = JSON.parse(await ev(`JSON.stringify({ links: document.querySelectorAll('.sidebar a[href^="#"]').length, figs: document.querySelectorAll('.fig img').length, hasNav: !!document.querySelector('.docnav, #docnav') })`));
    ok(mn0.links > 0, 'mn/statistics: sidebar TOC links present', JSON.stringify(mn0));
    if (mn0.links > 1) {
      await ev(`(() => { const a = document.querySelectorAll('.sidebar a[href^="#"]')[2]; a.click(); return true; })()`);
      await sleep(700);
      const mn1 = JSON.parse(await ev(`JSON.stringify({ hash: location.hash, y: Math.round(window.scrollY) })`));
      ok(/^#/.test(mn1.hash) && mn1.y > 50, 'mn/statistics: TOC click jumps to chapter', JSON.stringify(mn1));
    }
    if (mn0.figs > 0) {
      await ev(`(() => { const im = document.querySelector('.fig img'); im.loading = 'eager'; im.scrollIntoView({ block: 'center' }); return true; })()`);
      await sleep(900);
      await ev(`(() => { const im = document.querySelector('.fig img'); im.click(); return true; })()`);
      await sleep(450);
      const fz1 = JSON.parse(await ev(`JSON.stringify({ open: !!document.querySelector('#figzoom'), lock: document.body.classList.contains('fz-open'), img: !!document.querySelector('#figzoom img') })`));
      ok(fz1.open && fz1.img && fz1.lock, 'mn/statistics: figure click opens zoom overlay', JSON.stringify(fz1));
      await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      await sleep(350);
      const fz2 = JSON.parse(await ev(`JSON.stringify({ open: !!document.querySelector('#figzoom'), lock: document.body.classList.contains('fz-open') })`));
      ok(!fz2.open && !fz2.lock, 'mn/statistics: Escape closes zoom overlay', JSON.stringify(fz2));
    }
    ok(errs.length === 0, 'mn/statistics: no console errors', errs.slice(0, 3).join(' ;; '));

    // B6 search
    await nav('search.html?q=' + encodeURIComponent('休克'), 1500);
    const sr = JSON.parse(await ev(`JSON.stringify({ input: (document.querySelector('#ksInput') || {}).value || '', items: document.querySelectorAll('#ksList .ks-item, #ksList > *').length, text: ((document.querySelector('#ksList') || {}).innerText || '').slice(0, 60) })`));
    ok(sr.input === '休克' && sr.items > 0, 'search: query echoed and results rendered', JSON.stringify({ input: sr.input, items: sr.items }));
    ok(errs.length === 0, 'search: no console errors', errs.slice(0, 3).join(' ;; '));

    // ================= C. 移动端交互流程 =================
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await nav('index.html', 1700);
    const m0 = JSON.parse(await ev(`(() => { const mb = document.querySelector('[data-menu-btn]'); const tb = document.querySelector('.tabbar'); const ball = document.querySelector('#aistBall'); const br = ball ? ball.getBoundingClientRect() : null; const tr = tb ? tb.getBoundingClientRect() : null; return JSON.stringify({ menu: !!mb, tabbar: !!tb, tabs: tb ? tb.querySelectorAll('.tb').length : 0, ballBottom: br ? Math.round(window.innerHeight - br.bottom) : -1, tabTop: tr ? Math.round(window.innerHeight - tr.top) : -1, sw: document.documentElement.scrollWidth, iw: window.innerWidth }); })()`));
    ok(m0.menu && m0.tabbar && m0.tabs === 5, 'mobile index: menu button + 5-tab tabbar', JSON.stringify(m0));
    ok(m0.ballBottom >= m0.tabTop, 'mobile index: AI ball sits above tabbar', JSON.stringify({ ballBottom: m0.ballBottom, tabTop: m0.tabTop }));
    await click('[data-menu-btn]');
    await sleep(350);
    const m1 = JSON.parse(await ev(`(() => { const n = document.querySelector('#site-nav'); const s = document.querySelector('.nav-scrim'); return JSON.stringify({ open: !!(n && n.classList.contains('open')), scrim: !!(s && s.classList.contains('on')), lock: document.body.classList.contains('nav-lock'), exp: (document.querySelector('[data-menu-btn]') || {}).getAttribute ? document.querySelector('[data-menu-btn]').getAttribute('aria-expanded') : '' }); })()`));
    ok(m1.open && m1.scrim && m1.lock && m1.exp === 'true', 'mobile: menu opens with scrim + scroll lock', JSON.stringify(m1));
    await click('.nav-scrim');
    await sleep(350);
    const m2 = JSON.parse(await ev(`(() => { const n = document.querySelector('#site-nav'); return JSON.stringify({ open: !!(n && n.classList.contains('open')), lock: document.body.classList.contains('nav-lock') }); })()`));
    ok(!m2.open && !m2.lock, 'mobile: scrim click closes menu', JSON.stringify(m2));
    ok(errs.length === 0, 'mobile index: no console errors', errs.slice(0, 3).join(' ;; '));

    // 移动端刷题作答
    await nav('drill.html?s=cardiology', 1800);
    const md0 = JSON.parse(await ev(`JSON.stringify({ opts: document.querySelectorAll('#stage .opt').length, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`));
    if (md0.opts > 0) {
      await click('#stage .opt');
      await sleep(450);
      const md1 = JSON.parse(await ev(`JSON.stringify({ marked: document.querySelectorAll('#stage .opt.ok, #stage .opt.bad').length, exp: !!document.querySelector('#stage .exp'), sw: document.documentElement.scrollWidth, iw: window.innerWidth, nextVisible: (() => { const b = document.querySelector('#nextInline') || document.querySelector('#nextBtn'); if (!b) return false; const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0; })() })`));
      ok(md1.marked > 0 && md1.exp && md1.nextVisible, 'mobile drill: answer + explanation + next visible', JSON.stringify(md1));
      ok(md1.sw <= md1.iw + 1, 'mobile drill: no overflow after answering', md1.sw + '>' + md1.iw);
    } else ok(false, 'mobile drill: options rendered', JSON.stringify(md0));
    ok(errs.length === 0, 'mobile drill: no console errors', errs.slice(0, 3).join(' ;; '));

    // 移动端速记页
    await nav('mn/cardiology.html', 1600);
    const mm0 = JSON.parse(await ev(`JSON.stringify({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, text: (document.body.innerText || '').length, mobileNav: !!document.querySelector('.mobile-nav, .mn-nav, [data-mn-toggle]'), docnav: !!document.querySelector('.docnav, #docnav, [class*="dn-"]') })`));
    ok(mm0.sw <= mm0.iw + 1 && mm0.text > 1000, 'mobile mn/cardiology: renders without overflow', JSON.stringify(mm0));
    ok(errs.length === 0, 'mobile mn: no console errors', errs.slice(0, 3).join(' ;; '));

    console.log('UX AUDIT PASS ' + pass + ' / FAIL ' + fail);
    if (fail) process.exitCode = 1;
  } catch (e) {
    console.log('ERROR ' + (e && e.stack || e));
    process.exitCode = 1;
  } finally {
    try { if (ws) ws.close(); } catch (e) {}
    try { proc.kill(); } catch (e) {}
    srv.close();
  }
})();
