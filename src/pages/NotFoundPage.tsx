import { PixelIcon } from '../components/ui/PixelIcon'
import { LinkButton } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-[78rem] flex-col items-center gap-5 px-5 pt-40 pb-32 text-center sm:px-8">
      <PixelIcon name="lantern" className="h-16 w-12 text-ink-dim opacity-60" />
      <p className="font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">Page Not Found</p>
      <h1 className="font-story text-3xl italic text-ink">This corridor doesn&rsquo;t lead anywhere.</h1>
      <p className="max-w-sm font-read text-ink-dim">
        The page you&rsquo;re looking for isn&rsquo;t part of the library. It may have moved, or never existed.
      </p>
      <LinkButton to="/" className="mt-2">
        Back to the Library
      </LinkButton>
    </div>
  )
}
