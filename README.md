# Tauri + Vue 3

This template should help get you started developing with Tauri + Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)


// CREARE UNA NUOVA TABELLA IN DB 
// 1) nuovo file nella cartella src-tauri/src/migrazioni, lo nominiamo con il nome della tabella, es. series.rs
// 2) inseriamo dentro la QUERY di creazione dove inseriamo tutti ci campi della tabella (vedi es. films.rs)
// 3) in mod.rs: 
    // - la riga "mod nome_tabella" (es. mod series, sotto mod films)
    // - la riga "migrations.extend(nome_tabella::migrations());" (sempre sotto l'altra  riga che fa la stessa cosa ma per i film)

// AGGIUNGERE UNA NUOVA COLONNA AD UNA TABELLA
    // nel file .rs della tabella aggiungi all'interno di vec! una nuova migrazione, in questo modo: 
    <!-- pub fn get_migrations() -> Vec<Migration> {
        vec![
            Migration {
                version: 1,
                description: "create_films_table",
                sql: "
                    ... QUERY GIA ESISTENTE ...
                    ",
                kind: MigrationKind::Up,
            },
            Migration {
                version: 2,
                description: "add_voto_to_films",
                sql: "ALTER TABLE films ADD COLUMN voto INTEGER;",
                kind: MigrationKind::Up,
            },
        ]
    } -->