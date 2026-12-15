import { Search } from 'lucide-react'
import { countDesignsByDrop, DESIGN_STATES } from '../../utils/adminDesigns.js'
import { SelectInput, TextInput } from '../ui/Field.jsx'
import OptionGroup from '../ui/OptionGroup.jsx'

const STATE_OPTIONS = Object.entries(DESIGN_STATES).map(([value, label]) => ({ value, label }))

/**
 * Búsqueda por nombre, drop y estado del panel de diseños.
 * @param {{ designs: Array<Record<string, any>>, drops: Array<{ id: string, nombre: string }>, filters: { q: string, drop: string, estado: string }, onChange: (name: string, value: string) => void }} props
 */
export default function DesignFilters({ designs, drops, filters, onChange }) {
  const counts = countDesignsByDrop(designs)
  const dropOptions = drops.map(({ id, nombre }) => ({ value: id, label: `${nombre} (${counts[id] ?? 0})` }))

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_16rem_auto] lg:items-center">
      <div className="relative sm:col-span-2 lg:col-span-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-bone/40" aria-hidden />
        <TextInput
          type="search"
          aria-label="Buscar diseño por nombre"
          placeholder="Buscar por nombre…"
          value={filters.q}
          onChange={(event) => onChange('q', event.target.value)}
          className="w-full rounded-lg border border-line bg-ink py-2 pr-3 pl-9 text-sm text-bone placeholder:text-bone/30 focus:border-culto focus:outline-none"
        />
      </div>
      <SelectInput
        aria-label="Filtrar por drop"
        options={dropOptions}
        placeholder={`Todos los drops (${designs.length})`}
        value={filters.drop}
        onChange={(event) => onChange('drop', event.target.value)}
      />
      <OptionGroup label="Estado" hideLabel options={STATE_OPTIONS} value={filters.estado} onChange={(value) => onChange('estado', value)} />
    </div>
  )
}
