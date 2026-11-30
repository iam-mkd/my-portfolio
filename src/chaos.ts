import { createContext, useContext } from 'react'

/**
 * A simulated chaos test. Faults run scripted timelines that move the three
 * "services" on the page through retry, fallback and recovery. Nothing here
 * touches the network: it is a demonstration of failure handling, run
 * entirely in the visitor's browser.
 */

export type ServiceId = 'work' | 'exp' | 'ai'
export type Status = 'ok' | 'retry' | 'slow' | 'open' | 'half' | 'down' | 'start'
export type FaultId = 'rate' | 'lat' | 'pod' | 'llm'
export type Tone = 'ok' | 'warn' | 'bad'

export type ServiceState = { st: Status; note: string }
export type LogLine = { id: number; t: string; tone: Tone | 'plain'; event: string; detail: string }

export type Step = [
  delay: number,
  patch: Partial<Record<ServiceId, [Status, string?]>>,
  line: [Tone | 'plain', string, string],
]

export const SERVICES: { id: ServiceId; name: string; route: string; ok: string; ms: number }[] = [
  {
    id: 'work',
    name: 'Selected work',
    route: '/api/work',
    ok: 'RunWeave, ScoutFlow and two more open-source projects, each with measured results.',
    ms: 41,
  },
  {
    id: 'exp',
    name: 'Experience',
    route: '/api/experience',
    ok: '7+ years at TCS on Citi systems: 21 microservices, 7 on AWS, 30+ releases a year.',
    ms: 38,
  },
  {
    id: 'ai',
    name: 'AI service',
    route: '/api/ask',
    ok: 'Answers grounded in retrieved documents. Cut dispute calls from 28 to 24 minutes.',
    ms: 112,
  },
]

export const FAULTS: { id: FaultId; label: string }[] = [
  { id: 'rate', label: '429 rate limit' },
  { id: 'lat', label: '+800 ms latency' },
  { id: 'pod', label: 'Kill a pod' },
  { id: 'llm', label: 'LLM timeout' },
]

export const SCRIPTS: Record<FaultId, Step[]> = {
  rate: [
    [0, { work: ['retry', '429 · retry 1/3'] }, ['warn', 'fault.injected', '429 on /api/work']],
    [700, { work: ['retry', '429 · retry 2/3'] }, ['plain', 'retry 2/3', 'backoff 400 ms']],
    [1500, { work: ['open', 'circuit open · cache'] }, ['bad', 'circuit.open', '/api/work → cached copy']],
    [4300, { work: ['half', 'half-open · probing'] }, ['plain', 'circuit.half_open', 'probe sent']],
    [5000, { work: ['ok'] }, ['ok', 'recovered', '/api/work healthy']],
  ],
  lat: [
    [
      0,
      { work: ['slow', 'p95 840 ms'], exp: ['slow', 'p95 860 ms'], ai: ['slow', 'p95 910 ms'] },
      ['warn', 'fault.injected', '+800 ms on every route'],
    ],
    [1000, {}, ['plain', 'deadline', '1 s budget holding, nothing dropped']],
    [
      2300,
      { work: ['slow', 'hedged · 212 ms'], exp: ['slow', 'hedged · 198 ms'], ai: ['slow', 'hedged · 240 ms'] },
      ['plain', 'hedging', 'backup requests won on 3 routes'],
    ],
    [3700, { work: ['ok'], exp: ['ok'], ai: ['ok'] }, ['ok', 'recovered', 'p95 back to 41 ms']],
  ],
  pod: [
    [0, { exp: ['down', 'pod killed'] }, ['bad', 'pod.killed', 'experience-7c9f']],
    [1100, { exp: ['start', 'readiness 1/3'] }, ['plain', 'scheduled', 'new pod on node-2']],
    [2100, { exp: ['start', 'readiness 2/3'] }, ['plain', 'probe', 'readiness 2/3']],
    [3000, { exp: ['ok'] }, ['ok', 'ready', 'traffic restored, no requests lost']],
  ],
  llm: [
    [0, { ai: ['retry', 'LLM timeout · 8 s'] }, ['warn', 'fault.injected', 'LLM timeout on /api/ask']],
    [1100, { ai: ['open', 'fallback · cached answer'] }, ['bad', 'fallback', 'cached answer, sources attached']],
    [3900, { ai: ['half', 'probing primary model'] }, ['plain', 'probe', 'primary model']],
    [4600, { ai: ['ok'] }, ['ok', 'recovered', 'primary model healthy']],
  ],
}

/** The hero button walks through the faults in this order. */
export const ORDER: FaultId[] = ['rate', 'llm', 'pod', 'lat']

export const healthy = (): Record<ServiceId, ServiceState> => ({
  work: { st: 'ok', note: '' },
  exp: { st: 'ok', note: '' },
  ai: { st: 'ok', note: '' },
})

export const toneOf = (st: Status): Tone => (st === 'ok' ? 'ok' : st === 'open' || st === 'down' ? 'bad' : 'warn')

export const liveLabel: Record<Status, string> = {
  ok: 'live',
  retry: 'retrying',
  slow: 'slow',
  open: 'serving cache',
  half: 'recovering',
  down: 'pod down',
  start: 'restarting',
}

export type Chaos = {
  services: Record<ServiceId, ServiceState>
  active: Partial<Record<FaultId, boolean>>
  log: LogLine[]
  running: boolean
  nextFault: (typeof FAULTS)[number]
  inject: () => void
  trigger: (id: FaultId) => void
  reset: () => void
}

export const ChaosContext = createContext<Chaos | null>(null)

export function useChaos() {
  const ctx = useContext(ChaosContext)
  if (!ctx) throw new Error('useChaos must be used inside ChaosProvider')
  return ctx
}
