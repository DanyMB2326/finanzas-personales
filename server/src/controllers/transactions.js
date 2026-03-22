// ─────────────────────────────────────────
// controllers/transactions.js
// ─────────────────────────────────────────

import { Transaction } from '../models/Transaction.js'

export const transactionController = {

  async index(req, res, next) {
    try {
      const { type, category_id, month, year, limit, offset } = req.query
      const result = await Transaction.findAll({ type, category_id, month, year, limit, offset })
      res.json({ ok: true, ...result })
    } catch (err) { next(err) }
  },

  async show(req, res, next) {
    try {
      const tx = await Transaction.findById(req.params.id)
      if (!tx) return res.status(404).json({ ok: false, message: 'Transacción no encontrada' })
      res.json({ ok: true, data: tx })
    } catch (err) { next(err) }
  },

  async create(req, res, next) {
    try {
      const tx = await Transaction.create(req.body)
      res.status(201).json({ ok: true, data: tx })
    } catch (err) { next(err) }
  },

  async update(req, res, next) {
    try {
      const tx = await Transaction.update(req.params.id, req.body)
      if (!tx) return res.status(404).json({ ok: false, message: 'Transacción no encontrada' })
      res.json({ ok: true, data: tx })
    } catch (err) { next(err) }
  },

  async destroy(req, res, next) {
    try {
      const tx = await Transaction.delete(req.params.id)
      if (!tx) return res.status(404).json({ ok: false, message: 'Transacción no encontrada' })
      res.json({ ok: true, message: 'Transacción eliminada' })
    } catch (err) { next(err) }
  },
}
