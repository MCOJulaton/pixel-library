import { useState } from 'react'

const COLORS = ['#d98a3d', '#4c8367', '#8a4e15', '#2e5c45', '#c9a227', '#6b84a0', '#a6631f']

export function ShelfStrip() {
  const [spines] = useState(() =>
    Array.from({ length: 60 }, () => ({
      height: 34 + Math.random() * 66,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })),
  )

  return (
    <div
      className="absolute inset-x-0 bottom-0 flex h-[20vh] min-h-[130px] items-end gap-[3px] opacity-90"
      style={{ maskImage: 'linear-gradient(to bottom, transparent, black 55%)' }}
    >
      {spines.map((s, i) => (
        <div
          key={i}
          className="min-w-1 flex-1 border-t-2"
          style={{ height: `${s.height}%`, background: s.color, borderColor: 'rgba(42,33,22,0.22)' }}
        />
      ))}
      <div
        className="absolute inset-x-0 bottom-0 h-[7px]"
        style={{ background: 'linear-gradient(180deg, #a6712f, #7a4f22)', boxShadow: '0 3px 10px rgba(120,84,40,0.35)' }}
      />
    </div>
  )
}
