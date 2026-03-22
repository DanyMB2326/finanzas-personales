// hooks/useTransactions.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { api } from '../services/api.js'

export function useTransactions(filters = {}) {
  const [data,    setData]    = useState([])
  const [total,   setTotal]   = useState(0)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  // Stable serialised key so the effect only re-runs when filters actually change
  const key = JSON.stringify(filters)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.transactions.list(JSON.parse(key))
      setData(res.data)
      setTotal(res.total)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [key]) // eslint-disable-line

  useEffect(() => { load() }, [load])

  const create = useCallback(async (payload) => {
    const res = await api.transactions.create(payload)
    load()
    return res.data
  }, [load])

  const update = useCallback(async (id, payload) => {
    const res = await api.transactions.update(id, payload)
    load()
    return res.data
  }, [load])

  const remove = useCallback(async (id) => {
    await api.transactions.delete(id)
    load()
  }, [load])

  return { data, total, loading, error, refetch: load, create, update, remove }
}
