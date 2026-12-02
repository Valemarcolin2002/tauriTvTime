use tauri_plugin_sql::Migration;

mod films;

pub fn get_migrations() -> Vec<Migration> {
    let mut migrations = Vec::new();

    migrations.extend(films::migrations());

    // Ordina per numero di versione, così l'ordine dei file non conta
    migrations.sort_by_key(|m| m.version);
    migrations
}