import { COLORS } from '../../utils/constants.js'
import OptionGroup from '../ui/OptionGroup.jsx'

const ALL_GARMENTS = { value: '', label: 'Todas las prendas' }
const COLOR_OPTIONS = [
  { value: '', label: 'Todos los colores' },
  ...Object.entries(COLORS).map(([value, label]) => ({ value, label })),
]

/** En móvil cada grupo ocupa una fila y se desliza de lado si sus chips no caben. */
function ScrollRow({ children }) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] sm:overflow-visible">
      <div className="w-max sm:w-auto">{children}</div>
    </div>
  )
}

/**
 * Filtros del catálogo por prenda y color.
 * @param {{ garments: Array<{ id: string, nombre: string }>, filters: { prenda: string, color: string }, onChange: (filters: { prenda: string, color: string }) => void }} props
 */
export default function CatalogFilters({ garments, filters, onChange }) {
  const garmentOptions = [ALL_GARMENTS, ...garments.map(({ id, nombre }) => ({ value: id, label: nombre }))]

  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-6">
      <ScrollRow>
        <OptionGroup
          label="Prenda"
          hideLabel
          options={garmentOptions}
          value={filters.prenda}
          onChange={(prenda) => onChange({ ...filters, prenda })}
        />
      </ScrollRow>
      <ScrollRow>
        <OptionGroup
          label="Color"
          hideLabel
          options={COLOR_OPTIONS}
          value={filters.color}
          onChange={(color) => onChange({ ...filters, color })}
        />
      </ScrollRow>
    </div>
  )
}
