CREATE TABLE IF NOT EXISTS guild_entries (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL,
  kind TEXT NOT NULL,
  name TEXT NOT NULL,
  race TEXT NOT NULL DEFAULT '',
  class_name TEXT NOT NULL DEFAULT '',
  level INTEGER,
  spec TEXT NOT NULL DEFAULT '',
  professions TEXT NOT NULL DEFAULT '',
  story TEXT NOT NULL,
  looking_for TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending',
  source TEXT NOT NULL DEFAULT 'Submission'
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS guild_entries_status ON guild_entries(status, created_at);
