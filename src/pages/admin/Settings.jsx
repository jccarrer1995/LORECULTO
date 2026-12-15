import { useSearchParams } from 'react-router'
import BankSettings from '../../components/admin/BankSettings.jsx'
import DeliveryNoticeSettings from '../../components/admin/DeliveryNoticeSettings.jsx'
import GarmentSettings from '../../components/admin/GarmentSettings.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import ShippingSettings from '../../components/admin/ShippingSettings.jsx'
import StoreDefaultsCard from '../../components/admin/StoreDefaultsCard.jsx'
import WhatsAppSettings from '../../components/admin/WhatsAppSettings.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import Tabs, { TabPanel } from '../../components/ui/Tabs.jsx'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import { getStoreConfig } from '../../services/configService.js'

/** Pestañas de Configuración. La elegida vive en la URL (?seccion=envios) para que sobreviva a recargar. */
const TABS = [
  { id: 'prendas', label: 'Prendas' },
  { id: 'envios', label: 'Envíos' },
  { id: 'pagos', label: 'Pagos' },
  { id: 'tienda', label: 'Tienda' },
]
const TAB_PARAM = 'seccion'
const ID_PREFIX = 'config'

/** Tarjetas que usan config/tienda, agrupadas por pestaña. */
const STORE_CARDS = {
  envios: { envio: ShippingSettings },
  pagos: { banco: BankSettings },
  tienda: { whatsapp: WhatsAppSettings, aviso: DeliveryNoticeSettings },
}

const CARD_GRID = 'grid gap-6 lg:grid-cols-2'

export default function Settings() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:store-config', getStoreConfig)
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get(TAB_PARAM)
  const tab = TABS.some(({ id }) => id === requested) ? requested : TABS[0].id
  const selectTab = (id) => setSearchParams({ [TAB_PARAM]: id }, { replace: true, preventScrollReset: true })

  const storeCards = (id) => (
    <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
      <div className={CARD_GRID}>
        {Object.entries(STORE_CARDS[id]).map(([key, Card]) => (
          <Card key={key} config={data} mutate={mutate} />
        ))}
      </div>
    </AsyncStatus>
  )

  return (
    <div className="space-y-6">
      <PageHeader title="Configuración" description="Precios, envíos, contacto y datos de pago de la tienda." />
      <Tabs label="Secciones de configuración" tabs={TABS} value={tab} onChange={selectTab} idPrefix={ID_PREFIX} />

      <TabPanel id="prendas" value={tab} idPrefix={ID_PREFIX}>
        <GarmentSettings />
      </TabPanel>
      <TabPanel id="envios" value={tab} idPrefix={ID_PREFIX}>
        {storeCards('envios')}
      </TabPanel>
      <TabPanel id="pagos" value={tab} idPrefix={ID_PREFIX}>
        {storeCards('pagos')}
      </TabPanel>
      <TabPanel id="tienda" value={tab} idPrefix={ID_PREFIX}>
        {storeCards('tienda')}
        <StoreDefaultsCard />
      </TabPanel>
    </div>
  )
}
