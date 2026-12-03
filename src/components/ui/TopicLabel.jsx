import { getTopicIcon } from '../../utils/catalog.js'
import TopicIcon from './TopicIcon.jsx'

/**
 * Nombre de una temática con su ícono delante.
 * @param {{ topic: { id: string, nombre: string, icono?: string } }} props
 */
export default function TopicLabel({ topic }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <TopicIcon name={getTopicIcon(topic)} />
      {topic.nombre}
    </span>
  )
}
