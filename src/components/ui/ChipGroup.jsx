import { chipClass } from './chipClass.js'

/**
 * Selección múltiple con chips (casillas con estilo).
 * @param {{ id: string, options: Array<{ value: string, label: string }>, selected: string[], onChange: (values: string[]) => void }} props
 */
export default function ChipGroup({ id, options, selected, onChange }) {
  const toggle = (value) =>
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value])

  return (
    <div id={id} role="group" className="flex flex-wrap gap-2">
      {options.map(({ value, label }) => {
        const active = selected.includes(value)
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(value)}
            className={chipClass(active)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
