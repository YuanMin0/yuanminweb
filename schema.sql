-- ==========================================================================
-- MediLearn 账号体系 · D1 表结构（注册制：自设密码 + 邮箱绑定验证）
-- 执行：wrangler d1 execute medilearn-auth --file=schema.sql --remote
-- ==========================================================================

-- 用户
CREATE TABLE IF NOT EXISTS users (
  id             TEXT PRIMARY KEY,        -- 随机 ID，如 u_7f3a9c2e1b4d，不用自增避免被遍历
  public_id      TEXT,                    -- 对外展示的账户 ID（可自定义，如 superadmin）
  email          TEXT NOT NULL UNIQUE,
  pass_hash      TEXT NOT NULL,           -- pbkdf2$迭代$salt$hash
  email_verified INTEGER NOT NULL DEFAULT 0,
  nickname       TEXT,
  avatar_key     TEXT,                    -- 头像对象键，如 u_7f3a.webp
  bio            TEXT,
  prefs          TEXT,                    -- 偏好 JSON：{"theme","lang","tz"}
  created_at     INTEGER NOT NULL,
  updated_at     INTEGER
);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 验证码（注册激活 / 找回密码共用）
-- purpose: 'register' | 'reset'
CREATE TABLE IF NOT EXISTS codes (
  email    TEXT NOT NULL,
  purpose  TEXT NOT NULL,
  code     TEXT NOT NULL,
  exp      INTEGER NOT NULL,
  tries    INTEGER NOT NULL DEFAULT 0,
  sent_at  INTEGER NOT NULL,
  ip       TEXT,
  PRIMARY KEY (email, purpose)
);

-- 会话（可主动撤销）
CREATE TABLE IF NOT EXISTS sessions (
  sid   TEXT PRIMARY KEY,
  uid   TEXT NOT NULL,
  exp   INTEGER NOT NULL,
  ua    TEXT,
  ip    TEXT,
  ts    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_uid ON sessions(uid);
CREATE INDEX IF NOT EXISTS idx_sessions_exp ON sessions(exp);

-- 限流计数
CREATE TABLE IF NOT EXISTS rate (
  k     TEXT PRIMARY KEY,
  n     INTEGER NOT NULL DEFAULT 0,
  reset INTEGER NOT NULL
);

-- 学习数据（②③ 用，先建好不影响登录）
CREATE TABLE IF NOT EXISTS progress (
  uid TEXT NOT NULL, subject TEXT NOT NULL, chapter TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0, ts INTEGER NOT NULL,
  PRIMARY KEY (uid, subject, chapter)
);

CREATE TABLE IF NOT EXISTS wrongbook (
  uid TEXT NOT NULL, qid TEXT NOT NULL,
  wrong_count INTEGER NOT NULL DEFAULT 1, last_ts INTEGER NOT NULL,
  PRIMARY KEY (uid, qid)
);

CREATE TABLE IF NOT EXISTS favorites (
  uid TEXT NOT NULL, mat_key TEXT NOT NULL, ts INTEGER NOT NULL,
  PRIMARY KEY (uid, mat_key)
);

-- 学习数据整块同步（progress / wrong / fav / log / days）
-- 用整块 JSON 而非拆表：错题要存题干、选项、解析，拆表会丢内容
CREATE TABLE IF NOT EXISTS sync_blobs (
  uid TEXT NOT NULL,
  k   TEXT NOT NULL,              -- progress | wrong | fav | log | days
  v   TEXT NOT NULL,              -- JSON 字符串
  ts  INTEGER NOT NULL,           -- 最后写入时间（毫秒）
  PRIMARY KEY (uid, k)
);

-- 每日活跃（每人每天一行，用于统计 DAU / WAU / MAU）
CREATE TABLE IF NOT EXISTS activity (
  uid TEXT NOT NULL,
  day TEXT NOT NULL,              -- 东八区日期 YYYY-MM-DD
  ts  INTEGER NOT NULL,
  PRIMARY KEY (uid, day)
);
CREATE INDEX IF NOT EXISTS idx_activity_day ON activity(day);
