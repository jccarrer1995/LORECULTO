import Field, { TextInput } from '../ui/Field.jsx'

/**
 * Campo numérico del panel (precios en USD o medidas en cm).
 * @param {{ id: string, label: string, value: number | string, onChange: (value: string) => void, error?: string, hint?: string, step?: string }} props
 */
export default function NumberField({ id, label, value, onChange, error, hint, step = '0.01' }) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <TextInput
        id={id}
        type="number"
        inputMode="decimal"
        min="0"
        step={step}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  )
}
