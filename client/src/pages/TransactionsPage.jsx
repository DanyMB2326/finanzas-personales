// TransactionsPage.jsx — Ledger view
import { useState, useEffect, useCallback } from 'react'
import { useTransactions }    from '../hooks/useTransactions.js'
import { TransactionList }    from '../components/Transactions/TransactionList.jsx'
import { TransactionFilters } from '../components/Transactions/TransactionFilters.jsx'
import { TransactionModal }   from '../components/Modals/TransactionModal.jsx'
import { formatCurrency }     from '../utils/currency.js'
import { CURRENT_MONTH, CURRENT_YEAR } from '../constants/index.js'
import './Pages.css'

export function TransactionsPage() {
  const [filters,   setFilters]  = useState({ type:'', month:CURRENT_MONTH, year:CURRENT_YEAR, category_id:'' })
  const [editingTx, setEditingTx]= useState(null)
  const [showEdit,  setShowEdit] = useState(false)

  const { data, total, loading, update, remove, refetch } = useTransactions(filters)

  // Refresh when global FAB saves a new transaction
  const refresh = useCallback(() => refetch(), [refetch])
  useEffect(() => {
    window.addEventListener('tx_refresh', refresh)
    return () => window.removeEventListener('tx_refresh', refresh)
  }, [refresh])

  const handleSave = async (payload) => {
    await update(editingTx.id, payload)
    setShowEdit(false)
    setEditingTx(null)
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar este movimiento?')) await remove(id)
  }

  const inc = data.filter(t => t.type === 'income') .reduce((s, t) => s + Number(t.amount), 0)
  const exp = data.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  const bal = inc - exp

  return (
    <div className="page">

      {/* ── Hero ── */}
      <div className="page-hero" style={{ paddingBottom: 'var(--s6)' }}>
        <span className="page-hero__eyebrow">Libro mayor</span>
        <h1 className="page-hero__title">Movimientos</h1>
        <p style={{
          color: 'rgba(245,241,232,.38)', fontFamily: 'var(--mono)',
          fontSize: '.72rem', marginTop: 'var(--s1)', position: 'relative'
        }}>
          {total} registro{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
        </p>
      </div>

      {/* ── Body ── */}
      <div className="page-body">

        <TransactionFilters filters={filters} onChange={setFilters} />

        {!loading && data.length > 0 && (
          <div className="summary-bar">
            <span className="summary-bar__item summary-bar__item--up">
              ↑ <strong>{formatCurrency(inc)}</strong>
            </span>
            <span className="summary-bar__sep">|</span>
            <span className="summary-bar__item summary-bar__item--dn">
              ↓ <strong>{formatCurrency(exp)}</strong>
            </span>
            <span className="summary-bar__sep">|</span>
            <span className={`summary-bar__item summary-bar__item--${bal >= 0 ? 'up' : 'dn'}`}>
              ◈ <strong>{formatCurrency(bal)}</strong>
            </span>
          </div>
        )}

        <div className="card" style={{ padding: 'var(--s3) var(--s4)' }}>
          <TransactionList
            data={data}
            loading={loading}
            onEdit={tx => { setEditingTx(tx); setShowEdit(true) }}
            onDelete={handleDelete}
          />
        </div>

      </div>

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
