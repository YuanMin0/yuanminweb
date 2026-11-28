/* ==========================================================================
   POST /api/auth/logout  → 撤销会话并清 Cookie
   ========================================================================== */

import { ok, preflight } from '../../_lib/http.js';
import { currentUser } from '../../_lib/session.js';

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestPost({ request, env }) {
  const me = await currentUser(request, env);
  if (me && env.DB) {
    await env.DB.prepare('DELETE FROM sessions WHERE sid = ?').bind(me.sid).run();
  }
  const res = ok(request, env, {});
  res.headers.set('set-cookie',
    'ml_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0');
  return res;
}
