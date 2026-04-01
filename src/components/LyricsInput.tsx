import { useState, FormEvent } from 'react'
import type { SongMeta } from '../types'

interface Props {
  lyrics: string
  meta: SongMeta | null
  onLyricsChange: (lyrics: string) => void
  onMetaChange: (meta: SongMeta) => void
  onAnalyze: (lyrics: string, title: string, artist: string) => void
  loading: boolean
  error: string | null
  t: Record<string, string>
}

export function LyricsInput({
  lyrics,
  meta,
  onLyricsChange,
  onMetaChange,
  onAnalyze,
  loading,
  error,
  t,
}: Props) {
  const [localTitle, setLocalTitle] = useState(meta?.title ?? '')
  const [localArtist, setLocalArtist] = useState(meta?.artist ?? '')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (lyrics.trim() && localTitle.trim() && localArtist.trim()) {
      onMetaChange({ title: localTitle, artist: localArtist })
      onAnalyze(lyrics.trim(), localTitle.trim(), localArtist.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col gap-6">
      {!meta && (
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="font-mono text-xs tracking-widest text-amber uppercase block mb-1">
              Música
            </label>
            <input
              type="text"
              value={localTitle}
              onChange={(e) => setLocalTitle(e.target.value)}
              className="vinyl-input w-full"
              placeholder="Nome da música"
              required
            />
          </div>
          <div className="flex-1">
            <label className="font-mono text-xs tracking-widest text-amber uppercase block mb-1">
              Artista
            </label>
            <input
              type="text"
              value={localArtist}
              onChange={(e) => setLocalArtist(e.target.value)}
              className="vinyl-input w-full"
              placeholder="Artista"
              required
            />
          </div>
        </div>
      )}

      {meta && (
        <div className="border-l-2 border-amber/40 pl-4">
          <p className="font-mono text-xs text-amber/70 uppercase tracking-widest">
            {meta.source ? `${t.sourceLabel}: ${meta.source}` : ''}
          </p>
          <p className="font-serif italic text-xl text-cream mt-1">
            {meta.title} — <span className="text-cream/60">{meta.artist}</span>
          </p>
          {meta.album && (
            <p className="font-mono text-xs text-cream/40 mt-0.5">{meta.album}</p>
          )}
        </div>
      )}

      {error === 'not_found' && (
        <p className="font-mono text-xs text-rust">{t.noLyricsFound}</p>
      )}

      <div>
        <label className="font-mono text-xs tracking-widest text-amber uppercase block mb-2">
          {t.manualLabel}
        </label>
        <textarea
          value={lyrics}
          onChange={(e) => onLyricsChange(e.target.value)}
          placeholder={t.manualPlaceholder}
          rows={12}
          className="w-full glass-card border text-cream font-mono text-sm p-4 resize-y outline-none focus:border-amber/40 transition-colors placeholder:text-cream/18 groove-lines"
          style={{ borderColor: 'rgba(0, 229, 255, 0.08)' }}
          required
        />
      </div>

      <button type="submit" disabled={loading || !lyrics.trim()} className="btn-primary self-start">
        {loading ? t.analyzing : t.analyzeButton}
      </button>
    </form>
  )
}
