import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { PixelIcon, type PixelIconName } from '../ui/PixelIcon'

const LINKS: { to: string; label: string; icon: PixelIconName }[] = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/library', label: 'Library', icon: 'library' },
  { to: '/my-books', label: 'My Books', icon: 'my-books' },
  { to: '/achievements', label: 'Achievements', icon: 'achievements' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

export function NavBar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-all duration-300 sm:px-8 ${
        scrolled
          ? 'border-b border-border bg-paper/92 backdrop-blur-sm'
          : 'border-b border-transparent bg-gradient-to-b from-paper/92 to-paper/0'
      }`}
    >
      <NavLink to="/" className="flex items-center gap-2.5 no-underline">
        <PixelIcon name="lantern" className="h-[34px] w-[26px] text-[#4a3a28]" />
        <span className="font-pixel text-[1.15rem] font-semibold tracking-[0.14em] text-ink">PIXEL TALES</span>
      </NavLink>
      <ul className="flex list-none items-center gap-4 sm:gap-7">
        {LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-[0.45rem] border-b-2 pb-1 font-pixel text-[0.72rem] tracking-wide no-underline transition-colors ${
                  isActive
                    ? 'border-amber-deep text-amber-deep'
                    : 'border-transparent text-ink-dim hover:text-amber-deep'
                }`
              }
            >
              <PixelIcon name={link.icon} />
              <span className="hidden sm:inline">{link.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
