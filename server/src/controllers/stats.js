// controllers/stats.js

import { Stats } from '../models/Stats.js'

export const statsController = {

  async summary(req, res, next) {
    try {
      const { month, year } = req.query
      const data = await Stats.summary({ month, year })
      res.json({ ok: true, data })
    } catch (err) { next(err) }
  },

  async byCategory(req, res, next) {
    try {
      const { month, year } = req.query
      const data = await Stats.byCategory({ month, year })
      res.json({ ok: true, data })
    } catch (err) { next(err) }
  },

  async monthly(req, res, next) {
    try {
      const months = Number(req.query.months) || 12
      const data   = await Stats.monthly(months)
      res.json({ ok: true, data })
    } catch (err) { next(err) }
  },

  async topCategories(req, res, next) {
    try {
      const limit = Number(req.query.limit) || 5
      const data  = await Stats.topCategories(limit)
      res.json({ ok: true, data })
    } catch (err) { next(err) }
  },
}
