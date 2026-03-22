// ─────────────────────────────────────────
// services/api.js
// All HTTP calls to the Express backend.
// Uses Vite proxy → /api → localhost:3001
// ─────────────────────────────────────────

const BASE = '/api'

async function http(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.message || `HTTP ${res.status}`)
  return json
}

// ── Transactions ──────────────────────────

export const api = {

  transactions: {
    list: (params = {}) => {
      const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== '')
      ).toString()
      return http(`/transactions${qs ? `?${qs}` : ''}`)
    },

    create: (data) =>
      http('/transactions', { method: 'POST', body: JSON.stringify(data) }),

    update: (id, data) =>
      http(`/transactions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

    delete: (id) =>
      http(`/transactions/${id}`, { method: 'DELETE' }),
  },

  // ── Categories ─────────────────────────

  categories: {
    list: (type) => http(`/categories${type ? `?type=${type}` : ''}`),
    create: (data) =>
      http('/categories', { method: 'POST', body: JSON.stringify(data) }),
    delete: (id) =>
      http(`/categories/${id}`, { method: 'DELETE' }),
  },

  // ── Stats ──────────────────────────────

  stats: {
    summary: (params = {}) => {
      const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v)
      ).toString()
      return http(`/stats/summary${qs ? `?${qs}` : ''}`)
    },

    byCategory: (params = {}) => {
      const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v)
      ).toString()
      return http(`/stats/by-category${qs ? `?${qs}` : ''}`)
    },

    monthly: (months = 12) =>
      http(`/stats/monthly?months=${months}`),

    topCategories: (limit = 5) =>
      http(`/stats/top-categories?limit=${limit}`),
  },
}
