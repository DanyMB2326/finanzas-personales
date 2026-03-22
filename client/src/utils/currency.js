// utils/currency.js
const fmt = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', minimumFractionDigits: 2,
})

export const formatCurrency = (n) => fmt.format(Number(n) || 0)

export const formatCompact = (n) => {
  const v = Math.abs(Number(n))
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(1)}k`
  return fmt.format(v)
}
