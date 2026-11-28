/* ==========================================================================
   POST /api/auth/register
   入参 { email, password, nickname? }
   行为：创建未激活账号 + 发送邮箱验证码
   ========================================================================== */

import {
  ok, fail, preflight, normEmail, EMAIL_RE,
  clientIp, rateLimit, randHex, randCode
} from '../../_lib/http.js';
import { hashPassword, passwordProblem } from '../../_lib/pass.js';
import { sendCodeMail } from '../../_lib/mail.js';

const TTL_SEC = 600;

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return fail(request, env, '服务未配置数据库', 500);
  if (!env.AUTH_SECRET) return fail(request, env, '服务未配置密钥', 500);

  let body;
  try { body = await request.json(); } catch (e) { return fail(request, env, '请求格式错误'); }

  const email = normEmail(body && body.email);
  const password = String((body && body.password) || '');
  const nickname = String((body && body.nickname) || '').trim().slice(0, 20);

  if (!EMAIL_RE.test(email)) return fail(request, env, '邮箱格式不正确');
  const pwErr = passwordProblem(password);
  if (pwErr) return fail(request, env, pwErr);

  const ip = clientIp(request);
  const now = Date.now();

  /* 限流：同一 IP 每小时最多注册 10 次 */
  const rl = await rateLimit(env.DB, 'reg:' + ip, 10, 3600);
  if (!rl.allowed) return fail(request, env, '注册过于频繁，请稍后再试', 429);

  const exist = await env.DB.prepare(
    'SELECT id, email_verified FROM users WHERE email = ?'
  ).bind(email).first();

  if (exist && exist.email_verified) {
    return fail(request, env, '该邮箱已注册，请直接登录', 409);
  }

  const passHash = await hashPassword(password, env);

  if (exist) {
    /* 之前注册过但没激活：更新密码与昵称，重发验证码 */
    await env.DB.prepare(
      'UPDATE users SET pass_hash = ?, nickname = COALESCE(NULLIF(?, \'\'), nickname), updated_at = ? WHERE id = ?'
    ).bind(passHash, nickname, now, exist.id).run();
  } else {
    const id = 'u_' + randHex(12);
    await env.DB.prepare(
      'INSERT INTO users (id, email, pass_hash, email_verified, nickname, created_at) VALUES (?, ?, ?, 0, ?, ?)'
    ).bind(id, email, passHash, nickname || email.split('@')[0].slice(0, 20), now).run();
  }

  const code = randCode();
  await env.DB.prepare(
    'INSERT INTO codes (email, purpose, code, exp, tries, sent_at, ip) VALUES (?, \'register\', ?, ?, 0, ?, ?) ' +
    'ON CONFLICT(email, purpose) DO UPDATE SET code = excluded.code, exp = excluded.exp, ' +
    'tries = 0, sent_at = excluded.sent_at, ip = excluded.ip'
  ).bind(email, code, now + TTL_SEC * 1000, now, ip).run();

  const siteName = env.SITE_NAME || 'MediLearn';
  try {
    await sendCodeMail(env, email, code, TTL_SEC / 60, siteName);
  } catch (e) {
    return fail(request, env, '验证码发送失败：' + String(e.message || e).slice(0, 120), 502);
  }

  const payload = { ttl: TTL_SEC, next: 'verify' };
  if (env.DEV_ECHO === '1') payload.devCode = code;
  return ok(request, env, payload);
}
