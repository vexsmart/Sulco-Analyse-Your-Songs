export type Language = 'pt' | 'en'

export interface SongMeta {
  title: string
  artist: string
  album?: string
  source?: string
}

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

export interface HistoryEntry {
  id: string
  song: SongMeta
  analysis: LyricsAnalysis
  analyzedAt: string
  lang: Language
}
