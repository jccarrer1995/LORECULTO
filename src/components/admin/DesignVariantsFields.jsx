import { COLORS, DESIGN_TAGS } from '../../utils/constants.js'
import ChipGroup from '../ui/ChipGroup.jsx'
import Field from '../ui/Field.jsx'

const toOptions = (labels) => Object.entries(labels).map(([value, label]) => ({ value, label }))
const COLOR_OPTIONS = toOptions(COLORS)
const TAG_OPTIONS = toOptions(DESIGN_TAGS)

/**
 * Prendas, colores y etiquetas de un diseño.
 * @param {{ values: Record<string, any>, garments: Array<{ id: string, nombre: string }>, errors: Record<string, string>, onChange: (field: string, value: string[]) => void }} props
 */
export default function DesignVariantsFields({ values, garments, errors, onChange }) {
  const garmentOptions = garments.map(({ id, nombre }) => ({ value: id, label: nombre }))

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Field id="design-prendas" label="Prendas" error={errors.prendas}>
        <ChipGroup
          id="design-prendas"
          options={garmentOptions}
          selected={values.prendas}
          onChange={(selected) => onChange('prendas', selected)}
        />
      </Field>
      <Field id="design-colores" label="Colores" error={errors.colores}>
        <ChipGroup
          id="design-colores"
          options={COLOR_OPTIONS}
          selected={values.colores}
          onChange={(selected) => onChange('colores', selected)}
        />
      </Field>
      <Field id="design-etiquetas" label="Etiquetas" hint="Opcional">
        <ChipGroup
          id="design-etiquetas"
          options={TAG_OPTIONS}
          selected={values.etiquetas}
          onChange={(selected) => onChange('etiquetas', selected)}
        />
      </Field>
    </div>
  )
}
