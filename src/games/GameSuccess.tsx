import { Button } from '../components/ui/Button'

export function GameSuccess({ label = 'Got it.', onContinue }: { label?: string; onContinue: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <p className="font-story text-xl italic text-moss-deep">{label}</p>
      <Button onClick={onContinue}>Continue</Button>
    </div>
  )
}
