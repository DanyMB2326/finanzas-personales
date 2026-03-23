// ─────────────────────────────────────────
// config/database.js
// Soporta dos modos automáticamente:
//
//  LOCAL (desarrollo):
//    Sin variables de entorno → usa archivo gastos.db local
//
//  PRODUCCIÓN (Turso):
//    TURSO_URL + TURSO_TOKEN en .env → conecta a Turso Cloud
// ─────────────────────────────────────────

import { createClient } from '@libsql/client'
import { fileURLToPath } from 'url'
import { dirname, join }  from 'path'
import 'dotenv/config'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DB_PATH   = join(__dirname, '../../gastos.db')

let _client = null

export function getDb() {
  if (_client) return _client

  const isProduction = !!(process.env.TURSO_URL && process.env.TURSO_TOKEN)

  if (isProduction) {
    // ── Turso Cloud (producción) ──
    _client = createClient({
      url:       process.env.TURSO_URL,
      authToken: process.env.TURSO_TOKEN,
    })
    console.log('✅ Turso Cloud conectado')
  } else {
    // ── SQLite local (desarrollo) ──
    _client = createClient({ url: `file:${DB_PATH}` })
    console.log(`✅ SQLite local → gastos.db`)
  }

  return _client
}

export async function query(sql, params = []) {
  const db     = getDb()
  const result = await db.execute({ sql, args: params })
  return { rows: result.rows ?? [], rowCount: result.rowsAffected ?? 0 }
}

export default getDb
