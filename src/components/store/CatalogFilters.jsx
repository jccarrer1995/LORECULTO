import { COLORS } from '../../utils/constants.js'
import OptionGroup from '../ui/OptionGroup.jsx'

const ALL = { value: '', label: 'Todas' }
const COLOR_OPTIONS = [{ value: '', label: 'Todos' }, ...Object.entries(COLORS).map(([value, label]) => ({ value, label }))]

/**
 * Filtros del catálogo por prenda y color.
 * En móvil van en una sola fila deslizable para que el catálogo quede a la vista.
 * @param {{ garments: Array<{ id: string, nombre: string }>, filters: { prenda: string, color: string }, onChange: (filters: { prenda: string, color: string }) => void }} props
 */
export default function CatalogFilters({ garments, filters, onChange }) {
  const garmentOptions = [ALL, ...garments.map(({ id, nombre }) => ({ value: id, label: nombre }))]

  return (
    <div className="w-full overflow-x-auto [scrollbar-width:none] sm:w-auto sm:overflow-visible">
      <div className="flex w-max gap-6 sm:w-auto sm:flex-wrap">
        <OptionGroup
          label="Prenda"
          options={garmentOptions}
          value={filters.prenda}
          onChange={(prenda) => onChange({ ...filters, prenda })}
        />
        <OptionGroup
          label="Color"
          options={COLOR_OPTIONS}
          value={filters.color}
          onChange={(color) => onChange({ ...filters, color })}
        />
      </div>
    </div>
  )
}
