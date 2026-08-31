import { PixelIcon, type PixelIconName } from '../components/ui/PixelIcon'
import { useProgress } from '../context/ProgressContext'
import { books } from '../data/books'
import type { InteractiveMomentType } from '../types/content'

interface Achievement {
  icon: PixelIconName
  title: string
  description: string
  isUnlocked: (ctx: ReturnType<typeof buildAchievementContext>) => boolean
}

function buildAchievementContext(progress: ReturnType<typeof useProgress>['progress']) {
  const allBookProgress = Object.values(progress)

  const momentTypeById = new Map<string, InteractiveMomentType>()
  for (const book of books) {
    for (const chapter of book.chapters) {
      for (const section of chapter.sections) {
        if (section.interactiveMoment) momentTypeById.set(section.interactiveMoment.id, section.interactiveMoment.type)
      }
    }
  }

  const completedMomentTypes = new Set(
    allBookProgress.flatMap((p) => p.completedMomentIds.map((id) => momentTypeById.get(id))),
  )

  const totalChaptersCompleted = allBookProgress.reduce((n, p) => n + p.completedChapterIds.length, 0)
  const booksCompleted = allBookProgress.filter((p) => p.bookCompleted).length

  const fullyExplored = books.some((book) => {
    const bookProgress = progress[book.id]
    if (!bookProgress) return false
    const totalMoments = book.chapters.reduce(
      (n, c) => n + c.sections.filter((s) => s.interactiveMoment).length,
      0,
    )
    return totalMoments > 0 && bookProgress.completedMomentIds.length >= totalMoments
  })

  return { totalChaptersCompleted, completedMomentTypes, booksCompleted, fullyExplored }
}

const ACHIEVEMENTS: Achievement[] = [
  {
    icon: 'library',
    title: 'First Chapter',
    description: 'Read your first chapter.',
    isUnlocked: (ctx) => ctx.totalChaptersCompleted >= 1,
  },
  {
    icon: 'lantern',
    title: 'First Victory',
    description: 'Complete your first combat sequence.',
    isUnlocked: (ctx) => ctx.completedMomentTypes.has('combat'),
  },
  {
    icon: 'sparkle',
    title: 'Curious Reader',
    description: 'Discover every hidden object in a chapter.',
    isUnlocked: (ctx) => ctx.completedMomentTypes.has('exploration'),
  },
  {
    icon: 'my-books',
    title: 'Bookworm',
    description: 'Complete 3 books.',
    isUnlocked: (ctx) => ctx.booksCompleted >= 3,
  },
  {
    icon: 'gate',
    title: 'Explorer',
    description: 'Discover every optional scene.',
    isUnlocked: (ctx) => ctx.fullyExplored,
  },
]

export function AchievementsPage() {
  const { progress } = useProgress()
  const ctx = buildAchievementContext(progress)

  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-32 pb-24 sm:px-8">
      <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">Along the Way</p>
      <h1 className="mb-3 font-story text-[clamp(2rem,4vw,2.8rem)] font-medium italic text-ink">Achievements</h1>
      <p className="mb-12 max-w-lg font-read text-ink-dim">
        Small marks left in the margins. Optional, quiet, and entirely secondary to the reading itself.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const unlocked = a.isUnlocked(ctx)
          return (
            <div
              key={a.title}
              className={`notch-lg flex items-center gap-4 border px-5 py-5 transition-opacity ${
                unlocked ? 'border-amber-deep/40 bg-surface' : 'border-border bg-surface opacity-55'
              }`}
            >
              <div
                className={`notch-sm flex h-12 w-12 shrink-0 items-center justify-center ${
                  unlocked ? 'bg-amber-deep/15' : 'bg-surface-alt'
                }`}
              >
                <PixelIcon name={a.icon} className={`h-6 w-6 ${unlocked ? 'text-amber-deep' : 'text-ink-dim'}`} />
              </div>
              <div>
                <p className="font-story text-lg text-ink">{a.title}</p>
                <p className="font-read text-sm text-ink-dim">{a.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
