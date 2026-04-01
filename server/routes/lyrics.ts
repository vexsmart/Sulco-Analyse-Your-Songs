import { Router, Request, Response } from 'express'
import { searchLrclib } from '../services/lrclib.js'
import { searchGenius } from '../services/genius.js'

const router = Router()

router.get('/search', async (req: Request, res: Response) => {
  const { title, artist } = req.query

  if (!title || !artist || typeof title !== 'string' || typeof artist !== 'string') {
    res.status(400).json({ error: 'title and artist are required' })
    return
  }

  const lrcResult = await searchLrclib(title, artist).catch(() => null)
  if (lrcResult) {
    res.json({ source: 'lrclib', ...lrcResult })
    return
  }

  const geniusToken = process.env.GENIUS_ACCESS_TOKEN ?? ''
  if (geniusToken) {
    const geniusResult = await searchGenius(title, artist, geniusToken).catch(() => null)
    if (geniusResult) {
      res.json({ source: 'genius', ...geniusResult })
      return
    }
  }

  res.status(404).json({ error: 'Letra não encontrada. Cole a letra manualmente.' })
})

export default router
