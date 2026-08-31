import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { GameSuccess } from './GameSuccess'

export function ChoiceGame({ options, onComplete }: { options: string[]; onComplete: () => void }) {
  const [picked, setPicked] = useState<string | null>(null)

  if (picked) return <GameSuccess label="&ldquo;That's how it happened.&rdquo;" onContinue={onComplete} />

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-2">
      {options.map((option) => (
        <Button key={option} variant="secondary" className="w-full text-left" onClick={() => setPicked(option)}>
          {option}
        </Button>
      ))}
    </div>
  )
}
