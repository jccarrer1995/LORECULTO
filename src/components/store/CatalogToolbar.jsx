import { SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { COLORS } from '../../utils/constants.js'
import FilterSheet from './FilterSheet.jsx'
import TopicPills from './TopicPills.jsx'

const plural = (count) => (count === 1 ? '1 diseño' : `${count} diseños`)

/** Etiqueta de un filtro activo que se quita con la ×. */
function ActiveChip({ label, onRemove }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Quitar filtro ${label}`}
      className="flex items-center gap-1 rounded-full border border-culto/60 px-3 py-1 text-xs font-semibold text-culto-light hover:border-culto hover:text-bone"
    >
      {label}
      <X className="size-3.5" aria-hidden />
    </button>
  )
}

/**
 * Barra del catálogo: temáticas a la vista, botón Filtros (prenda y color en una hoja) y los filtros activos.
 * @param {{ designs: Array<Record<string, any>>, garments: Array<{ id: string, nombre: string }>, topics: Array<Record<string, any>>, filters: { prenda: string, color: string, tematica: string }, shownCount: number, onFilters: (filters: { prenda: string, color: string }) => void, onTopic: (topicId: string) => void }} props
 */
export default function CatalogToolbar({ designs, garments, topics, filters, shownCount, onFilters, onTopic }) {
  const [open, setOpen] = useState(false)
  const garmentName = garments.find(({ id }) => id === filters.prenda)?.nombre
  const active = [
    filters.prenda && { key: 'prenda', label: garmentName ?? filters.prenda, clear: { ...filters, prenda: '' } },
    filters.color && { key: 'color', label: COLORS[filters.color] ?? filters.color, clear: { ...filters, color: '' } },
  ].filter(Boolean)

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">{topics.length > 0 && <TopicPills topics={topics} value={filters.tematica} onChange={onTopic} />}</div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className={`flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold transition-colors ${
            active.length > 0 ? 'border-culto text-bone' : 'border-line text-bone/70 hover:text-bone'
          }`}
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          Filtros
          {active.length > 0 && (
            <span className="grid size-5 place-items-center rounded-full bg-culto text-xs text-white">
              <span className="sr-only">activos: </span>
              {active.length}
            </span>
          )}
        </button>
      </div>
      {active.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {active.map(({ key, label, clear }) => (
            <ActiveChip key={key} label={label} onRemove={() => onFilters(clear)} />
          ))}
          <p className="text-xs text-bone/50">{plural(shownCount)}</p>
        </div>
      )}
      {open && (
        <FilterSheet designs={designs} garments={garments} filters={filters} onApply={onFilters} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}
