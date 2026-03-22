// models/Transaction.js — @libsql/client (async)
import { getDb } from '../config/database.js'

export const Transaction = {

  async findAll({ type, category_id, month, year, limit = 50, offset = 0 } = {}) {
    const db  = getDb()
    const cnd = ['1=1']
    const prm = []

    if (type)          { cnd.push('t.type = ?');                             prm.push(type) }
    if (category_id)   { cnd.push('t.category_id = ?');                      prm.push(Number(category_id)) }
    if (month && year) { cnd.push("strftime('%m-%Y', t.date) = ?");          prm.push(String(month).padStart(2,'0') + '-' + year) }
    else if (year)     { cnd.push("strftime('%Y', t.date) = ?");             prm.push(String(year)) }

    const where = cnd.join(' AND ')

    const [rowsRes, countRes] = await Promise.all([
      db.execute({
        sql: `SELECT t.id, t.amount, t.type, t.description, t.date, t.notes,
                     t.created_at, t.updated_at,
                     c.id AS category_id, c.name AS category_name,
                     c.icon AS category_icon, c.color AS category_color
              FROM transactions t
              JOIN categories c ON c.id = t.category_id
              WHERE ${where} ORDER BY t.date DESC, t.created_at DESC
              LIMIT ? OFFSET ?`,
        args: [...prm, Number(limit), Number(offset)],
      }),
      db.execute({ sql: `SELECT COUNT(*) AS n FROM transactions t WHERE ${where}`, args: prm }),
    ])

    return {
      data:   rowsRes.rows,
      total:  Number(countRes.rows[0].n),
      limit:  Number(limit),
      offset: Number(offset),
    }
  },

  async findById(id) {
    const res = await getDb().execute({
      sql: `SELECT t.*, c.name AS category_name, c.icon AS category_icon, c.color AS category_color
            FROM transactions t JOIN categories c ON c.id = t.category_id WHERE t.id = ?`,
      args: [id],
    })
    return res.rows[0] ?? null
  },

  async create({ amount, type, description, category_id, date, notes }) {
    const res = await getDb().execute({
      sql:  'INSERT INTO transactions (amount, type, description, category_id, date, notes) VALUES (?,?,?,?,?,?)',
      args: [amount, type, description, category_id, date || new Date().toISOString().split('T')[0], notes || null],
    })
    return this.findById(res.lastInsertRowid)
  },

  async update(id, fields) {
    const allowed = ['amount','type','description','category_id','date','notes']
    const sets = ["updated_at = datetime('now')"]
    const vals = []
    for (const k of allowed) {
      if (fields[k] !== undefined) { sets.push(`${k} = ?`); vals.push(fields[k]) }
    }
    await getDb().execute({ sql: `UPDATE transactions SET ${sets.join(', ')} WHERE id = ?`, args: [...vals, id] })
    return this.findById(id)
  },

  async delete(id) {
    const existing = await this.findById(id)
    if (!existing) return null
    await getDb().execute({ sql: 'DELETE FROM transactions WHERE id = ?', args: [id] })
    return { id }
  },
}
