interface LrclibResult {
  id: number
  trackName: string
  artistName: string
  albumName: string
  duration: number
  plainLyrics: string
  syncedLyrics: string | null
}

export async function searchLrclib(
  title: string,
  artist: string
): Promise<{ lyrics: string; album: string; artist: string; title: string } | null> {
  const params = new URLSearchParams({ track_name: title, artist_name: artist })
  const url = `https://lrclib.net/api/search?${params}`

  const res = await fetch(url, {
    headers: { 'User-Agent': 'SULCO-LyricsAnalyzer/1.0' },
  })

  if (!res.ok) return null

  const results: LrclibResult[] = await res.json()
  const match = results.find((r) => r.plainLyrics && r.plainLyrics.trim().length > 50)

  if (!match) return null

  return {
    lyrics: match.plainLyrics,
    album: match.albumName,
    artist: match.artistName,
    title: match.trackName,
  }
}
