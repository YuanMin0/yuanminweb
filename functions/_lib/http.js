/* ==========================================================================
   响应与 CORS 工具
   ========================================================================== */

export function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extra
    }
  });
}

/** 允许的跨域来源：环境变量 ALLOWED_ORIGINS（逗号分隔）+ Capacitor 的 WebView */
export function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '')
    .split(',').map(s => s.trim()).filter(Boolean)
    .concat(['http://localhost', 'capacitor://localhost']);

  if (!origin) return {};                       // 同源请求无 Origin
  if (allowed.indexOf(origin) === -1) return {};
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-credentials': 'true',
    'access-control-allow-headers': 'content-type, authorization',
    'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS',
    'vary': 'Origin'
  };
}

export function preflight(request, env) {
  return new Response(null, { status: 204, headers: corsHeaders(request, env) });
}

export function withCors(res, request, env) {
  const h = corsHeaders(request, env);
  const out = new Response(res.body, res);
  Object.keys(h).forEach(k => out.headers.set(k, h[k]));
  return out;
}

export function fail(request, env, msg, status = 400) {
  return withCors(json({ ok: false, error: msg }, status), request, env);
}

export function ok(request, env, data = {}) {
  return withCors(json({ ok: true, ...data }), request, env);
}

/* ---------------- 校验 ---------------- */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normEmail(s) {
  return String(s || '').trim().toLowerCase();
}

/** 只接受 6 位数字 */
export function isCode(s) {
  return /^\d{6}$/.test(String(s || ''));
}

/** 简单 HTML 转义，用于邮件正文 */
export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** 随机十六进制串 */
export function randHex(bytes = 16) {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return Array.from(a).map(b => b.toString(16).padStart(2, '0')).join('');
}

/** 6 位数字验证码（用 crypto，不用 Math.random） */
export function randCode() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return String(a[0] % 1000000).padStart(6, '0');
}

/** 取客户端 IP */
export function clientIp(request) {
  return request.headers.get('CF-Connecting-IP')
    || request.headers.get('x-forwarded-for')?.split(',')[0].trim()
    || '0.0.0.0';
}

/* ---------------- 限流 ---------------- */

/**
 * 固定窗口计数。返回 { allowed, left, reset }
 * @param db  D1 绑定
 * @param key 限流键，如 "code:mail:a@b.com"
 * @param limit 窗口内允许次数
 * @param windowSec 窗口长度（秒）
 */
export async function rateLimit(db, key, limit, windowSec) {
  const now = Date.now();
  const row = await db.prepare('SELECT n, reset FROM rate WHERE k = ?').bind(key).first();
  if (!row || now > row.reset) {
    await db.prepare('INSERT INTO rate (k, n, reset) VALUES (?, 1, ?) ' +
      'ON CONFLICT(k) DO UPDATE SET n = 1, reset = excluded.reset')
      .bind(key, now + windowSec * 1000).run();
    return { allowed: true, left: limit - 1, reset: now + windowSec * 1000 };
  }
  if (row.n >= limit) {
    return { allowed: false, left: 0, reset: row.reset };
  }
  await db.prepare('UPDATE rate SET n = n + 1 WHERE k = ?').bind(key).run();
  return { allowed: true, left: limit - row.n - 1, reset: row.reset };
}
