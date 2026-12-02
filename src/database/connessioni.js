import Database from "@tauri-apps/plugin-sql";

export const DB_PATH = "sqlite:DB_TauriTvTime.db";

let dbInstance = null;
let loadingPromise = null;

/**
 * Restituisce l'istanza singleton del database SQLite locale.
 * Alla prima chiamata apre la connessione ed esegue automaticamente
 * le migrazioni registrate lato Rust.
 *
 * @returns {Promise<Database>}
 */
export async function getDatabase() {
  if (dbInstance) {
    return dbInstance;
  }

  if (!loadingPromise) {
    loadingPromise = Database.load(DB_PATH)
      .then((db) => {
        dbInstance = db;
        return db;
      })
      .finally(() => {
        loadingPromise = null;
      });
  }

  return loadingPromise;
}

/**
 * Chiude il pool di connessione del database corrente.
 *
 * @returns {Promise<boolean>}
 */
export async function closeDatabase() {
  if (!dbInstance) {
    return true;
  }

  const closed = await dbInstance.close();
  if (closed) {
    dbInstance = null;
  }
  return closed;
}
