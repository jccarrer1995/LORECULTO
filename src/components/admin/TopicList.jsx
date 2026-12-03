import Button from '../ui/Button.jsx'
import Toggle from '../ui/Toggle.jsx'
import TopicLabel from '../ui/TopicLabel.jsx'

const designCountText = (count) => (count === 1 ? '1 diseño' : `${count} diseños`)

/**
 * Temáticas en el orden de las pills, con interruptor de activa y botón de editar.
 * @param {{ topics: Array<Record<string, any>>, designCounts: Record<string, number>, onToggle: (id: string, activa: boolean) => void, onEdit: (topic: Record<string, any>) => void }} props
 */
export default function TopicList({ topics, designCounts, onToggle, onEdit }) {
  if (topics.length === 0) {
    return (
      <p className="text-bone/60">
        Todavía no hay temáticas. Crea la primera o usa "Inicializar datos de la tienda" en Configuración.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-panel">
      {topics.map((topic) => (
        <li key={topic.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <p className="font-semibold">
              <TopicLabel topic={topic} />
            </p>
            <p className="text-xs text-bone/50">
              {topic.id} · posición {topic.orden} · {designCountText(designCounts[topic.id] ?? 0)}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Toggle
              checked={topic.activa}
              onChange={(activa) => onToggle(topic.id, activa)}
              label={topic.activa ? 'Activa' : 'Inactiva'}
            />
            <Button variant="secondary" size="sm" onClick={() => onEdit(topic)}>
              Editar
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
