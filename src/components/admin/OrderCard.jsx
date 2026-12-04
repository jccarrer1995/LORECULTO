import { COLORS, ORDER_CHANNEL_LABELS, SHIPPING_ZONES } from '../../utils/constants.js'
import { formatDateTime, formatUSD } from '../../utils/format.js'
import OrderCustomerForm from './OrderCustomerForm.jsx'
import OrderStatusActions from './OrderStatusActions.jsx'

const itemText = ({ cantidad, disenoNombre, prendaNombre, prenda, color, talla }) =>
  `${cantidad}× ${disenoNombre} · ${prendaNombre ?? prenda} · ${COLORS[color] ?? color} · ${talla}`

const shippingText = ({ courier, guia }) => (guia ? `${courier} · guía ${guia}` : courier)

/**
 * Un pedido en el panel: resumen, prendas, acciones de estado y datos del cliente.
 * @param {{ order: Record<string, any>, onChangeStatus: Function, onSaveCustomer: Function }} props
 */
export default function OrderCard({ order, onChangeStatus, onSaveCustomer }) {
  const details = [formatDateTime(order.creadoEn), ORDER_CHANNEL_LABELS[order.canal], SHIPPING_ZONES[order.zonaEnvio]]
  const customerName = order.cliente?.nombre

  return (
    <li className="space-y-4 rounded-2xl border border-line bg-panel p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl tracking-wide text-culto-light">{order.codigo}</p>
          <p className="text-xs text-bone/50">{details.filter(Boolean).join(' · ')}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold">{formatUSD(order.total)}</p>
          <p className="text-xs text-bone/50">
            {formatUSD(order.subtotal)} + envío {order.costoEnvio === 0 ? 'gratis' : formatUSD(order.costoEnvio)}
          </p>
        </div>
      </header>

      <ul className="space-y-1 text-sm">
        {order.items?.map((item) => (
          <li key={`${item.disenoId}_${item.prenda}_${item.color}_${item.talla}`} className="flex justify-between gap-3">
            <span>{itemText(item)}</span>
            <span className="text-bone/60">{formatUSD(item.precioUnitario * item.cantidad)}</span>
          </li>
        ))}
      </ul>

      {order.envio?.courier && <p className="text-sm text-bone/70">Envío: {shippingText(order.envio)}</p>}

      <OrderStatusActions order={order} onChangeStatus={onChangeStatus} />

      <details className="border-t border-line pt-3">
        <summary className="cursor-pointer text-sm font-semibold">
          Cliente y notas{customerName ? ` · ${customerName}` : ' · sin completar'}
        </summary>
        <OrderCustomerForm order={order} onSave={onSaveCustomer} />
      </details>
    </li>
  )
}
