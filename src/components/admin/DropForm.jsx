import { useState } from 'react'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import { slugify, toDateInputValue } from '../../utils/format.js'
import Field, { TextInput } from '../ui/Field.jsx'
import Toggle from '../ui/Toggle.jsx'
import FormShell from './FormShell.jsx'

const toFormValues = (drop, draft) => ({
  nombre: drop?.nombre ?? draft?.nombre ?? '',
  slug: drop?.slug ?? draft?.slug ?? '',
  fechaInicio: drop ? toDateInputValue(drop.fechaInicio) : (draft?.fechaInicio ?? ''),
  fechaFin: drop ? toDateInputValue(drop.fechaFin) : (draft?.fechaFin ?? ''),
  activo: drop?.activo ?? false,
})

/**
 * Crear o editar un drop. El slug solo se elige al crearlo.
 * Un drop nuevo puede llegar con valores sugeridos (`draft`), por ejemplo desde el Calendario.
 * @param {{ drop: Record<string, any> | null, draft?: { nombre: string, slug: string, fechaInicio: string, fechaFin: string }, onSave: (values: Record<string, any>) => Promise<unknown>, onClose: () => void }} props
 */
export default function DropForm({ drop, draft, onSave, onClose }) {
  const [values, setValues] = useState(() => toFormValues(drop, draft))
  const { errors, saving, formError, submit } = useFormSubmit(onSave)
  const isNew = !drop
  const set = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async () => {
    if (await submit(values)) onClose()
  }

  return (
    <FormShell
      title={isNew ? 'Nuevo drop' : `Editar: ${drop.nombre}`}
      onSubmit={handleSubmit}
      onCancel={onClose}
      saving={saving}
      formError={formError}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="drop-nombre" label="Nombre" error={errors.nombre}>
          <TextInput id="drop-nombre" value={values.nombre} onChange={set('nombre')} placeholder="Drop Enero 2027" />
        </Field>
        <Field
          id="drop-slug"
          label="Slug"
          error={errors.slug}
          hint={isNew ? `Se usará: ${slugify(values.slug || values.nombre) || '—'}` : 'No se puede cambiar.'}
        >
          <TextInput id="drop-slug" value={values.slug} onChange={set('slug')} disabled={!isNew} placeholder="Automático" />
        </Field>
        <Field id="drop-inicio" label="Fecha de inicio" error={errors.fechaInicio}>
          <TextInput id="drop-inicio" type="date" value={values.fechaInicio} onChange={set('fechaInicio')} />
        </Field>
        <Field id="drop-fin" label="Fecha de fin (opcional)" error={errors.fechaFin}>
          <TextInput id="drop-fin" type="date" value={values.fechaFin} onChange={set('fechaFin')} />
        </Field>
      </div>
      <Toggle
        checked={values.activo}
        onChange={(activo) => setValues((current) => ({ ...current, activo }))}
        label={values.activo ? 'Activo: sus diseños visibles salen en la tienda' : 'Inactivo: sus diseños no salen en la tienda'}
      />
    </FormShell>
  )
}
