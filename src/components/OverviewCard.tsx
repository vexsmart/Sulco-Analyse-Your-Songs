interface Props {
  overview: string
  language: string
  t: Record<string, string>
}

export function OverviewCard({ overview, language, t }: Props) {
  return (
    <section className="glass-card p-8 relative overflow-hidden">
      {/* Decorative rings */}
      <div
        className="absolute -right-16 -top-16 w-64 h-64 rounded-full border-8 border-amber/4 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-amber/20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-4 h-px bg-amber/70" />
          <h2 className="font-mono text-xs tracking-widest text-amber uppercase">
            {t.overviewTitle}
          </h2>
          <div className="flex-1 h-px bg-amber/12" />
          {language && (
            <span className="font-mono text-xs text-cream/35 uppercase">
              {t.detectedLanguage}: {language}
            </span>
          )}
        </div>
        <p className="font-serif text-cream/90 leading-relaxed text-base">
          {overview}
        </p>
      </div>
    </section>
  )
}
