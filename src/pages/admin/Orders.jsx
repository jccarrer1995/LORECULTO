import OrderCard from '../../components/admin/OrderCard.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import OptionGroup from '../../components/ui/OptionGroup.jsx'
import { useOrders } from '../../hooks/useOrders.js'
import { ORDER_STATUS, ORDER_STATUS_LABELS } from '../../utils/constants.js'
import { ORDER_FLOW } from '../../utils/orderStatus.js'

const STATUS_TABS = [...ORDER_FLOW, ORDER_STATUS.CANCELLED]

const statusOptions = (counts) =>
  STATUS_TABS.map((status) => ({ value: status, label: `${ORDER_STATUS_LABELS[status]} (${counts[status] ?? 0})` }))

export default function Orders() {
  const { orders, counts, status, setStatus, ready, loading, error, reload, changeStatus, saveCustomer } = useOrders()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pedidos"
        description="Confirma el pago antes de producir. Cada cambio de estado se refleja en el seguimiento del cliente."
      />
      <OptionGroup label="Estado" hideLabel options={statusOptions(counts)} value={status} onChange={setStatus} />
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        {orders.length === 0 ? (
          <p className="text-bone/60">No hay pedidos en «{ORDER_STATUS_LABELS[status]}».</p>
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} onChangeStatus={changeStatus} onSaveCustomer={saveCustomer} />
            ))}
          </ul>
        )}
      </AsyncStatus>
    </div>
  )
}
