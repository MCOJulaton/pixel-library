import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type TextSize = 'sm' | 'md' | 'lg' | 'xl'

interface Settings {
  textSize: TextSize
  highContrast: boolean
  reduceMotion: boolean
  soundEnabled: boolean
}

interface SettingsContextValue extends Settings {
  setTextSize: (size: TextSize) => void
  setHighContrast: (value: boolean) => void
  setReduceMotion: (value: boolean) => void
  setSoundEnabled: (value: boolean) => void
}

const STORAGE_KEY = 'pixel-tales:settings'

const defaultSettings: Settings = {
  textSize: 'md',
  highContrast: false,
  reduceMotion: false,
  soundEnabled: false,
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultSettings
    return { ...defaultSettings, ...JSON.parse(raw) }
  } catch {
    return defaultSettings
  }
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(loadSettings)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    const root = document.documentElement
    root.dataset.textSize = settings.textSize
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal'
    root.dataset.motion = settings.reduceMotion ? 'reduce' : 'normal'
  }, [settings])

  const value: SettingsContextValue = {
    ...settings,
    setTextSize: (textSize) => setSettings((s) => ({ ...s, textSize })),
    setHighContrast: (highContrast) => setSettings((s) => ({ ...s, highContrast })),
    setReduceMotion: (reduceMotion) => setSettings((s) => ({ ...s, reduceMotion })),
    setSoundEnabled: (soundEnabled) => setSettings((s) => ({ ...s, soundEnabled })),
  }

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
