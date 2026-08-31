import { PixelIcon, type PixelIconName } from '../components/ui/PixelIcon'

const ACHIEVEMENTS: { icon: PixelIconName; title: string; description: string }[] = [
  { icon: 'library', title: 'First Chapter', description: 'Read your first chapter.' },
  { icon: 'lantern', title: 'First Victory', description: 'Complete your first combat sequence.' },
  { icon: 'sparkle', title: 'Curious Reader', description: 'Discover every hidden object in a chapter.' },
  { icon: 'my-books', title: 'Bookworm', description: 'Complete 3 books.' },
  { icon: 'gate', title: 'Explorer', description: 'Discover every optional scene.' },
]

export function AchievementsPage() {
  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-32 pb-24 sm:px-8">
      <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">Along the Way</p>
      <h1 className="mb-3 font-story text-[clamp(2rem,4vw,2.8rem)] font-medium italic text-ink">Achievements</h1>
      <p className="mb-12 max-w-lg font-read text-ink-dim">
        Small marks left in the margins. Optional, quiet, and entirely secondary to the reading itself.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a) => (
          <div
            key={a.title}
            className="notch-lg flex items-center gap-4 border border-border bg-surface px-5 py-5 opacity-60"
          >
            <div className="notch-sm flex h-12 w-12 shrink-0 items-center justify-center bg-surface-alt">
              <PixelIcon name={a.icon} className="h-6 w-6 text-ink-dim" />
            </div>
            <div>
              <p className="font-story text-lg text-ink">{a.title}</p>
              <p className="font-read text-sm text-ink-dim">{a.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
