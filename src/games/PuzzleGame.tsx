import { useState } from 'react'
import { GameSuccess } from './GameSuccess'

type SymbolId = 'spiral' | 'circle' | 'flame'

const CORRECT_ORDER: SymbolId[] = ['spiral', 'circle', 'flame']

const SYMBOL_PATHS: Record<SymbolId, string> = {
  spiral: `
    <rect x="1" y="1" width="8" height="1" fill="currentColor"/>
    <rect x="1" y="1" width="1" height="6" fill="currentColor"/>
    <rect x="1" y="7" width="6" height="1" fill="currentColor"/>
    <rect x="6" y="4" width="1" height="4" fill="currentColor"/>
    <rect x="3" y="4" width="4" height="1" fill="currentColor"/>
    <rect x="3" y="4" width="1" height="2" fill="currentColor"/>
  `,
  circle: `
    <rect x="3" y="0" width="3" height="1" fill="currentColor"/>
    <rect x="0" y="3" width="1" height="3" fill="currentColor"/>
    <rect x="9" y="3" width="1" height="3" fill="currentColor"/>
    <rect x="3" y="9" width="3" height="1" fill="currentColor"/>
    <rect x="1" y="1" width="1" height="1" fill="currentColor"/>
    <rect x="8" y="1" width="1" height="1" fill="currentColor"/>
    <rect x="1" y="8" width="1" height="1" fill="currentColor"/>
  `,
  flame: `
    <rect x="5" y="0" width="2" height="2" fill="currentColor"/>
    <rect x="4" y="2" width="3" height="2" fill="currentColor"/>
    <rect x="2" y="4" width="4" height="2" fill="currentColor"/>
    <rect x="1" y="6" width="4" height="2" fill="currentColor"/>
    <rect x="2" y="8" width="3" height="1" fill="currentColor"/>
  `,
}

function shuffledSymbols(): SymbolId[] {
  const arr = [...CORRECT_ORDER]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function PuzzleGame({ onComplete }: { onComplete: () => void }) {
  const [tiles] = useState<SymbolId[]>(shuffledSymbols)
  const [selected, setSelected] = useState<SymbolId[]>([])
  const [shakeKey, setShakeKey] = useState(0)

  const won = selected.length === CORRECT_ORDER.length

  const pick = (id: SymbolId) => {
    if (selected.includes(id)) return
    if (id === CORRECT_ORDER[selected.length]) {
      setSelected((prev) => [...prev, id])
    } else {
      setSelected([])
      setShakeKey((k) => k + 1)
    }
  }

  if (won) return <GameSuccess label="The symbols click into place." onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6">
      <p className="font-hud text-lg text-ink-dim">Order: spark, shape, smoke</p>
      <div key={shakeKey} className="flex gap-4" style={{ animation: shakeKey ? 'shake 0.35s ease' : undefined }}>
        {tiles.map((id) => {
          const order = selected.indexOf(id)
          return (
            <button
              key={id}
              onClick={() => pick(id)}
              className={`notch-sm relative flex h-16 w-16 items-center justify-center border transition-colors sm:h-20 sm:w-20 ${
                order >= 0 ? 'border-amber-deep bg-amber-deep/15 text-amber-deep' : 'border-border bg-surface text-ink hover:border-amber-deep'
              }`}
            >
              <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className="h-8 w-8" dangerouslySetInnerHTML={{ __html: SYMBOL_PATHS[id] }} />
              {order >= 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center bg-amber-deep font-hud text-xs text-paper">
                  {order + 1}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
