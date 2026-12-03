import { useState } from 'react'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import { getTopicIcon } from '../../utils/catalog.js'
import { slugify } from '../../utils/format.js'
import Field, { TextInput } from '../ui/Field.jsx'
import Toggle from '../ui/Toggle.jsx'
import FormShell from './FormShell.jsx'
import IconPicker from './IconPicker.jsx'

const toFormValues = (topic, nextOrder) => ({
  nombre: topic?.nombre ?? '',
  slug: topic?.slug ?? '',
  icono: topic ? getTopicIcon(topic) : '',
  orden: topic?.orden ?? nextOrder,
  activa: topic?.activa ?? true,
})

/**
 * Crear o editar una temática. El slug solo se elige al crearla.
 * @param {{ topic: Record<string, any> | null, nextOrder: number, onSave: (values: Record<string, any>) => Promise<unknown>, onClose: () => void }} props
 */
export default function TopicForm({ topic, nextOrder, onSave, onClose }) {
  const [values, setValues] = useState(() => toFormValues(topic, nextOrder))
  const { errors, saving, formError, submit } = useFormSubmit(onSave)
  const isNew = !topic
  const set = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async () => {
    if (await submit(values)) onClose()
  }

  return (
    <FormShell
      title={isNew ? 'Nueva temática' : `Editar: ${topic.nombre}`}
      onSubmit={handleSubmit}
      onCancel={onClose}
      saving={saving}
      formError={formError}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="topic-nombre" label="Nombre" error={errors.nombre}>
          <TextInput id="topic-nombre" value={values.nombre} onChange={set('nombre')} placeholder="Farra" maxLength={40} />
        </Field>
        <Field
          id="topic-slug"
          label="Enlace"
          error={errors.slug}
          hint={isNew ? `loreculto.com/?tema=${slugify(values.slug || values.nombre) || '…'}` : 'No se puede cambiar.'}
        >
          <TextInput id="topic-slug" value={values.slug} onChange={set('slug')} disabled={!isNew} placeholder="Automático" />
        </Field>
        <Field id="topic-orden" label="Posición" hint="Las pills se ordenan de menor a mayor.">
          <TextInput id="topic-orden" type="number" min={0} value={values.orden} onChange={set('orden')} />
        </Field>
      </div>
      <Field id="topic-icono" label="Ícono" hint="Opcional. Se muestra antes del nombre en la pill.">
        <IconPicker
          id="topic-icono"
          value={values.icono}
          onChange={(icono) => setValues((current) => ({ ...current, icono }))}
        />
      </Field>
      <Toggle
        checked={values.activa}
        onChange={(activa) => setValues((current) => ({ ...current, activa }))}
        label={values.activa ? 'Activa: aparece como pill en la tienda' : 'Inactiva: no aparece en la tienda'}
      />
    </FormShell>
  )
}
