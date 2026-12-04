import BankSettings from '../../components/admin/BankSettings.jsx'
import DeliveryNoticeSettings from '../../components/admin/DeliveryNoticeSettings.jsx'
import GarmentSettings from '../../components/admin/GarmentSettings.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import ShippingSettings from '../../components/admin/ShippingSettings.jsx'
import StoreDefaultsCard from '../../components/admin/StoreDefaultsCard.jsx'
import WhatsAppSettings from '../../components/admin/WhatsAppSettings.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import { getStoreConfig } from '../../services/configService.js'

const STORE_CARDS = Object.entries({
  envios: ShippingSettings,
  whatsapp: WhatsAppSettings,
  banco: BankSettings,
  aviso: DeliveryNoticeSettings,
})

export default function Settings() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:store-config', getStoreConfig)

  return (
    <div className="space-y-10">
      <PageHeader title="Configuración" description="Precios, envíos, contacto y datos de pago de la tienda." />

      <GarmentSettings />

      <section className="space-y-4">
        <h2 className="font-display text-xl uppercase">Tienda</h2>
        <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
          <div className="grid gap-6 lg:grid-cols-2">
            {STORE_CARDS.map(([key, Card]) => (
              <Card key={key} config={data} mutate={mutate} />
            ))}
          </div>
        </AsyncStatus>
      </section>

      <StoreDefaultsCard />
    </div>
  )
}
