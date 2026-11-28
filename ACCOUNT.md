# 账号体系 · 说明与部署

## 架构

本站是 **Cloudflare Workers「静态资源」** 项目（脚本 `yuanminweb`），不是 Pages。
账号接口以**独立 Worker + Route** 的方式挂在同一域名下：

```
www.yuanminstudy.uk/api/*   →  medilearn-api （脚本 Worker，本目录）
www.yuanminstudy.uk/其余    →  yuanminweb    （静态资源，保持不变）
```

好处：同源、Cookie 会话可用、不动现有静态部署。

```
api/
  worker.js      接口实现（注册/验证/登录/重发/重置/me/退出）
  wrangler.toml  Worker 配置 + Route + D1 绑定
schema.sql        D1 表结构
account.html      登录 / 注册 / 验证 / 找回密码
```

> **不要**往仓库加 `functions/`：那是 Pages 约定，会让 Workers 构建直接中断（已实测）。

## 功能

邮箱**只用于注册验证与找回密码**；登录只校验密码，不发验证码。

| 接口 | 说明 |
|---|---|
| `POST /api/auth/register` | 注册，发验证码 |
| `POST /api/auth/verify-email` | 验证邮箱，激活并登录 |
| `POST /api/auth/login` | 邮箱 + 密码登录 |
| `POST /api/auth/send-code` | 重发验证码（register / reset） |
| `POST /api/auth/reset-password` | 重置密码，踢掉全部旧会话 |
| `GET /api/auth/me` | 当前用户 |
| `POST /api/auth/logout` | 退出 |

## 安全设计

- 密码 **PBKDF2-SHA256 + 随机盐**，不存明文
- 会话 **HS256 JWT + D1 会话表**，可主动撤销
- 验证码 6 位、10 分钟有效、错 5 次作废、一次性
- 限流：同邮箱 60 秒冷却 / 每小时 5 封；同 IP 每小时 20 封；登录 10 次/小时
- 登录失败统一话术「邮箱或密码不正确」，不暴露邮箱是否注册
- 找回密码不暴露邮箱是否存在

> PBKDF2 迭代次数默认 5000（Workers 免费版 10ms CPU 限制）。升级付费版后可把
> 环境变量 `PBKDF2_ITERS` 调到 200000，安全性显著提升。

## 已完成的验证

本地 `wrangler dev` 下 14 项接口测试全通过：注册 / 验证 / 登录 / 错误密码 / 错误验证码 /
重复注册 / 弱密码 / 找回密码 / 重置 / 新密码登录 / 退出 / 退出后会话失效。
前端 `account.html` 的注册→验证→登录流程也用无头浏览器实测通过。

## 当前状态：已全部启用

| 项 | 状态 |
|---|---|
| 后端接口 | ✅ 已部署（`medilearn-api`） |
| 前端 `account.html` | ✅ 已上线 |
| D1 数据库 | ✅ 已建（7 张表） |
| `AUTH_SECRET` | ✅ 已设置 |
| `RESEND_API_KEY` | ✅ 已设置 |
| `MAIL_FROM` | ✅ `MediLearn <noreply@yuanminstudy.uk>` |
| Resend 域名验证 | ✅ 已验证（2026-11-29 01:16，日本 ap-northeast-1） |
| 实测发信 | ✅ 任意邮箱均成功 |

### Resend 域名 DNS 记录（已写入 Cloudflare）

| 类型 | 名称 | 值 |
|---|---|---|
| TXT | `resend._domainkey` | `p=MIGfMA0GCS…wIDAQAB`（DKIM，长串） |
| CNAME | `rsend` | `rsend-apne1.forge.rmta.net` |
| CNAME | `send` | `send.forge.rmta.net` |
| TXT | `_dmarc` | `v=DMARC1; p=none;` |
| MX | `@` | `receive-apne1.forge.rmta.net`（优先级 10） |

> MX 这条会让 `@yuanminstudy.uk` 的**收件**全部转到 Resend。
> 若以后想用该域名收信，需在 Resend 配置转发，或删掉这条 MX。
> 只发不收的话，DKIM + 两条 CNAME 才是必需项。

## 日常部署

```bash
# 改了接口代码
cd api && npx wrangler deploy

# 改了表结构
npx wrangler d1 execute medilearn-auth --file=schema.sql --remote

# 本地开发（验证码直接回显，不发邮件）
npx wrangler dev
```

## 环境变量一览

| 变量 | 类型 | 说明 |
|---|---|---|
| `AUTH_SECRET` | Secret | ✅ 已设置，会话签名密钥 |
| `RESEND_API_KEY` | Secret | ⏳ 待设置 |
| `MAIL_FROM` | Secret | 可选，默认 `MediLearn <noreply@yuanminstudy.uk>` |
| `SITE_NAME` | 普通 | 已设 `MediLearn`，用于邮件标题与正文 |
| `PBKDF2_ITERS` | 普通 | 可选，默认 5000 |
| `DEV_ECHO` | 普通 | **生产不要设**，设为 1 会把验证码回显给前端 |

## 后续可做

- 个人资料（昵称 / 头像）：表字段已预留，接口未写；头像建议存 R2 `avatars/` 前缀
- 学习数据同步：`progress` / `wrongbook` / `favorites` 三张表已建，接口未写
- 现有「访问密钥」登录保留，两条路并存
