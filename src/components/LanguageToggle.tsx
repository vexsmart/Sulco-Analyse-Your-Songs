import type { Language } from '../types'

interface Props {
  lang: Language
  onChange: (lang: Language) => void
}

export function LanguageToggle({ lang, onChange }: Props) {
  return (
    <div className="flex items-center gap-0 border border-cream/20" role="group" aria-label="Language">
      {(['pt', 'en'] as Language[]).map((l) => (
        <button
          key={l}
          onClick={() => onChange(l)}
          className={`px-3 py-1 text-xs font-mono tracking-widest uppercase transition-colors ${
            lang === l
              ? 'bg-amber text-espresso font-semibold'
              : 'text-cream/50 hover:text-cream'
          }`}
          aria-pressed={lang === l}
        >
          {l === 'pt' ? 'PT' : 'EN'}
        </button>
      ))}
    </div>
  )
}
