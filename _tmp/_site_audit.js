// 全站运行时审计：桌面(1280) + 移动(390) 遍历主要页面，抓控制台报错 / 未捕获异常 / 404 / 横向溢出 / 破图
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9661;
const HTTP_PORT = 8811;
const PROF = path.join(__dirname, '_siteaudit_prof_' + Date.now());
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PAGES = [
  ['index.html', 1800],
  ['subjects.html', 1600],
  ['subject.html?s=cardiology', 1800],
  ['drill.html?s=cardiology', 1800],
  ['mn/index.html', 1500],
  ['mn/cardiology.html', 1500],
  ['mn/statistics.html', 1600],
  ['ai.html', 1800],
  ['bank.html', 1800],
  ['wrongbook.html', 1600],
  ['favorites.html', 1500],
  ['search.html', 1500],
  ['knowledge.html', 1600],
  ['materials.html', 1600],
  ['download.html', 1400],
  ['about.html', 1300],
  ['guide.html', 1400],
  ['settings.html', 1600],
  ['login.html', 1300],
  ['mind.html', 1600],
  ['start.html', 1400],
  ['privacy.html', 1200],
  ['cardiology-dati.html', 1800],
  ['statistics-dati.html', 1800],
  ['exam5/index.html', 1500],
  ['reader/cardiology/cardio-notebook.html', 1600],
  ['fitness/index.html', 1700],
  ['fitness/ai.html', 1600],
  ['fitness/exercise.html', 1700],
  ['fitness/nutrition.html', 1500],
  ['fitness/plan.html', 1600],
  ['fitness/progress.html', 1600],
  ['fitness/principles.html', 1500],
  ['fitness/settings.html', 1500],
];

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
const missing = [];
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

const MOCK = `(() => {
  try { localStorage.setItem('medilearn.auth.v1', JSON.stringify({ ts: Date.now(), exp: Date.now() + 30 * 86400000, sig: 'test' })); } catch (e) {}
  try { if (navigator.serviceWorker && navigator.serviceWorker.register) navigator.serviceWorker.register = function () { return Promise.resolve({}); }; } catch (e) {}
  const orig = window.fetch.bind(window);
  const J = (o) => Promise.resolve(new Response(JSON.stringify(Object.assign({ ok: true }, o)), { status: 200, headers: { 'content-type': 'application/json' } }));
  window.fetch = function (url, opt) {
    const u = String(url);
    if (u.indexOf('/api/') < 0) return orig(url, opt);
    if (u.indexOf('/api/auth/me') >= 0) return J({ user: { id: 'u1', email: 'u1@example.com', nickname: '小姚', avatar: '', bio: '', realNameAt: Date.now(), prefs: { theme: 'auto', lang: 'zh-CN', tz: 'Asia/Shanghai' } } });
    if (u.indexOf('/api/sync') >= 0) return J({ data: {}, ts: {} });
    if (u.indexOf('/api/ai/study') >= 0) {
      let body = null; try { body = opt && opt.body ? JSON.parse(opt.body) : null; } catch (e) {}
      if (!body || (opt && opt.method === 'GET')) return J({ enabled: true, limit: 20, used: 2, remaining: 18, unlimited: false, history: [], memory: [], subjects: [], profile: { nick: '', stage: '', goal: '', style: 'std', mnemonic: false, example: false, focus: '' }, portrait: { learned: 0, wrong: 0, weakSubjects: [], weakPoints: [] }, wrong: [], wrongTotal: 0, wrongClearedAt: 0, stat: null, statTs: 0 });
      return J({ mode: (body && body.mode) || 'qa', answer: '测试回答', tips: [], followups: [], refs: [], remembered: [], items: [], limit: 20, used: 3, remaining: 17, unlimited: false });
    }
    if (u.indexOf('/api/ai/coach') >= 0) return J({ answer: '测试', facts: {}, tips: [] });
    if (u.indexOf('/api/auth/') >= 0 || u.indexOf('/api/admin/') >= 0 || u.indexOf('/api/comments') >= 0 || u.indexOf('/api/activity') >= 0) return J({});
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
    let cur = { errors: [], fails: [], status: [] };
    ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
      if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
        const t = (m.params.args || []).map((a) => a.value != null ? String(a.value) : (a.description || a.type || '')).join(' ').slice(0, 300);
        cur.errors.push(t);
      } else if (m.method === 'Runtime.exceptionThrown') {
        const d = m.params.exceptionDetails || {};
        cur.errors.push('EXC ' + ((d.exception && (d.exception.description || d.exception.value)) || d.text || '').toString().slice(0, 300));
      } else if (m.method === 'Network.responseReceived') {
        const r = m.params.response;
        if (r.status >= 400 && r.url.indexOf('/api/') < 0) cur.status.push(r.status + ' ' + r.url.replace(BASE, '').slice(0, 140));
      } else if (m.method === 'Network.loadingFailed') {
        const e = m.params;
        if (e.errorText && e.errorText !== 'net::ERR_ABORTED') cur.fails.push(e.errorText + ' ' + (e.requestId || ''));
      }
    });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    async function ev(expr) {
      const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.result && r.result.exceptionDetails) return { __err: JSON.stringify(r.result.exceptionDetails).slice(0, 300) };
      return r.result && r.result.result ? r.result.result.value : undefined;
    }
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', { source: MOCK });

    const results = [];
    for (const vp of [{ name: 'desktop', width: 1280, height: 900, mobile: false }, { name: 'mobile', width: 390, height: 844, mobile: true }]) {
      await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
      if (vp.mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
      else await send('Emulation.setTouchEmulationEnabled', { enabled: false });
      for (const [p, wait] of PAGES) {
        cur = { errors: [], fails: [], status: [] };
        await send('Page.navigate', { url: BASE + p + (p.indexOf('?') >= 0 ? '&' : '?') + '_audit=' + Date.now() });
        await sleep(wait);
        // 滚动到底再回顶，触发懒加载
        await ev(`(() => { const d = document.documentElement; window.scrollTo(0, d.scrollHeight); return true; })()`);
        await sleep(450);
        await ev(`(() => { window.scrollTo(0, 0); return true; })()`);
        await sleep(200);
        const info = await ev(`(() => {
          const iw = window.innerWidth;
          const de = document.documentElement;
          const sw = Math.max(de.scrollWidth, document.body ? document.body.scrollWidth : 0);
          function scrollableAncestor(el) {
            let n = el.parentElement;
            while (n && n !== document.body && n !== de) {
              const cs = getComputedStyle(n);
              if (/(auto|scroll|hidden)/.test(cs.overflowX) && n.scrollWidth > n.clientWidth + 1) return true;
              n = n.parentElement;
            }
            return false;
          }
          const offenders = [];
          if (sw > iw + 1) {
            const all = document.querySelectorAll('body *');
            for (let i = 0; i < all.length && offenders.length < 6; i++) {
              const el = all[i];
              const r = el.getBoundingClientRect();
              if (r.width < 2 || r.height < 2) continue;
              const cs = getComputedStyle(el);
              if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') continue;
              if (r.right > iw + 2 || r.left < -2) {
                if (scrollableAncestor(el)) continue;
                offenders.push((el.tagName.toLowerCase()) + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '') + '@' + Math.round(r.left) + '..' + Math.round(r.right));
              }
            }
          }
          const badImgs = [];
          const imgs = document.querySelectorAll('img');
          for (let i = 0; i < imgs.length; i++) {
            const im = imgs[i];
            if (im.complete && im.naturalWidth === 0 && im.getAttribute('src') && im.offsetParent !== null) badImgs.push((im.getAttribute('src') || '').slice(0, 100));
          }
          const p = document.querySelector('#aistPanel'); const ball = document.querySelector('#aistBall');
          return JSON.stringify({
            title: document.title, iw, sw, offenders, badImgs: badImgs.slice(0, 5),
            textLen: (document.body ? document.body.innerText.trim().length : 0),
            aist: !!(p || ball), hscroll: sw > iw + 1
          });
        })()`);
        let d = info;
        if (typeof info === 'string') { try { d = JSON.parse(info); } catch (e) { d = { __err: info }; } }
        const rec = { vp: vp.name, page: p, ...d, errors: cur.errors.slice(0, 6), status: cur.status.slice(0, 6), fails: cur.fails.slice(0, 4) };
        results.push(rec);
        const bad = [];
        if (d.hscroll) bad.push('OVERFLOW sw=' + d.sw + ' iw=' + d.iw + ' ' + (d.offenders || []).join(' | '));
        if (d.badImgs && d.badImgs.length) bad.push('BADIMG ' + d.badImgs.join(' , '));
        if (rec.errors.length) bad.push('CONSOLE ' + rec.errors.join(' ;; '));
        if (rec.status.length) bad.push('HTTP ' + rec.status.join(' ;; '));
        if (!d.textLen) bad.push('EMPTY body');
        console.log((bad.length ? 'ISSUE ' : 'OK    ') + '[' + vp.name + '] ' + p + (bad.length ? ' :: ' + bad.join(' || ') : ''));
      }
    }
    fs.writeFileSync(path.join(__dirname, '_site_audit.json'), JSON.stringify(results, null, 1));
    const issues = results.filter((r) => r.hscroll || (r.badImgs && r.badImgs.length) || r.errors.length || r.status.length || !r.textLen);
    console.log('SITE AUDIT pages=' + results.length + ' issues=' + issues.length);
  } catch (e) {
    console.log('ERROR ' + (e && e.stack || e));
    process.exitCode = 1;
  } finally {
    try { if (ws) ws.close(); } catch (e) {}
    try { proc.kill(); } catch (e) {}
    srv.close();
  }
})();
