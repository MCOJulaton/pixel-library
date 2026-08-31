export type PixelIconName =
  | 'lantern'
  | 'home'
  | 'library'
  | 'my-books'
  | 'achievements'
  | 'settings'
  | 'clock'
  | 'gate'
  | 'bookmark'
  | 'lock'
  | 'sound-on'
  | 'sound-off'
  | 'sparkle'
  | 'expand'

const ICONS: Record<PixelIconName, { viewBox: string; content: string }> = {
  lantern: {
    viewBox: '0 0 10 14',
    content: `
      <rect x="4" y="0" width="2" height="1" fill="currentColor" opacity="0.6"/>
      <rect x="3" y="1" width="4" height="1" fill="currentColor" opacity="0.85"/>
      <rect x="2" y="2" width="6" height="1" fill="currentColor" opacity="0.85"/>
      <rect x="2" y="3" width="6" height="1" fill="#f2b25e"/>
      <rect x="1" y="4" width="1" height="6" fill="currentColor" opacity="0.85"/>
      <rect x="8" y="4" width="1" height="6" fill="currentColor" opacity="0.85"/>
      <rect x="2" y="4" width="6" height="6" fill="#de9a45"/>
      <rect x="3" y="5" width="4" height="4" fill="#f2b25e"/>
      <rect x="2" y="10" width="6" height="1" fill="currentColor" opacity="0.85"/>
      <rect x="1" y="11" width="8" height="1" fill="currentColor" opacity="0.85"/>
      <rect x="3" y="12" width="4" height="1" fill="currentColor" opacity="0.85"/>
    `,
  },
  home: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="5" y="1" width="2" height="1" fill="currentColor"/>
      <rect x="3" y="2" width="6" height="1" fill="currentColor"/>
      <rect x="2" y="3" width="8" height="1" fill="currentColor"/>
      <rect x="2" y="4" width="1" height="7" fill="currentColor"/>
      <rect x="9" y="4" width="1" height="7" fill="currentColor"/>
      <rect x="5" y="6" width="2" height="5" fill="currentColor"/>
      <rect x="2" y="10" width="8" height="1" fill="currentColor"/>
    `,
  },
  library: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="1" y="1" width="2" height="10" fill="currentColor"/>
      <rect x="4" y="1" width="2" height="10" fill="currentColor"/>
      <rect x="7" y="2" width="2" height="9" fill="currentColor" transform="skewX(-8)"/>
      <rect x="9" y="1" width="2" height="10" fill="currentColor"/>
    `,
  },
  'my-books': {
    viewBox: '0 0 12 12',
    content: `
      <rect x="2" y="1" width="8" height="1" fill="currentColor"/>
      <rect x="2" y="2" width="1" height="8" fill="currentColor"/>
      <rect x="9" y="2" width="1" height="8" fill="currentColor"/>
      <rect x="3" y="9" width="2" height="1" fill="currentColor"/>
      <rect x="7" y="9" width="2" height="1" fill="currentColor"/>
      <rect x="4" y="10" width="1" height="1" fill="currentColor"/>
      <rect x="7" y="10" width="1" height="1" fill="currentColor"/>
    `,
  },
  achievements: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="4" y="1" width="4" height="1" fill="currentColor"/>
      <rect x="3" y="2" width="6" height="4" fill="currentColor"/>
      <rect x="1" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="9" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="5" y="6" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="8" width="4" height="1" fill="currentColor"/>
      <rect x="3" y="9" width="6" height="1" fill="currentColor"/>
    `,
  },
  settings: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="5" y="1" width="2" height="2" fill="currentColor"/>
      <rect x="1" y="5" width="2" height="2" fill="currentColor"/>
      <rect x="9" y="5" width="2" height="2" fill="currentColor"/>
      <rect x="5" y="9" width="2" height="2" fill="currentColor"/>
      <rect x="2" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="8" y="2" width="2" height="2" fill="currentColor"/>
      <rect x="2" y="8" width="2" height="2" fill="currentColor"/>
      <rect x="8" y="8" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="4" width="4" height="4" fill="currentColor"/>
    `,
  },
  clock: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="4" y="0" width="4" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="2" y="1" width="1" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="9" y="1" width="1" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="1" y="2" width="1" height="8" fill="currentColor" opacity="0.8"/>
      <rect x="10" y="2" width="1" height="8" fill="currentColor" opacity="0.8"/>
      <rect x="2" y="10" width="1" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="9" y="10" width="1" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="4" y="11" width="4" height="1" fill="currentColor" opacity="0.8"/>
      <rect x="2" y="2" width="8" height="8" fill="currentColor" opacity="0.15"/>
      <rect x="6" y="4" width="1" height="3" fill="#de9a45"/>
      <rect x="6" y="6" width="2" height="1" fill="#de9a45"/>
    `,
  },
  gate: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="3" y="2" width="1" height="8" fill="currentColor" opacity="0.85"/>
      <rect x="8" y="2" width="1" height="8" fill="currentColor" opacity="0.85"/>
      <rect x="3" y="2" width="6" height="1" fill="currentColor" opacity="0.85"/>
      <rect x="4" y="3" width="4" height="1" fill="#f2b25e" opacity="0.7"/>
      <rect x="5" y="6" width="2" height="4" fill="#f2b25e" opacity="0.6"/>
    `,
  },
  bookmark: {
    viewBox: '0 0 10 12',
    content: `
      <rect x="1" y="0" width="8" height="10" fill="currentColor" opacity="0.15"/>
      <rect x="1" y="0" width="8" height="1" fill="currentColor"/>
      <rect x="1" y="0" width="1" height="10" fill="currentColor"/>
      <rect x="8" y="0" width="1" height="10" fill="currentColor"/>
      <rect x="1" y="9" width="1" height="1" fill="currentColor"/>
      <rect x="3" y="9" width="2" height="2" fill="currentColor"/>
      <rect x="5" y="9" width="2" height="2" fill="currentColor"/>
      <rect x="8" y="9" width="1" height="1" fill="currentColor"/>
    `,
  },
  lock: {
    viewBox: '0 0 10 12',
    content: `
      <rect x="3" y="0" width="4" height="1" fill="currentColor"/>
      <rect x="2" y="1" width="1" height="2" fill="currentColor"/>
      <rect x="7" y="1" width="1" height="2" fill="currentColor"/>
      <rect x="1" y="4" width="8" height="1" fill="currentColor"/>
      <rect x="1" y="5" width="1" height="6" fill="currentColor"/>
      <rect x="8" y="5" width="1" height="6" fill="currentColor"/>
      <rect x="1" y="11" width="8" height="1" fill="currentColor"/>
      <rect x="2" y="5" width="6" height="6" fill="currentColor" opacity="0.15"/>
      <rect x="4" y="7" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="9" width="2" height="1" fill="currentColor"/>
    `,
  },
  'sound-on': {
    viewBox: '0 0 12 12',
    content: `
      <rect x="1" y="4" width="2" height="4" fill="currentColor"/>
      <rect x="3" y="3" width="2" height="6" fill="currentColor"/>
      <rect x="5" y="1" width="1" height="10" fill="currentColor"/>
      <rect x="8" y="3" width="1" height="1" fill="currentColor"/>
      <rect x="9" y="4" width="1" height="1" fill="currentColor"/>
      <rect x="9" y="7" width="1" height="1" fill="currentColor"/>
      <rect x="8" y="8" width="1" height="1" fill="currentColor"/>
      <rect x="10" y="5" width="1" height="2" fill="currentColor"/>
    `,
  },
  'sound-off': {
    viewBox: '0 0 12 12',
    content: `
      <rect x="1" y="4" width="2" height="4" fill="currentColor"/>
      <rect x="3" y="3" width="2" height="6" fill="currentColor"/>
      <rect x="5" y="1" width="1" height="10" fill="currentColor"/>
      <rect x="8" y="4" width="1" height="1" fill="currentColor"/>
      <rect x="9" y="5" width="1" height="1" fill="currentColor"/>
      <rect x="10" y="6" width="1" height="1" fill="currentColor"/>
      <rect x="9" y="7" width="1" height="1" fill="currentColor"/>
      <rect x="8" y="8" width="1" height="1" fill="currentColor"/>
    `,
  },
  sparkle: {
    viewBox: '0 0 10 10',
    content: `
      <rect x="4" y="0" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="8" width="2" height="2" fill="currentColor"/>
      <rect x="0" y="4" width="2" height="2" fill="currentColor"/>
      <rect x="8" y="4" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="4" width="2" height="2" fill="currentColor"/>
    `,
  },
  expand: {
    viewBox: '0 0 12 12',
    content: `
      <rect x="1" y="1" width="4" height="1" fill="currentColor"/>
      <rect x="1" y="1" width="1" height="4" fill="currentColor"/>
      <rect x="7" y="1" width="4" height="1" fill="currentColor"/>
      <rect x="10" y="1" width="1" height="4" fill="currentColor"/>
      <rect x="1" y="10" width="4" height="1" fill="currentColor"/>
      <rect x="1" y="7" width="1" height="4" fill="currentColor"/>
      <rect x="7" y="10" width="4" height="1" fill="currentColor"/>
      <rect x="10" y="7" width="1" height="4" fill="currentColor"/>
    `,
  },
}

export function PixelIcon({
  name,
  className = 'h-3.5 w-3.5',
  style,
}: {
  name: PixelIconName
  className?: string
  style?: React.CSSProperties
}) {
  const icon = ICONS[name]
  return (
    <svg
      viewBox={icon.viewBox}
      shapeRendering="crispEdges"
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: icon.content }}
    />
  )
}
