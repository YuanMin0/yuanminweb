/* ==========================================================================
   邮件发送 · 支持 Resend / 阿里云邮件推送 / 本地回显
   配置任选其一：
     RESEND_API_KEY + MAIL_FROM         （Resend，海外通道）
     ALIYUN_AK_ID + ALIYUN_AK_SECRET + ALIYUN_FROM + ALIYUN_REGION（阿里云，国内送达好）
     DEV_ECHO=1                          （本地调试，不发信，验证码打到日志）
   ========================================================================== */

import { esc } from './http.js';

/* ---------------- 邮件正文 ---------------- */
function template(code, ttlMin, siteName) {
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5f7fb">
<div style="max-width:520px;margin:0 auto;padding:32px 20px;font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif">
  <div style="background:#fff;border-radius:14px;padding:32px 28px;border:1px solid #e6eaf0">
    <div style="font-size:17px;font-weight:700;color:#1f2328;margin-bottom:6px">${esc(siteName)} 登录验证</div>
    <div style="font-size:13px;color:#6b7480;margin-bottom:24px">你正在登录，请输入下面的验证码</div>
    <div style="background:#f0f5ff;border:1px solid #d6e4ff;border-radius:10px;padding:18px;text-align:center">
      <div style="font-size:32px;font-weight:800;letter-spacing:8px;color:#2563eb;font-family:ui-monospace,Menlo,monospace">${esc(code)}</div>
    </div>
    <div style="font-size:13px;color:#6b7480;line-height:1.9;margin-top:20px">
      验证码 <b>${ttlMin} 分钟</b>内有效，只能使用一次。<br>
      如果这不是你本人的操作，请忽略本邮件，你的账号不会被登录。
    </div>
  </div>
  <div style="text-align:center;font-size:12px;color:#98a1ad;margin-top:18px">
    此邮件由系统自动发送，请勿直接回复。
  </div>
</div></body></html>`;
}

/* ---------------- Resend ---------------- */
async function viaResend(env, to, subject, html) {
  const from = env.MAIL_FROM || 'MediLearn <noreply@yuanminstudy.uk>';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'authorization': 'Bearer ' + env.RESEND_API_KEY,
      'content-type': 'application/json'
    },
    body: JSON.stringify({ from, to: [to], subject, html })
  });
  const text = await r.text();
  if (!r.ok) throw new Error('Resend ' + r.status + ': ' + text.slice(0, 200));
  return { provider: 'resend' };
}

/* ---------------- 阿里云邮件推送（RPC 签名） ---------------- */
function pct(s) {
  return encodeURIComponent(String(s))
    .replace(/\+/g, '%20').replace(/\*/g, '%2A').replace(/%7E/g, '~');
}

async function hmacSha1B64(secret, msg) {
  const k = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg));
  let s = '';
  const b = new Uint8Array(sig);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s);
}

async function viaAliyun(env, to, subject, html) {
  const params = {
    Action: 'SingleSendMail',
    Version: '2015-11-23',
    Format: 'JSON',
    AccessKeyId: env.ALIYUN_AK_ID,
    SignatureMethod: 'HMAC-SHA1',
    SignatureVersion: '1.0',
    SignatureNonce: crypto.randomUUID(),
    Timestamp: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    RegionId: env.ALIYUN_REGION || 'cn-hangzhou',
    AccountName: env.ALIYUN_FROM,
    AddressType: '1',
    ReplyToAddress: 'false',
    ToAddress: to,
    Subject: subject,
    HtmlBody: html
  };

  const qs = Object.keys(params).sort()
    .map(k => pct(k) + '=' + pct(params[k])).join('&');
  const stringToSign = 'GET&%2F&' + pct(qs);
  const signature = await hmacSha1B64(env.ALIYUN_AK_SECRET + '&', stringToSign);
  const url = 'https://dm.aliyuncs.com/?Signature=' + pct(signature) + '&' + qs;

  const r = await fetch(url, { method: 'GET' });
  const text = await r.text();
  if (!r.ok) throw new Error('Aliyun ' + r.status + ': ' + text.slice(0, 200));
  return { provider: 'aliyun' };
}

/* ---------------- 统一入口 ---------------- */
export async function sendCodeMail(env, to, code, ttlMin, siteName) {
  const subject = `【${siteName}】登录验证码 ${code}`;
  const html = template(code, ttlMin, siteName);

  if (env.DEV_ECHO === '1') {
    console.log('[DEV_ECHO] 验证码 ' + code + ' → ' + to);
    return { provider: 'dev' };
  }
  if (env.RESEND_API_KEY) return viaResend(env, to, subject, html);
  if (env.ALIYUN_AK_ID && env.ALIYUN_AK_SECRET) return viaAliyun(env, to, subject, html);

  throw new Error('未配置邮件服务：请设置 RESEND_API_KEY 或 ALIYUN_AK_ID/ALIYUN_AK_SECRET');
}
