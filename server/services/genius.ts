interface GeniusSearchHit {
  result: {
    title: string
    url: string
    primary_artist: { name: string }
    album?: { name: string }
  }
}

interface GeniusSearchResponse {
  response: {
    hits: GeniusSearchHit[]
  }
}

function parseLyricsFromHtml(html: string): string | null {
  const containerRegex = /data-lyrics-container="true"[^>]*>([\s\S]*?)<\/div>/g
  const chunks: string[] = []
  let match: RegExpExecArray | null

  while ((match = containerRegex.exec(html)) !== null) {
    let chunk = match[1]
    chunk = chunk.replace(/<br\s*\/?>/gi, '\n')
    chunk = chunk.replace(/<[^>]+>/g, '')
    chunk = chunk
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&apos;/g, "'")
      .replace(/&#x27;/g, "'")
      .replace(/&#x2F;/g, '/')
    chunk = chunk.trim()
    if (chunk) chunks.push(chunk)
  }

  if (chunks.length === 0) return null
  return chunks.join('\n\n')
}

export async function searchGenius(
  title: string,
  artist: string,
  accessToken: string
): Promise<{ lyrics: string; artist: string; title: string; album: string } | null> {
  const q = encodeURIComponent(`${artist} ${title}`)
  const searchRes = await fetch(`https://api.genius.com/search?q=${q}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })

  if (!searchRes.ok) return null

  const data: GeniusSearchResponse = await searchRes.json()
  const hit = data.response.hits[0]
  if (!hit) return null

  const pageRes = await fetch(hit.result.url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
  })

  if (!pageRes.ok) return null

  const html = await pageRes.text()
  const lyrics = parseLyricsFromHtml(html)
  if (!lyrics) return null

  return {
    lyrics,
    artist: hit.result.primary_artist.name,
    title: hit.result.title,
    album: hit.result.album?.name ?? '',
  }
}
