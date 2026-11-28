/* ==========================================================================
   POST /api/auth/reset-password
   入参 { email, code, password }
   行为：校验 reset 验证码 → 改密码 → 撤销该用户全部旧会话
   ========================================================================== */

import {
  ok, fail, preflight, normEmail, EMAIL_RE, isCode, clientIp, rateLimit
} from '../../_lib/http.js';
import { hashPassword, passwordProblem } from '../../_lib/pass.js';

const MAX_TRIES = 5;

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return fail(request, env, '服务未配置数据库', 500);

  let body;
  try { body = await request.json(); } catch (e) { return fail(request, env, '请求格式错误'); }

  const email = normEmail(body && body.email);
  const code = String((body && body.code) || '').trim();
  const password = String((body && body.password) || '');

  if (!EMAIL_RE.test(email)) return fail(request, env, '邮箱格式不正确');
  if (!isCode(code)) return fail(request, env, '请输入 6 位数字验证码');
  const pwErr = passwordProblem(password);
  if (pwErr) return fail(request, env, pwErr);

  const ip = clientIp(request);
  const rl = await rateLimit(env.DB, 'reset:' + ip, 20, 3600);
  if (!rl.allowed) return fail(request, env, '尝试过于频繁，请稍后再试', 429);

  const row = await env.DB.prepare(
    'SELECT code, exp, tries FROM codes WHERE email = ? AND purpose = \'reset\''
  ).bind(email).first();

  if (!row) return fail(request, env, '验证码已失效，请重新获取');
  if (Date.now() > row.exp) {
    await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'reset\'').bind(email).run();
    return fail(request, env, '验证码已过期，请重新获取');
  }
  if (row.tries >= MAX_TRIES) {
    await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'reset\'').bind(email).run();
    return fail(request, env, '尝试次数过多，请重新获取验证码');
  }
  if (row.code !== code) {
    await env.DB.prepare(
      'UPDATE codes SET tries = tries + 1 WHERE email = ? AND purpose = \'reset\''
    ).bind(email).run();
    return fail(request, env, '验证码不正确');
  }

  const user = await env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first();
  if (!user) return fail(request, env, '账号不存在', 404);

  const passHash = await hashPassword(password, env);
  await env.DB.prepare('UPDATE users SET pass_hash = ?, updated_at = ? WHERE id = ?')
    .bind(passHash, Date.now(), user.id).run();

  /* 改密后踢掉所有旧设备 */
  await env.DB.prepare('DELETE FROM sessions WHERE uid = ?').bind(user.id).run();
  await env.DB.prepare('DELETE FROM codes WHERE email = ? AND purpose = \'reset\'').bind(email).run();

  return ok(request, env, { reset: true });
}
