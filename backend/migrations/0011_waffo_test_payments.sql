CREATE TABLE IF NOT EXISTS waffo_checkout_sessions (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    package TEXT NOT NULL CHECK (package IN ('pages_10','pages_100','pages_250')),
    pages INTEGER NOT NULL CHECK (pages IN (10,100,250)),
    mode TEXT NOT NULL CHECK (mode IN ('test','prod')),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS waffo_payment_events (
    mode TEXT NOT NULL CHECK (mode IN ('test','prod')),
    event_type TEXT NOT NULL,
    event_id TEXT NOT NULL,
    order_id TEXT NOT NULL,
    checkout_id TEXT NOT NULL REFERENCES waffo_checkout_sessions(id),
    created_at TEXT NOT NULL,
    PRIMARY KEY (mode,event_type,event_id),
    UNIQUE (mode,order_id)
);

CREATE TABLE IF NOT EXISTS waffo_page_credits (
    checkout_id TEXT PRIMARY KEY NOT NULL REFERENCES waffo_checkout_sessions(id),
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    pages INTEGER NOT NULL CHECK (pages IN (10,100,250)),
    mode TEXT NOT NULL CHECK (mode IN ('test','prod')),
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_waffo_page_credits_user ON waffo_page_credits(user_id, mode);
