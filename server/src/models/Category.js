// models/Category.js — @libsql/client (async)
import { getDb } from '../config/database.js'

export const Category = {
  async findAll(type) {
    const db = getDb()
    const res = type
      ? await db.execute({ sql: "SELECT * FROM categories WHERE type=? OR type='both' ORDER BY name", args: [type] })
      : await db.execute('SELECT * FROM categories ORDER BY name')
    return res.rows
  },

  async findById(id) {
    const res = await getDb().execute({ sql: 'SELECT * FROM categories WHERE id = ?', args: [id] })
    return res.rows[0] ?? null
  },

  async create({ name, icon = '💼', color = '#6B7280', type }) {
    const res = await getDb().execute({
      sql:  'INSERT INTO categories (name, icon, color, type) VALUES (?,?,?,?)',
      args: [name, icon, color, type],
    })
    return this.findById(res.lastInsertRowid)
  },

  async update(id, { name, icon, color }) {
    const sets = []; const vals = []
    if (name  !== undefined) { sets.push('name=?');  vals.push(name) }
    if (icon  !== undefined) { sets.push('icon=?');  vals.push(icon) }
    if (color !== undefined) { sets.push('color=?'); vals.push(color) }
    if (!sets.length) return this.findById(id)
    await getDb().execute({ sql: `UPDATE categories SET ${sets.join(',')} WHERE id=?`, args: [...vals, id] })
    return this.findById(id)
  },

  async delete(id) {
    const existing = await this.findById(id)
    if (!existing) return null
    await getDb().execute({ sql: 'DELETE FROM categories WHERE id=?', args: [id] })
    return { id }
  },
}
