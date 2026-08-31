import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/ui/Button'
import { GameSuccess } from './GameSuccess'

const HITS_TO_WIN = 3

export function CombatGame({ onComplete }: { onComplete: () => void }) {
  const [hp, setHp] = useState(HITS_TO_WIN)
  const [windowOpen, setWindowOpen] = useState(false)
  const [feedback, setFeedback] = useState<'idle' | 'hit' | 'miss'>('idle')
  const hitRegisteredRef = useRef(false)
  const timeoutsRef = useRef<number[]>([])

  const won = hp <= 0

  useEffect(() => {
    if (won) {
      timeoutsRef.current.forEach((t) => clearTimeout(t))
      return
    }
    let cancelled = false
    const schedule = (fn: () => void, delay: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn()
      }, delay)
      timeoutsRef.current.push(id)
    }
    const openWindow = () => {
      hitRegisteredRef.current = false
      setWindowOpen(true)
      schedule(() => {
        setWindowOpen(false)
        schedule(openWindow, 900 + Math.random() * 700)
      }, 650)
    }
    schedule(openWindow, 600 + Math.random() * 500)
    return () => {
      cancelled = true
      timeoutsRef.current.forEach((t) => clearTimeout(t))
      timeoutsRef.current = []
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [won])

  useEffect(() => {
    if (feedback === 'idle') return
    const t = setTimeout(() => setFeedback('idle'), 350)
    return () => clearTimeout(t)
  }, [feedback])

  const attack = () => {
    if (windowOpen && !hitRegisteredRef.current) {
      hitRegisteredRef.current = true
      setHp((h) => Math.max(0, h - 1))
      setFeedback('hit')
    } else if (!windowOpen) {
      setFeedback('miss')
    }
  }

  if (won) return <GameSuccess label="The guards are down." onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div className="flex gap-2">
        {Array.from({ length: HITS_TO_WIN }, (_, i) => (
          <span key={i} className={`h-3 w-8 ${i < HITS_TO_WIN - hp ? 'bg-surface-alt' : 'bg-amber-deep'}`} />
        ))}
      </div>

      <div
        className={`notch-lg flex h-24 w-24 items-center justify-center border-2 font-pixel text-[0.6rem] tracking-wide transition-all ${
          windowOpen ? 'border-amber-deep bg-amber-deep/20 text-amber-deep' : 'border-border bg-paper-deep text-ink-dim'
        }`}
      >
        {windowOpen ? 'OPEN' : 'GUARD'}
      </div>

      <p
        className={`h-5 font-pixel text-[0.65rem] tracking-wide ${feedback === 'hit' ? 'text-amber-deep' : feedback === 'miss' ? 'text-ink-dim' : 'text-transparent'}`}
      >
        {feedback === 'hit' ? 'Hit!' : feedback === 'miss' ? 'Too soon.' : '.'}
      </p>

      <Button onClick={attack}>Attack</Button>
    </div>
  )
}
