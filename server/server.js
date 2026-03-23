// ─────────────────────────────────────────
// server.js — Express entry point
// ─────────────────────────────────────────

import 'dotenv/config'
import express   from 'express'
import cors      from 'cors'

import transactionRoutes from './src/routes/transactions.js'
import categoryRoutes    from './src/routes/categories.js'
import statsRoutes       from './src/routes/stats.js'
import { errorHandler }  from './src/middleware/errorHandler.js'

const app  = express()
const PORT = process.env.PORT || 3001

// ── CORS: acepta los origins declarados en CLIENT_URL (separados por coma) ──
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(s => s.trim())

app.use(cors({
  origin: (origin, cb) => {
    // Permitir llamadas sin origin (curl, Postman, Render health-checks)
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error(`CORS bloqueado: ${origin}`))
  },
  credentials: true,
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ── Logger (solo en desarrollo) ──
if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
  })
}

// ── Rutas ──
app.use('/api/transactions', transactionRoutes)
app.use('/api/categories',   categoryRoutes)
app.use('/api/stats',        statsRoutes)

// Health check (Render lo usa para verificar que el servidor está vivo)
app.get('/api/health', (_req, res) =>
  res.json({ ok: true, env: process.env.NODE_ENV, ts: new Date().toISOString() })
)

// 404
app.use((_req, res) =>
  res.status(404).json({ ok: false, message: 'Ruta no encontrada' })
)

// Error handler global
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor en http://localhost:${PORT}`)
  console.log(`   Entorno: ${process.env.NODE_ENV || 'development'}`)
  console.log(`   CORS:    ${allowedOrigins.join(', ')}\n`)
})
