// components/Modals/TransactionModal.jsx
import { useState, useEffect, useRef } from 'react'
import { useCategories }    from '../../hooks/useCategories.js'
import './TransactionModal.css'

const EMPTY = {
  type: 'expense', amount: '', description: '',
  category_id: '', date: new Date().toISOString().split('T')[0], notes: '',
}

export function TransactionModal({ transaction, onSave, onClose }) {
  const isEdit            = !!transaction?.id
  const [form, setForm]   = useState(isEdit ? {
    ...EMPTY,
    type:        transaction.type,
    amount:      transaction.amount,
    description: transaction.description,
    category_id: transaction.category_id,
    date:        transaction.date?.split('T')[0] ?? EMPTY.date,
    notes:       transaction.notes ?? '',
  } : EMPTY)

  const [errors,   setErrors]   = useState({})
  const [saving,   setSaving]   = useState(false)
  const { data: categories }    = useCategories(form.type)
  const firstRef = useRef(null)

  useEffect(() => { firstRef.current?.focus() }, [])
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  // Reset category when type changes
  useEffect(() => {
    if (!isEdit) setForm(f => ({ ...f, category_id: '' }))
  }, [form.type, isEdit])

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => ({ ...e, [field]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = 'Monto inválido'
    if (!form.description.trim())
      e.description = 'La descripción es requerida'
    if (!form.category_id)
      e.category_id = 'Selecciona una categoría'
    if (!form.date)
      e.date = 'La fecha es requerida'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      await onSave({
        ...form,
        amount: Number(form.amount),
        category_id: Number(form.category_id),
      })
      onClose()
    } catch (e) {
      setErrors({ submit: e.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="tx-modal">
        {/* Header */}
        <div className="tx-modal__header">
          <h2 className="tx-modal__title" id="tx-modal-title">
            {isEdit ? 'Editar transacción' : 'Nueva transacción'}
          </h2>
          <button className="tx-modal__close" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>

        {/* Type toggle */}
        <div className="tx-modal__type-toggle">
          {['expense', 'income'].map(t => (
            <button
              key={t}
              className={`type-btn type-btn--${t} ${form.type === t ? 'type-btn--active' : ''}`}
              onClick={() => set('type', t)}
            >
              {t === 'income' ? '↑ Ingreso' : '↓ Gasto'}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div className="tx-modal__body">
          {/* Amount */}
          <div className="field">
            <label className="field__label" htmlFor="tx-amount">Monto</label>
            <div className="field__prefix-wrap">
              <span className="field__prefix">$</span>
              <input
                ref={firstRef}
                id="tx-amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                className={`field__input field__input--prefixed ${errors.amount ? 'field__input--error' : ''}`}
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
              />
            </div>
            {errors.amount && <span className="field__error">{errors.amount}</span>}
          </div>

          {/* Description */}
          <div className="field">
            <label className="field__label" htmlFor="tx-desc">Descripción</label>
            <input
              id="tx-desc"
              type="text"
              placeholder="¿En qué gastaste / recibiste?"
              maxLength={200}
              className={`field__input ${errors.description ? 'field__input--error' : ''}`}
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
            {errors.description && <span className="field__error">{errors.description}</span>}
          </div>

          {/* Category */}
          <div className="field">
            <label className="field__label" htmlFor="tx-cat">Categoría</label>
            <select
              id="tx-cat"
              className={`field__select ${errors.category_id ? 'field__input--error' : ''}`}
              value={form.category_id}
              onChange={e => set('category_id', e.target.value)}
            >
              <option value="">Seleccionar…</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
            {errors.category_id && <span className="field__error">{errors.category_id}</span>}
          </div>

          {/* Date */}
          <div className="field">
            <label className="field__label" htmlFor="tx-date">Fecha</label>
            <input
              id="tx-date"
              type="date"
              className={`field__input ${errors.date ? 'field__input--error' : ''}`}
              value={form.date}
              onChange={e => set('date', e.target.value)}
            />
            {errors.date && <span className="field__error">{errors.date}</span>}
          </div>

          {/* Notes */}
          <div className="field">
            <label className="field__label" htmlFor="tx-notes">Notas <span className="field__optional">(opcional)</span></label>
            <textarea
              id="tx-notes"
              rows={2}
              placeholder="Notas adicionales…"
              className="field__textarea"
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
            />
          </div>

          {errors.submit && <p className="field__error field__error--submit">{errors.submit}</p>}
        </div>

        {/* Footer */}
        <div className="tx-modal__footer">
          <button className="btn btn--ghost" onClick={onClose}>Cancelar</button>
          <button
            className={`btn btn--primary btn--${form.type}`}
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Agregar'}
          </button>
        </div>
      </div>
    </div>
  )
}
