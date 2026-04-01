import type { HistoryEntry } from '../types'

interface Props {
  favorites: HistoryEntry[]
  onSelect: (entry: HistoryEntry) => void
  onToggle: (entry: HistoryEntry) => void
  t: Record<string, string>
}

export function FavoritesList({ favorites, onSelect, onToggle, t }: Props) {
  return (
    <aside className="w-full max-w-sm">
      <h2 className="font-mono text-xs tracking-widest text-amber uppercase mb-4">
        {t.favoritesTitle}
      </h2>

      {favorites.length === 0 ? (
        <p className="font-mono text-xs text-cream/30">{t.noFavorites}</p>
      ) : (
        <ul className="flex flex-col gap-0">
          {favorites.map((entry) => (
            <li key={entry.id} className="flex items-center border-b border-cream/10">
              <button
                onClick={() => onSelect(entry)}
                className="flex-1 text-left px-3 py-3 hover:bg-mahogany/60 transition-colors group"
              >
                <p className="font-serif text-sm text-cream group-hover:text-amber transition-colors">
                  {entry.song.title}
                </p>
                <p className="font-mono text-xs text-cream/40 mt-0.5">
                  {entry.song.artist}
                </p>
              </button>
              <button
                onClick={() => onToggle(entry)}
                className="px-3 py-3 text-amber hover:text-rust transition-colors text-sm"
                aria-label={t.removeFavorite}
              >
                ★
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
