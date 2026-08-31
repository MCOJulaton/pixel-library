import { books } from '../data/books'
import { BookCard } from '../components/ui/BookCard'
import { LinkButton } from '../components/ui/Button'
import { PixelIcon } from '../components/ui/PixelIcon'
import { useBookmarks } from '../hooks/useBookmarks'
import { useProgress } from '../context/ProgressContext'

export function MyBooksPage() {
  const { bookmarks } = useBookmarks()
  const { progress } = useProgress()

  const myBooks = books.filter((b) => bookmarks.includes(b.id) || Boolean(progress[b.id]))
  const inProgress = myBooks.filter((b) => progress[b.id] && !progress[b.id].bookCompleted)
  const finished = myBooks.filter((b) => progress[b.id]?.bookCompleted)
  const justBookmarked = myBooks.filter((b) => !progress[b.id])

  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-32 pb-24 sm:px-8">
      <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">Your Shelf</p>
      <h1 className="mb-10 font-story text-[clamp(2rem,4vw,2.8rem)] font-medium italic text-ink">My Books</h1>

      {myBooks.length > 0 ? (
        <div className="flex flex-col gap-14">
          {inProgress.length > 0 && (
            <section>
              <h2 className="mb-5 font-story text-xl italic text-ink">Currently Reading</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
                {inProgress.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </div>
            </section>
          )}
          {finished.length > 0 && (
            <section>
              <h2 className="mb-5 font-story text-xl italic text-ink">Finished</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
                {finished.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </div>
            </section>
          )}
          {justBookmarked.length > 0 && (
            <section>
              <h2 className="mb-5 font-story text-xl italic text-ink">Bookmarked</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
                {justBookmarked.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 notch-lg border border-border bg-surface px-6 py-20 text-center">
          <PixelIcon name="bookmark" className="h-9 w-7 text-amber-deep" />
          <p className="font-story text-xl italic text-ink">You haven&rsquo;t started any tales yet.</p>
          <p className="max-w-sm font-read text-ink-dim">
            Start reading or bookmark a book from the library and it will wait for you here, right where you left it.
          </p>
          <LinkButton to="/library" className="mt-2">
            Browse the Library
          </LinkButton>
        </div>
      )}
    </div>
  )
}
