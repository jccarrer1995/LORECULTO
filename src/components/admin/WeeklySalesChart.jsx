import { formatUSD } from '../../utils/format.js'

const weekFormatter = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short' })

const weekTitle = ({ start, total, orders }) =>
  `Semana del ${weekFormatter.format(start)}: ${formatUSD(total)} en ${orders} pedido${orders === 1 ? '' : 's'}`

/**
 * Barras con las ventas de las últimas semanas (lunes a domingo). La última es la semana en curso.
 * @param {{ weeks: Array<{ start: Date, total: number, orders: number }> }} props
 */
export default function WeeklySalesChart({ weeks }) {
  const max = Math.max(1, ...weeks.map(({ total }) => total))

  return (
    <section className="space-y-4 rounded-2xl border border-line bg-panel p-5">
      <h3 className="font-display text-base uppercase">Ventas por semana</h3>
      <ol className="flex h-48 items-end gap-2">
        {weeks.map((week, index) => (
          <li key={week.start.getTime()} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <span className="sr-only">{weekTitle(week)}</span>
            <span aria-hidden className="text-[10px] text-bone/60 sm:text-xs">
              {week.total > 0 ? formatUSD(week.total).replace('.00', '') : ''}
            </span>
            <div aria-hidden className="flex w-full flex-1 items-end">
              <div
                title={weekTitle(week)}
                className={`w-full rounded-t-md ${index === weeks.length - 1 ? 'bg-culto' : 'bg-culto/40'}`}
                style={{ height: `${Math.max((week.total / max) * 100, week.total > 0 ? 4 : 1)}%` }}
              />
            </div>
            <span aria-hidden className="text-[10px] whitespace-nowrap text-bone/50 sm:text-xs">
              {weekFormatter.format(week.start)}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-bone/50">Cada barra es una semana de lunes a domingo; la de color más intenso es la actual.</p>
    </section>
  )
}
