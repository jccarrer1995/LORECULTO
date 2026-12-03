import OptionGroup from '../ui/OptionGroup.jsx'
import ScrollRow from '../ui/ScrollRow.jsx'
import TopicLabel from '../ui/TopicLabel.jsx'

const ALL_TOPICS = { value: '', label: 'Todas' }

/**
 * Pills de temáticas (Alegría, Farra, Cumpleaños…) para navegar el catálogo.
 * @param {{ topics: Array<{ id: string, nombre: string, icono?: string }>, value: string, onChange: (topicId: string) => void }} props
 */
export default function TopicPills({ topics, value, onChange }) {
  const options = [ALL_TOPICS, ...topics.map((topic) => ({ value: topic.id, label: <TopicLabel topic={topic} /> }))]

  return (
    <ScrollRow>
      <OptionGroup label="Temática" hideLabel options={options} value={value} onChange={onChange} />
    </ScrollRow>
  )
}
