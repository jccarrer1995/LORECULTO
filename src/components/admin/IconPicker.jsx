import { TOPIC_ICONS } from '../../utils/constants.js'
import TopicIcon from '../ui/TopicIcon.jsx'

const NO_ICON = ''

const optionClass = (active) =>
  `grid size-11 place-items-center rounded-xl border transition-colors ${
    active ? 'border-culto bg-culto text-white' : 'border-line text-bone/70 hover:bg-line hover:text-bone'
  }`

/**
 * Selección de un ícono de la lista TOPIC_ICONS (o ninguno).
 * @param {{ id: string, value: string, onChange: (icon: string) => void }} props
 */
export default function IconPicker({ id, value, onChange }) {
  return (
    <div id={id} role="radiogroup" className="flex flex-wrap gap-2">
      <button
        type="button"
        role="radio"
        aria-checked={value === NO_ICON}
        title="Sin ícono"
        onClick={() => onChange(NO_ICON)}
        className={`${optionClass(value === NO_ICON)} text-xs font-semibold`}
      >
        —
      </button>
      {Object.entries(TOPIC_ICONS).map(([key, label]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          aria-label={label}
          title={label}
          onClick={() => onChange(key)}
          className={optionClass(value === key)}
        >
          <TopicIcon name={key} className="size-5" />
        </button>
      ))}
    </div>
  )
}
