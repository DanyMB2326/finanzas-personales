// SummaryCards.jsx — Hero Balance Card + mini stats
import { formatCurrency } from '../../utils/currency.js'
import './SummaryCards.css'

export function SummaryCards({ summary, loading }) {
  const {
    total_income  = 0,
    total_expense = 0,
    balance       = 0,
  } = summary ?? {}

  const savingsRate = total_income > 0 ? (balance / total_income) * 100 : 0
  const expenseRate = total_income > 0 ? (total_expense / total_income) * 100 : 0

  return (
    <div className="summary-wrap">
      {/* ── Big Balance Number ── */}
      <div className="hero-balance">
        <div className="hero-balance__label">Saldo del mes</div>
        {loading ? (
          <div className="hero-balance__skeleton" />
        ) : (
          <div className={`hero-balance__amount ${balance < 0 ? 'hero-balance__amount--neg' : ''}`}>
            {balance < 0 ? '−' : '+'}{formatCurrency(Math.abs(balance))}
          </div>
        )}
        <div className="hero-balance__status">
          {loading ? '' : balance >= 0
            ? '✦ Finanzas en orden'
            : '⚠ Gastos superiores a ingresos'}
        </div>
      </div>

      {/* ── Stat chips ── */}
      {!loading && (
        <div className="stat-chips">
          <div className="stat-chip stat-chip--up">
            <div className="stat-chip__icon">↑</div>
            <div className="stat-chip__body">
              <span className="stat-chip__label">Ingresos</span>
              <span className="stat-chip__value">{formatCurrency(total_income)}</span>
            </div>
          </div>

          <div className="stat-chip stat-chip--dn">
            <div className="stat-chip__icon">↓</div>
            <div className="stat-chip__body">
              <span className="stat-chip__label">Gastos</span>
              <span className="stat-chip__value">{formatCurrency(total_expense)}</span>
            </div>
          </div>

          <div className="stat-chip stat-chip--save">
            <div className="stat-chip__icon">◎</div>
            <div className="stat-chip__body">
              <span className="stat-chip__label">Ahorro</span>
              <span className="stat-chip__value">
                {savingsRate > 0 ? `${savingsRate.toFixed(0)}%` : '—'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── Spend progress bar ── */}
      {!loading && total_income > 0 && (
        <div className="spend-bar">
          <div className="spend-bar__track">
            <div
              className={`spend-bar__fill ${expenseRate > 90 ? 'spend-bar__fill--danger' : expenseRate > 70 ? 'spend-bar__fill--warn' : ''}`}
              style={{ width: `${Math.min(expenseRate, 100)}%` }}
            />
          </div>
          <div className="spend-bar__labels">
            <span>Gastaste el <strong>{expenseRate.toFixed(0)}%</strong> de tus ingresos</span>
            <span className="spend-bar__remain">{formatCurrency(Math.max(balance, 0))} disponibles</span>
          </div>
        </div>
      )}
    </div>
  )
}
