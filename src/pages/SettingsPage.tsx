import { useSettings, type TextSize } from '../context/SettingsContext'
import { PixelIcon } from '../components/ui/PixelIcon'

const TEXT_SIZE_LABELS: { value: TextSize; label: string }[] = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
  { value: 'xl', label: 'Extra Large' },
]

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`notch-sm relative h-7 w-14 shrink-0 transition-colors ${enabled ? 'bg-amber-deep' : 'bg-surface-alt'}`}
    >
      <span
        className={`absolute top-1 h-5 w-5 bg-surface transition-transform ${enabled ? 'translate-x-8' : 'translate-x-1'}`}
      />
    </button>
  )
}

function SettingRow({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ComponentProps<typeof PixelIcon>['name']
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-6 border-b border-border py-6 last:border-none">
      <div className="flex items-start gap-4">
        <PixelIcon name={icon} className="mt-1 h-4 w-4 shrink-0 text-amber-deep" />
        <div>
          <p className="font-story text-lg text-ink">{title}</p>
          <p className="font-read text-sm text-ink-dim">{description}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

export function SettingsPage() {
  const settings = useSettings()

  return (
    <div className="mx-auto max-w-2xl px-5 pt-32 pb-24 sm:px-8">
      <p className="mb-1.5 font-pixel text-[0.72rem] uppercase tracking-[0.32em] text-amber-deep">Preferences</p>
      <h1 className="mb-10 font-story text-[clamp(2rem,4vw,2.8rem)] font-medium italic text-ink">Settings</h1>

      <SettingRow icon="library" title="Text Size" description="Adjust the reading size across every chapter.">
        <div className="flex gap-1">
          {TEXT_SIZE_LABELS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => settings.setTextSize(value)}
              title={label}
              className={`notch-sm px-3 py-1.5 font-pixel text-[0.62rem] tracking-wide transition-colors ${
                settings.textSize === value ? 'bg-amber-deep text-paper' : 'bg-surface-alt text-ink-dim'
              }`}
            >
              A
            </button>
          ))}
        </div>
      </SettingRow>

      <SettingRow
        icon="sparkle"
        title="High Contrast"
        description="Strengthen text and borders for easier reading."
      >
        <Toggle enabled={settings.highContrast} onChange={settings.setHighContrast} />
      </SettingRow>

      <SettingRow
        icon="expand"
        title="Animations"
        description="Turn off ambient motion — dust, glow, and page transitions."
      >
        <Toggle enabled={!settings.reduceMotion} onChange={(v) => settings.setReduceMotion(!v)} />
      </SettingRow>

      <SettingRow
        icon={settings.soundEnabled ? 'sound-on' : 'sound-off'}
        title="Ambient Sound"
        description="Off by default. No ambient audio is included yet — this just saves your preference for when it is."
      >
        <Toggle enabled={settings.soundEnabled} onChange={settings.setSoundEnabled} />
      </SettingRow>
    </div>
  )
}
