/**
 * Lista de un ranking con barras proporcionales al mayor valor.
 * @param {{ title: string, rows: import('../../utils/salesStats.js').RankingRow[], unit?: [string, string] }} props
 *   unit: singular y plural, ej. ['camiseta', 'camisetas']
 */
export default function RankingList({ title, rows, unit = ['camiseta', 'camisetas'] }) {
  const max = Math.max(1, ...rows.map(({ value }) => value))

  return (
    <section className="space-y-3 rounded-2xl border border-line bg-panel p-5">
      <h3 className="font-display text-base uppercase">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-sm text-bone/50">Sin ventas en este periodo.</p>
      ) : (
        <ol className="space-y-2">
          {rows.map(({ key, label, value }) => (
            <li key={key} className="space-y-1 text-sm">
              <div className="flex justify-between gap-3">
                <span className="truncate">{label}</span>
                <span className="shrink-0 text-bone/60">
                  {value} {value === 1 ? unit[0] : unit[1]}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-line" aria-hidden>
                <div className="h-full rounded-full bg-culto" style={{ width: `${(value / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
