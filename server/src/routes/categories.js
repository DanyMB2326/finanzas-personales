// routes/categories.js
import { Router } from 'express'
import { body, param } from 'express-validator'
import { categoryController } from '../controllers/categories.js'
import { validate } from '../middleware/validate.js'

const router = Router()

const catRules = [
  body('name').trim().notEmpty().isLength({ max: 60 }),
  body('icon').optional().isLength({ max: 10 }),
  body('color').optional().matches(/^#[0-9A-Fa-f]{3,6}$/),
  body('type').isIn(['income', 'expense', 'both']),
]

router.get('/',       categoryController.index)
router.get('/:id',    param('id').isInt(), validate, categoryController.show)
router.post('/',      catRules, validate, categoryController.create)
router.put('/:id',    param('id').isInt(), catRules.map(r => r.optional()), validate, categoryController.update)
router.delete('/:id', param('id').isInt(), validate, categoryController.destroy)

export default router
