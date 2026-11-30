import { FAULTS, useChaos } from '../chaos'

/** The row of fault switches pinned above the navigation. */
export function FaultBar() {
  const { active, trigger, reset, running } = useChaos()
  return (
    <div className="fault-bar">
      <div className="fault-inner" role="group" aria-label="Fault injection">
        <span className="fault-label">
          <span className="fault-dot" data-running={running || undefined} aria-hidden />
          <span className="fault-label-text">Fault injection</span>
        </span>
        {FAULTS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="fault-chip"
            aria-pressed={!!active[f.id]}
            onClick={() => trigger(f.id)}
          >
            <span className="switch" aria-hidden />
            {f.label}
          </button>
        ))}
        <button type="button" className="fault-reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  )
}
