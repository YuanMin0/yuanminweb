// 可访问性 / 深色主题 / 减少动效 审计
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9671, HTTP_PORT = 8821;
const PROF = path.join(__dirname, '_a11y_prof_' + Date.now());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(cond, name, extra) { if (cond) pass++; else fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (cond || !extra ? '' : ' | ' + extra)); }
function info(s) { console.log('INFO ' + s); }
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(ROOT, p), (e, buf) => {
    if (e) { res.statusCode = 404; return res.end('nf'); }
    res.setHeader('content-type', MIME[path.extname(p).toLowerCase()] || 'application/octet-stream');
    res.end(buf);
  });
});
const INJECT = `(() => {
  try { localStorage.setItem('medilearn.auth.v1', JSON.stringify({ ts: Date.now(), exp: Date.now() + 30 * 86400000, sig: 'test' })); } catch (e) {}
  try { if (navigator.serviceWorker && navigator.serviceWorker.register) navigator.serviceWorker.register = function () { return Promise.resolve({}); }; } catch (e) {}
  const orig = window.fetch.bind(window);
  const J = (o) => Promise.resolve(new Response(JSON.stringify(Object.assign({ ok: true }, o)), { status: 200, headers: { 'content-type': 'application/json' } }));
  window.fetch = function (url, opt) {
    const u = String(url);
    if (u.indexOf('/api/') < 0) return orig(url, opt);
    if (u.indexOf('/api/auth/me') >= 0) return J({ user: { id: 'u1', email: 'u1@example.com', nickname: '小姚', avatar: '', bio: '', realNameAt: Date.now(), prefs: { theme: 'auto', lang: 'zh-CN', tz: 'Asia/Shanghai' } } });
    if (u.indexOf('/api/sync') >= 0) return J({ data: {}, ts: {} });
    if (u.indexOf('/api/ai/study') >= 0) return J({ enabled: true, limit: 20, used: 2, remaining: 18, unlimited: false, history: [], memory: [], subjects: [], profile: { nick: '', stage: '', goal: '', style: 'std', mnemonic: false, example: false, focus: '' }, portrait: { learned: 0, wrong: 0, weakSubjects: [], weakPoints: [] }, wrong: [], wrongTotal: 0, wrongClearedAt: 0, stat: null, statTs: 0 });
    return J({});
  };
})();`;
function getJSON(url) { return new Promise((res, rej) => { http.get(url, (r) => { let s = ''; r.on('data', (d) => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(e); } }); }).on('error', rej); }); }
(async () => {
  await new Promise((r) => srv.listen(HTTP_PORT, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + HTTP_PORT + '/';
  const proc = spawn(EDGE, ['--headless=new', '--remote-debugging-port=' + PORT, '--user-data-dir=' + PROF, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
  let ws;
  try {
    let ver = null;
    for (let i = 0; i < 40; i++) { try { ver = await getJSON('http://127.0.0.1:' + PORT + '/json/version'); break; } catch (e) { await sleep(250); } }
    const tgt = (await getJSON('http://127.0.0.1:' + PORT + '/json/list')).find((t) => t.type === 'page');
    ws = new WebSocket(tgt.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0; const pend = new Map();
    ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    async function ev(expr) { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true, userGesture: true }); if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 300)); return r.result && r.result.result ? r.result.result.value : undefined; }
    async function shot(name) { const m = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(__dirname, name), Buffer.from(m.result.data, 'base64')); }
    await send('Page.enable'); await send('Runtime.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', { source: INJECT });
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

    const PAGES = ['index.html', 'subjects.html', 'subject.html?s=cardiology', 'drill.html?s=cardiology', 'mn/cardiology.html', 'mn/statistics.html', 'ai.html', 'bank.html', 'wrongbook.html', 'favorites.html', 'search.html', 'knowledge.html', 'materials.html', 'download.html', 'settings.html', 'about.html', 'guide.html', 'fitness/index.html', 'fitness/exercise.html', 'fitness/nutrition.html', 'fitness/ai.html', 'cardiology-dati.html'];
    const totals = { noAlt: 0, noBtnName: 0, noLinkName: 0, noInputLabel: 0, dupId: 0 };
    for (const p of PAGES) {
      await send('Page.navigate', { url: BASE + p + (p.indexOf('?') >= 0 ? '&' : '?') + '_a=' + Date.now() });
      await sleep(1500);
      const d = JSON.parse(await ev(`(() => {
        const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
        const noAlt = Array.from(document.querySelectorAll('img[src]')).filter(im => vis(im) && !im.hasAttribute('alt')).map(im => (im.getAttribute('src') || '').slice(0, 60));
        const noBtn = Array.from(document.querySelectorAll('button')).filter(b => vis(b) && !(b.textContent || '').trim() && !b.getAttribute('aria-label') && !b.getAttribute('title')).map(b => (b.id || b.className || 'btn').toString().slice(0, 40));
        const noLink = Array.from(document.querySelectorAll('a[href]')).filter(a => vis(a) && !(a.textContent || '').trim() && !a.getAttribute('aria-label') && !a.getAttribute('title')).map(a => (a.getAttribute('href') || '').slice(0, 40));
        const noInput = Array.from(document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select')).filter(el => vis(el) && !el.getAttribute('aria-label') && !el.getAttribute('title') && !el.getAttribute('placeholder') && !(el.id && document.querySelector('label[for="' + el.id + '"]')) && !el.closest('label')).map(el => (el.id || el.name || el.tagName).toString().slice(0, 40));
        const seen = {}, dups = [];
        document.querySelectorAll('[id]').forEach(el => { const k = el.id; if (!k) return; if (seen[k]) { if (dups.indexOf(k) < 0) dups.push(k); } else seen[k] = 1; });
        return JSON.stringify({ noAlt, noBtn, noLink, noInput, dups });
      })()`));
      totals.noAlt += d.noAlt.length; totals.noBtnName += d.noBtn.length; totals.noLinkName += d.noLink.length; totals.noInputLabel += d.noInput.length; totals.dupId += d.dups.length;
      const probs = [];
      if (d.noAlt.length) probs.push('img无alt=' + d.noAlt.slice(0, 4).join(','));
      if (d.noBtn.length) probs.push('按钮无名称=' + d.noBtn.slice(0, 4).join(','));
      if (d.noLink.length) probs.push('链接无名称=' + d.noLink.slice(0, 4).join(','));
      if (d.noInput.length) probs.push('输入无标签=' + d.noInput.slice(0, 4).join(','));
      if (d.dups.length) probs.push('重复id=' + d.dups.slice(0, 4).join(','));
      info('[a11y] ' + p + (probs.length ? ' :: ' + probs.join(' | ') : ' OK'));
    }
    ok(totals.noBtnName === 0, 'a11y: all visible buttons have accessible names', 'count=' + totals.noBtnName);
    ok(totals.noLinkName === 0, 'a11y: all visible links have accessible names', 'count=' + totals.noLinkName);
    ok(totals.dupId === 0, 'a11y: no duplicate element ids', 'count=' + totals.dupId);
    info('a11y totals ' + JSON.stringify(totals));

    // 移动端点击热区（可见按钮中尺寸过小的数量）
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    for (const p of ['index.html', 'drill.html?s=cardiology', 'mn/cardiology.html']) {
      await send('Page.navigate', { url: BASE + p + (p.indexOf('?') >= 0 ? '&' : '?') + '_a=' + Date.now() });
      await sleep(1600);
      const small = JSON.parse(await ev(`(() => {
        const out = [];
        document.querySelectorAll('button, a[href], [role="button"]').forEach(el => {
          const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
          if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || cs.display === 'none') return;
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          if (r.height < 28 || r.width < 28) out.push(((el.id || el.className || el.tagName) + '').slice(0, 32) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
        });
        return JSON.stringify(out.slice(0, 8));
      })()`));
      info('[tap] ' + p + ' small targets(visible first screen)=' + small.length + (small.length ? ' :: ' + small.join(' , ') : ''));
    }

    // 减少动效模式：.rv 立即可见、无运行中动画
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
    await send('Page.navigate', { url: BASE + 'index.html?_rm=' + Date.now() });
    await sleep(1700);
    const rm = JSON.parse(await ev(`(() => { const rvs = Array.from(document.querySelectorAll('.rv')); const hidden = rvs.filter(el => parseFloat(getComputedStyle(el).opacity) < 0.99).length; const run = (document.getAnimations ? document.getAnimations().filter(a => a.playState === 'running').length : -1); return JSON.stringify({ rv: rvs.length, hidden, run }); })()`));
    ok(rm.hidden === 0, 'reduced-motion: all .rv visible immediately', JSON.stringify(rm));
    ok(rm.run === 0, 'reduced-motion: no running animations', JSON.stringify(rm));
    await send('Emulation.setEmulatedMedia', { features: [] });

    // 深色主题：对比度 + 截图
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await ev(`(() => { localStorage.setItem('medilearn.theme', 'dark'); return true; })()`);
    await send('Page.navigate', { url: BASE + 'index.html?_dark=' + Date.now() });
    await sleep(1800);
    await ev(`(() => { document.querySelectorAll('.rn-mask,.rn-wrap,.rn-modal,.pwa-bar,.cl-mask').forEach(x => x.remove()); return true; })()`);
    await sleep(200);
    const dark = JSON.parse(await ev(`(() => {
      function lum(c) { const m = c.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/); if (!m) return -1; return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255; }
      const b = getComputedStyle(document.body);
      const h = document.querySelector('h1, .hero h1'); const hc = h ? getComputedStyle(h) : null;
      const card = document.querySelector('.subj-card, .tile, .card'); const cc = card ? getComputedStyle(card) : null;
      return JSON.stringify({ theme: document.documentElement.getAttribute('data-theme'), bodyBgLum: +lum(b.backgroundColor).toFixed(2), bodyColorLum: +lum(b.color).toFixed(2), h1ColorLum: hc ? +lum(hc.color).toFixed(2) : -1, cardBg: cc ? cc.backgroundColor : '' });
    })()`));
    ok(dark.theme === 'dark' && dark.bodyBgLum >= 0 && dark.bodyBgLum < 0.25 && dark.bodyColorLum > 0.7 && (dark.h1ColorLum < 0 || dark.h1ColorLum > 0.7), 'dark theme: dark bg + light text', JSON.stringify(dark));
    await shot('_dark_index_desktop.png');
    await ev(`(() => { localStorage.setItem('medilearn.theme', 'light'); return true; })()`);

    console.log('A11Y AUDIT PASS ' + pass + ' / FAIL ' + fail);
    if (fail) process.exitCode = 1;
  } catch (e) { console.log('ERROR ' + (e && e.stack || e)); process.exitCode = 1; }
  finally { try { if (ws) ws.close(); } catch (e) {} try { proc.kill(); } catch (e) {} srv.close(); }
})();
