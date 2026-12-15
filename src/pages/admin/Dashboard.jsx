import PageHeader from '../../components/admin/PageHeader.jsx'
import RankingList from '../../components/admin/RankingList.jsx'
import StatCard from '../../components/admin/StatCard.jsx'
import WeeklySalesChart from '../../components/admin/WeeklySalesChart.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import OptionGroup from '../../components/ui/OptionGroup.jsx'
import { useSalesSummary } from '../../hooks/useSalesSummary.js'
import { formatUSD } from '../../utils/format.js'
import { SALES_PERIODS } from '../../utils/salesStats.js'

const PERIOD_OPTIONS = Object.entries(SALES_PERIODS).map(([value, { label }]) => ({ value, label }))
const ORDER_UNIT = ['pedido', 'pedidos']
const plural = (count, [one, many]) => `${count} ${count === 1 ? one : many}`

const sectionTitle = 'font-display text-xl uppercase'

export default function Dashboard() {
  const { period, setPeriod, pending, summary, weekly, rankings, ready, loading, error, reload } = useSalesSummary()

  return (
    <div className="space-y-10">
      <PageHeader title="Resumen" description="Ventas = pedidos con el pago confirmado, por la fecha en que se confirmó." />

      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        <section className="space-y-4">
          <h2 className={sectionTitle}>Por atender</h2>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <StatCard
              label="Por cobrar"
              value={pending.toCollect.orders}
              detail={`${formatUSD(pending.toCollect.amount)} pendientes`}
              to="/admin/pedidos"
            />
            <StatCard label="Por producir" value={pending.toProduce} detail="Pagados o en producción" to="/admin/pedidos" />
            <StatCard label="Por enviar" value={pending.toShip} detail="Listos para envío" to="/admin/pedidos" />
          </div>
        </section>

        <section className="mt-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={sectionTitle}>Ventas</h2>
            <OptionGroup label="Periodo" hideLabel options={PERIOD_OPTIONS} value={period} onChange={setPeriod} />
          </div>
          {/* Vendido a lo ancho y las otras tres cifras en una fila; en pantallas grandes, las cuatro juntas. */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-4">
            <StatCard
              featured
              className="col-span-3 lg:col-span-1"
              label="Vendido"
              value={formatUSD(summary.total)}
              detail={`${formatUSD(summary.products)} en productos · ${formatUSD(summary.shipping)} en envíos`}
            />
            <StatCard label="Pedidos pagados" value={summary.orders} />
            <StatCard label="Camisetas" value={summary.units} />
            <StatCard label="Promedio" value={formatUSD(summary.average)} detail="por pedido" />
          </div>
          <WeeklySalesChart weeks={weekly} />
        </section>

        <section className="mt-10 space-y-4">
          <h2 className={sectionTitle}>Qué se vende</h2>
          <p className="-mt-2 text-sm text-bone/60">
            {SALES_PERIODS[period].label}: {plural(summary.orders, ORDER_UNIT)}.
          </p>
          {/* Los rankings de nombres largos van a lo ancho y los cortos de a dos; en pantallas grandes, de a tres. */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            <RankingList className="col-span-2 lg:col-span-1" title="Diseños más vendidos" rows={rankings.designs} />
            <RankingList compact title="Tallas" rows={rankings.sizes} />
            <RankingList compact title="Colores" rows={rankings.colors} />
            <RankingList compact title="Prendas" rows={rankings.garments} />
            <RankingList compact title="Canal" rows={rankings.channels} unit={ORDER_UNIT} />
            <RankingList className="col-span-2 lg:col-span-1" title="Zona de envío" rows={rankings.zones} unit={ORDER_UNIT} />
          </div>
        </section>
      </AsyncStatus>
    </div>
  )
}
