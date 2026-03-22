// ─────────────────────────────────────────
// config/database.js
// @libsql/client — SQLite puro en WASM
// Sin compilación nativa, funciona en Windows/Mac/Linux
// El archivo gastos.db se crea automáticamente.
// ─────────────────────────────────────────

import { createClient } from '@libsql/client'
import { fileURLToPath } from 'url'
import { dirname, join }  from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DB_PATH   = join(__dirname, '../../gastos.db')

let _client = null

export function getDb() {
  if (!_client) {
    _client = createClient({ url: `file:${DB_PATH}` })
    console.log(`✅ SQLite conectado → gastos.db`)
  }
  return _client
}

/**
 * Ejecuta una query SQL.
 * @param {string} sql    - SQL con ? como placeholders
 * @param {Array}  params - Valores para los placeholders
 * @returns {Promise<{rows: Array}>}
 */
export async function query(sql, params = []) {
  const db = getDb()
  const result = await db.execute({ sql, args: params })
  return { rows: result.rows ?? [], rowCount: result.rowsAffected ?? 0 }
}

export default getDb
