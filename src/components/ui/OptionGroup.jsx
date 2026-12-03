import { chipClass } from './chipClass.js'

/**
 * Selección única con chips (prenda, color, talla, filtros).
 * Con hideLabel el título solo lo leen los lectores de pantalla (cuando los chips ya se explican solos).
 * @param {{ label: string, options: Array<{ value: string, label: import('react').ReactNode }>, value: string, onChange: (value: string) => void, hideLabel?: boolean }} props
 */
export default function OptionGroup({ label, options, value, onChange, hideLabel = false }) {
  return (
    <fieldset className={hideLabel ? '' : 'space-y-2'}>
      <legend className={hideLabel ? 'sr-only' : 'text-sm font-semibold'}>{label}</legend>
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
