CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL CHECK (length(value) BETWEEN 1 AND 300)
);
INSERT OR IGNORE INTO settings (key, value) VALUES ('message', 'Xin chào từ BHH Worker!');
