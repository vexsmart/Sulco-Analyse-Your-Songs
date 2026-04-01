import { useState, useCallback } from 'react'
import type { HistoryEntry } from '../types'

const STORAGE_KEY = 'sulco_favorites'

function load(): HistoryEntry[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

function save(entries: HistoryEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<HistoryEntry[]>(load)

  const isFavorite = useCallback(
    (id: string) => favorites.some((f) => f.id === id),
    [favorites]
  )

  const toggleFavorite = useCallback((entry: HistoryEntry) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === entry.id)
      const next = exists ? prev.filter((f) => f.id !== entry.id) : [entry, ...prev]
      save(next)
      return next
    })
  }, [])

  return { favorites, isFavorite, toggleFavorite }
}
