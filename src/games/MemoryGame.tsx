import { useEffect, useState } from 'react'
import { GameSuccess } from './GameSuccess'

const TILE_COLORS = ['bg-amber-deep', 'bg-moss-deep', 'bg-ink-dim', 'bg-amber-bright']
const SEQUENCE_LENGTH = 4

function randomSequence(): number[] {
  return Array.from({ length: SEQUENCE_LENGTH }, () => Math.floor(Math.random() * TILE_COLORS.length))
}

export function MemoryGame({ onComplete }: { onComplete: () => void }) {
  const [sequence] = useState<number[]>(randomSequence)
  const [showIndex, setShowIndex] = useState(-1)
  const [phase, setPhase] = useState<'watch' | 'input'>('watch')
  const [input, setInput] = useState<number[]>([])

  useEffect(() => {
    if (phase !== 'watch') return
    let step = 0
    const id = setInterval(() => {
      setShowIndex(sequence[step] ?? -1)
      step += 1
      if (step > sequence.length) {
        clearInterval(id)
        setShowIndex(-1)
        setPhase('input')
      }
    }, 600)
    return () => clearInterval(id)
  }, [phase, sequence])

  const won = input.length === sequence.length

  const pick = (tile: number) => {
    if (phase !== 'input') return
    const nextIndex = input.length
    if (sequence[nextIndex] === tile) {
      setInput((prev) => [...prev, tile])
    } else {
      setInput([])
      setPhase('watch')
    }
  }

  if (won) return <GameSuccess label="You remembered it exactly." onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <p className="font-hud text-lg text-ink-dim">{phase === 'watch' ? 'Watch closely…' : 'Repeat the sequence'}</p>
      <div className="grid grid-cols-2 gap-3">
        {TILE_COLORS.map((color, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            disabled={phase !== 'input'}
            className={`notch-sm h-16 w-16 border border-border transition-opacity sm:h-20 sm:w-20 ${color} ${
              showIndex === i ? 'opacity-100' : phase === 'watch' ? 'opacity-25' : 'opacity-70 hover:opacity-100'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
