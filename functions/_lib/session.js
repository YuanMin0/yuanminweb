/* ==========================================================================
   会话解析：优先 Cookie（Web），其次 Authorization: Bearer（App / 跨域）
   ========================================================================== */

import { verify, sign } from './jwt.js';
import { randHex, clientIp } from './http.js';

export const SESSION_DAYS = 30;
export const COOKIE = 'ml_session';

/** 建会话并签发 JWT，返回 { token, exp, cookie } */
export async function issueSession(db, request, env, uid) {
  const now = Date.now();
  const sid = randHex(16);
  const exp = now + SESSION_DAYS * 86400000;

  await db.prepare(
    'INSERT INTO sessions (sid, uid, exp, ua, ip, ts) VALUES (?, ?, ?, ?, ?, ?)'
  ).bind(sid, uid, exp,
    (request.headers.get('User-Agent') || '').slice(0, 180),
    clientIp(request), now).run();

  const token = await sign({ sub: uid, sid, exp }, env.AUTH_SECRET);
  const cookie = `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}`;
  return { token, exp, cookie };
}

export function getToken(request) {
  const h = request.headers.get('Authorization') || '';
  if (h.startsWith('Bearer ')) return h.slice(7).trim();
  const c = request.headers.get('Cookie') || '';
  const m = /(?:^|;\s*)ml_session=([^;]+)/.exec(c);
  return m ? decodeURIComponent(m[1]) : '';
}

/**
 * 返回 { user, sid } 或 null
 * 会同时校验 JWT 签名与 D1 会话表（支持主动踢下线）
 */
export async function currentUser(request, env) {
  if (!env.DB || !env.AUTH_SECRET) return null;
  const token = getToken(request);
  if (!token) return null;

  const payload = await verify(token, env.AUTH_SECRET);
  if (!payload || !payload.sid) return null;

  const sess = await env.DB.prepare(
    'SELECT sid, uid, exp FROM sessions WHERE sid = ?'
  ).bind(payload.sid).first();
  if (!sess || Date.now() > sess.exp) return null;

  const user = await env.DB.prepare(
    'SELECT id, email, nickname, avatar_key, bio FROM users WHERE id = ?'
  ).bind(sess.uid).first();
  if (!user) return null;

  return { user, sid: sess.sid };
}

export function userView(u) {
  return {
    id: u.id,
    email: u.email,
    nickname: u.nickname || '',
    avatar: u.avatar_key ? '/avatars/' + u.avatar_key : '',
    bio: u.bio || ''
  };
}
