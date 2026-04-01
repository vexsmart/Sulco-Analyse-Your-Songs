import { useState, useCallback } from 'react'
import { fetchLyrics, analyzeLyrics } from '../services/api'
import type { LyricsAnalysis, SongMeta, Language } from '../types'

type Status = 'idle' | 'fetching' | 'analyzing' | 'done' | 'error'

export function useAnalysis() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)
  const [lyrics, setLyrics] = useState('')
  const [meta, setMeta] = useState<SongMeta | null>(null)
  const [analysis, setAnalysis] = useState<LyricsAnalysis | null>(null)

  const searchLyrics = useCallback(async (title: string, artist: string) => {
    setStatus('fetching')
    setError(null)
    const result = await fetchLyrics(title, artist).catch(() => null)
    if (result) {
      setLyrics(result.lyrics)
      setMeta(result.meta)
      setStatus('idle')
    } else {
      setError('not_found')
      setStatus('idle')
    }
    return result
  }, [])

  const analyze = useCallback(
    async (lyricsText: string, title: string, artist: string, lang: Language) => {
      setStatus('analyzing')
      setError(null)
      try {
        const result = await analyzeLyrics(lyricsText, title, artist, lang)
        setAnalysis(result)
        setMeta((prev) => prev ?? { title, artist })
        setStatus('done')
        return result
      } catch (err) {
        setError(err instanceof Error ? err.message : 'error')
        setStatus('error')
        return null
      }
    },
    []
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setError(null)
    setLyrics('')
    setMeta(null)
    setAnalysis(null)
  }, [])

  return { status, error, lyrics, setLyrics, meta, setMeta, analysis, searchLyrics, analyze, reset }
}
