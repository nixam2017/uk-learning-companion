-- Cloudflare D1 Schema for UK Primary Learning Companion Family Sync
CREATE TABLE IF NOT EXISTS household_sync (
  household_hash TEXT PRIMARY KEY,
  revision INTEGER NOT NULL DEFAULT 1,
  workspace_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
