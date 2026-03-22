import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { formatCurrency } from '../../utils/currency.js'
import { CHART_COLORS }   from '../../constants/index.js'
import './Charts.css'

const Tip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="chart-tip">
      <p className="chart-tip__label">{d.payload.icon} {d.payload.name}</p>
      <p style={{fontFamily:'DM Mono',fontSize:'.82rem',color:'#F5F1E8'}}>{formatCurrency(d.value)}</p>
    </div>
  )
}

const pctLabel = ({cx,cy,midAngle,innerRadius,outerRadius,percent}) => {
  if (percent < .07) return null
  const R = Math.PI/180
  const r = innerRadius + (outerRadius-innerRadius)*.58
  return (
    <text x={cx+r*Math.cos(-midAngle*R)} y={cy+r*Math.sin(-midAngle*R)}
      fill="#fff" textAnchor="middle" dominantBaseline="central"
      style={{fontSize:'.65rem',fontFamily:'DM Mono',fontWeight:600}}>
      {`${(percent*100).toFixed(0)}%`}
    </text>
  )
}

export function CategoryChart({ data, loading }) {
  if (loading) return <div className="chart-skel" />
  if (!data?.length) return <p className="chart-empty">Sin gastos este período</p>

  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} dataKey="total" cx="50%" cy="50%"
            innerRadius={48} outerRadius={80} paddingAngle={2}
            labelLine={false} label={pctLabel}>
            {data.map((e,i)=>(
              <Cell key={e.id} fill={e.color||CHART_COLORS[i%CHART_COLORS.length]}/>
            ))}
          </Pie>
          <Tooltip content={<Tip/>}/>
        </PieChart>
      </ResponsiveContainer>
      <div className="cat-legend">
        {data.slice(0,4).map((d,i)=>(
          <div key={d.id} className="cat-legend__item">
            <span className="cat-legend__dot" style={{background:d.color||CHART_COLORS[i%CHART_COLORS.length]}}/>
            <span className="cat-legend__name">{d.icon} {d.name}</span>
            <span className="cat-legend__amt">{formatCurrency(d.total)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
