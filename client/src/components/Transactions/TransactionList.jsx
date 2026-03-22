// TransactionList.jsx — Clean banking list
import { formatCurrency } from '../../utils/currency.js'
import { formatDate }     from '../../utils/date.js'
import './TransactionList.css'

function TxRow({ tx, onEdit, onDelete, index }) {
  const up = tx.type === 'income'
  return (
    <div className="tx-row" style={{animationDelay:`${index*25}ms`}}>
      <div className="tx-row__icon" style={{background:tx.category_color+'1A',color:tx.category_color}}>
        {tx.category_icon}
      </div>
      <div className="tx-row__info">
        <span className="tx-row__desc">{tx.description}</span>
        <span className="tx-row__sub">{tx.category_name} · {formatDate(tx.date)}</span>
      </div>
      <div className={`tx-row__amt ${up?'tx-row__amt--up':'tx-row__amt--dn'}`}>
        {up?'+':'−'}{formatCurrency(tx.amount)}
      </div>
      <div className="tx-row__btns">
        <button className="tx-row__btn" onClick={()=>onEdit(tx)} aria-label="Editar">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M11.5 2.5L13.5 4.5L5.5 12.5L2.5 13.5L3.5 10.5L11.5 2.5Z"
              stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="tx-row__btn tx-row__btn--del" onClick={()=>onDelete(tx.id)} aria-label="Eliminar">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M2 4H14M6 4V2.5C6 2.22 6.22 2 6.5 2H9.5C9.78 2 10 2.22 10 2.5V4M12 4L11.5 13C11.5 13.28 11.28 13.5 11 13.5H5C4.72 13.5 4.5 13.28 4.5 13L4 4"
              stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export function TransactionList({ data, loading, onEdit, onDelete }) {
  if (loading) return (
    <div className="tx-list">
      {[...Array(5)].map((_,i)=>(
        <div key={i} className="tx-row tx-row--skel" style={{animationDelay:`${i*60}ms`}}/>
      ))}
    </div>
  )

  if (!data?.length) return (
    <div className="tx-empty">
      <span>📭</span>
      <p>Sin movimientos para este período</p>
    </div>
  )

  return (
    <div className="tx-list" role="list">
      {data.map((tx,i)=>(
        <TxRow key={tx.id} tx={tx} index={i} onEdit={onEdit} onDelete={onDelete}/>
      ))}
    </div>
  )
}
