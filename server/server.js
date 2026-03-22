// ─────────────────────────────────────────
// server.js — Express entry point
// ─────────────────────────────────────────

import 'dotenv/config'
import express    from 'express'
import cors       from 'cors'

import transactionRoutes from './src/routes/transactions.js'
import categoryRoutes    from './src/routes/categories.js'
import statsRoutes       from './src/routes/stats.js'
import { errorHandler }  from './src/middleware/errorHandler.js'

const app  = express()
const PORT = process.env.PORT || 3001

// ── Middleware ─────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logger (development)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
  })
}

// ── Routes ────────────────────────────────
app.use('/api/transactions', transactionRoutes)
app.use('/api/categories',   categoryRoutes)
app.use('/api/stats',        statsRoutes)

// Health check
app.get('/api/health', (_req, res) =>
  res.json({ ok: true, timestamp: new Date().toISOString() })
)

// 404
app.use((_req, res) =>
  res.status(404).json({ ok: false, message: 'Ruta no encontrada' })
)

// ── Error handler (must be last) ──────────
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`)
  console.log(`   ENV: ${process.env.NODE_ENV || 'development'}\n`)
})
