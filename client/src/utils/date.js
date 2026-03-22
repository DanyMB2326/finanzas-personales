// utils/date.js
export const formatDate = (d) =>
  new Intl.DateTimeFormat('es-MX', { day:'2-digit', month:'short', year:'numeric' })
    .format(new Date(d))

export const toInputDate = (d) =>
  new Date(d).toISOString().split('T')[0]

export const monthYear = (d) =>
  new Intl.DateTimeFormat('es-MX', { month:'long', year:'numeric' }).format(new Date(d))
