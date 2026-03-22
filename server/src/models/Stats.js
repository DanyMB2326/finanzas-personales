// models/Stats.js — @libsql/client (async)
import { getDb } from '../config/database.js'

function periodClause(month, year, alias = '') {
  const t = alias ? `${alias}.` : ''
  if (month && year) return `AND strftime('%m-%Y', ${t}date) = '${String(month).padStart(2,'0')}-${year}'`
  if (year)          return `AND strftime('%Y', ${t}date) = '${year}'`
  return ''
}

export const Stats = {

  async summary({ month, year } = {}) {
    const res = await getDb().execute(`
      SELECT
        COALESCE(SUM(CASE WHEN type='income'  THEN amount ELSE 0 END),0) AS total_income,
        COALESCE(SUM(CASE WHEN type='expense' THEN amount ELSE 0 END),0) AS total_expense,
        COALESCE(SUM(CASE WHEN type='income'  THEN amount ELSE -amount END),0) AS balance,
        COUNT(*) AS transaction_count
      FROM transactions WHERE 1=1 ${periodClause(month, year)}
    `)
    return res.rows[0]
  },

  async byCategory({ month, year } = {}) {
    const res = await getDb().execute(`
      SELECT c.id, c.name, c.icon, c.color,
             SUM(t.amount) AS total, COUNT(t.id) AS count
      FROM transactions t JOIN categories c ON c.id = t.category_id
      WHERE t.type='expense' ${periodClause(month, year, 't')}
      GROUP BY c.id, c.name, c.icon, c.color
      ORDER BY total DESC
    `)
    return res.rows
  },

  async monthly(months = 12) {
    const res = await getDb().execute(`
      SELECT
        strftime('%Y-%m', date) AS month,
        strftime('%m/%Y', date) AS label,
        SUM(CASE WHEN type='income'  THEN amount ELSE 0 END) AS income,
        SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS expense
      FROM transactions
      WHERE date >= date('now', '-${months - 1} months', 'start of month')
      GROUP BY strftime('%Y-%m', date)
      ORDER BY month ASC
    `)
    return res.rows
  },

  async topCategories(limit = 5) {
    const res = await getDb().execute({
      sql: `
        SELECT c.name, c.icon, c.color, SUM(t.amount) AS total
        FROM transactions t JOIN categories c ON c.id = t.category_id
        WHERE t.type='expense'
          AND strftime('%Y-%m', t.date) = strftime('%Y-%m', 'now')
        GROUP BY c.id, c.name, c.icon, c.color
        ORDER BY total DESC LIMIT ?`,
      args: [limit],
    })
    return res.rows
  },
}
