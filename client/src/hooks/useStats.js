// hooks/useStats.js
import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api.js'

export function useStats(params = {}) {
  const [summary,    setSummary]    = useState(null)
  const [byCategory, setByCategory] = useState([])
  const [monthly,    setMonthly]    = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState(null)

  const key = JSON.stringify(params)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const p = JSON.parse(key)
      const [s, c, m] = await Promise.all([
        api.stats.summary(p),
        api.stats.byCategory(p),
        api.stats.monthly(12),
      ])
      setSummary(s.data)
      setByCategory(c.data)
      setMonthly(m.data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [key]) // eslint-disable-line

  useEffect(() => { load() }, [load])

  return { summary, byCategory, monthly, loading, error, refetch: load }
}
