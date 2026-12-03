import { useState } from 'react'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import { COLORS } from '../../utils/constants.js'
import { slugify } from '../../utils/format.js'
import { getMockupCombos } from '../../utils/mockups.js'
import Field, { SelectInput, TextArea, TextInput } from '../ui/Field.jsx'
import Toggle from '../ui/Toggle.jsx'
import DesignVariantsFields from './DesignVariantsFields.jsx'
import FormShell from './FormShell.jsx'
import MockupUploader from './MockupUploader.jsx'

const toFormValues = (design) => ({
  nombre: design?.nombre ?? '',
  slug: design?.slug ?? '',
  descripcion: design?.descripcion ?? '',
  dropId: design?.dropId ?? '',
  tematicaId: design?.tematicaId ?? '',
  prendas: design?.prendas ?? [],
  colores: design?.colores ?? [],
  etiquetas: design?.etiquetas ?? [],
  mockups: design?.mockups ?? {},
  arteImpresion: design?.arteImpresion ?? '',
  visible: design?.visible ?? false,
  orden: design?.orden ?? 0,
})

const dropOptions = (drops) =>
  drops.map(({ id, nombre, activo }) => ({ value: id, label: activo ? nombre : `${nombre} (inactivo)` }))

const topicOptions = (topics) =>
  topics.map(({ id, nombre, activa }) => ({ value: id, label: activa ? nombre : `${nombre} (inactiva)` }))

/**
 * Crear o editar un diseño. El slug (su enlace /d/:slug) solo se elige al crearlo.
 * @param {{ design: Record<string, any> | null, garments: Array<Record<string, any>>, drops: Array<Record<string, any>>, topics: Array<Record<string, any>>, onSave: (values: Record<string, any>) => Promise<unknown>, onClose: () => void }} props
 */
export default function DesignForm({ design, garments, drops, topics, onSave, onClose }) {
  const [values, setValues] = useState(() => toFormValues(design))
  const { errors, saving, formError, submit } = useFormSubmit(onSave)
  const isNew = !design

  const update = (field, value) => setValues((current) => ({ ...current, [field]: value }))
  const set = (field) => (event) => update(field, event.target.value)
  const updateMockups = (change) => setValues((current) => ({ ...current, mockups: change(current.mockups) }))

  const garmentNames = Object.fromEntries(garments.map(({ id, nombre }) => [id, nombre]))
  const combos = getMockupCombos(values.prendas, values.colores).map(({ key, garment, color }) => ({
    key,
    label: `${garmentNames[garment] ?? garment} · ${COLORS[color]}`,
  }))

  const handleSubmit = async () => {
    if (await submit(values)) onClose()
  }

  return (
    <FormShell
      title={isNew ? 'Nuevo diseño' : `Editar: ${design.nombre}`}
      onSubmit={handleSubmit}
      onCancel={onClose}
      saving={saving}
      formError={formError}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="design-nombre" label="Nombre" error={errors.nombre}>
          <TextInput id="design-nombre" value={values.nombre} onChange={set('nombre')} placeholder="Can I get a Hoo yaa?" />
        </Field>
        <Field
          id="design-slug"
          label="Enlace"
          error={errors.slug}
          hint={isNew ? `loreculto.com/d/${slugify(values.slug || values.nombre) || '…'}` : 'No se puede cambiar.'}
        >
          <TextInput id="design-slug" value={values.slug} onChange={set('slug')} disabled={!isNew} placeholder="Automático" />
        </Field>
        <Field id="design-drop" label="Drop" error={errors.dropId}>
          <SelectInput id="design-drop" options={dropOptions(drops)} value={values.dropId} onChange={set('dropId')} />
        </Field>
        <Field id="design-tematica" label="Temática" hint="La pill del catálogo donde aparece. Opcional.">
          <SelectInput
            id="design-tematica"
            options={topicOptions(topics)}
            value={values.tematicaId}
            onChange={set('tematicaId')}
            placeholder="Sin temática"
          />
        </Field>
        <Field id="design-arte" label="Arte de impresión" hint="public_id en loreculto/artes (se sube desde la consola de Cloudinary).">
          <TextInput id="design-arte" value={values.arteImpresion} onChange={set('arteImpresion')} placeholder="loreculto/artes/hoo-yaa-v1" />
        </Field>
      </div>
      <Field id="design-descripcion" label="Descripción corta" hint="Opcional, hasta 280 caracteres.">
        <TextArea id="design-descripcion" value={values.descripcion} onChange={set('descripcion')} maxLength={280} />
      </Field>
      <DesignVariantsFields values={values} garments={garments} errors={errors} onChange={update} />
      <Field id="design-mockups" label="Mockups" error={errors.mockups}>
        <MockupUploader combos={combos} mockups={values.mockups} onChange={updateMockups} />
      </Field>
      <Toggle
        checked={values.visible}
        onChange={(visible) => update('visible', visible)}
        label={values.visible ? 'Visible en la tienda' : 'Oculto'}
      />
    </FormShell>
  )
}
