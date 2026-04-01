import { useState } from 'react'
import { PhraseCard } from './PhraseCard'
import { OverviewCard } from './OverviewCard'
import type { LyricsAnalysis, SongMeta, HistoryEntry, Language } from '../types'

interface Props {
  analysis: LyricsAnalysis
  meta: SongMeta
  lang: Language
  isFavorite: boolean
  onToggleFavorite: () => void
  onNewAnalysis: () => void
  historyEntry: HistoryEntry
  t: Record<string, string>
}

export function AnalysisView({
  analysis,
  meta,
  isFavorite,
  onToggleFavorite,
  onNewAnalysis,
  t,
}: Props) {
  const [copied, setCopied] = useState(false)

  function handleShare() {
    const data = btoa(encodeURIComponent(JSON.stringify({ meta, analysis })))
    const url = `${window.location.origin}?s=${data}`
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-12">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-serif font-black italic text-4xl md:text-5xl text-cream leading-none scratch-text hero-glow">
              {meta.title}
            </h1>
            <p className="font-serif italic text-cream/50 text-xl mt-2">
              {meta.artist}
            </p>
            {meta.album && (
              <p className="font-mono text-xs text-cream/28 mt-1 uppercase tracking-widest">
                {meta.album}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={onToggleFavorite}
              className={`btn-ghost text-xs ${isFavorite ? 'border-amber/50 text-amber' : ''}`}
              aria-label={isFavorite ? t.removeFavorite : t.addFavorite}
            >
              {isFavorite ? '★' : '☆'} {isFavorite ? t.removeFavorite : t.addFavorite}
            </button>
            <button onClick={handleShare} className="btn-ghost text-xs">
              {copied ? t.shareCopied : t.shareButton}
            </button>
            <button onClick={onNewAnalysis} className="btn-ghost text-xs">
              ← Nova análise
            </button>
          </div>
        </div>

        <div className="mt-6 h-px bg-gradient-to-r from-amber/50 via-amber/15 to-transparent" />
      </div>

      <div className="flex flex-col gap-8 mb-12">
        {analysis.phrases.map((phrase, i) => (
          <PhraseCard key={i} phrase={phrase} index={i} t={t} />
        ))}
      </div>

      <OverviewCard overview={analysis.overview} language={analysis.language} t={t} />
    </div>
  )
}
