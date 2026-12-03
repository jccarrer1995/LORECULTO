const stepClass =
  'grid size-10 place-items-center text-lg font-bold hover:bg-line disabled:cursor-not-allowed disabled:opacity-40'

/**
 * Selector de cantidad con botones − y +.
 * @param {{ label: string, value: number, onChange: (value: number) => void, min?: number, max: number }} props
 */
export default function QuantityStepper({ label, value, onChange, min = 1, max }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="inline-flex items-center overflow-hidden rounded-full border border-line">
        <button
          type="button"
          className={stepClass}
          aria-label="Quitar una unidad"
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <output aria-live="polite" className="w-10 text-center font-semibold">
          {value}
        </output>
        <button
          type="button"
          className={stepClass}
          aria-label="Agregar una unidad"
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </fieldset>
  )
}
