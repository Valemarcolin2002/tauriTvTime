import { getDatabase } from "./connessioni.js";

// CREATE: inserisce un film e restituisce l'id generato
export async function createFilm({
  idTVDB = null,
  titolo,
  data_uscita = null,
  duratasec = null,
  data_visione = null,
  salvato = false,
  visto = false,
}) 
{
  const db = await getDatabase();
  const result = await db.execute(
    `INSERT INTO films (idTVDB, titolo, data_uscita, duratasec, data_visione, salvato, visto)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [idTVDB, titolo, data_uscita, duratasec, data_visione, salvato ? 1 : 0, visto ? 1 : 0]
  );
  return result.lastInsertId;
}

// READ (lista): tutti i film ordinati per titolo
export async function getAllFilms() 
{
  const db = await getDatabase();
  return db.select("SELECT * FROM films ORDER BY titolo ASC");
}

// READ (singolo): un film per id, oppure null
export async function getFilmById(id) {
  const db = await getDatabase();
  const rows = await db.select("SELECT * FROM films WHERE id = $1", [id]);
  return rows.length > 0 ? rows[0] : null;
}

// UPDATE: aggiorna tutti i campi e updated_at; restituisce le righe modificate
export async function updateFilm(
  id,
  { idTVDB, titolo, data_uscita, duratasec, data_visione, salvato, visto }
) {
  const db = await getDatabase();
  const result = await db.execute(
    `UPDATE films
     SET idTVDB = $1, titolo = $2, data_uscita = $3, duratasec = $4,
         data_visione = $5, salvato = $6, visto = $7,
         updated_at = datetime('now')
     WHERE id = $8`,
    [idTVDB, titolo, data_uscita, duratasec, data_visione, salvato ? 1 : 0, visto ? 1 : 0, id]
  );
  return result.rowsAffected;
}

// DELETE: elimina un film per id; restituisce le righe eliminate
export async function deleteFilm(id) {
  const db = await getDatabase();
  const result = await db.execute("DELETE FROM films WHERE id = $1", [id]);
  return result.rowsAffected;
}