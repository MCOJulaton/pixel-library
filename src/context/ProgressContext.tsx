import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Book } from '../types/content'

export interface BookProgress {
  currentChapterId: string
  currentSectionId: string
  visitedSectionIds: string[]
  completedChapterIds: string[]
  completedMomentIds: string[]
  bookCompleted: boolean
  startedAt: number
  lastReadAt: number
}

type ProgressMap = Record<string, BookProgress>

interface ProgressContextValue {
  progress: ProgressMap
  getBookProgress: (bookId: string) => BookProgress | undefined
  visitSection: (bookId: string, chapterId: string, sectionId: string) => void
  completeMoment: (bookId: string, momentId: string) => void
  completeChapter: (bookId: string, chapterId: string) => void
  completeBook: (bookId: string) => void
}

const STORAGE_KEY = 'pixel-tales:progress'

function load(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ProgressMap) : {}
  } catch {
    return {}
  }
}

function blankProgress(): BookProgress {
  const now = Date.now()
  return {
    currentChapterId: '',
    currentSectionId: '',
    visitedSectionIds: [],
    completedChapterIds: [],
    completedMomentIds: [],
    bookCompleted: false,
    startedAt: now,
    lastReadAt: now,
  }
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressMap>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const getBookProgress = useCallback((bookId: string) => progress[bookId], [progress])

  const visitSection = useCallback((bookId: string, chapterId: string, sectionId: string) => {
    setProgress((prev) => {
      const existing = prev[bookId] ?? blankProgress()
      const visitedSectionIds = existing.visitedSectionIds.includes(sectionId)
        ? existing.visitedSectionIds
        : [...existing.visitedSectionIds, sectionId]
      return {
        ...prev,
        [bookId]: {
          ...existing,
          currentChapterId: chapterId,
          currentSectionId: sectionId,
          visitedSectionIds,
          lastReadAt: Date.now(),
        },
      }
    })
  }, [])

  const completeMoment = useCallback((bookId: string, momentId: string) => {
    setProgress((prev) => {
      const existing = prev[bookId] ?? blankProgress()
      if (existing.completedMomentIds.includes(momentId)) return prev
      return {
        ...prev,
        [bookId]: { ...existing, completedMomentIds: [...existing.completedMomentIds, momentId] },
      }
    })
  }, [])

  const completeChapter = useCallback((bookId: string, chapterId: string) => {
    setProgress((prev) => {
      const existing = prev[bookId] ?? blankProgress()
      if (existing.completedChapterIds.includes(chapterId)) return prev
      return {
        ...prev,
        [bookId]: { ...existing, completedChapterIds: [...existing.completedChapterIds, chapterId] },
      }
    })
  }, [])

  const completeBook = useCallback((bookId: string) => {
    setProgress((prev) => {
      const existing = prev[bookId] ?? blankProgress()
      return { ...prev, [bookId]: { ...existing, bookCompleted: true } }
    })
  }, [])

  const value: ProgressContextValue = {
    progress,
    getBookProgress,
    visitSection,
    completeMoment,
    completeChapter,
    completeBook,
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}

export function percentForBook(book: Book, progress?: BookProgress): number {
  const totalSections = book.chapters.reduce((n, c) => n + c.sections.length, 0)
  if (!progress || totalSections === 0) return 0
  return Math.min(100, Math.round((progress.visitedSectionIds.length / totalSections) * 100))
}

export function isChapterUnlocked(book: Book, chapterId: string, progress?: BookProgress): boolean {
  const idx = book.chapters.findIndex((c) => c.id === chapterId)
  if (idx <= 0) return true
  const previous = book.chapters[idx - 1]
  return progress?.completedChapterIds.includes(previous.id) ?? false
}
