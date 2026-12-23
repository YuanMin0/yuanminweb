-- ==========================================================================
-- v2 迁移：活跃统计表 + 可自定义账户 ID
-- 执行：cd api && npx wrangler d1 execute medilearn-auth --file=../schema-migrate-v2.sql --remote
-- 说明：ALTER 语句只需执行一次；若提示 duplicate column 可忽略并注释掉该行重跑。
-- ==========================================================================

-- 1) 每日活跃（DAU / WAU / MAU）
CREATE TABLE IF NOT EXISTS activity (
  uid TEXT NOT NULL,
  day TEXT NOT NULL,
  ts  INTEGER NOT NULL,
  PRIMARY KEY (uid, day)
);
CREATE INDEX IF NOT EXISTS idx_activity_day ON activity(day);

-- 2) 对外展示的账户 ID
ALTER TABLE users ADD COLUMN public_id TEXT;

-- 3) 管理员账户 ID 设为 superadmin（把下方邮箱替换为实际管理员邮箱后再执行）
UPDATE users SET public_id = 'superadmin'
WHERE lower(email) = 'admin@example.com';
