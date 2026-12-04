import { getSubtotal, roundMoney } from './cart.js'
import { COLORS, MAX_CART_LINES, MAX_QUANTITY_PER_ITEM, ORDER_CHANNELS, SHIPPING_ZONES } from './constants.js'
import { getShippingCost } from './shipping.js'
import { normalizeWhatsAppNumber } from './whatsapp.js'
import { collectErrors, sanitizeText, validationResult } from './validation.js'

const isValidQuantity = (quantity) => Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_QUANTITY_PER_ITEM
const isValidPrice = (price) => Number.isFinite(price) && price > 0

/** Copia de la línea con los nombres de campo del README (sección 7) y textos saneados. */
const toOrderItem = (line) => ({
  disenoId: sanitizeText(line.designId, 120),
  disenoNombre: sanitizeText(line.nombre, 120),
  prenda: sanitizeText(line.garmentId, 60),
  prendaNombre: sanitizeText(line.garmentNombre, 60),
  color: sanitizeText(line.color, 30),
  talla: sanitizeText(line.size, 10),
  cantidad: line.quantity,
  precioUnitario: roundMoney(line.unitPrice),
})

const isValidLine = (line) =>
  Boolean(line.designId && line.garmentId && line.size) &&
  Object.hasOwn(COLORS, line.color) &&
  isValidQuantity(line.quantity) &&
  isValidPrice(line.unitPrice)

/**
 * Valida un pedido y calcula sus totales a partir de las líneas y las tarifas de envío.
 * @param {{ canal: string, items: import('./cart.js').CartItem[], zonaEnvio: string }} input
 * @param {{ guayaquil: number, nacional: number, especial: number, gratisDesde: number }} rates
 * @returns {{ valid: boolean, errors: Record<string, string>, value: Record<string, any> }}
 */
export function validateOrder({ canal, items = [], zonaEnvio }, rates) {
  const subtotal = getSubtotal(items)
  const costoEnvio = getShippingCost(subtotal, zonaEnvio, rates)
  const value = {
    canal,
    items: items.map(toOrderItem),
    subtotal,
    zonaEnvio,
    costoEnvio,
    total: roundMoney(subtotal + costoEnvio),
  }

  return validationResult(
    value,
    collectErrors([
      ['canal', !Object.values(ORDER_CHANNELS).includes(canal), 'Canal de pedido no válido.'],
      ['items', items.length === 0 || items.length > MAX_CART_LINES, 'El carrito está vacío o tiene demasiadas líneas.'],
      ['items', !items.every(isValidLine), 'Hay una prenda del carrito con datos incompletos. Quítala y agrégala de nuevo.'],
      ['zonaEnvio', !Object.hasOwn(SHIPPING_ZONES, zonaEnvio), 'Elige a dónde enviamos tu pedido.'],
    ]),
  )
}

/**
 * Valida el número de WhatsApp de la tienda (panel, Configuración).
 * @param {{ whatsapp: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { whatsapp: string } }}
 */
export function validateStoreContact({ whatsapp }) {
  const value = { whatsapp: normalizeWhatsAppNumber(whatsapp) }
  return validationResult(
    value,
    collectErrors([['whatsapp', !value.whatsapp, 'Escribe un celular válido, por ejemplo 0991234567.']]),
  )
}
