import { useCategories } from '../../hooks/useCategories.js'
import { MONTHS, CURRENT_YEAR, CURRENT_MONTH } from '../../constants/index.js'
import './TransactionFilters.css'

export function TransactionFilters({ filters, onChange }) {
  const { data: cats } = useCategories()
  const set = (k,v) => onChange({...filters,[k]:v})
  const years = [CURRENT_YEAR, CURRENT_YEAR-1, CURRENT_YEAR-2]

  return (
    <div className="filters">
      {/* Type pills */}
      <div className="filters__pills">
        {[['','Todos'],['income','Ingresos'],['expense','Gastos']].map(([v,l])=>(
          <button key={v}
            className={`filters__pill ${filters.type===v?`filters__pill--active filters__pill--${v||'all'}`:''}`}
            onClick={()=>set('type',v)}>
            {l}
          </button>
        ))}
      </div>

      {/* Selects row */}
      <div className="filters__selects">
        <select className="filters__select" value={filters.month??''} onChange={e=>set('month',e.target.value)}>
          <option value="">Todo el año</option>
          {MONTHS.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
        </select>

        <select className="filters__select" value={filters.year??''} onChange={e=>set('year',e.target.value)}>
          <option value="">Todos los años</option>
          {years.map(y=><option key={y} value={y}>{y}</option>)}
        </select>

        <select className="filters__select" value={filters.category_id??''} onChange={e=>set('category_id',e.target.value)}>
          <option value="">Categoría</option>
          {cats.map(c=><option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>

        <button className="filters__reset"
          onClick={()=>onChange({type:'',month:CURRENT_MONTH,year:CURRENT_YEAR,category_id:''})}>
          ↺
        </button>
      </div>
    </div>
  )
}
