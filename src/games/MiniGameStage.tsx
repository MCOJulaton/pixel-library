import type { InteractiveMoment } from '../types/content'
import { ExplorationGame } from './ExplorationGame'
import { PuzzleGame } from './PuzzleGame'
import { StealthGame } from './StealthGame'
import { CombatGame } from './CombatGame'
import { ChoiceGame } from './ChoiceGame'
import { MemoryGame } from './MemoryGame'

/**
 * The game engine's single entry point. The reading engine only ever talks
 * to this component through an InteractiveMoment — it doesn't know or care
 * how any individual mini-game works internally.
 */
export function MiniGameStage({ moment, onComplete }: { moment: InteractiveMoment; onComplete: () => void }) {
  switch (moment.type) {
    case 'exploration':
      return <ExplorationGame onComplete={onComplete} />
    case 'puzzle':
      return <PuzzleGame onComplete={onComplete} />
    case 'stealth':
      return <StealthGame onComplete={onComplete} />
    case 'combat':
      return <CombatGame onComplete={onComplete} />
    case 'memory':
      return <MemoryGame onComplete={onComplete} />
    case 'choice':
    case 'dialogue':
      return (
        <ChoiceGame
          options={moment.options && moment.options.length > 0 ? moment.options : ['Move forward.', 'Wait and watch.']}
          onComplete={onComplete}
        />
      )
    default:
      return null
  }
}
