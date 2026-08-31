export function Pips({ level, max = 5, label = 'Interactive' }: { level: number; max?: number; label?: string }) {
  return (
    <div className="flex items-center gap-[3px]" aria-label={`${label} level ${level} of ${max}`}>
      <span className="mr-1.5 font-pixel text-[0.6rem] tracking-wide text-ink-dim">{label}</span>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={`h-1.5 w-1.5 ${i < level ? 'bg-amber-deep' : 'bg-surface-alt'}`} />
      ))}
    </div>
  )
}
