import { useState, useEffect, useCallback } from 'react'

const KEY = 'kr_evals_v1'

export function useKRStorage() {
  const [records, setRecords] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] }
    catch { return [] }
  })

  const persist = useCallback((list) => {
    setRecords(list)
    localStorage.setItem(KEY, JSON.stringify(list))
  }, [])

  const add = useCallback((entry) => {
    setRecords(prev => {
      const next = [entry, ...prev]
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const remove = useCallback((id) => {
    setRecords(prev => {
      const next = prev.filter(r => r.id !== id)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const clearAll = useCallback(() => {
    localStorage.removeItem(KEY)
    setRecords([])
  }, [])

  return { records, add, remove, clearAll }
}
