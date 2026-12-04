import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { updateBankDetails } from '../../services/configService.js'
import { BANK_ACCOUNT_TYPES } from '../../utils/constants.js'
import Field, { SelectInput, TextInput } from '../ui/Field.jsx'
import SettingsCard from './SettingsCard.jsx'

const ACCOUNT_TYPE_OPTIONS = Object.entries(BANK_ACCOUNT_TYPES).map(([value, label]) => ({ value, label }))

const TEXT_FIELDS = [
  { name: 'banco', label: 'Banco', placeholder: 'Ej. Banco Pichincha' },
  { name: 'numero', label: 'Número de cuenta', inputMode: 'numeric' },
  { name: 'titular', label: 'Titular', placeholder: 'Ej. nombre como aparece en la cuenta' },
  { name: 'cedulaRuc', label: 'Cédula o RUC del titular', inputMode: 'numeric' },
]

/**
 * Cuenta bancaria para pagos por transferencia.
 * @param {{ config: import('../../services/configService.js').StoreConfig, mutate: (action: () => Promise<unknown>) => Promise<unknown> }} props
 */
export default function BankSettings({ config, mutate }) {
  const form = useSettingsForm(config.datosBancarios, (values) => mutate(() => updateBankDetails(values)))
  const { values, setField, errors } = form

  return (
    <SettingsCard
      title="Datos bancarios"
      description="Se muestran al cliente para que pague por transferencia. Cualquiera que visite la tienda puede verlos."
      form={form}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {TEXT_FIELDS.map(({ name, label, ...inputProps }) => (
          <Field key={name} id={`banco-${name}`} label={label} error={errors[name]}>
            <TextInput
              id={`banco-${name}`}
              autoComplete="off"
              value={values[name]}
              onChange={(event) => setField(name, event.target.value)}
              {...inputProps}
            />
          </Field>
        ))}
        <Field id="banco-tipo" label="Tipo de cuenta" error={errors.tipoCuenta}>
          <SelectInput
            id="banco-tipo"
            options={ACCOUNT_TYPE_OPTIONS}
            value={values.tipoCuenta}
            onChange={(event) => setField('tipoCuenta', event.target.value)}
          />
        </Field>
      </div>
    </SettingsCard>
  )
}
