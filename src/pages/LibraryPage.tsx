import { useMemo, useState } from 'react'
import { books } from '../data/books'
import type { Genre } from '../types/content'
import { BookCard } from '../components/ui/BookCard'
import { PixelIcon } from '../components/ui/PixelIcon'

const CATEGORIES: Genre[] = [
  'Fantasy',
  'Adventure',
  'Mystery',
  'Romance',
  'Horror',
  'Sci-Fi',
  'Historical',
  'Slice of Life',
  "Children's",
  'Short Stories',
]

const FILTERS = ['New', 'Popular', 'Completed', 'In Progress', 'Short Reads', 'Long Reads', 'Most Interactive'] as const

export function LibraryPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Genre | 'All'>('All')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const toggleFilter = (filter: string) => {
    setActiveFilters((current) =>
      current.includes(filter) ? current.filter((f) => f !== filter) : [...current, filter],
    )
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return books.filter((book) => {
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q) ||
        book.tags.some((t) => t.toLowerCase().includes(q))
      const matchesCategory = category === 'All' || book.genre === category
      const matchesFilters = activeFilters.every((f) => book.tags.includes(f))
      return matchesQuery && matchesCategory && matchesFilters
    })
  }, [query, category, activeFilters])

  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-32 pb-24 sm:px-8">
      <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">The Library</p>
      <h1 className="mb-8 font-story text-[clamp(2rem,4vw,2.8rem)] font-medium italic text-ink">
        Every shelf, every story
      </h1>

      <div className="relative mb-8 max-w-lg">
        <PixelIcon
          name="library"
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-dim"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="Search by title, author, or keyword&hellip;"
          className="notch-sm w-full border border-border bg-surface py-3 pl-11 pr-4 font-read text-ink placeholder:text-ink-dim/70 outline-none focus:border-amber-deep"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory('All')}
          className={`notch-sm px-4 py-1.5 font-pixel text-[0.68rem] tracking-wide transition-colors ${
            category === 'All' ? 'bg-amber-deep text-paper' : 'bg-surface text-ink-dim hover:text-amber-deep'
          }`}
        >
          All Genres
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`notch-sm px-4 py-1.5 font-pixel text-[0.68rem] tracking-wide transition-colors ${
              category === c ? 'bg-amber-deep text-paper' : 'bg-surface text-ink-dim hover:text-amber-deep'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mb-12 flex flex-wrap gap-2 border-t border-border pt-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => toggleFilter(f)}
            className={`notch-sm border px-4 py-1.5 font-pixel text-[0.68rem] tracking-wide transition-colors ${
              activeFilters.includes(f)
                ? 'border-moss-deep bg-moss-deep text-paper'
                : 'border-border bg-transparent text-ink-dim hover:border-moss-deep hover:text-moss-deep'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {results.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <PixelIcon name="sparkle" className="h-8 w-8 text-amber-deep" />
          <p className="font-story text-xl italic text-ink">No tales match that search, yet.</p>
          <p className="max-w-sm font-read text-ink-dim">
            Try a different keyword, or clear a filter — new shelves are being added all the time.
          </p>
        </div>
      )}
    </div>
  )
}
