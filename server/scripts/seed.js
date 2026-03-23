// ─────────────────────────────────────────
// scripts/seed.js
// Crea tablas + datos demo.
// Funciona tanto en local (SQLite) como en Turso.
//
// npm run db:seed      → inserta categorías y datos demo
// npm run db:reset     → borra todo y recrea desde cero
// ─────────────────────────────────────────

import 'dotenv/config'
import { getDb } from '../src/config/database.js'

const isReset = process.argv.includes('--reset')
const db = getDb()

const CATEGORIES = [
  { name:'Salario',         icon:'💵', color:'#16A34A', type:'income'  },
  { name:'Freelance',       icon:'💻', color:'#10B981', type:'income'  },
  { name:'Inversiones',     icon:'📈', color:'#06B6D4', type:'income'  },
  { name:'Otros ingresos',  icon:'🎁', color:'#84CC16', type:'income'  },
  { name:'Vivienda',        icon:'🏠', color:'#F59E0B', type:'expense' },
  { name:'Alimentación',    icon:'🍽️', color:'#EF4444', type:'expense' },
  { name:'Transporte',      icon:'🚗', color:'#8B5CF6', type:'expense' },
  { name:'Salud',           icon:'🏥', color:'#EC4899', type:'expense' },
  { name:'Entretenimiento', icon:'🎮', color:'#F97316', type:'expense' },
  { name:'Educación',       icon:'📚', color:'#3B82F6', type:'expense' },
  { name:'Ropa',            icon:'👕', color:'#A855F7', type:'expense' },
  { name:'Servicios',       icon:'⚡', color:'#EAB308', type:'expense' },
]

function randomDate(monthsAgo) {
  const d = new Date()
  d.setMonth(d.getMonth() - monthsAgo)
  d.setDate(Math.floor(Math.random() * 28) + 1)
  return d.toISOString().split('T')[0]
}

async function run() {
  try {
    if (isReset) {
      console.log('⚠️  Eliminando tablas...')
      await db.executeMultiple(`
        DROP TABLE IF EXISTS transactions;
        DROP TABLE IF EXISTS categories;
      `)
    }

    console.log('📦 Creando tablas...')
    await db.executeMultiple(`
      CREATE TABLE IF NOT EXISTS categories (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        name       TEXT NOT NULL UNIQUE,
        icon       TEXT NOT NULL DEFAULT '💼',
        color      TEXT NOT NULL DEFAULT '#6B7280',
        type       TEXT NOT NULL CHECK(type IN ('income','expense','both')),
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE TABLE IF NOT EXISTS transactions (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        amount      REAL    NOT NULL CHECK(amount > 0),
        type        TEXT    NOT NULL CHECK(type IN ('income','expense')),
        description TEXT    NOT NULL,
        category_id INTEGER NOT NULL REFERENCES categories(id),
        date        TEXT    NOT NULL DEFAULT (date('now')),
        notes       TEXT,
        created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
        updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
      );
    `)

    console.log('🌱 Insertando categorías...')
    for (const c of CATEGORIES) {
      await db.execute({
        sql: `INSERT INTO categories (name, icon, color, type)
              VALUES (?, ?, ?, ?)
              ON CONFLICT(name) DO UPDATE SET icon=excluded.icon, color=excluded.color`,
        args: [c.name, c.icon, c.color, c.type],
      })
    }

    // Mapear nombre → id
    const catRows = (await db.execute('SELECT id, name FROM categories')).rows
    const catMap  = Object.fromEntries(catRows.map(r => [r.name, Number(r.id)]))

    // Verificar si ya hay transacciones
    const countRes = await db.execute('SELECT COUNT(*) AS n FROM transactions')
    const count    = Number(countRes.rows[0].n)
    if (count > 0 && !isReset) {
      console.log(`ℹ️  Ya hay ${count} transacciones. Usa --reset para reiniciar.`)
      process.exit(0)
    }

    console.log('🌱 Generando 6 meses de datos demo...')
    let total = 0

    for (let m = 0; m < 6; m++) {
      const txs = [
        { amount: +(22500 + Math.random()*5000).toFixed(2), type:'income',  description:'Nómina mensual',   cat:'Salario'         },
        { amount: +(1200  + Math.random()*600).toFixed(2),  type:'expense', description:'Súper semanal',    cat:'Alimentación'    },
        { amount: +(900   + Math.random()*400).toFixed(2),  type:'expense', description:'Súper semanal',    cat:'Alimentación'    },
        { amount: 8500,                                      type:'expense', description:'Renta mensual',    cat:'Vivienda'        },
        { amount: +(400   + Math.random()*200).toFixed(2),  type:'expense', description:'Gasolina',         cat:'Transporte'      },
        { amount: 700,                                       type:'expense', description:'Luz y agua',       cat:'Servicios'       },
        { amount: +(300   + Math.random()*200).toFixed(2),  type:'expense', description:'Streaming y apps', cat:'Entretenimiento' },
      ]

      if (Math.random() > 0.4) txs.push({
        amount: +(3000+Math.random()*5000).toFixed(2), type:'income',
        description:'Proyecto freelance', cat:'Freelance',
      })
      if (Math.random() > 0.5) txs.push({
        amount: +(500+Math.random()*1200).toFixed(2), type:'expense',
        description:'Consulta médica', cat:'Salud',
      })
      if (Math.random() > 0.6) txs.push({
        amount: +(800+Math.random()*1500).toFixed(2), type:'expense',
        description:'Restaurante', cat:'Entretenimiento',
      })

      for (const tx of txs) {
        await db.execute({
          sql:  'INSERT INTO transactions (amount, type, description, category_id, date) VALUES (?,?,?,?,?)',
          args: [tx.amount, tx.type, tx.description, catMap[tx.cat], randomDate(m)],
        })
        total++
      }
    }

    console.log(`\n✅ Listo:`)
    console.log(`   ${CATEGORIES.length} categorías`)
    console.log(`   ${total} transacciones demo`)
    console.log(`\n🚀 Ejecuta: npm run dev`)
    process.exit(0)
  } catch (err) {
    console.error('❌ Error:', err.message)
    process.exit(1)
  }
}

run()
