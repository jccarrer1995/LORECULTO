import { chipClass } from './chipClass.js'

/**
 * Selección única con chips (prenda, color, talla, filtros).
 * @param {{ label: string, options: Array<{ value: string, label: string }>, value: string, onChange: (value: string) => void }} props
 */
export default function OptionGroup({ label, options, value, onChange }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={chipClass(option.value === value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
