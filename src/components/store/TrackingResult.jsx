import { Check } from 'lucide-react'
import { ORDER_STATUS, ORDER_STATUS_LABELS } from '../../utils/constants.js'
import { formatDateTime } from '../../utils/format.js'
import { ORDER_FLOW } from '../../utils/orderStatus.js'

const stepClass = (done) =>
  `grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${
    done ? 'border-culto bg-culto text-white' : 'border-line text-bone/40'
  }`

/**
 * Pasos del pedido con los ya cumplidos marcados.
 * @param {{ status: string }} props
 */
function StatusSteps({ status }) {
  const reached = ORDER_FLOW.indexOf(status)

  return (
    <ol className="space-y-3">
      {ORDER_FLOW.map((step, index) => (
        <li key={step} className="flex items-center gap-3" aria-current={index === reached ? 'step' : undefined}>
          <span className={stepClass(index <= reached)}>{index <= reached ? <Check aria-hidden className="size-4" /> : index + 1}</span>
          <span className={index === reached ? 'font-bold' : 'text-bone/60'}>{ORDER_STATUS_LABELS[step]}</span>
        </li>
      ))}
    </ol>
  )
}

/**
 * Estado de un pedido para el cliente, sin datos personales.
 * @param {{ tracking: import('../../services/trackingService.js').Tracking }} props
 */
export default function TrackingResult({ tracking }) {
  const cancelled = tracking.estado === ORDER_STATUS.CANCELLED

  return (
    <section className="space-y-5 rounded-2xl border border-line bg-panel p-6">
      <header className="space-y-1">
        <p className="font-display text-2xl tracking-wide text-culto-light">{tracking.codigo}</p>
        <p className="text-sm text-bone/60">Actualizado: {formatDateTime(tracking.actualizadoEn)}</p>
      </header>
      {cancelled ? (
        <p className="font-semibold text-crown">Este pedido fue cancelado. Si crees que es un error, escríbenos por WhatsApp.</p>
      ) : (
        <StatusSteps status={tracking.estado} />
      )}
      {tracking.courier && (
        <p className="rounded-xl border border-line px-4 py-3 text-sm">
          {tracking.estado === ORDER_STATUS.DELIVERED ? 'Lo entregó' : 'Lo lleva'} <strong>{tracking.courier}</strong>
          {tracking.guia && (
            <>
              {' '}· guía <strong className="select-all">{tracking.guia}</strong>
            </>
          )}
        </p>
      )}
    </section>
  )
}
