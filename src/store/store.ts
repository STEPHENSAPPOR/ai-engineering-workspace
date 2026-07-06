import type { Activity } from '../types'

let _runs = 0, _issues = 0, _tests = 0
let _activity: Activity[] = []
const _subs = new Set<() => void>()
const notify = () => _subs.forEach(fn => fn())

export const store = {
  get runs()     { return _runs },
  get issues()   { return _issues },
  get tests()    { return _tests },
  get activity() { return _activity },
  addIssues: (n: number) => { _issues += n; notify() },
  addTests:  (n: number) => { _tests  += n; notify() },
  push: (a: Omit<Activity, 'id' | 'at'>) => {
    _activity = [{ ...a, id: crypto.randomUUID(), at: new Date() }, ..._activity].slice(0, 20)
    _runs++
    notify()
  },
  subscribe: (fn: () => void) => { _subs.add(fn); return () => _subs.delete(fn) },
}
