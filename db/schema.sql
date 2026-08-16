-- Run once in your Neon SQL editor (or any Postgres client connected to DATABASE_URL).
CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  used_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL,
  default_locale TEXT NOT NULL CHECK (default_locale IN ('ko', 'ja'))
);
