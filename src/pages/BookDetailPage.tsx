import { Link, Navigate, useParams } from 'react-router-dom'
import { getBookById } from '../data/books'
import { BookCover } from '../components/ui/BookCover'
import { Pips } from '../components/ui/Pips'
import { PixelIcon } from '../components/ui/PixelIcon'
import { LinkButton, Button } from '../components/ui/Button'
import { useBookmarks } from '../hooks/useBookmarks'
import { useProgress, percentForBook, isChapterUnlocked } from '../context/ProgressContext'

export function BookDetailPage() {
  const { bookId } = useParams()
  const book = getBookById(bookId)
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const { getBookProgress } = useProgress()

  if (!book) return <Navigate to="/library" replace />

  const bookmarked = isBookmarked(book.id)
  const bookProgress = getBookProgress(book.id)
  const percent = percentForBook(book, bookProgress)
  const hasStarted = percent > 0 || Boolean(bookProgress)
  const interactiveMomentCount = book.chapters.reduce(
    (total, chapter) => total + chapter.sections.filter((s) => s.interactiveMoment).length,
    0,
  )

  const resumeChapterId = bookProgress?.bookCompleted
    ? book.chapters[0]?.id
    : ((bookProgress?.currentChapterId && book.chapters.some((c) => c.id === bookProgress.currentChapterId)
        ? bookProgress.currentChapterId
        : book.chapters[0]?.id) ?? book.chapters[0]?.id)

  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-32 pb-24 sm:px-8">
      <Link to="/library" className="mb-8 inline-flex items-center gap-2 font-pixel text-[0.7rem] tracking-wide text-ink-dim hover:text-amber-deep">
        &larr; Library
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[22rem_1fr] lg:gap-14">
        <div>
          <BookCover icon={book.coverIcon} className="notch-lg w-full shadow-[0_20px_40px_-16px_rgba(120,84,40,0.35)]" />
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2 font-hud text-lg tracking-wide text-moss-deep">
            {book.genre} <span className="text-ink-dim">&middot;</span> {book.estimatedReadingTime}
            {book.status === 'coming-soon' && (
              <span className="ml-2 notch-sm bg-surface-alt px-2 py-0.5 font-pixel text-[0.6rem] tracking-wide text-ink-dim">
                COMING SOON
              </span>
            )}
          </div>

          <h1 className="mb-2 font-story text-[clamp(2rem,4.4vw,3.2rem)] font-semibold leading-tight text-ink">
            {book.title}
          </h1>
          <p className="mb-6 font-read text-lg italic text-ink-dim">by {book.author}</p>

          <p className="mb-8 max-w-2xl font-read text-[1.05rem] leading-relaxed text-ink-dim">{book.description}</p>

          <dl className="mb-8 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
            <div>
              <dt className="font-pixel text-[0.6rem] uppercase tracking-wide text-ink-dim">Chapters</dt>
              <dd className="font-story text-xl text-ink">{book.chapters.length || '—'}</dd>
            </div>
            <div>
              <dt className="font-pixel text-[0.6rem] uppercase tracking-wide text-ink-dim">Reading Time</dt>
              <dd className="font-story text-xl text-ink">{book.estimatedReadingTime}</dd>
            </div>
            <div>
              <dt className="font-pixel text-[0.6rem] uppercase tracking-wide text-ink-dim">Interactive Moments</dt>
              <dd className="font-story text-xl text-ink">{interactiveMomentCount || '—'}</dd>
            </div>
            <div>
              <dt className="mb-1 font-pixel text-[0.6rem] uppercase tracking-wide text-ink-dim">Interaction</dt>
              <dd>
                <Pips level={book.interactionLevel} label="" />
              </dd>
            </div>
          </dl>

          {hasStarted && book.status === 'available' && (
            <div className="mb-6 max-w-xs">
              <div className="mb-1.5 flex items-center justify-between font-pixel text-[0.62rem] tracking-wide text-ink-dim">
                <span>{bookProgress?.bookCompleted ? 'Finished' : 'Your Progress'}</span>
                <span className="text-amber-deep">{percent}%</span>
              </div>
              <div className="h-2 w-full bg-surface-alt">
                <div className="h-full bg-amber-deep transition-all" style={{ width: `${percent}%` }} />
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {book.status === 'available' ? (
              <LinkButton to={`/read/${book.id}/${resumeChapterId}`}>
                {hasStarted ? (bookProgress?.bookCompleted ? 'Read Again' : 'Continue Reading') : 'Start Reading'}
              </LinkButton>
            ) : (
              <Button disabled>Coming Soon</Button>
            )}
            <Button variant="secondary" onClick={() => toggleBookmark(book.id)}>
              <PixelIcon name="bookmark" className={`h-3.5 w-3 ${bookmarked ? 'text-amber-deep' : ''}`} />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-border pt-10">
        <h2 className="mb-6 font-story text-2xl font-medium italic text-ink">Chapters</h2>
        {book.chapters.length > 0 ? (
          <ol className="flex flex-col gap-1">
            {book.chapters.map((chapter) => {
              const completed = bookProgress?.completedChapterIds.includes(chapter.id) ?? false
              const unlocked = isChapterUnlocked(book, chapter.id, bookProgress)
              const rowContent = (
                <>
                  <span
                    className={`font-hud text-2xl ${unlocked ? 'text-amber-deep' : 'text-ink-dim'}`}
                  >
                    {String(chapter.number).padStart(2, '0')}
                  </span>
                  <div className="flex-1">
                    <p className={`font-story text-lg ${unlocked ? 'text-ink' : 'text-ink-dim'}`}>{chapter.title}</p>
                    <p className="font-read text-sm text-ink-dim">{chapter.summary}</p>
                  </div>
                  {completed ? (
                    <span className="font-pixel text-[0.6rem] tracking-wide text-moss-deep">DONE</span>
                  ) : !unlocked ? (
                    <PixelIcon name="lock" className="h-3.5 w-3 text-ink-dim" />
                  ) : null}
                </>
              )
              return (
                <li key={chapter.id}>
                  {unlocked ? (
                    <Link
                      to={`/read/${book.id}/${chapter.id}`}
                      className="flex items-center gap-4 border-b border-border/60 py-4 transition-colors hover:bg-surface"
                    >
                      {rowContent}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-4 border-b border-border/60 py-4 opacity-50">
                      {rowContent}
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        ) : (
          <p className="font-read italic text-ink-dim">Chapters for this tale haven&rsquo;t been carved yet.</p>
        )}
      </div>
    </div>
  )
}
