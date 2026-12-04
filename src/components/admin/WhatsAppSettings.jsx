import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { updateStoreContact } from '../../services/configService.js'
import { toLocalWhatsAppNumber } from '../../utils/whatsapp.js'
import Field, { TextInput } from '../ui/Field.jsx'
import SettingsCard from './SettingsCard.jsx'

/**
 * Número de WhatsApp que recibe los pedidos de la tienda.
 * Mientras esté vacío, el botón "Pedir por WhatsApp" del carrito queda desactivado.
 * @param {{ config: import('../../services/configService.js').StoreConfig, mutate: (action: () => Promise<unknown>) => Promise<unknown> }} props
 */
export default function WhatsAppSettings({ config, mutate }) {
  const form = useSettingsForm({ whatsapp: toLocalWhatsAppNumber(config.whatsapp) }, (values) => mutate(() => updateStoreContact(values)))
  const { values, setField, errors } = form

  return (
    <SettingsCard title="WhatsApp de la tienda" form={form} savedMessage="Guardado. El carrito ya puede enviar pedidos.">
      <Field
        id="whatsapp"
        label="Celular que recibe los pedidos"
        hint="Puedes escribirlo como 0991234567: se guarda con el código de Ecuador (593)."
        error={errors.whatsapp}
      >
        <TextInput
          id="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          value={values.whatsapp}
          onChange={(event) => setField('whatsapp', event.target.value)}
          placeholder="0991234567"
        />
      </Field>
    </SettingsCard>
  )
}
