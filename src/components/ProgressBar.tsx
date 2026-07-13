interface ProgressBarProps {
  value: number
  max?: number
  label?: string
}

export function ProgressBar({ value, max = 100, label }: ProgressBarProps) {
  const pct = Math.min((value / max) * 100, 100)

  return (
    <div className="progress">
      <i style={{ width: `${pct}%` }} />
      {label && <span className="progress-label">{label}</span>}
    </div>
  )
}
