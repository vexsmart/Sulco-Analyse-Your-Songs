import type { PhraseAnalysis } from '../types'

interface Props {
  phrase: PhraseAnalysis
  index: number
  t: Record<string, string>
}

export function PhraseCard({ phrase, index, t }: Props) {
  const delay = Math.min(index * 80, 800)

  return (
    <article
      className="phrase-card border-b border-cream/7 pb-8 last:border-0"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <span className="font-mono text-xs text-amber/45 mt-1 w-8 shrink-0 text-right tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex-1">
          <p className="liner-notes font-mono text-cream/85 text-sm leading-relaxed whitespace-pre-wrap">
            {phrase.original}
          </p>

          {phrase.translation && (
            <div className="mt-3">
              <span className="font-mono text-xs text-amber/50 uppercase tracking-widest">
                {t.translationLabel}
              </span>
              <p className="font-serif italic text-cream/60 text-sm mt-1">
                {phrase.translation}
              </p>
            </div>
          )}

          <div className="mt-3">
            <span className="font-mono text-xs text-amber/50 uppercase tracking-widest">
              {t.analysisLabel}
            </span>
            <p className="text-cream/75 text-sm mt-1 leading-relaxed font-sans">
              {phrase.analysis}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
