import { useEffect, useState } from 'react'
import { store } from './store'

export function useStore() {
  const [, tick] = useState(0)
  useEffect(() => {
    const unsubscribe = store.subscribe(() => tick(n => n + 1))
    return () => {
      unsubscribe()
    }
  }, [])
  return store
}