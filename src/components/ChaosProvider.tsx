import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  ChaosContext,
  FAULTS,
  healthy,
  ORDER,
  SCRIPTS,
  type Chaos,
  type FaultId,
  type LogLine,
  type ServiceId,
  type Status,
} from '../chaos'

let lineId = 0

export function ChaosProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState(healthy)
  const [active, setActive] = useState<Partial<Record<FaultId, boolean>>>({})
  const [log, setLog] = useState<LogLine[]>([])
  const [next, setNext] = useState(0)
  const timers = useRef<number[]>([])
  const activeRef = useRef(active)
  const t0 = useRef(0)

  useEffect(() => {
    activeRef.current = active
  }, [active])

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t))
    timers.current = []
  }, [])
  useEffect(() => clearTimers, [clearTimers])

  const trigger = useCallback((id: FaultId) => {
    if (activeRef.current[id]) return
    const running = Object.values(activeRef.current).some(Boolean)
    if (!running) t0.current = performance.now()
    activeRef.current = { ...activeRef.current, [id]: true }
    setActive(activeRef.current)
    const script = SCRIPTS[id]
    script.forEach(([delay, patch, [tone, event, detail]], i) => {
      const timer = window.setTimeout(() => {
        setServices((s) => {
          const out = { ...s }
          for (const [k, v] of Object.entries(patch) as [ServiceId, [Status, string?]][]) {
            out[k] = { st: v[0], note: v[1] ?? '' }
          }
          return out
        })
        const secs = ((performance.now() - t0.current) / 1000).toFixed(2)
        setLog((l) => [...l, { id: ++lineId, t: `+${secs}s`, tone, event, detail }].slice(-6))
        if (i === script.length - 1) {
          activeRef.current = { ...activeRef.current, [id]: false }
          setActive(activeRef.current)
        }
      }, delay)
      timers.current.push(timer)
    })
  }, [])

  const inject = useCallback(() => {
    trigger(ORDER[next % ORDER.length])
    setNext((n) => n + 1)
  }, [next, trigger])

  const reset = useCallback(() => {
    clearTimers()
    activeRef.current = {}
    setActive({})
    setServices(healthy())
    setLog([])
  }, [clearTimers])

  const value = useMemo<Chaos>(() => {
    const nextId = ORDER[next % ORDER.length]
    return {
      services,
      active,
      log,
      running: Object.values(active).some(Boolean),
      nextFault: FAULTS.find((f) => f.id === nextId)!,
      inject,
      trigger,
      reset,
    }
  }, [services, active, log, next, inject, trigger, reset])

  return <ChaosContext.Provider value={value}>{children}</ChaosContext.Provider>
}
