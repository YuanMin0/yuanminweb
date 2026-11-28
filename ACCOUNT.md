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

## 还差一步：配置 Resend

目前注册会返回 `验证码发送失败：未配置 RESEND_API_KEY`。

1. 注册 <https://resend.com>，进入 **API Keys** 创建一把 Key（`re_` 开头）
2. 进入 **Domains** → Add Domain → 填 `yuanminstudy.uk`
3. 按提示在 Cloudflare DNS 添加 SPF / DKIM 记录，等待验证通过（通常几分钟）
4. 设置密钥：

```bash
cd api
echo "re_你的密钥" | npx wrangler secret put RESEND_API_KEY --name medilearn-api
```

5. 确认发信地址：默认用 `MediLearn <noreply@yuanminstudy.uk>`。
   若想换，加一个普通变量：

```bash
echo "MediLearn <no-reply@yuanminstudy.uk>" | npx wrangler secret put MAIL_FROM --name medilearn-api
```

配好后访问 `https://www.yuanminstudy.uk/account.html` 即可注册。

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
