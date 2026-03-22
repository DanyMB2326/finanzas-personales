import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { formatCompact } from '../../utils/currency.js'
import './Charts.css'

const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tip">
      <p className="chart-tip__label">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{color:p.color, fontFamily:'DM Mono', fontSize:'.82rem'}}>
          {p.name === 'income' ? 'Ingresos' : 'Gastos'}: {formatCompact(p.value)}
        </p>
      ))}
    </div>
  )
}

export function MonthlyChart({ data, loading }) {
  if (loading) return <div className="chart-skel" />
  if (!data?.length) return <p className="chart-empty">Sin datos aún</p>
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{top:4,right:4,left:-20,bottom:0}}>
          <defs>
            <linearGradient id="gradUp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#1A7A42" stopOpacity={.3}/>
              <stop offset="95%" stopColor="#1A7A42" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gradDn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#C03A2B" stopOpacity={.25}/>
              <stop offset="95%" stopColor="#C03A2B" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#DDD7C8" vertical={false}/>
          <XAxis dataKey="label" tick={{fontSize:9,fill:'#7B8F7E',fontFamily:'DM Mono'}} axisLine={false} tickLine={false}/>
          <YAxis tickFormatter={formatCompact} tick={{fontSize:9,fill:'#7B8F7E',fontFamily:'DM Mono'}} axisLine={false} tickLine={false} width={48}/>
          <Tooltip content={<Tip/>} cursor={{stroke:'#DDD7C8'}}/>
          <Area type="monotone" dataKey="income"  name="income"  stroke="#1A7A42" strokeWidth={2} fill="url(#gradUp)"/>
          <Area type="monotone" dataKey="expense" name="expense" stroke="#C03A2B" strokeWidth={2} fill="url(#gradDn)"/>
        </AreaChart>
      </ResponsiveContainer>
      <div className="chart-legend">
        <span><i style={{background:'#1A7A42'}}/> Ingresos</span>
        <span><i style={{background:'#C03A2B'}}/> Gastos</span>
      </div>
    </div>
  )
}
