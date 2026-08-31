import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'
import { GameSuccess } from './GameSuccess'

export function StealthGame({ onComplete }: { onComplete: () => void }) {
  const [guardASafe, setGuardASafe] = useState(true)
  const [guardBSafe, setGuardBSafe] = useState(false)
  const [progress, setProgress] = useState(0)
  const [feedback, setFeedback] = useState<'idle' | 'safe' | 'caught'>('idle')

  useEffect(() => {
    const a = setInterval(() => setGuardASafe((s) => !s), 1300)
    const b = setInterval(() => setGuardBSafe((s) => !s), 1750)
    return () => {
      clearInterval(a)
      clearInterval(b)
    }
  }, [])

  useEffect(() => {
    if (feedback === 'idle') return
    const t = setTimeout(() => setFeedback('idle'), 450)
    return () => clearTimeout(t)
  }, [feedback])

  const bothSafe = guardASafe && guardBSafe
  const won = progress >= 100

  const move = () => {
    if (bothSafe) {
      setProgress((p) => Math.min(100, p + 25))
      setFeedback('safe')
    } else {
      setProgress((p) => Math.max(0, p - 10))
      setFeedback('caught')
    }
  }

  if (won) return <GameSuccess label="Clear. Not a sound." onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-5">
      <div className="flex gap-6">
        {[guardASafe, guardBSafe].map((safe, i) => (
          <div
            key={i}
            className={`notch-sm flex h-14 w-10 items-center justify-center border font-hud text-xs transition-colors ${
              safe ? 'border-moss-deep bg-moss-deep/15 text-moss-deep' : 'border-amber-deep bg-amber-deep/15 text-amber-deep'
            }`}
          >
            {safe ? 'away' : 'watch'}
          </div>
        ))}
      </div>

      <p className={`h-5 font-pixel text-[0.65rem] tracking-wide ${feedback === 'safe' ? 'text-moss-deep' : feedback === 'caught' ? 'text-amber-deep' : 'text-transparent'}`}>
        {feedback === 'safe' ? 'Clear — move!' : feedback === 'caught' ? 'Careful — hold!' : '.'}
      </p>

      <div className="w-56">
        <div className="mb-2 h-2 w-full bg-surface-alt">
          <div className="h-full bg-amber-deep transition-all" style={{ width: `${progress}%` }} />
        </div>
        <Button onClick={move} className="w-full justify-center">
          Move
        </Button>
      </div>
    </div>
  )
}
