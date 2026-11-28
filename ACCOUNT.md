# 账号体系 · 部署说明

> ## ⚠ 部署前提（实测结论，务必先读）
>
> 本站线上是 **Cloudflare Workers 静态资源项目**（脚本名 `yuanminweb`），**不是 Pages**。
>
> 由此带来两个硬约束：
>
> 1. **`functions/` 目录不会被当作 Pages Functions 执行** —— Workers 不认这套约定，
>    接口不会生效。
> 2. **把 `functions/` 提交到仓库会让 Workers 构建直接中断** —— 已实测：
>    2026-11-29 00:20 推送后 30 分钟无任何部署，移除 `functions/` 后立即恢复。
>
> 所以下面的接口代码目前**只在本地 `wrangler pages dev` 下验证通过**，
> 要上线必须先完成「接口形态改造」，二选一：
>
> - **方案甲**：改成 Worker 脚本（`worker.js` + `wrangler.toml` 声明 `main` 与 `[assets]`），
>   同一域名下同时提供静态资源与 `/api/*`，Cookie 会话可用。
> - **方案乙**：把 API 单独部署成另一个 Worker（如 `api.yuanminstudy.uk`），
>   前端跨域调用，只用 Bearer Token（跨域 Cookie 会被浏览器拦截）。
>
> 方案甲体验更好（同源、无跨域），但要改现有部署形态；方案乙不动现有站点，风险更低。

邮箱注册 + 密码登录，邮箱用于**绑定验证**与**找回密码**。
代码已就绪并通过本地端到端测试，但**线上尚未启用**——需要完成下面的配置。

---

## 一、已实现的功能

| 接口 | 作用 |
|---|---|
| `POST /api/auth/register` | 注册：邮箱 + 密码 + 昵称，创建未激活账号并发验证码 |
| `POST /api/auth/verify-email` | 邮箱验证：输入 6 位码激活账号，直接登录 |
| `POST /api/auth/login` | 登录：邮箱 + 密码 |
| `POST /api/auth/send-code` | 重发验证码 / 找回密码验证码 |
| `POST /api/auth/reset-password` | 重置密码（改密后踢掉所有旧设备） |
| `GET /api/auth/me` | 当前登录用户 |
| `POST /api/auth/logout` | 退出并撤销会话 |

前端页面：`account.html`（登录 / 注册 / 验证 / 找回密码），
`login.html` 底部已加入口，原「访问密钥」方式保留可用。

## 二、安全设计

- 密码用 **PBKDF2-SHA256 + 随机盐**哈希，不存明文
- 会话用 **HS256 JWT + D1 会话表**，可主动撤销
- 验证码 6 位数字，10 分钟有效，错 5 次作废，一次性
- 限流：同邮箱 60 秒冷却、每小时 5 封；同 IP 每小时 20 封
- 登录失败统一话术「邮箱或密码不正确」，不暴露邮箱是否注册
- 找回密码不暴露邮箱是否存在

> **PBKDF2 迭代次数的取舍**：Workers 免费版有 10ms CPU 限制，默认用 5000 次（约 5–8ms）。
> 升级到付费版（$5/月，30s CPU）后，把 `PBKDF2_ITERS` 调到 `200000` 会显著更安全。

## 三、上线前必须做的三件事

### 1. 配置 Pages 环境变量

Cloudflare Dashboard → Workers & Pages → 你的 Pages 项目 → **Settings → Variables and Secrets**，添加：

| 变量 | 是否加密 | 值 |
|---|---|---|
| `AUTH_SECRET` | ✅ Secret | 随机 32 字节以上，例如用 `openssl rand -hex 32` 生成 |
| `RESEND_API_KEY` | ✅ Secret | Resend 后台的 API Key（或改用阿里云的两个变量） |
| `MAIL_FROM` | 普通 | `MediLearn <noreply@yuanminstudy.uk>` |
| `SITE_NAME` | 普通 | `MediLearn` |
| `ALLOWED_ORIGINS` | 普通 | `https://www.yuanminstudy.uk,https://yuanminstudy.uk` |

**如果改用阿里云邮件推送**（国内邮箱送达更好），替换为：

| 变量 | 值 |
|---|---|
| `ALIYUN_AK_ID` | 阿里云 AccessKey ID |
| `ALIYUN_AK_SECRET` | 阿里云 AccessKey Secret |
| `ALIYUN_FROM` | 已在 DirectMail 验证的发信地址 |
| `ALIYUN_REGION` | `cn-hangzhou` |

### 2. 确认 D1 绑定

仓库里的 `wrangler.toml` 已声明：

```toml
[[d1_databases]]
binding = "DB"
database_name = "medilearn-auth"
database_id = "5e2ca10f-bcd0-479e-a627-b6f43d5aeccd"
```

部署后到 **Settings → Functions → D1 database bindings** 确认存在 `DB` → `medilearn-auth`。
若没有，手动添加一次（变量名必须叫 `DB`）。

### 3. 验证发信域名

**Resend**：Domains → Add Domain → 填 `yuanminstudy.uk` → 按提示在 Cloudflare DNS 加 SPF / DKIM 记录 → 等待验证通过。

**阿里云**：邮件推送控制台 → 发信域名 → 新增并验证 → 再设置发信地址。

## 四、本地开发

```bash
# 首次：建本地 D1 表
npx wrangler d1 execute medilearn-auth --file=schema.sql --local

# 启动（读取 .dev.vars，DEV_ECHO=1 时验证码直接回显，不发邮件）
npx wrangler pages dev . --port 8788
```

打开 <http://127.0.0.1:8788/account.html> 即可注册测试。
`.dev.vars` 已加入 `.gitignore`，不会提交。

## 五、尚未做的部分

- **个人资料**（昵称/头像编辑）：表字段已预留 `nickname` / `avatar_key` / `bio`，接口未写
- **学习数据同步**：`progress` / `wrongbook` / `favorites` 三张表已建，接口未写
- **老用户迁移**：现有「访问密钥」登录不受影响，两条路可并存

## 六、已知限制

- 找回密码走 `send-code(purpose=reset)`，若邮箱不存在也返回成功（防枚举），
  用户收不到邮件属正常
- 会话 30 天，改密后全部失效
- 头像未来存 R2 的 `avatars/` 前缀，公开可读，URL 用随机 ID 防遍历
