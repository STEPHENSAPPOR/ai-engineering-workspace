import { useEffect, useState } from 'react'
import { store } from './store'
export function useStore() {
  const [, tick] = useState(0)
  useEffect(() => store.subscribe(() => tick(n => n + 1)), [])
  return store
}
