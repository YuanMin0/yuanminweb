/* ==========================================================================
   密码哈希 · PBKDF2-SHA256（Web Crypto，无依赖）
   存储格式：pbkdf2$<迭代次数>$<saltHex>$<hashHex>

   ⚠ 迭代次数说明
   Cloudflare Workers / Pages Functions 免费版有 10ms CPU 时间限制，
   迭代次数越高越安全，但越容易触发 CPU 超限。
   默认 5000 次（约 5–8ms）在免费额度内可跑；
   升级到 Workers 付费版（$5/月，30s CPU）后，
   把环境变量 PBKDF2_ITERS 调到 200000 会明显更安全。
   ========================================================================== */

const DEFAULT_ITERS = 5000;

function hex(buf) {
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function unhex(s) {
  const out = new Uint8Array(s.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(s.substr(i * 2, 2), 16);
  return out;
}

async function derive(password, salt, iters) {
  const k = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']
  );
  return crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: iters, hash: 'SHA-256' }, k, 256
  );
}

/** 生成哈希串 */
export async function hashPassword(password, env) {
  const iters = Math.max(1000, parseInt((env && env.PBKDF2_ITERS) || DEFAULT_ITERS, 10) || DEFAULT_ITERS);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const bits = await derive(password, salt, iters);
  return 'pbkdf2$' + iters + '$' + hex(salt) + '$' + hex(bits);
}

/** 校验密码（恒定时间比较，防时序攻击） */
export async function checkPassword(password, stored) {
  if (!stored || typeof stored !== 'string') return false;
  const parts = stored.split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
  const iters = parseInt(parts[1], 10);
  if (!iters || iters < 1) return false;
  const salt = unhex(parts[2]);
  const expect = parts[3];
  const bits = await derive(password, salt, iters);
  const got = hex(bits);
  if (got.length !== expect.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ expect.charCodeAt(i);
  return diff === 0;
}

/** 密码强度：至少 8 位，且不是纯数字/纯字母 */
export function passwordProblem(pw) {
  const s = String(pw || '');
  if (s.length < 8) return '密码至少 8 位';
  if (s.length > 72) return '密码最多 72 位';
  if (/^\d+$/.test(s)) return '密码不能是纯数字';
  if (/^[a-zA-Z]+$/.test(s)) return '密码不能是纯字母';
  return '';
}
