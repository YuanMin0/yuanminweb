/* ==========================================================================
   轻量国际化（i18n）
   --------------------------------------------------------------------------
   做法：不改造 HTML 结构，按「完整文本节点精确匹配」替换。
   优点：零侵入、不会破坏布局；缺点：只覆盖字典里有的句子。
   目前覆盖：账号中心、个人设置、页头用户菜单。正文内容页仍为中文。
   ========================================================================== */
(function () {
  'use strict';

  var WB = window.WB = window.WB || {};
  if (WB.i18n) return;

  var PREFS_KEY = 'medilearn.prefs.v1';

  var EN = {
    /* ---- 通用 ---- */
    '登录': 'Sign in',
    '注册': 'Sign up',
    '取消': 'Cancel',
    '确定': 'Confirm',
    '保存资料': 'Save',
    '复制': 'Copy',
    '去重置': 'Reset',
    '退出登录': 'Sign out',
    '返回登录': 'Back to sign in',
    '重新发送验证码': 'Resend code',
    '缩放': 'Zoom',

    /* ---- 账号页 ---- */
    '医学学习站 · 账号中心': 'MediLearn · Account',
    '邮箱': 'Email',
    '密码': 'Password',
    '输入密码': 'Enter password',
    '设置密码': 'Set a password',
    '再输入一次': 'Enter again',
    '确认密码': 'Confirm password',
    '新密码': 'New password',
    '确认新密码': 'Confirm new password',
    '验证码': 'Verification code',
    '6 位数字': '6-digit code',
    '昵称（可留空）': 'Nickname (optional)',
    '比如：元泯': 'e.g. Yuan Min',
    '邮箱（用于绑定与找回密码）': 'Email (for verification and recovery)',
    '密码（至少 8 位，不能纯数字/纯字母）': 'Password (8+ chars, not all digits/letters)',
    '至少 8 位': 'At least 8 characters',
    '注册并发送验证码': 'Sign up and send code',
    '验证并进入': 'Verify and continue',
    '发送验证码': 'Send code',
    '重置密码': 'Reset password',
    '忘记密码？': 'Forgot password?',
    '输入注册时绑定的邮箱，我们会发送一封验证码用于重置密码。':
      'Enter the email bound to your account and we will send a verification code.',
    '密码仅以加盐哈希形式存储，站点不保存明文':
      'Passwords are stored as salted hashes, never in plain text',
    '改用访问密钥登录 →': 'Use access key instead →',
    '改用访问密钥登录': 'Use access key instead',

    /* ---- 设置页侧栏 ---- */
    '用户设置': 'User settings',
    '个人资料': 'Profile',
    '账号信息': 'Account',
    '偏好设置': 'Preferences',
    '其他': 'Other',
    '资料库': 'Materials',
    '错题本': 'Wrong answers',
    '登录状态': 'Session',

    /* ---- 设置页正文 ---- */
    '这些信息会显示在站内，其他同学能看到你的昵称和头像。':
      'This information is visible to other students on the site.',
    '头像': 'Avatar',
    '建议正方形，会自动裁成 256×256': 'Square recommended, cropped to 256×256',
    '更换头像': 'Change avatar',
    '显示名称': 'Display name',
    '最多 20 个字符': 'Up to 20 characters',
    '个性签名': 'Bio',
    '最多 60 个字符，可留空': 'Up to 60 characters, optional',
    '邮箱用于登录、找回密码，以及接收验证码。':
      'Email is used for sign-in, password recovery and verification codes.',
    '电子邮件': 'Email',
    '已验证': 'Verified',
    '帐户 ID': 'Account ID',
    '用于问题反馈，不含隐私信息': 'For support only, contains no private data',
    '忘记密码可用邮箱验证码重置': 'Reset via email verification code',
    '保存在账号里，换设备登录也会跟着走。':
      'Saved to your account and synced across devices.',
    '外观': 'Appearance',
    '语言': 'Language',
    '时区': 'Time zone',
    '浅色模式': 'Light',
    '深色模式': 'Dark',
    '跟随系统': 'System',
    '目前站点仅提供简体中文': 'Only Simplified Chinese is available for now',
    '退出后需要重新用邮箱和密码登录。':
      'You will need to sign in again with your email and password.',
    '中国标准时间 GMT+8': 'China Standard Time (GMT+8)',
    '香港 GMT+8': 'Hong Kong (GMT+8)',
    '台北 GMT+8': 'Taipei (GMT+8)',
    '东京 GMT+9': 'Tokyo (GMT+9)',
    '新加坡 GMT+8': 'Singapore (GMT+8)',
    '协调世界时 UTC': 'UTC',

    /* ---- 裁剪浮层 ---- */
    '调整头像': 'Adjust avatar',
    '拖动图片调整位置，滑块缩放。圆圈内的部分就是最终头像。':
      'Drag to reposition, slide to zoom. The area inside the circle becomes your avatar.',

    /* ---- 用户菜单 ---- */
    '设置': 'Settings',
    '复制帐户 ID': 'Copy account ID',
    '未登录账号': 'Not signed in',

    /* ---- 提示语 ---- */
    '昵称不能为空': 'Nickname cannot be empty',
    '已保存': 'Saved',
    '偏好已保存': 'Preferences saved',
    '头像已更新': 'Avatar updated',
    '网络异常': 'Network error',
    '图片处理失败': 'Image processing failed',
    '图片还在加载，请稍候': 'Image is still loading',
    '图片尚未就绪，请稍候': 'Image not ready yet',
    '请选择图片文件': 'Please choose an image file',
    '无法读取这张图片': 'Cannot read this image',
    '帐户 ID 已复制': 'Account ID copied',
    '图片不要超过 12 MB': 'Image must be under 12 MB',
    '上传失败': 'Upload failed',
    '保存失败': 'Save failed'
  };

  function lang() {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
      if (p && p.lang) return p.lang;
    } catch (e) {}
    return 'zh-CN';
  }

  function t(s) {
    if (lang() !== 'en') return s;
    return EN[s] || s;
  }

  /* 遍历文本节点，精确匹配替换 */
  function apply(root) {
    if (lang() !== 'en') return;
    root = root || document.body;
    if (!root) return;

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);

    nodes.forEach(function (node) {
      var raw = node.nodeValue;
      var key = raw.trim();
      if (!key || !EN[key]) return;
      /* 保留原有首尾空白，避免影响排版 */
      var lead = raw.match(/^\s*/)[0];
      var tail = raw.match(/\s*$/)[0];
      node.nodeValue = lead + EN[key] + tail;
    });

    /* placeholder 与 aria-label */
    Array.prototype.forEach.call(root.querySelectorAll('[placeholder]'), function (el) {
      var k = el.getAttribute('placeholder');
      if (EN[k]) el.setAttribute('placeholder', EN[k]);
    });
  }

  function setLang(code) {
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {};
      p.lang = code;
      localStorage.setItem(PREFS_KEY, JSON.stringify(p));
    } catch (e) {}
    location.reload();
  }

  WB.i18n = { t: t, apply: apply, setLang: setLang, lang: lang, dict: EN };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { apply(); });
  } else {
    apply();
  }
})();
