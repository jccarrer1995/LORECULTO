import { useState } from 'react'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import Button from '../ui/Button.jsx'
import Field, { TextArea, TextInput } from '../ui/Field.jsx'

const FIELDS = [
  { name: 'nombre', label: 'Nombre' },
  { name: 'telefono', label: 'Teléfono', type: 'tel' },
  { name: 'ciudad', label: 'Ciudad' },
  { name: 'direccion', label: 'Dirección' },
  { name: 'referencia', label: 'Referencia' },
]

const initialValues = ({ cliente = {}, notas = '' }) => ({
  ...Object.fromEntries(FIELDS.map(({ name }) => [name, cliente[name] ?? ''])),
  notas,
})

/**
 * Datos del cliente y notas internas de un pedido. Se completan con lo que el cliente envía por WhatsApp.
 * @param {{ order: Record<string, any>, onSave: (id: string, values: Record<string, string>) => Promise<void> }} props
 */
export default function OrderCustomerForm({ order, onSave }) {
  const [values, setValues] = useState(() => initialValues(order))
  const [saved, setSaved] = useState(false)
  const { errors, saving, formError, submit } = useFormSubmit((input) => onSave(order.id, input))
  const fieldId = (name) => `${name}-${order.id}`
  const setField = (name) => (event) => {
    setSaved(false)
    setValues((current) => ({ ...current, [name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaved(await submit(values))
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 pt-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map(({ name, label, type = 'text' }) => (
          <Field key={name} id={fieldId(name)} label={label} error={errors[name]}>
            <TextInput id={fieldId(name)} type={type} value={values[name]} onChange={setField(name)} />
          </Field>
        ))}
      </div>
      <Field id={fieldId('notas')} label="Notas internas" hint="Solo las ve el equipo.">
        <TextArea id={fieldId('notas')} value={values.notas} onChange={setField('notas')} />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar datos'}
        </Button>
        {saved && (
          <p role="status" className="text-sm text-bone/70">
            Guardado.
          </p>
        )}
        {formError && (
          <p role="alert" className="text-sm font-semibold text-crown">
            {formError}
          </p>
        )}
      </div>
    </form>
  )
}
