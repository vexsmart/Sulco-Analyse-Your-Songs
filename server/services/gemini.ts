export interface PhraseAnalysis {
  original: string
  translation: string | null
  analysis: string
}

export interface LyricsAnalysis {
  language: string
  songTitle: string
  artistName: string
  phrases: PhraseAnalysis[]
  overview: string
}

interface GeminiResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> }
  }>
  error?: { code: number; message: string; status: string }
}

const MODELS = ['gemini-2.5-flash-lite', 'gemini-2.5-flash', 'gemini-2.0-flash']
const BASE = 'https://generativelanguage.googleapis.com/v1/models'

async function callGemini(model: string, prompt: string, apiKey: string): Promise<string> {
  const url = `${BASE}/${model}:generateContent?key=${apiKey}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 8192 },
    }),
  })

  const data: GeminiResponse = await res.json()

  if (!res.ok || data.error) {
    const err = Object.assign(new Error(data.error?.message ?? `HTTP ${res.status}`), {
      status: data.error?.code ?? res.status,
    })
    throw err
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
  if (!text) throw new Error('Empty response from Gemini')
  return text
}

export async function analyzeLyrics(
  lyrics: string,
  title: string,
  artist: string,
  apiKey: string,
  lang: 'pt' | 'en' = 'pt'
): Promise<LyricsAnalysis> {
  const responseLanguage =
    lang === 'pt' ? 'Responda em português brasileiro.' : 'Respond in English.'

  const prompt = `You are a music analysis expert. Analyze the following song lyrics phrase by phrase.
${responseLanguage}

For each significant phrase or verse, provide:
- The original line/phrase
- Translation to ${lang === 'pt' ? 'Brazilian Portuguese' : 'English'} (only if it's in a different language, otherwise null)
- A deep analysis of its meaning, emotional context, and literary devices used

At the end, provide an "overview" explaining what the song wants to communicate as a whole — themes, emotions, narrative arc.

IMPORTANT: Respond ONLY with valid JSON, no markdown, no explanation outside the JSON.

JSON structure:
{
  "language": "detected language name in ${lang === 'pt' ? 'Portuguese' : 'English'}",
  "songTitle": "${title}",
  "artistName": "${artist}",
  "phrases": [
    {
      "original": "the original phrase",
      "translation": "translation or null",
      "analysis": "deep analysis"
    }
  ],
  "overview": "comprehensive overview of the song meaning"
}

Song: "${title}" by ${artist}

Lyrics:
${lyrics}`

  let lastError: Error | null = null

  for (const model of MODELS) {
    try {
      const text = await callGemini(model, prompt, apiKey)
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (!jsonMatch) throw new Error('Gemini returned invalid JSON')
      return JSON.parse(jsonMatch[0]) as LyricsAnalysis
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err))
      const status = (lastError as { status?: number }).status
      if (status !== 429 && status !== 404) throw lastError
      console.warn(`[gemini] ${model} failed (${status}), trying next`)
    }
  }

  throw lastError ?? new Error('All Gemini models exhausted')
}
