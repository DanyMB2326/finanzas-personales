// controllers/categories.js

import { Category } from '../models/Category.js'

export const categoryController = {

  async index(req, res, next) {
    try {
      const categories = await Category.findAll(req.query.type)
      res.json({ ok: true, data: categories })
    } catch (err) { next(err) }
  },

  async show(req, res, next) {
    try {
      const cat = await Category.findById(req.params.id)
      if (!cat) return res.status(404).json({ ok: false, message: 'Categoría no encontrada' })
      res.json({ ok: true, data: cat })
    } catch (err) { next(err) }
  },

  async create(req, res, next) {
    try {
      const cat = await Category.create(req.body)
      res.status(201).json({ ok: true, data: cat })
    } catch (err) { next(err) }
  },

  async update(req, res, next) {
    try {
      const cat = await Category.update(req.params.id, req.body)
      if (!cat) return res.status(404).json({ ok: false, message: 'Categoría no encontrada' })
      res.json({ ok: true, data: cat })
    } catch (err) { next(err) }
  },

  async destroy(req, res, next) {
    try {
      const cat = await Category.delete(req.params.id)
      if (!cat) return res.status(404).json({ ok: false, message: 'Categoría no encontrada' })
      res.json({ ok: true, message: 'Categoría eliminada' })
    } catch (err) { next(err) }
  },
}
