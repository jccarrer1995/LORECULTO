import { formatDate } from '../../utils/format.js'
import Button from '../ui/Button.jsx'
import Toggle from '../ui/Toggle.jsx'

const dateRange = ({ fechaInicio, fechaFin }) =>
  fechaFin ? `${formatDate(fechaInicio)} – ${formatDate(fechaFin)}` : `Desde ${formatDate(fechaInicio)}`

/**
 * Lista de drops con interruptor de activo y botón de editar.
 * @param {{ drops: Array<Record<string, any>>, onToggle: (id: string, activo: boolean) => void, onEdit: (drop: Record<string, any>) => void }} props
 */
export default function DropList({ drops, onToggle, onEdit }) {
  if (drops.length === 0) {
    return <p className="text-bone/60">Todavía no hay drops. Crea el primero para poder agregar diseños.</p>
  }

  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-panel">
      {drops.map((drop) => (
        <li key={drop.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <p className="font-semibold">{drop.nombre}</p>
            <p className="text-xs text-bone/50">
              {drop.id} · {dateRange(drop)}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Toggle
              checked={drop.activo}
              onChange={(activo) => onToggle(drop.id, activo)}
              label={drop.activo ? 'Activo' : 'Inactivo'}
            />
            <Button variant="secondary" size="sm" onClick={() => onEdit(drop)}>
              Editar
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
