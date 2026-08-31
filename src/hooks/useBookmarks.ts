import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'pixel-tales:bookmarks'

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  }, [bookmarks])

  const isBookmarked = useCallback((bookId: string) => bookmarks.includes(bookId), [bookmarks])

  const toggleBookmark = useCallback((bookId: string) => {
    setBookmarks((current) =>
      current.includes(bookId) ? current.filter((id) => id !== bookId) : [...current, bookId],
    )
  }, [])

  return { bookmarks, isBookmarked, toggleBookmark }
}
