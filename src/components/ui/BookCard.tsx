import { Link } from 'react-router-dom'
import type { Book } from '../../types/content'
import { BookCover } from './BookCover'
import { Pips } from './Pips'
import { useProgress, percentForBook } from '../../context/ProgressContext'

export function BookCard({ book, index = 0 }: { book: Book; index?: number }) {
  const lean = index % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.5deg]'
  const { getBookProgress } = useProgress()
  const bookProgress = getBookProgress(book.id)
  const percent = percentForBook(book, bookProgress)
  const hasStarted = percent > 0 || Boolean(bookProgress)

  const ctaLabel = book.status !== 'available' ? 'Preview' : bookProgress?.bookCompleted ? 'Read Again' : hasStarted ? 'Continue' : 'Begin'

  return (
    <Link
      to={`/library/${book.id}`}
      className={`group flex flex-col bg-surface shadow-[0_0_0_1px_var(--color-border)_inset,0_16px_30px_-18px_var(--color-ink)] transition-all duration-300 hover:-translate-y-2.5 hover:rotate-0! hover:shadow-[0_0_0_1px_var(--color-amber-deep)_inset,0_24px_40px_-16px_rgba(120,84,40,0.32),0_0_26px_-8px_rgba(222,154,69,0.4)] ${lean}`}
    >
      <div className="relative">
        <BookCover icon={book.coverIcon} />
        {hasStarted && book.status === 'available' && (
          <div className="absolute inset-x-0 bottom-0 h-1 bg-ink/10">
            <div className="h-full bg-amber-deep" style={{ width: `${percent}%` }} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-[0.7rem] p-5 pb-6">
        <div className="flex items-center gap-2 font-hud text-[1.05rem] tracking-wide text-moss-deep">
          {book.genre} <span className="text-ink-dim">&middot;</span> {book.estimatedReadingTime}
          {book.status === 'coming-soon' && (
            <span className="ml-auto font-pixel text-[0.58rem] tracking-wide text-ink-dim">SOON</span>
          )}
          {book.status === 'available' && hasStarted && !bookProgress?.bookCompleted && (
            <span className="ml-auto font-pixel text-[0.58rem] tracking-wide text-amber-deep">{percent}%</span>
          )}
        </div>
        <h4 className="font-story text-[1.4rem] font-semibold leading-tight text-ink">{book.title}</h4>
        <p className="-mt-1.5 font-read text-[0.85rem] italic text-ink-dim">by {book.author}</p>
        <p className="flex-1 font-read text-[0.92rem] leading-relaxed text-ink-dim">{book.description}</p>
        <div className="mt-1 flex items-center justify-between border-t border-border pt-3.5">
          <Pips level={book.interactionLevel} />
          <span className="flex items-center gap-1.5 font-pixel text-[0.68rem] tracking-wide text-amber-deep transition-all group-hover:gap-2.5 group-hover:text-moss-deep">
            {ctaLabel} <span>&rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
