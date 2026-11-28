/* ==========================================================================
   JWT（HS256）· 纯 Web Crypto，无依赖
   ========================================================================== */

function b64url(buf) {
  let s = '';
  const b = new Uint8Array(buf);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function unb64url(str) {
  const s = str.replace(/-/g, '+').replace(/_/g, '/');
  const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
  const bin = atob(s + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function key(secret) {
  return crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']
  );
}

/** 签发 */
export async function sign(payload, secret) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const p1 = b64url(new TextEncoder().encode(JSON.stringify(header)));
  const p2 = b64url(new TextEncoder().encode(JSON.stringify(payload)));
  const data = p1 + '.' + p2;
  const sig = await crypto.subtle.sign('HMAC', await key(secret), new TextEncoder().encode(data));
  return data + '.' + b64url(sig);
}

/** 校验，失败返回 null */
export async function verify(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const data = parts[0] + '.' + parts[1];
  try {
    const good = await crypto.subtle.verify(
      'HMAC', await key(secret), unb64url(parts[2]), new TextEncoder().encode(data)
    );
    if (!good) return null;
    const payload = JSON.parse(new TextDecoder().decode(unb64url(parts[1])));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}
