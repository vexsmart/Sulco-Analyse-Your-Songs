import type { LyricsAnalysis, SongMeta, Language } from '../types'

const BASE = '/api'

export async function fetchLyrics(
  title: string,
  artist: string
): Promise<{ lyrics: string; meta: SongMeta } | null> {
  const params = new URLSearchParams({ title, artist })
  const res = await fetch(`${BASE}/lyrics/search?${params}`)

  if (!res.ok) return null

  const data = await res.json()
  return {
    lyrics: data.lyrics,
    meta: {
      title: data.title ?? title,
      artist: data.artist ?? artist,
      album: data.album,
      source: data.source,
    },
  }
}

export async function analyzeLyrics(
  lyrics: string,
  title: string,
  artist: string,
  lang: Language
): Promise<LyricsAnalysis> {
  const res = await fetch(`${BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lyrics, title, artist, lang }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error ?? 'Analysis failed')
  }

  return res.json()
}
