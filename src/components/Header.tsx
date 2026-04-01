import { LanguageToggle } from './LanguageToggle'
import type { Language } from '../types'

interface Props {
  lang: Language
  onLangChange: (lang: Language) => void
  onLogoClick: () => void
  showHistory: boolean
  showFavorites: boolean
  onToggleHistory: () => void
  onToggleFavorites: () => void
  t: Record<string, string>
}

export function Header({
  lang,
  onLangChange,
  onLogoClick,
  showHistory,
  showFavorites,
  onToggleHistory,
  onToggleFavorites,
  t,
}: Props) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-amber/10 glass-panel">
      <button
        onClick={onLogoClick}
        className="group flex items-center gap-3"
        aria-label="SULCO home"
      >
        <div className="w-7 h-7 vinyl-record flex items-center justify-center group-hover:animate-spin-slow transition-all">
          <div className="vinyl-label rounded-full w-3 h-3 flex items-center justify-center">
            <div className="w-1 h-1 rounded-full bg-espresso" />
          </div>
        </div>
        <span className="font-serif font-black italic text-lg tracking-vinyl text-cream group-hover:neon-cyan transition-all">
          SULCO
        </span>
      </button>

      <nav className="flex items-center gap-3">
        <button
          onClick={onToggleHistory}
          className={`btn-ghost text-xs ${showHistory ? 'border-amber/50 text-amber' : ''}`}
        >
          {t.historyTitle}
        </button>
        <button
          onClick={onToggleFavorites}
          className={`btn-ghost text-xs ${showFavorites ? 'border-amber/50 text-amber' : ''}`}
        >
          {t.favoritesTitle}
        </button>
        <LanguageToggle lang={lang} onChange={onLangChange} />
      </nav>
    </header>
  )
}
