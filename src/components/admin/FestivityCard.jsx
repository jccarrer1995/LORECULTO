import { CircleCheck, ChevronDown, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { getDropWindow, getFestivityStatus, newDropLink } from '../../utils/festivityCalendar.js'
import CopyButton from '../ui/CopyButton.jsx'

const shortDate = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short' })

/** Texto y color del aviso según cuánto falta. */
const STATUS_BADGES = {
  lanzar: { className: 'bg-culto text-white', text: () => 'Lanza ya' },
  proxima: { className: 'border border-line text-bone/70', text: (dias) => `En ${dias} días` },
  pasada: { className: 'border border-line text-bone/40', text: () => 'Pasó' },
}

const days = (dias) => (dias === 1 ? 'mañana' : `en ${dias} días`)

/** Nombre sugerido del drop: copiarlo o, si aún no existe, crear el drop con el formulario lleno. */
function DropOption({ festivity, nombre, created }) {
  return (
    <li className="flex items-center gap-1 rounded-xl border border-line py-1 pr-1 pl-3">
      <span className="flex-1 text-sm font-semibold">{nombre}</span>
      <CopyButton text={nombre} label={`el nombre ${nombre}`} />
      {!created && (
        <Link
          to={newDropLink(festivity, nombre)}
          className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-culto-light hover:bg-line"
        >
          <Plus className="size-3.5" aria-hidden />
          Crear drop
        </Link>
      )}
    </li>
  )
}

/**
 * Una festividad del calendario, desplegable: nombres de drop, slug, fechas sugeridas e ideas de diseño.
 * Si ya existe un drop con su slug, lo marca como creado y deja de ofrecer crearlo.
 * @param {{ festivity: (typeof import('../../utils/festivityCalendar.js').FESTIVITIES_2027)[number], drop?: { nombre: string } | null, defaultOpen?: boolean }} props
 */
export default function FestivityCard({ festivity, drop = null, defaultOpen = false }) {
  const { estado, dias } = getFestivityStatus(festivity)
  const badge = STATUS_BADGES[estado]
  const { inicio, fin } = getDropWindow(festivity)

  return (
    <details open={defaultOpen} className={`group rounded-2xl border border-line bg-panel ${estado === 'pasada' ? 'opacity-60' : ''}`}>
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <h2 className="font-bold">{festivity.nombre}</h2>
          {drop && (
            <p className="flex items-center gap-1 text-xs font-semibold text-culto-light">
              <CircleCheck className="size-3.5" aria-hidden />
              Drop creado: {drop.nombre}
            </p>
          )}
          <p className="text-sm text-bone/60">
            {festivity.fechaTexto}
            {festivity.fechaAproximada && ' (aprox.)'}
          </p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${badge.className}`}>{badge.text(dias)}</span>
        <ChevronDown className="size-5 shrink-0 text-bone/50 transition-transform group-open:rotate-180" aria-hidden />
      </summary>

      <div className="space-y-5 border-t border-line p-4 sm:p-5">
        <p className="text-sm text-bone/70">
          Drop sugerido: del <strong className="text-bone">{shortDate.format(inicio)}</strong> al{' '}
          <strong className="text-bone">{shortDate.format(fin)}</strong>
          {estado !== 'pasada' && ` · la festividad es ${days(dias)}`}
        </p>
        {festivity.nota && (
          <p className="rounded-xl border border-culto/40 bg-culto/10 px-3 py-2 text-sm text-bone/80">{festivity.nota}</p>
        )}

        <section className="space-y-2">
          <h3 className="text-sm font-semibold">Nombres del drop</h3>
          <ul className="grid gap-2 lg:grid-cols-3">
            {festivity.drops.map((nombre) => (
              <DropOption key={nombre} festivity={festivity} nombre={nombre} created={Boolean(drop)} />
            ))}
          </ul>
        </section>

        <section className="flex items-center gap-2">
          <h3 className="text-sm font-semibold">Slug</h3>
          <code className="rounded-md bg-ink px-2 py-0.5 text-sm text-culto-light">{festivity.slug}</code>
          <CopyButton text={festivity.slug} label="el slug" />
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-semibold">Ideas de diseño</h3>
          <ol className="grid gap-x-6 sm:grid-cols-2">
            {festivity.disenos.map((idea, index) => (
              <li key={idea} className="flex items-center gap-2 border-b border-line py-1.5 text-sm">
                <span className="w-5 shrink-0 text-right text-bone/40">{index + 1}.</span>
                <span className="flex-1">{idea}</span>
                <CopyButton text={idea.replaceAll('"', '')} label={`la idea ${index + 1}`} />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </details>
  )
}
