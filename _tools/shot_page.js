/* 打开指定 URL 截一张图（本地调试）
   用法: node _tools/shot_page.js <url> <out.png> [waitMs] [width] [height]
   前提: Edge 调试端口 9222
*/
const http = require('http');
const fs = require('fs');
const path = require('path');

const DBG = 'http://127.0.0.1:9222';

function getJSON(url, method) {
  return new Promise((res, rej) => {
    const u = new URL(url);
    const r = http.request({
      hostname: u.hostname, port: u.port, path: u.pathname + u.search, method: method || 'GET'
    }, (resp) => {
      let d = '';
      resp.on('data', c => d += c);
      resp.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } });
    });
    r.on('error', rej);
    r.end();
  });
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

(async () => {
  const url = process.argv[2];
  const out = process.argv[3] || path.join(__dirname, '_shot.png');
  const wait = Number(process.argv[4] || 2000);
  const W = Number(process.argv[5] || 1280);
  const H = Number(process.argv[6] || 800);
  if (!url) { console.log('usage: shot_page.js <url> <out.png> [waitMs]'); process.exit(1); }

  const target = await getJSON(DBG + '/json/new?' + encodeURIComponent('about:blank'), 'PUT');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    }
  });
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  const send = (method, params) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });

  await send('Page.enable');
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  /* 站内页面注册了 Service Worker，不绕过会一直截到旧版本 */
  try { await send('Network.setBypassServiceWorker', { bypass: true }); } catch (e) {}
  await send('Emulation.setDeviceMetricsOverride', {
    width: W, height: H, deviceScaleFactor: 1, mobile: W < 600
  });
  await send('Page.navigate', { url });

  /* 可选：在页面脚本执行前注入（例如伪造登录态绕过 guard），--init="localStorage.setItem(...)" */
  const initArg = process.argv.find((a) => a.startsWith('--init='));
  if (initArg) {
    await send('Page.addScriptToEvaluateOnNewDocument', { source: initArg.slice('--init='.length) });
    await send('Page.navigate', { url });
  }

  await sleep(wait);

  /* 可选：截图前在页面里执行一段 JS，例如 --eval="document.getElementById('lbBtn').click()" */
  const evalArg = process.argv.find((a) => a.startsWith('--eval='));
  if (evalArg) {
    const js = evalArg.slice('--eval='.length);
    const r = await send('Runtime.evaluate', {
      expression: js, awaitPromise: true, returnByValue: true
    });
    if (r.result && r.result.value !== undefined) {
      console.log('eval:', JSON.stringify(r.result.value));
    }
    await sleep(600);
  }

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('saved', out);
  await send('Target.closeTarget', { targetId: target.id }).catch(() => {});
  ws.close();
  process.exit(0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
