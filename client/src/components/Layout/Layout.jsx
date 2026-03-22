// Layout.jsx — Bottom Tab Navigation
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { TransactionModal } from '../Modals/TransactionModal.jsx'
import { api } from '../../services/api.js'
import './Layout.css'

export function Layout() {
  const [showAdd, setShowAdd] = useState(false)
  const [saving,  setSaving]  = useState(false)
  const [error,   setError]   = useState(null)

  // Actually saves via API, then notifies pages to refetch
  const handleSave = async (data) => {
    setSaving(true)
    setError(null)
    try {
      await api.transactions.create(data)
      setShowAdd(false)
      // Broadcast to pages so they refetch
      window.dispatchEvent(new CustomEvent('tx_refresh'))
    } catch (e) {
      setError(e.message)
      throw e // Re-throw so modal shows the error
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="app-shell">
      {/* Page content */}
      <div className="app-shell__page">
        <Outlet />
      </div>

      {/* ── Bottom Navigation Bar ── */}
      <nav className="bottom-nav" role="navigation" aria-label="Navegación principal">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `bnav__tab ${isActive ? 'bnav__tab--active' : ''}`}
        >
          <span className="bnav__icon"><HomeIcon /></span>
          <span className="bnav__label">Inicio</span>
        </NavLink>

        {/* Center FAB */}
        <div className="bnav__fab-wrap">
          <button
            className="bnav__fab"
            onClick={() => { setError(null); setShowAdd(true) }}
            aria-label="Registrar movimiento"
          >
            <span className="bnav__fab-plus">+</span>
          </button>
          <span className="bnav__fab-label">Registrar</span>
        </div>

        <NavLink
          to="/transactions"
          className={({ isActive }) => `bnav__tab ${isActive ? 'bnav__tab--active' : ''}`}
        >
          <span className="bnav__icon"><ListIcon /></span>
          <span className="bnav__label">Movimientos</span>
        </NavLink>
      </nav>

      {/* Global add modal */}
      {showAdd && (
        <TransactionModal
          transaction={null}
          onSave={handleSave}
          onClose={() => setShowAdd(false)}
        />
      )}
    </div>
  )
}

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  )
}

function ListIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}
