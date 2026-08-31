import { useEffect, useState } from 'react'

export function Footer() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setTime(`${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`)
    }
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-paper-deep px-5 py-9 font-hud text-[1rem] tracking-wide text-ink-dim sm:px-8">
      <span>PIXEL TALES &mdash; a library built for curious readers</span>
      <span>{time}</span>
    </footer>
  )
}
