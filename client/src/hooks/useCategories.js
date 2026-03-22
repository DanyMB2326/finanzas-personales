// hooks/useCategories.js
import { useState, useEffect } from 'react'
import { api } from '../services/api.js'

export function useCategories(type) {
  const [data,    setData]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    api.categories.list(type)
      .then(res => { if (active) setData(res.data) })
      .catch(e  => { if (active) setError(e.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [type])

  return { data, loading, error }
}
