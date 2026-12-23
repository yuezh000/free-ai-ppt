ALTER TABLE users ADD COLUMN closed_at TEXT;
ALTER TABLE users ADD COLUMN close_reason TEXT;
CREATE INDEX IF NOT EXISTS idx_users_closed_at ON users(closed_at);

-- Admin identifiers are removed when an admin account reaches its deletion date.
CREATE TABLE page_credit_grants_new (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    admin_user_id TEXT,
    pages INTEGER NOT NULL CHECK (pages BETWEEN 1 AND 1000),
    note TEXT,
    created_at TEXT NOT NULL
);
INSERT INTO page_credit_grants_new SELECT * FROM page_credit_grants;
DROP TABLE page_credit_grants;
ALTER TABLE page_credit_grants_new RENAME TO page_credit_grants;
CREATE INDEX idx_page_credit_grants_user ON page_credit_grants(user_id, created_at DESC);
