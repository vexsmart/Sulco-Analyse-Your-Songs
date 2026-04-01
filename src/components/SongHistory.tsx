import type { HistoryEntry } from '../types'

interface Props {
  history: HistoryEntry[]
  onSelect: (entry: HistoryEntry) => void
  onClear: () => void
  t: Record<string, string>
}

export function SongHistory({ history, onSelect, onClear, t }: Props) {
  return (
    <aside className="w-full max-w-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-mono text-xs tracking-widest text-amber uppercase">
          {t.historyTitle}
        </h2>
        {history.length > 0 && (
          <button onClick={onClear} className="font-mono text-xs text-cream/40 hover:text-rust transition-colors">
            {t.clearHistory}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="font-mono text-xs text-cream/30">{t.noHistory}</p>
      ) : (
        <ul className="flex flex-col gap-0">
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                onClick={() => onSelect(entry)}
                className="w-full text-left px-3 py-3 border-b border-cream/10 hover:bg-mahogany/60 transition-colors group"
              >
                <p className="font-serif text-sm text-cream group-hover:text-amber transition-colors">
                  {entry.song.title}
                </p>
                <p className="font-mono text-xs text-cream/40 mt-0.5">
                  {entry.song.artist}
                </p>
                <p className="font-mono text-xs text-cream/25 mt-0.5">
                  {new Date(entry.analyzedAt).toLocaleDateString()}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
