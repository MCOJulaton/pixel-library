import type { CoverIcon } from '../../types/content'
import { PixelIcon } from './PixelIcon'

const COVER_STYLES: Record<CoverIcon, { bg: string; icon: string }> = {
  lantern: {
    bg: 'radial-gradient(circle at 50% 42%, #f8ecd4, #eec98f 72%)',
    icon: 'text-[#4a3a28]',
  },
  clock: {
    bg: 'radial-gradient(circle at 50% 42%, #eaf3e8, #c9e0ce 72%)',
    icon: 'text-[#2e5c45]',
  },
  gate: {
    bg: 'radial-gradient(circle at 50% 42%, #eef2df, #d3e3c0 72%)',
    icon: 'text-[#2e5c45]',
  },
}

export function BookCover({ icon, className = '' }: { icon: CoverIcon; className?: string }) {
  const style = COVER_STYLES[icon]
  return (
    <div
      className={`relative flex aspect-4/3 items-center justify-center overflow-hidden ${className}`}
      style={{ background: style.bg }}
    >
      <PixelIcon name={icon} className={`h-[42%] w-[42%] ${style.icon}`} />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_-2.2rem_2.2rem_-1.8rem_rgba(90,64,28,0.28)]" />
    </div>
  )
}
