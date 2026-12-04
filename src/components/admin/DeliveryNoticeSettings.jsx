import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { updateDeliveryNotice } from '../../services/configService.js'
import Field, { TextArea } from '../ui/Field.jsx'
import SettingsCard from './SettingsCard.jsx'

/**
 * Aviso de tiempo de entrega que aparece en cada ficha de diseño.
 * @param {{ config: import('../../services/configService.js').StoreConfig, mutate: (action: () => Promise<unknown>) => Promise<unknown> }} props
 */
export default function DeliveryNoticeSettings({ config, mutate }) {
  const form = useSettingsForm({ avisoEntrega: config.avisoEntrega }, (values) => mutate(() => updateDeliveryNotice(values)))
  const { values, setField, errors } = form

  return (
    <SettingsCard title="Aviso de entrega" description="Aparece debajo del botón de compra en cada ficha." form={form}>
      <Field id="aviso-entrega" label="Texto del aviso" error={errors.avisoEntrega}>
        <TextArea
          id="aviso-entrega"
          rows={2}
          maxLength={200}
          value={values.avisoEntrega}
          onChange={(event) => setField('avisoEntrega', event.target.value)}
        />
      </Field>
    </SettingsCard>
  )
}
