CREATE TABLE IF NOT EXISTS guild_admin_tokens (
  token_hash TEXT PRIMARY KEY,
  purpose TEXT NOT NULL CHECK (purpose IN ('link','session')),
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS guild_admin_tokens_expiry ON guild_admin_tokens(expires_at);
