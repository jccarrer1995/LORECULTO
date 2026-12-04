import { useAsyncData } from '../../hooks/useAsyncData.js'
import { getGarments } from '../../services/garmentService.js'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import GarmentForm from './GarmentForm.jsx'

/** Precios, estado y medidas de cada prenda. */
export default function GarmentSettings() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:garments', getGarments)

  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl uppercase">Prendas</h2>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        {data?.length === 0 ? (
          <p className="text-sm text-bone/60">Todavía no hay prendas. Usa «Inicializar datos de la tienda» más abajo.</p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {data?.map((garment) => (
              <GarmentForm key={garment.id} garment={garment} mutate={mutate} />
            ))}
          </div>
        )}
      </AsyncStatus>
    </section>
  )
}
