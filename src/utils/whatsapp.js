import { COLORS, SHIPPING_ZONES } from './constants.js'
import { formatUSD } from './format.js'

const ECUADOR_PREFIX = '593'
const LOCAL_MOBILE = /^0(9\d{8})$/
const INTERNATIONAL = /^\d{10,15}$/

/**
 * Deja un número de WhatsApp en formato internacional sin signos, como lo pide wa.me.
 * Acepta el formato local de Ecuador: "099 123 4567" → "593991234567".
 * @param {string} value
 * @returns {string} el número normalizado, o '' si no es válido
 */
export function normalizeWhatsAppNumber(value) {
  const digits = String(value ?? '').replace(/\D/g, '')
  const local = LOCAL_MOBILE.exec(digits)
  if (local) return `${ECUADOR_PREFIX}${local[1]}`
  return INTERNATIONAL.test(digits) ? digits : ''
}

/**
 * Enlace que abre un chat de WhatsApp con el mensaje ya escrito.
 * @param {string} number  número normalizado
 * @param {string} text
 * @returns {string}
 */
export const whatsappLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`

const itemLine = ({ quantity, nombre, garmentNombre, color, size, unitPrice }) =>
  `• ${quantity}× "${nombre}" · ${garmentNombre} · ${COLORS[color] ?? color} · ${size} — ${formatUSD(unitPrice * quantity)}`

const shippingLine = (zone, shipping) =>
  `Envío: ${SHIPPING_ZONES[zone] ?? zone} (${shipping === 0 ? 'gratis' : formatUSD(shipping)})`

/**
 * Mensaje del pedido para enviar por WhatsApp.
 * @param {{ code: string, items: import('./cart.js').CartItem[], zone: string, shipping: number, total: number }} order
 * @returns {string}
 */
export function buildOrderMessage({ code, items, zone, shipping, total }) {
  return [
    `Hola LoreCulto, quiero hacer este pedido (${code}):`,
    '',
    ...items.map(itemLine),
    '',
    shippingLine(zone, shipping),
    `Total: ${formatUSD(total)}`,
  ].join('\n')
}
