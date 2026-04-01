import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { LyricsInput } from './components/LyricsInput'
import { VinylSpinner } from './components/VinylSpinner'
import { AnalysisView } from './components/AnalysisView'
import { SongHistory } from './components/SongHistory'
import { FavoritesList } from './components/FavoritesList'
import { useAnalysis } from './hooks/useAnalysis'
import { useHistory } from './hooks/useHistory'
import { useFavorites } from './hooks/useFavorites'
import { pt } from './i18n/pt'
import { en } from './i18n/en'
import type { Language, HistoryEntry } from './types'

type View = 'home' | 'lyrics' | 'result' | 'history' | 'favorites'

export function App() {
  const [lang, setLang] = useState<Language>('pt')
  const [view, setView] = useState<View>('home')
  const [_searchTitle, setSearchTitle] = useState('')
  const [_searchArtist, setSearchArtist] = useState('')

  const t = lang === 'pt' ? pt : en
  const { status, error, lyrics, setLyrics, meta, setMeta, analysis, searchLyrics, analyze, reset } =
    useAnalysis()
  const { history, addEntry, clearHistory } = useHistory()
  const { favorites, isFavorite, toggleFavorite } = useFavorites()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const shared = params.get('s')
    if (!shared) return
    try {
      const data = JSON.parse(decodeURIComponent(atob(shared)))
      if (data.meta && data.analysis) {
        setMeta(data.meta)
        setView('result')
        const entry: HistoryEntry = {
          id: `${data.meta.title}-${data.meta.artist}-shared`,
          song: data.meta,
          analysis: data.analysis,
          analyzedAt: new Date().toISOString(),
          lang,
        }
        addEntry(entry)
        window.history.replaceState({}, '', window.location.pathname)
      }
    } catch {
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSearch(title: string, artist: string) {
    setSearchTitle(title)
    setSearchArtist(artist)
    const result = await searchLyrics(title, artist)
    setView('lyrics')
    if (!result) {
    }
  }

  async function handleAnalyze(lyricsText: string, title: string, artist: string) {
    const result = await analyze(lyricsText, title, artist, lang)
    if (result) {
      const entry: HistoryEntry = {
        id: `${title}-${artist}-${Date.now()}`,
        song: meta ?? { title, artist },
        analysis: result,
        analyzedAt: new Date().toISOString(),
        lang,
      }
      addEntry(entry)
      setView('result')
    }
  }

  function handleSelectHistory(entry: HistoryEntry) {
    setMeta(entry.song)
    setLyrics('')
    setView('result')
    analyze('', entry.song.title, entry.song.artist, entry.lang).catch(() => {})
  }

  function handleReset() {
    reset()
    setSearchTitle('')
    setSearchArtist('')
    setView('home')
  }

  const currentEntry = analysis
    ? null
    : history.find((e) => e.song.title === meta?.title && e.song.artist === meta?.artist)

  const displayAnalysis = analysis ?? currentEntry?.analysis ?? null

  const currentHistoryEntry: HistoryEntry | null =
    displayAnalysis && meta
      ? {
          id: `${meta.title}-${meta.artist}`,
          song: meta,
          analysis: displayAnalysis,
          analyzedAt: new Date().toISOString(),
          lang,
        }
      : null

  const isLoading = status === 'fetching' || status === 'analyzing'
  const isAnalyzing = isLoading && status !== 'fetching'

  return (
    <div className="min-h-screen bg-espresso relative">
      {/* Overlay layers */}
      <div className="grain-overlay" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />

      {/* Vaporwave scene: animated waves + perspective grid */}
      <div className="wave-bg" aria-hidden="true">
        <div className="absolute inset-0 animate-wave-slow">
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M0,140 C240,100 480,185 720,140 C960,95 1200,180 1440,140 L1440,280 L0,280 Z"
              fill="none"
              stroke="rgba(0,229,255,0.18)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="absolute inset-0 animate-wave-mid">
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M0,175 C360,120 720,230 1080,175 C1260,148 1360,178 1440,168 L1440,280 L0,280 Z"
              fill="rgba(0,188,212,0.025)"
              stroke="rgba(255,110,180,0.13)"
              strokeWidth="1"
            />
          </svg>
        </div>
        <div className="absolute inset-0 animate-wave-fast">
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M0,205 C200,168 500,245 800,205 C1100,165 1300,225 1440,198 L1440,280 L0,280 Z"
              fill="rgba(0,229,255,0.018)"
              stroke="rgba(0,229,255,0.08)"
              strokeWidth="0.75"
            />
          </svg>
        </div>
      </div>
      <div className="vaporwave-grid" aria-hidden="true" />

      <Header
        lang={lang}
        onLangChange={setLang}
        onLogoClick={handleReset}
        showHistory={view === 'history'}
        showFavorites={view === 'favorites'}
        onToggleHistory={() => setView((v) => (v === 'history' ? 'home' : 'history'))}
        onToggleFavorites={() => setView((v) => (v === 'favorites' ? 'home' : 'favorites'))}
        t={t}
      />

      <main className="relative z-10 pt-24 pb-20 px-6 md:px-12 flex flex-col items-center min-h-screen">
        {view === 'history' && (
          <div className="w-full max-w-xl mt-8 animate-fade-up">
            <SongHistory
              history={history}
              onSelect={(entry) => {
                handleSelectHistory(entry)
                setView('result')
              }}
              onClear={clearHistory}
              t={t}
            />
          </div>
        )}

        {view === 'favorites' && (
          <div className="w-full max-w-xl mt-8 animate-fade-up">
            <FavoritesList
              favorites={favorites}
              onSelect={(entry) => {
                handleSelectHistory(entry)
                setView('result')
              }}
              onToggle={toggleFavorite}
              t={t}
            />
          </div>
        )}

        {view === 'home' && (
          <div className="flex flex-col items-center w-full">
            <div className="relative w-full flex flex-col items-start mb-16 mt-8">
              <div className="overflow-hidden">
                <h1
                  className="font-serif font-black italic text-vinyl tracking-vinyl text-cream/90 leading-none scratch-text select-none"
                  style={{ lineHeight: 0.9 }}
                  aria-label="SULCO"
                >
                  SULCO
                </h1>
              </div>
              <p className="font-mono text-xs md:text-sm tracking-widest text-amber uppercase mt-4 ml-1">
                {t.appTagline}
              </p>

              <div
                className="absolute -top-8 right-0 w-48 h-48 md:w-72 md:h-72 vinyl-record opacity-35 pointer-events-none animate-float"
                aria-hidden="true"
                style={{ transform: 'translateX(30%)' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="vinyl-label rounded-full w-16 h-16 md:w-24 md:h-24 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-espresso" />
                  </div>
                </div>
              </div>
            </div>

            <SearchBar
              onSearch={handleSearch}
              loading={status === 'fetching'}
              t={t}
            />
          </div>
        )}

        {view === 'lyrics' && !isLoading && (
          <div className="w-full max-w-2xl mt-8 animate-fade-up">
            <button onClick={handleReset} className="font-mono text-xs text-cream/35 hover:text-amber mb-6 transition-colors">
              ← voltar
            </button>
            <LyricsInput
              lyrics={lyrics}
              meta={meta}
              onLyricsChange={setLyrics}
              onMetaChange={setMeta}
              onAnalyze={handleAnalyze}
              loading={isAnalyzing}
              error={error}
              t={t}
            />
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center flex-1 mt-24">
            <VinylSpinner
              size={140}
              spinning
              label={status === 'fetching' ? t.fetchingLyrics : t.analyzing}
            />
          </div>
        )}

        {view === 'result' && displayAnalysis && meta && currentHistoryEntry && (
          <div className="w-full flex justify-center mt-8 animate-fade-up">
            <AnalysisView
              analysis={displayAnalysis}
              meta={meta}
              lang={lang}
              isFavorite={isFavorite(currentHistoryEntry.id)}
              onToggleFavorite={() => toggleFavorite(currentHistoryEntry)}
              onNewAnalysis={handleReset}
              historyEntry={currentHistoryEntry}
              t={t}
            />
          </div>
        )}

        {status === 'error' && (
          <div className="mt-8 text-center">
            <p className="font-mono text-sm text-rust mb-4">{t.errorGemini}</p>
            <button onClick={() => setView('lyrics')} className="btn-ghost">
              ← tentar novamente
            </button>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 z-10 px-6 py-2 border-t border-amber/10 glass-panel flex items-center justify-between">
        <span className="font-mono text-xs text-cream/20 tracking-widest uppercase">
          SULCO — Music Analysis
        </span>
        <span className="font-mono text-xs text-amber/30 tracking-widest">
          powered by Gemini
        </span>
      </footer>
    </div>
  )
}
