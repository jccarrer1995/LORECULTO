import { TextInput } from '../ui/Field.jsx'

const MEASURES = [
  { key: 'ancho', label: 'Ancho' },
  { key: 'largo', label: 'Largo' },
]

/**
 * Tabla editable de medidas (cm) por talla de una prenda.
 * @param {{ idPrefix: string, sizes: string[], value: Record<string, { ancho?: number | string, largo?: number | string }>, onChange: (value: Record<string, any>) => void, error?: string }} props
 */
export default function SizeMeasuresFields({ idPrefix, sizes, value = {}, onChange, error }) {
  const update = (size, key, measure) => onChange({ ...value, [size]: { ...value[size], [key]: measure } })

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold">Medidas por talla (cm)</legend>
      <p className="text-xs text-bone/50">
        Prenda extendida: ancho de axila a axila y largo desde el hombro. Se muestran en la página Tabla de tallas.
      </p>
      <div className="grid grid-cols-[auto_1fr_1fr] items-center gap-2 text-sm">
        <span />
        {MEASURES.map(({ key, label }) => (
          <span key={key} className="text-xs text-bone/60">
            {label}
          </span>
        ))}
        {sizes.map((size) => (
          <SizeRow key={size} idPrefix={idPrefix} size={size} measures={value[size]} onChange={update} />
        ))}
      </div>
      {error && (
        <p role="alert" className="text-xs font-semibold text-crown">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function SizeRow({ idPrefix, size, measures = {}, onChange }) {
  return (
    <>
      <span className="pr-2 font-bold">{size}</span>
      {MEASURES.map(({ key, label }) => (
        <TextInput
          key={key}
          aria-label={`${label} talla ${size}`}
          id={`${idPrefix}-${size}-${key}`}
          type="number"
          inputMode="decimal"
          min="0"
          step="0.5"
          value={measures[key] || ''}
          onChange={(event) => onChange(size, key, event.target.value)}
        />
      ))}
    </>
  )
}
