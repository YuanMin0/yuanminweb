/* 截取内测欢迎页动画的多个时间点（本地调试用）
   每个时间点单独开一次页面，避免连续截图造成的累积延迟
   用法: node _tools/bw_shots.js
   前提: 本地静态服务 127.0.0.1:8765 + Edge 调试端口 9222
*/
const http = require('http');
const fs = require('fs');
const path = require('path');

const DBG = 'http://127.0.0.1:9222';
const PAGE = 'http://127.0.0.1:8765/index.html?bwtest=1';
const OUT = path.join(__dirname, '_shots');
const MOBILE = process.argv.includes('--mobile');
const MARKS = process.argv.slice(2).filter((x) => !x.startsWith('--')).map(Number).length
  ? process.argv.slice(2).filter((x) => !x.startsWith('--')).map(Number)
  : [280, 900, 2400, 4250, 4400, 4560, 4720, 4900, 5300];

function getJSON(url, method) {
  return new Promise((res, rej) => {
    const u = new URL(url);
    const r = http.request({
      hostname: u.hostname, port: u.port, path: u.pathname + u.search,
      method: method || 'GET'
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

async function shoot(ms) {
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
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: MOBILE ? 390 : 1280,
    height: MOBILE ? 844 : 800,
    deviceScaleFactor: 1,
    mobile: MOBILE
  });
  await send('Page.navigate', { url: PAGE });

  /* 等页面自己记录的时间原点，用页面内时钟校准，避免轮询延迟 */
  for (let i = 0; i < 120; i++) {
    const r = await send('Runtime.evaluate', {
      expression: "typeof window.__bwStart === 'number' ? window.__bwStart : 0",
      returnByValue: true
    });
    if (r.result && r.result.value) break;
    await sleep(30);
  }

  /* 在页面内等到目标时刻，返回真实经过时间 */
  const waited = await send('Runtime.evaluate', {
    expression: `new Promise(function(res){
      var wait = Math.max(0, ${ms} - (performance.now() - window.__bwStart));
      setTimeout(function(){ res(Math.round(performance.now() - window.__bwStart)); }, wait);
    })`,
    awaitPromise: true,
    returnByValue: true
  });
  const actual = waited.result && waited.result.value;

  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const file = path.join(OUT, 'bw_' + String(ms).padStart(5, '0') + '.png');
  fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
  console.log('  target +' + ms + 'ms  实际 +' + actual + 'ms ->', path.basename(file));

  const state = await send('Runtime.evaluate', {
    expression: `(function(){
      var m = document.getElementById('bwMask');
      if (!m) return { mask: 'gone' };
      var els = document.querySelectorAll('.bw-el');
      return {
        mask: m.className,
        now: Math.round(performance.now() - window.__bwStart),
        items: Array.prototype.map.call(els, function(e){
          var anims = e.getAnimations().map(function(a){
            return (a.transitionProperty || '?') + ':' + Math.round(a.currentTime || 0) + ':' + a.playState;
          });
          return e.className.replace('bw-el ','') + ' [' + anims.join(' ') + ']';
        })
      };
    })()`,
    returnByValue: true
  });
  console.log('   state:', JSON.stringify(state.result.value));

  await send('Target.closeTarget', { targetId: target.id }).catch(() => {});
  ws.close();
}

(async () => {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  for (const ms of MARKS) await shoot(ms);
  console.log('done');
  process.exit(0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
