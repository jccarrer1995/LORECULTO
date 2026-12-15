import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { filterDesigns, NO_FILTERS } from '../../utils/catalog.js'
import { COLOR_SWATCHES, COLORS } from '../../utils/constants.js'
import Button from '../ui/Button.jsx'

const ALL = ''
const plural = (count) => (count === 1 ? '1 diseño' : `${count} diseños`)

/** "Camiseta clásica" → "Clásica": en el selector basta el tipo. */
const shortName = (nombre) => {
  const short = nombre.replace(/^Camiseta\s+/i, '')
  return short.charAt(0).toUpperCase() + short.slice(1)
}

const segmentClass = (active) =>
  `rounded-lg px-2 py-2 text-sm font-semibold transition-colors ${active ? 'bg-culto text-white' : 'text-bone/70 hover:text-bone'}`

/** Prenda en un selector segmentado: Todas · Clásica · Oversize. */
function GarmentSegments({ garments, value, onChange }) {
  const options = [{ id: ALL, nombre: 'Todas' }, ...garments]
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">Prenda</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl border border-line p-1">
        {options.map(({ id, nombre }) => (
          <button key={id || 'todas'} type="button" aria-pressed={id === value} onClick={() => onChange(id)} className={segmentClass(id === value)}>
            {shortName(nombre)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

/** Colores como muestras redondas de la tela. Tocar el elegido lo quita. */
function ColorSwatches({ value, onChange }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">Color</legend>
      <div className="flex flex-wrap gap-5">
        {Object.entries(COLORS).map(([color, label]) => {
          const active = color === value
          return (
            <button
              key={color}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? ALL : color)}
              className="flex flex-col items-center gap-1.5 text-xs font-semibold text-bone/70"
            >
              <span
                aria-hidden
                style={{ backgroundColor: COLOR_SWATCHES[color] }}
                className={`size-10 rounded-full ring-1 ring-line ring-offset-panel transition-shadow ${
                  active ? 'ring-2 ring-culto ring-offset-2' : 'hover:ring-bone/40'
                }`}
              />
              <span className={active ? 'text-bone' : ''}>{label}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

/**
 * Hoja de filtros del catálogo: desde abajo en móvil y centrada en pantallas grandes.
 * Los cambios se aplican al tocar "Ver N diseños", que dice cuántos resultados habrá antes de aplicar.
 * @param {{ designs: Array<Record<string, any>>, garments: Array<{ id: string, nombre: string }>, filters: { prenda: string, color: string, tematica: string }, onApply: (filters: { prenda: string, color: string }) => void, onClose: () => void }} props
 */
export default function FilterSheet({ designs, garments, filters, onApply, onClose }) {
  const dialogRef = useRef(null)
  const [draft, setDraft] = useState({ prenda: filters.prenda, color: filters.color })
  const count = filterDesigns(designs, { ...draft, tematica: filters.tematica }).length

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  const close = () => dialogRef.current?.close()
  const apply = () => {
    onApply(draft)
    close()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
      aria-labelledby="filtros-titulo"
      className="mx-0 mt-auto mb-0 w-full max-w-none rounded-t-3xl border border-line bg-panel p-5 pb-8 text-bone backdrop:bg-ink/70 sm:m-auto sm:max-w-md sm:rounded-3xl sm:pb-5"
    >
      <div className="space-y-6">
        <div aria-hidden className="mx-auto h-1 w-10 rounded-full bg-line sm:hidden" />
        <header className="flex items-center justify-between">
          <h2 id="filtros-titulo" className="font-display text-xl uppercase">
            Filtros
          </h2>
          <button type="button" onClick={close} aria-label="Cerrar filtros" className="grid size-9 place-items-center rounded-full hover:bg-line">
            <X className="size-5" aria-hidden />
          </button>
        </header>
        <GarmentSegments garments={garments} value={draft.prenda} onChange={(prenda) => setDraft({ ...draft, prenda })} />
        <ColorSwatches value={draft.color} onChange={(color) => setDraft({ ...draft, color })} />
        <div className="grid grid-cols-[1fr_2fr] gap-3">
          <Button variant="secondary" onClick={() => setDraft(NO_FILTERS)}>
            Limpiar
          </Button>
          <Button onClick={apply} disabled={count === 0}>
            {count === 0 ? 'Sin diseños' : `Ver ${plural(count)}`}
          </Button>
        </div>
      </div>
    </dialog>
  )
}
