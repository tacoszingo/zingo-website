-- Zingo customer portal: DRAFT schema for Cloudflare D1 (SQLite).
-- Review with the developer before running. Store only what the portal needs.

-- One row per customer. The phone number is the sign-in.
CREATE TABLE IF NOT EXISTS customers (
  id            TEXT PRIMARY KEY,            -- random id
  phone         TEXT NOT NULL UNIQUE,        -- E.164, e.g. +13235551234
  name          TEXT,
  email         TEXT,
  language      TEXT NOT NULL DEFAULT 'en',  -- 'en' or 'es'
  marketing_ok  INTEGER NOT NULL DEFAULT 0,  -- 1 only if they opted in to texts/emails
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_login_at TEXT
);

-- One-time sign-in codes sent by text. Store a hash, never the code itself.
CREATE TABLE IF NOT EXISTS login_codes (
  phone       TEXT NOT NULL,
  code_hash   TEXT NOT NULL,
  expires_at  TEXT NOT NULL,                 -- short, e.g. 10 minutes
  attempts    INTEGER NOT NULL DEFAULT 0,    -- lock after a few wrong tries
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_login_codes_phone ON login_codes(phone);

-- Signed-in sessions (cookie holds the token; store a hash).
CREATE TABLE IF NOT EXISTS sessions (
  token_hash  TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  expires_at  TEXT NOT NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Catering requests from the website form (replaces Formspree when the portal launches).
CREATE TABLE IF NOT EXISTS catering_requests (
  id            TEXT PRIMARY KEY,
  customer_id   TEXT REFERENCES customers(id) ON DELETE SET NULL,
  name          TEXT NOT NULL,
  company       TEXT,
  email         TEXT NOT NULL,
  phone         TEXT NOT NULL,
  event_date    TEXT NOT NULL,
  event_time    TEXT,
  guests        INTEGER NOT NULL,
  location      TEXT NOT NULL,
  service       TEXT NOT NULL,               -- Taquiza / Taquiza To-Go / Burrito Boxes / Not sure
  meats         TEXT,                        -- comma-separated
  cafecito_bottles INTEGER,                  -- add-on, minimum 12 (Burrito Boxes only)
  notes         TEXT,
  status        TEXT NOT NULL DEFAULT 'new', -- new, quoted, confirmed, completed, cancelled
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_catering_customer ON catering_requests(customer_id);

-- Optional: copy of a customer's Toast orders for fast display (read-only mirror).
-- Only if Toast API access with guest data is approved.
CREATE TABLE IF NOT EXISTS toast_orders (
  toast_guid   TEXT PRIMARY KEY,
  customer_id  TEXT REFERENCES customers(id) ON DELETE CASCADE,
  placed_at    TEXT NOT NULL,
  total_cents  INTEGER,
  summary      TEXT,                          -- e.g. "3 Asada tacos, Horchata"
  synced_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_toast_orders_customer ON toast_orders(customer_id);
