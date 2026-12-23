ALTER TABLE waffo_page_credits ADD COLUMN payment_id TEXT;
ALTER TABLE waffo_page_credits ADD COLUMN order_id TEXT;
ALTER TABLE waffo_page_credits ADD COLUMN amount_cents INTEGER;
ALTER TABLE waffo_page_credits ADD COLUMN currency TEXT;
ALTER TABLE waffo_page_credits ADD COLUMN paid_at TEXT;
ALTER TABLE waffo_page_credits ADD COLUMN reserved_pages INTEGER NOT NULL DEFAULT 0 CHECK (reserved_pages >= 0);
ALTER TABLE waffo_page_credits ADD COLUMN refunded_pages INTEGER NOT NULL DEFAULT 0 CHECK (refunded_pages >= 0);

CREATE UNIQUE INDEX IF NOT EXISTS idx_waffo_page_credits_payment ON waffo_page_credits(payment_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_waffo_page_credits_order ON waffo_page_credits(order_id);

CREATE TABLE IF NOT EXISTS waffo_refund_requests (
    id TEXT PRIMARY KEY NOT NULL,
    checkout_id TEXT NOT NULL UNIQUE REFERENCES waffo_page_credits(checkout_id),
    user_id TEXT NOT NULL REFERENCES users(id),
    admin_user_id TEXT NOT NULL REFERENCES users(id),
    payment_id TEXT NOT NULL,
    pages INTEGER NOT NULL CHECK (pages > 0),
    amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
    currency TEXT NOT NULL,
    reason TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('submitting','processing','succeeded','failed','needs_review')),
    ticket_id TEXT,
    provider_refund_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS waffo_refund_events (
    mode TEXT NOT NULL,
    event_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    request_id TEXT,
    payment_id TEXT NOT NULL,
    order_id TEXT NOT NULL,
    amount_cents INTEGER NOT NULL,
    currency TEXT NOT NULL,
    matched INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    PRIMARY KEY (mode,event_id,event_type)
);
