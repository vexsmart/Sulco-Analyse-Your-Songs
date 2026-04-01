import { Router, Request, Response } from 'express'
import { analyzeLyrics } from '../services/gemini.js'

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  const { lyrics, title, artist, lang } = req.body as {
    lyrics: string
    title: string
    artist: string
    lang?: 'pt' | 'en'
  }

  if (!lyrics || !title || !artist) {
    res.status(400).json({ error: 'lyrics, title and artist are required' })
    return
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    res.status(500).json({ error: 'GEMINI_API_KEY not configured' })
    return
  }

  try {
    const analysis = await analyzeLyrics(lyrics, title, artist, apiKey, lang ?? 'pt')
    res.json(analysis)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[analyze] Gemini error:', message)
    res.status(500).json({ error: message })
  }
})

export default router
