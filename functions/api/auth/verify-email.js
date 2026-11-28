/* ==========================================================================
   POST /api/auth/verify-email
   入参 { email, code }
   行为：激活账号（email_verified = 1）并直接登录
   ========================================================================== */

import {
  fail, preflight, normEmail, EMAIL_RE, isCode, clientIp, rateLimit, withCors
} from '../../_lib/http.js';
import { issueSession, userView } from '../../_lib/session.js';

const MAX_TRIES = 5;

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return fail(request, env, '服务未配置数据库', 500);
  if (!env.AUTH_SECRET) return fail(request, env, '服务未配置密钥', 500);

  let body;
  try { body = await request.json(); } catch (e) { return fail(request, env, '请求格式错误'); }

  const email = normEmail(body && body.email);
  const code = String((body && body.code) || '').trim();
  if (!EMAIL_RE.test(email)) return fail(request, env, '邮箱格式不正确');
  if (!isCode(code)) return fail(request, env, '请输入 6 位数字验证码');

  const ip = clientIp(request);
  const rl = await rateLimit(env.DB, 'vmail:' + ip, 30, 3600);
  if (!rl.allowed) return fail(request, env, '尝试过于频繁，请稍后再试', 429);

  const row = await env.DB.prepare(
    'SELECT code, exp, tries FROM codes WHERE email = ? AND purpose = \'register\''
  ).bind(email).first();

  if (!row) return fail(request, env, '验证码已失效，请重新获取');
  if (Date.now() > row.exp) {
    await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'register\'').bind(email).run();
    return fail(request, env, '验证码已过期，请重新获取');
  }
  if (row.tries >= MAX_TRIES) {
    await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'register\'').bind(email).run();
    return fail(request, env, '尝试次数过多，请重新获取验证码');
  }
  if (row.code !== code) {
    await env.DB.prepare(
      'UPDATE codes SET tries = tries + 1 WHERE email = ? AND purpose = \'register\''
    ).bind(email).run();
    const left = MAX_TRIES - row.tries - 1;
    return fail(request, env, left > 0 ? `验证码不正确，还可尝试 ${left} 次` : '验证码不正确，请重新获取');
  }

  const user = await env.DB.prepare(
    'SELECT id, email, nickname, avatar_key, bio, email_verified FROM users WHERE email = ?'
  ).bind(email).first();
  if (!user) return fail(request, env, '账号不存在，请重新注册', 404);

  await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'register\'').bind(email).run();
  await env.DB.prepare(
    'UPDATE users SET email_verified = 1, updated_at = ? WHERE id = ?'
  ).bind(Date.now(), user.id).run();

  const s = await issueSession(env.DB, request, env, user.id);

  return withCors(new Response(JSON.stringify({
    ok: true,
    token: s.token,
    exp: s.exp,
    user: userView({ ...user, email_verified: 1 })
  }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'set-cookie': s.cookie
    }
  }), request, env);
}
