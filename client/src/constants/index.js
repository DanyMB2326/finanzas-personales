export const API_BASE = '/api'

export const TRANSACTION_TYPES = {
  income:  { label: 'Ingreso',  color: 'var(--income)',  bg: 'var(--income-bg)',  sign: '+' },
  expense: { label: 'Gasto',    color: 'var(--expense)', bg: 'var(--expense-bg)', sign: '-' },
}

export const CHART_COLORS = [
  '#E85D04','#7209B7','#3A86FF','#06D6A0',
  '#FFBE0B','#FB5607','#8338EC','#3A0CA3','#4CC9F0',
]

export const MONTHS = [
  'Enero','Febrero','Marzo','Abril','Mayo','Junio',
  'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre',
]

export const CURRENT_YEAR  = new Date().getFullYear()
export const CURRENT_MONTH = new Date().getMonth() + 1
