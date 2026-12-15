/**
 * Lista de un ranking con barras proporcionales al mayor valor.
 * @param {{ title: string, rows: import('../../utils/salesStats.js').RankingRow[], unit?: [string, string], compact?: boolean, className?: string }} props
 *   unit: singular y plural, ej. ['camiseta', 'camisetas']
 *   compact: va a media fila en móvil; ahí la unidad solo la leen los lectores de pantalla para que quepa el nombre.
 *   className: para ubicarla en la grilla, ej. 'col-span-2'
 */
export default function RankingList({ title, rows, unit = ['camiseta', 'camisetas'], compact = false, className = '' }) {
  const max = Math.max(1, ...rows.map(({ value }) => value))
  const unitClass = compact ? 'sr-only sm:not-sr-only' : ''

  return (
    <section className={`space-y-3 rounded-2xl border border-line bg-panel p-4 sm:p-5 ${className}`}>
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
                  {value}
                  <span className={unitClass}> {value === 1 ? unit[0] : unit[1]}</span>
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
