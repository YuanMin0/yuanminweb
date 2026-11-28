/* ==========================================================================
   POST /api/auth/send-code
   入参 { email, purpose: 'register' | 'reset' }
   用途：重发注册验证码 / 发送找回密码验证码
   ========================================================================== */

import {
  ok, fail, preflight, normEmail, EMAIL_RE,
  clientIp, rateLimit, randCode
} from '../../_lib/http.js';
import { sendCodeMail } from '../../_lib/mail.js';

const TTL_SEC = 600;
const COOLDOWN_SEC = 60;
const HOURLY_MAIL = 5;
const HOURLY_IP = 20;

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return fail(request, env, '服务未配置数据库', 500);
  if (!env.AUTH_SECRET) return fail(request, env, '服务未配置密钥', 500);

  let body;
  try { body = await request.json(); } catch (e) { return fail(request, env, '请求格式错误'); }

  const email = normEmail(body && body.email);
  const purpose = (body && body.purpose) === 'reset' ? 'reset' : 'register';

  if (!EMAIL_RE.test(email)) return fail(request, env, '邮箱格式不正确');

  const user = await env.DB.prepare(
    'SELECT id, email_verified FROM users WHERE email = ?'
  ).bind(email).first();

  if (purpose === 'register') {
    if (!user) return fail(request, env, '该邮箱尚未注册', 404);
    if (user.email_verified) return fail(request, env, '该邮箱已激活，请直接登录', 409);
  } else {
    if (!user || !user.email_verified) {
      /* 不暴露邮箱是否存在，统一话术 */
      return ok(request, env, { ttl: TTL_SEC, cooldown: COOLDOWN_SEC });
    }
  }

  const ip = clientIp(request);
  const now = Date.now();

  const last = await env.DB.prepare(
    'SELECT sent_at FROM codes WHERE email = ? AND purpose = ?'
  ).bind(email, purpose).first();
  if (last && now - last.sent_at < COOLDOWN_SEC * 1000) {
    const wait = Math.ceil((COOLDOWN_SEC * 1000 - (now - last.sent_at)) / 1000);
    return fail(request, env, `请 ${wait} 秒后再试`, 429);
  }

  const rMail = await rateLimit(env.DB, 'mail:' + purpose + ':' + email, HOURLY_MAIL, 3600);
  if (!rMail.allowed) return fail(request, env, '该邮箱请求过于频繁，请稍后再试', 429);
  const rIp = await rateLimit(env.DB, 'ip:' + ip, HOURLY_IP, 3600);
  if (!rIp.allowed) return fail(request, env, '请求过于频繁，请稍后再试', 429);

  const code = randCode();
  await env.DB.prepare(
    'INSERT INTO codes (email, purpose, code, exp, tries, sent_at, ip) VALUES (?, ?, ?, ?, 0, ?, ?) ' +
    'ON CONFLICT(email, purpose) DO UPDATE SET code = excluded.code, exp = excluded.exp, ' +
    'tries = 0, sent_at = excluded.sent_at, ip = excluded.ip'
  ).bind(email, purpose, code, now + TTL_SEC * 1000, now, ip).run();

  const siteName = env.SITE_NAME || 'MediLearn';
  try {
    await sendCodeMail(env, email, code, TTL_SEC / 60, siteName);
  } catch (e) {
    await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = ?')
      .bind(email, purpose).run();
    return fail(request, env, '验证码发送失败：' + String(e.message || e).slice(0, 120), 502);
  }

  const payload = { ttl: TTL_SEC, cooldown: COOLDOWN_SEC };
  if (env.DEV_ECHO === '1') payload.devCode = code;
  return ok(request, env, payload);
}
