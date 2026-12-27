CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- answers va como JSON a propósito: una fila por examen en vez de una por respuesta.
-- correct y answered se calculan de answers al guardar; las respuestas no se editan después (solo causa y reporte)
CREATE TABLE IF NOT EXISTS attempts (
  uid TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  at TEXT NOT NULL,
  name TEXT NOT NULL,
  correct INTEGER NOT NULL,
  answered INTEGER NOT NULL,
  total INTEGER NOT NULL,
  done INTEGER NOT NULL,
  answers TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS attempts_user_at ON attempts (user_id, at);

-- Resoluciones de Gemini reutilizables (el servidor también la crea si falta)
CREATE TABLE IF NOT EXISTS solutions (key TEXT PRIMARY KEY, text TEXT NOT NULL);

-- Contadores diarios para limitar el uso de Gemini (el servidor también la crea si falta)
CREATE TABLE IF NOT EXISTS usage (day TEXT NOT NULL, who TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, who));
