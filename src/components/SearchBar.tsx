import { useState, FormEvent } from 'react'

interface Props {
  onSearch: (title: string, artist: string) => void
  loading: boolean
  t: Record<string, string>
}

export function SearchBar({ onSearch, loading, t }: Props) {
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (title.trim() && artist.trim()) {
      onSearch(title.trim(), artist.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <div className="flex-1 flex flex-col gap-1">
          <label className="font-mono text-xs tracking-widest text-amber uppercase">
            {t.searchPlaceholder.replace('...', '')}
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="vinyl-input text-lg w-full"
            required
          />
        </div>
        <div className="flex-1 flex flex-col gap-1">
          <label className="font-mono text-xs tracking-widest text-amber uppercase">
            {t.artistPlaceholder.replace('...', '')}
          </label>
          <input
            type="text"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            placeholder={t.artistPlaceholder}
            className="vinyl-input text-lg w-full"
            required
          />
        </div>
      </div>
      <div className="mt-6">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? t.fetchingLyrics : t.searchButton}
        </button>
      </div>
    </form>
  )
}
