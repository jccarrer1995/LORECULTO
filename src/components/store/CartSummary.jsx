import { MessageCircle } from 'lucide-react'
import { useRef, useState } from 'react'
import { SHIPPING_ZONES } from '../../utils/constants.js'
import { formatUSD } from '../../utils/format.js'
import Alert from '../ui/Alert.jsx'
import Button from '../ui/Button.jsx'
import OptionGroup from '../ui/OptionGroup.jsx'

const Row = ({ label, children, strong = false }) => (
  <div className={`flex justify-between gap-4 ${strong ? 'text-lg font-bold' : 'text-bone/70'}`}>
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
)

const zoneOptions = (rates) =>
  Object.entries(SHIPPING_ZONES).map(([value, label]) => ({ value, label: `${label} · ${formatUSD(rates[value])}` }))

const shippingText = (shipping) => {
  if (shipping === null) return 'Elige la zona'
  return shipping === 0 ? 'Gratis' : formatUSD(shipping)
}

/**
 * Resumen del carrito: zona de envío, totales y botón para pedir por WhatsApp.
 * @param {{ order: ReturnType<typeof import('../../hooks/useWhatsAppOrder.js').useWhatsAppOrder> }} props
 */
export default function CartSummary({ order }) {
  const { rates, zone, setZone, subtotal, shipping, total, missingForFreeShipping, whatsappReady, status } = order
  const zoneRef = useRef(null)
  const [zoneMissing, setZoneMissing] = useState(false)
  const canSend = whatsappReady && !status.sending

  // Sin zona el botón no se apaga: explica qué falta y lleva a elegirla.
  const handleSend = () => {
    if (zone) {
      order.send()
      return
    }
    setZoneMissing(true)
    zoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    zoneRef.current?.querySelector('button')?.focus({ preventScroll: true })
  }

  const chooseZone = (value) => {
    setZoneMissing(false)
    setZone(value)
  }

  return (
    <aside className="space-y-5 rounded-2xl border border-line bg-panel p-5 sm:p-6">
      <div
        ref={zoneRef}
        className={`-m-2 space-y-2 rounded-xl border p-2 transition-colors ${zoneMissing ? 'border-culto' : 'border-transparent'}`}
      >
        <OptionGroup label="¿A dónde lo enviamos?" options={zoneOptions(rates)} value={zone} onChange={chooseZone} />
        {zoneMissing && (
          <p role="alert" className="text-sm font-semibold text-culto-light">
            Elige tu zona de envío para continuar.
          </p>
        )}
      </div>

      <dl className="space-y-2 border-t border-line pt-4">
        <Row label="Subtotal">{formatUSD(subtotal)}</Row>
        <Row label="Envío">{shippingText(shipping)}</Row>
        <Row label="Total" strong>
          {formatUSD(total)}
        </Row>
      </dl>

      <Alert>
        {missingForFreeShipping > 0
          ? `Te faltan ${formatUSD(missingForFreeShipping)} para el envío gratis.`
          : '¡Tu pedido tiene envío gratis!'}
      </Alert>

      <Button size="lg" className="inline-flex w-full items-center justify-center gap-2" disabled={!canSend} onClick={handleSend}>
        <MessageCircle aria-hidden className="size-5" />
        {status.sending ? 'Registrando pedido…' : 'Pedir por WhatsApp'}
      </Button>
      {!zone && whatsappReady && !zoneMissing && (
        <p className="-mt-2 text-center text-xs text-bone/60">Primero elige a dónde lo enviamos.</p>
      )}
      {!whatsappReady && !status.loading && !status.error && (
        <p className="text-sm text-bone/60">Los pedidos por WhatsApp se habilitan muy pronto.</p>
      )}
      {status.error && (
        <Alert tone="error">
          No se pudieron cargar las tarifas de envío.{' '}
          <button type="button" onClick={status.reload} className="font-semibold underline">
            Reintentar
          </button>
        </Alert>
      )}
      <Alert tone="error">{status.sendError}</Alert>
      <p className="text-xs text-bone/50">
        Te escribimos por WhatsApp para confirmar tu dirección y los datos de pago (transferencia o DeUna). Se
        estampa cuando confirmamos el pago.
      </p>
    </aside>
  )
}
