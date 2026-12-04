import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { updateShippingRates } from '../../services/configService.js'
import { SHIPPING_ZONES } from '../../utils/constants.js'
import NumberField from './NumberField.jsx'
import SettingsCard from './SettingsCard.jsx'

/**
 * Tarifas de envío por zona y monto del envío gratis.
 * @param {{ config: import('../../services/configService.js').StoreConfig, mutate: (action: () => Promise<unknown>) => Promise<unknown> }} props
 */
export default function ShippingSettings({ config, mutate }) {
  const form = useSettingsForm(config.envio, (values) => mutate(() => updateShippingRates(values)))
  const { values, setField, errors } = form

  return (
    <SettingsCard
      title="Envíos"
      description="El carrito y la página de Envíos usan estas tarifas. Pon $0 si una zona tiene envío gratis siempre."
      form={form}
      savedMessage="Guardado. La tienda ya usa las tarifas nuevas."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(SHIPPING_ZONES).map(([zone, label]) => (
          <NumberField
            key={zone}
            id={`envio-${zone}`}
            label={`${label} (USD)`}
            value={values[zone]}
            onChange={(value) => setField(zone, value)}
            error={errors[zone]}
          />
        ))}
        <NumberField
          id="envio-gratis"
          label="Envío gratis desde (USD)"
          hint="Monto en productos, sin contar el envío."
          value={values.gratisDesde}
          onChange={(value) => setField('gratisDesde', value)}
          error={errors.gratisDesde}
        />
      </div>
    </SettingsCard>
  )
}
