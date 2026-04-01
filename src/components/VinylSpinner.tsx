interface Props {
  size?: number
  spinning?: boolean
  label?: string
}

export function VinylSpinner({ size = 120, spinning = true, label }: Props) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className={`vinyl-record flex items-center justify-center ${spinning ? 'animate-spin-medium' : ''}`}
        style={{ width: size, height: size }}
        aria-label="vinyl record"
      >
        <div
          className="vinyl-label rounded-full flex items-center justify-center"
          style={{ width: size * 0.36, height: size * 0.36 }}
        >
          <div
            className="rounded-full bg-espresso"
            style={{ width: size * 0.08, height: size * 0.08 }}
          />
        </div>
      </div>
      {label && (
        <p className="font-mono text-xs tracking-widest text-amber uppercase animate-glow-pulse">
          {label}
        </p>
      )}
    </div>
  )
}
