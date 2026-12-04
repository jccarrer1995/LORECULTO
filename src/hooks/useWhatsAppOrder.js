import { useState } from 'react'
import { getStoreConfig } from '../services/configService.js'
import { getGarments } from '../services/garmentService.js'
import { createOrder } from '../services/orderService.js'
import { getSubtotal, roundMoney, withCurrentPrices } from '../utils/cart.js'
import { indexById } from '../utils/catalog.js'
import { DEFAULT_SHIPPING_RATES, ORDER_CHANNELS } from '../utils/constants.js'
import { getAmountForFreeShipping, getShippingCost } from '../utils/shipping.js'
import { ValidationError } from '../utils/validation.js'
import { buildOrderMessage, whatsappLink } from '../utils/whatsapp.js'
import { useAsyncData } from './useAsyncData.js'
import { useCart } from './useCart.js'

const SEND_ERROR = 'No se pudo registrar el pedido. Revisa tu conexión e inténtalo de nuevo.'

const loadCartData = async () => {
  const [config, garments] = await Promise.all([getStoreConfig(), getGarments()])
  return { rates: config.envio, whatsapp: config.whatsapp, garmentsById: indexById(garments) }
}

const firstMessage = (error) =>
  error instanceof ValidationError ? (Object.values(error.errors)[0] ?? error.message) : SEND_ERROR

/**
 * Carrito con precios vigentes, envío por zona y envío del pedido por WhatsApp.
 * El pedido se registra en Firestore (pendiente de pago) antes de abrir el chat con el mensaje listo.
 */
export function useWhatsAppOrder() {
  const cart = useCart()
  const { data, loading, error, reload } = useAsyncData('cart', loadCartData)
  const [zone, setZone] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const [sent, setSent] = useState(null)

  const rates = data?.rates ?? DEFAULT_SHIPPING_RATES
  const items = withCurrentPrices(cart.items, data?.garmentsById ?? {})
  const subtotal = getSubtotal(items)
  const shipping = zone ? getShippingCost(subtotal, zone, rates) : null

  const send = async () => {
    setSending(true)
    setSendError('')
    try {
      const order = await createOrder({ canal: ORDER_CHANNELS.WHATSAPP, items, zonaEnvio: zone }, rates)
      const text = buildOrderMessage({ code: order.code, items, zone, shipping: order.costoEnvio, total: order.total })
      const link = whatsappLink(data.whatsapp, text)
      setSent({ code: order.code, link })
      cart.clear()
      window.open(link, '_blank', 'noopener')
    } catch (sendFailure) {
      setSendError(firstMessage(sendFailure))
    } finally {
      setSending(false)
    }
  }

  return {
    ...cart,
    items,
    rates,
    zone,
    setZone,
    subtotal,
    shipping,
    total: roundMoney(subtotal + (shipping ?? 0)),
    missingForFreeShipping: getAmountForFreeShipping(subtotal, rates),
    whatsappReady: Boolean(data?.whatsapp),
    status: { loading, error, reload, sending, sendError },
    sent,
    send,
  }
}
