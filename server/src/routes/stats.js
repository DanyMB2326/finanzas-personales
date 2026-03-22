// routes/stats.js
import { Router } from 'express'
import { statsController } from '../controllers/stats.js'

const router = Router()

router.get('/summary',        statsController.summary)
router.get('/by-category',    statsController.byCategory)
router.get('/monthly',        statsController.monthly)
router.get('/top-categories', statsController.topCategories)

export default router
