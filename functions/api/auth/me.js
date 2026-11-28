/* ==========================================================================
   GET /api/auth/me  → 当前登录用户
   未登录返回 { ok:true, user:null }（不报错，方便前端探测）
   ========================================================================== */

import { preflight, withCors } from '../../_lib/http.js';
import { currentUser, userView } from '../../_lib/session.js';

export async function onRequestOptions({ request, env }) {
  return preflight(request, env);
}

export async function onRequestGet({ request, env }) {
  const me = await currentUser(request, env);
  const body = JSON.stringify({
    ok: true,
    user: me ? userView(me.user) : null,
    server: true
  });
  return withCors(new Response(body, {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  }), request, env);
}
