import { useState } from 'react'
import { PixelIcon } from '../components/ui/PixelIcon'
import { GameSuccess } from './GameSuccess'

interface Tile {
  isClue: boolean
  revealed: boolean
}

const TILE_COUNT = 9
const CLUE_COUNT = 3

function makeTiles(): Tile[] {
  const clueIndexes = new Set<number>()
  while (clueIndexes.size < CLUE_COUNT) {
    clueIndexes.add(Math.floor(Math.random() * TILE_COUNT))
  }
  return Array.from({ length: TILE_COUNT }, (_, i) => ({ isClue: clueIndexes.has(i), revealed: false }))
}

export function ExplorationGame({ onComplete }: { onComplete: () => void }) {
  const [tiles, setTiles] = useState<Tile[]>(makeTiles)

  const found = tiles.filter((t) => t.isClue && t.revealed).length
  const won = found >= CLUE_COUNT

  const reveal = (index: number) => {
    setTiles((prev) => prev.map((t, i) => (i === index ? { ...t, revealed: true } : t)))
  }

  if (won) return <GameSuccess label={`Found all ${CLUE_COUNT} clues.`} onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <p className="font-hud text-lg text-ink-dim">
        {found} / {CLUE_COUNT} found
      </p>
      <div className="grid grid-cols-3 gap-2">
        {tiles.map((tile, i) => (
          <button
            key={i}
            onClick={() => reveal(i)}
            disabled={tile.revealed}
            className={`notch-sm flex h-16 w-16 items-center justify-center border transition-colors sm:h-20 sm:w-20 ${
              !tile.revealed
                ? 'border-border bg-surface hover:border-amber-deep'
                : tile.isClue
                  ? 'border-amber-deep bg-amber-deep/15'
                  : 'border-border bg-paper-deep'
            }`}
          >
            {tile.revealed && tile.isClue && <PixelIcon name="sparkle" className="h-5 w-5 text-amber-deep" />}
            {tile.revealed && !tile.isClue && <span className="font-hud text-xl text-ink-dim">&mdash;</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
