import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { updateGarment } from '../../services/garmentService.js'
import Field, { TextInput } from '../ui/Field.jsx'
import Toggle from '../ui/Toggle.jsx'
import NumberField from './NumberField.jsx'
import SettingsCard from './SettingsCard.jsx'
import SizeMeasuresFields from './SizeMeasuresFields.jsx'

const toFormValues = ({ nombre, descripcion, precio, activa, tablaMedidas }) => ({
  nombre,
  descripcion,
  precio,
  activa,
  tablaMedidas: tablaMedidas ?? {},
})

/**
 * Datos editables de una prenda: nombre, descripción, precio, si se vende y sus medidas.
 * @param {{ garment: import('../../services/garmentService.js').Garment, mutate: (action: () => Promise<unknown>) => Promise<unknown> }} props
 */
export default function GarmentForm({ garment, mutate }) {
  const form = useSettingsForm(toFormValues(garment), (values) => mutate(() => updateGarment(garment.id, values)))
  const { values, setField, errors } = form
  const id = `prenda-${garment.id}`

  return (
    <SettingsCard
      title={garment.nombre}
      form={form}
      savedMessage="Guardado. Los carritos abiertos se actualizan con el precio nuevo."
    >
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <Field id={`${id}-nombre`} label="Nombre" error={errors.nombre}>
          <TextInput id={`${id}-nombre`} value={values.nombre} onChange={(event) => setField('nombre', event.target.value)} />
        </Field>
        <NumberField
          id={`${id}-precio`}
          label="Precio (USD)"
          value={values.precio}
          onChange={(value) => setField('precio', value)}
          error={errors.precio}
        />
      </div>
      <Field id={`${id}-descripcion`} label="Descripción" hint="Aparece debajo del selector de prenda.">
        <TextInput
          id={`${id}-descripcion`}
          value={values.descripcion}
          onChange={(event) => setField('descripcion', event.target.value)}
        />
      </Field>
      <Toggle
        checked={values.activa}
        onChange={(checked) => setField('activa', checked)}
        label={values.activa ? 'Se vende en la tienda' : 'Oculta en la tienda'}
      />
      <SizeMeasuresFields
        idPrefix={id}
        sizes={garment.tallas}
        value={values.tablaMedidas}
        onChange={(table) => setField('tablaMedidas', table)}
        error={errors.tablaMedidas}
      />
    </SettingsCard>
  )
}
