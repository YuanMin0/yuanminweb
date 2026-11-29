-- ==========================================================================
-- v3 迁移：内测名额 + 权益
-- 执行：cd api && node node_modules/wrangler/bin/wrangler.js d1 execute medilearn-auth --file=../schema-migrate-v3.sql --remote
-- ==========================================================================

-- 权益（sku='all' 表示全站全部功能）
CREATE TABLE IF NOT EXISTS entitlements (
  uid        TEXT NOT NULL,
  sku        TEXT NOT NULL,
  exp        INTEGER NOT NULL DEFAULT 0,   -- 0 = 永久
  source     TEXT,                          -- beta | order | manual
  created_at INTEGER NOT NULL,
  PRIMARY KEY (uid, sku)
);

-- 内测码（一个码可对应多个名额）
CREATE TABLE IF NOT EXISTS beta_codes (
  code       TEXT PRIMARY KEY,
  max_uses   INTEGER NOT NULL DEFAULT 1,
  used       INTEGER NOT NULL DEFAULT 0,
  note       TEXT,
  created_at INTEGER NOT NULL
);

-- 领取记录（同一账号同一码只能领一次）
CREATE TABLE IF NOT EXISTS beta_claims (
  code TEXT NOT NULL,
  uid  TEXT NOT NULL,
  at   INTEGER NOT NULL,
  PRIMARY KEY (code, uid)
);

-- 首批 30 个名额，内测码 SUPERADMIN
INSERT OR IGNORE INTO beta_codes (code, max_uses, used, note, created_at)
VALUES ('SUPERADMIN', 30, 0, '首批内测（30 名额）', 1764374400000);
