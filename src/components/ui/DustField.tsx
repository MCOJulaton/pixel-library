import { useState } from 'react'
import { useSettings } from '../../context/SettingsContext'

interface Mote {
  left: number
  bottom: number
  duration: number
  delay: number
  dx: number
}

export function DustField({ count = 20 }: { count?: number }) {
  const { reduceMotion } = useSettings()

  const [motes] = useState<Mote[]>(() =>
    Array.from({ length: count }, () => ({
      left: Math.random() * 100,
      bottom: Math.random() * 30,
      duration: 9 + Math.random() * 10,
      delay: Math.random() * 14,
      dx: Math.random() * 40 - 20,
    })),
  )

  if (reduceMotion) return null

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute h-[3px] w-[3px] rounded-none bg-amber-deep opacity-0"
          style={
            {
              left: `${m.left}%`,
              bottom: `${m.bottom}%`,
              boxShadow: '0 0 4px rgba(222,154,69,0.6)',
              animation: `drift ${m.duration}s linear infinite`,
              animationDelay: `${m.delay}s`,
              '--dx': `${m.dx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
