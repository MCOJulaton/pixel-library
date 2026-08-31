import { books } from '../data/books'
import { BookCard } from '../components/ui/BookCard'
import { DustField } from '../components/ui/DustField'
import { ShelfStrip } from '../components/ui/ShelfStrip'
import { LinkButton } from '../components/ui/Button'
import { PixelIcon } from '../components/ui/PixelIcon'

export function HomePage() {
  const featured = books.filter((b) => b.featured)

  return (
    <>
      <section
        className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden pt-24 text-center"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 18%, #fff8e8 0%, rgba(255,248,232,0) 62%), linear-gradient(180deg, #fff9ec 0%, var(--color-paper) 50%, var(--color-paper-deep) 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[42rem] w-[min(50rem,96vw)] left-1/2 -translate-x-1/2">
          <div className="absolute -top-24 left-[24%] h-[46rem] w-[34%] rotate-[9deg] blur-[6px]" style={{ background: 'linear-gradient(180deg, rgba(242,178,94,0.28), rgba(242,178,94,0))' }} />
          <div className="absolute -top-24 left-[52%] h-[46rem] w-[34%] rotate-[-6deg] opacity-70 blur-[6px]" style={{ background: 'linear-gradient(180deg, rgba(242,178,94,0.28), rgba(242,178,94,0))' }} />
        </div>
        <DustField />

        <p className="relative z-10 mb-5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">
          A Digital Library
        </p>

        <PixelIcon name="lantern" className="relative z-10 mb-6 h-[60px] w-[46px] text-[#4a3a28]" />

        <h1 className="relative z-10 mb-6 font-pixel text-[clamp(2rem,6.4vw,3.6rem)] font-medium tracking-[0.1em] text-ink">
          PIXEL TALES
        </h1>

        <h2 className="relative z-10 max-w-[32ch] font-story text-[clamp(1.6rem,4.4vw,3rem)] leading-[1.18] text-ink">
          Stories you don&rsquo;t just read.
          <br />
          <em className="font-medium not-italic italic text-amber-deep">You step inside them.</em>
        </h2>

        <p className="relative z-10 my-6 max-w-xl font-read text-[clamp(1rem,1.6vw,1.2rem)] italic leading-relaxed text-ink-dim">
          Explore stories brought to life through pixel art, animation, and interactive moments — a library
          where every chapter might ask something of you, too.
        </p>

        <div className="relative z-10 flex flex-wrap justify-center gap-4">
          <LinkButton to="/library">Enter the Library</LinkButton>
          <LinkButton to="/library" variant="secondary">
            Browse Books
          </LinkButton>
        </div>

        <ShelfStrip />

        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 font-hud text-base tracking-[0.2em] text-ink-dim">
          <span>EXPLORE</span>
          <span
            className="h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-amber-deep"
            style={{ animation: 'bob 2.2s ease-in-out infinite' }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[78rem] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">
              Featured Books
            </p>
            <h3 className="font-story text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium italic text-ink">
              Waiting on the shelf for you
            </h3>
          </div>
          <p className="max-w-md font-read leading-relaxed text-ink-dim">
            Three tales, lit and ready. Each one folds a handful of interactive moments into the reading — no
            controller required, just your attention.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {featured.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      </section>

      <section className="relative bg-paper-deep py-20 text-center sm:py-28">
        <div className="mx-auto max-w-[78rem] px-5 sm:px-8">
          <p className="mb-6 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">
            Read. Play. Return.
          </p>
          <p className="mx-auto mb-9 max-w-xl font-story text-[clamp(1.4rem,3vw,2rem)] italic leading-snug text-ink">
            Every chapter leaves a door open.
            <br />
            Walk through, and the story hands you something to try.
          </p>
          <LinkButton to="/library">Enter the Library</LinkButton>
        </div>
      </section>
    </>
  )
}
