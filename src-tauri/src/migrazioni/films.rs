use tauri_plugin_sql::{Migration, MigrationKind};

pub fn migrations() -> Vec<Migration> {
    vec![Migration {
        version: 1,
        description: "create_films_table",
        sql: "
            CREATE TABLE IF NOT EXISTS films (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                idTVDB INTEGER,
                titolo TEXT NOT NULL,
                data_uscita TEXT,
                duratasec INTEGER,
                data_visione TEXT,
                salvato INTEGER NOT NULL DEFAULT 0,
                visto INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                updated_at TEXT NOT NULL DEFAULT (datetime('now'))
            );
            CREATE INDEX IF NOT EXISTS idx_films_idTVDB ON films (idTVDB);
        ",
        kind: MigrationKind::Up,
    }]
}