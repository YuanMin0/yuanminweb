/* ==========================================================================
   POST /api/auth/login
   入参 { email, password }
   出参 { ok, token, exp, user }
   ========================================================================== */

import {
  fail, preflight, normEmail, EMAIL_RE, clientIp, rateLimit, withCors
} from '../../_lib/http.js';
import { checkPassword } from '../../_lib/pass.js';
import { issueSession, userView } from '../../_lib/session.js';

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
  if (!EMAIL_RE.test(email) || !password) return fail(request, env, '请输入邮箱和密码');

  const ip = clientIp(request);
  const rIp = await rateLimit(env.DB, 'login:ip:' + ip, 30, 3600);
  if (!rIp.allowed) return fail(request, env, '尝试过于频繁，请稍后再试', 429);
  const rMail = await rateLimit(env.DB, 'login:mail:' + email, 10, 3600);
  if (!rMail.allowed) return fail(request, env, '该账号尝试过于频繁，请稍后再试', 429);

  const user = await env.DB.prepare(
    'SELECT id, email, pass_hash, email_verified, nickname, avatar_key, bio FROM users WHERE email = ?'
  ).bind(email).first();

  /* 统一话术，避免暴露邮箱是否注册 */
  if (!user) return fail(request, env, '邮箱或密码不正确', 401);

  const okPw = await checkPassword(password, user.pass_hash);
  if (!okPw) return fail(request, env, '邮箱或密码不正确', 401);

  if (!user.email_verified) {
    return withCors(new Response(JSON.stringify({
      ok: false, error: '邮箱尚未验证', needVerify: true, email
    }), {
      status: 403,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
    }), request, env);
  }

  const s = await issueSession(env.DB, request, env, user.id);

  return withCors(new Response(JSON.stringify({
    ok: true,
    token: s.token,
    exp: s.exp,
    user: userView(user)
  }), {
    status: 200,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'set-cookie': s.cookie
    }
  }), request, env);
}
