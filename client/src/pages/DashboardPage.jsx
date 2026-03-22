// DashboardPage.jsx — Modern Banking Home
import { useState, useEffect, useCallback } from 'react'
import { useStats }         from '../hooks/useStats.js'
import { useTransactions }  from '../hooks/useTransactions.js'
import { SummaryCards }     from '../components/Summary/SummaryCards.jsx'
import { MonthlyChart }     from '../components/Charts/MonthlyChart.jsx'
import { CategoryChart }    from '../components/Charts/CategoryChart.jsx'
import { TransactionList }  from '../components/Transactions/TransactionList.jsx'
import { TransactionModal } from '../components/Modals/TransactionModal.jsx'
import { CURRENT_MONTH, CURRENT_YEAR, MONTHS } from '../constants/index.js'
import './Pages.css'

export function DashboardPage() {
  const [editingTx, setEditingTx] = useState(null)
  const [showEdit,  setShowEdit]  = useState(false)

  const p = { month: CURRENT_MONTH, year: CURRENT_YEAR }
  const { summary, byCategory, monthly, loading: sl, refetch: rs } = useStats(p)
  const { data: txs, loading: tl, update, remove, refetch: rt }    = useTransactions({ ...p, limit: 8 })

  // Refresh when global FAB saves a new transaction
  const refresh = useCallback(() => { rs(); rt() }, [rs, rt])
  useEffect(() => {
    window.addEventListener('tx_refresh', refresh)
    return () => window.removeEventListener('tx_refresh', refresh)
  }, [refresh])

  const handleSave = async (data) => {
    await update(editingTx.id, data)
    refresh()
    setShowEdit(false)
    setEditingTx(null)
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar este movimiento?')) { await remove(id); refresh() }
  }

  const hour     = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div className="page">

      {/* ── Hero (dark) ── */}
      <div className="page-hero">
        <span className="page-hero__eyebrow">{MONTHS[CURRENT_MONTH - 1]} {CURRENT_YEAR}</span>
        <p className="page-hero__greeting">{greeting},</p>
        <h1 className="page-hero__title">Tu <span>balance</span></h1>
        <SummaryCards summary={summary} loading={sl} />
      </div>

      {/* ── Body (light) ── */}
      <div className="page-body">

        <div className="section-label">Análisis</div>
        <div className="charts-grid">
          <div className="card">
            <div className="card__head">
              <span className="card__title">12 meses</span>
              <span className="badge">Evolución</span>
            </div>
            <MonthlyChart data={monthly} loading={sl} />
          </div>
          <div className="card">
            <div className="card__head">
              <span className="card__title">Categorías</span>
              <span className="badge">Gastos</span>
            </div>
            <CategoryChart data={byCategory} loading={sl} />
          </div>
        </div>

        <div className="section-label">Últimos movimientos</div>
        <div className="card">
          <div className="card__head">
            <span className="card__title">Recientes</span>
            <a href="/transactions" className="card__link">Ver todos ›</a>
          </div>
          <TransactionList
            data={txs}
            loading={tl}
            onEdit={tx => { setEditingTx(tx); setShowEdit(true) }}
            onDelete={handleDelete}
          />
        </div>

      </div>

      {/* Edit modal (no create — that's via global FAB) */}
      {showEdit && editingTx && (
        <TransactionModal
          transaction={editingTx}
          onSave={handleSave}
          onClose={() => { setShowEdit(false); setEditingTx(null) }}
        />
      )}
    </div>
  )
}
