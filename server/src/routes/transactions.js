// routes/transactions.js
import { Router } from 'express'
import { body, param } from 'express-validator'
import { transactionController } from '../controllers/transactions.js'
import { validate } from '../middleware/validate.js'

const router = Router()

const txRules = [
  body('amount').isFloat({ gt: 0 }).withMessage('amount debe ser mayor a 0'),
  body('type').isIn(['income', 'expense']).withMessage('type debe ser income o expense'),
  body('description').trim().notEmpty().isLength({ max: 200 }),
  body('category_id').isInt({ gt: 0 }),
  body('date').optional().isISO8601(),
]

router.get('/',        transactionController.index)
router.get('/:id',     param('id').isInt(), validate, transactionController.show)
router.post('/',       txRules, validate, transactionController.create)
router.put('/:id',     param('id').isInt(), txRules.map(r => r.optional()), validate, transactionController.update)
router.delete('/:id',  param('id').isInt(), validate, transactionController.destroy)

export default router
