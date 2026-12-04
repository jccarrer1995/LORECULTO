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

const PHONE_DIGITS = /^\d{7,15}$/

/**
 * Valida los datos del cliente que el equipo completa en el panel (llegan por WhatsApp).
 * Todos son opcionales; el teléfono, si se escribe, debe tener entre 7 y 15 dígitos.
 * @param {Record<string, any>} input
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { cliente: Record<string, string>, notas: string } }}
 */
export function validateOrderCustomer(input) {
  const cliente = {
    nombre: sanitizeText(input.nombre, 80),
    telefono: String(input.telefono ?? '').replace(/\D/g, '').slice(0, 15),
    ciudad: sanitizeText(input.ciudad, 60),
    direccion: sanitizeText(input.direccion, 200),
    referencia: sanitizeText(input.referencia, 200),
  }
  const value = { cliente, notas: sanitizeText(input.notas, 500) }
  return validationResult(
    value,
    collectErrors([
      ['telefono', cliente.telefono !== '' && !PHONE_DIGITS.test(cliente.telefono), 'Escribe un teléfono válido, por ejemplo 0991234567.'],
    ]),
  )
}

/**
 * Valida los datos del envío al marcar un pedido como enviado.
 * @param {{ courier?: string, guia?: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { courier: string, guia: string } }}
 */
export function validateShipment(input) {
  const value = { courier: sanitizeText(input.courier, 60), guia: sanitizeText(input.guia, 60) }
  return validationResult(
    value,
    collectErrors([['courier', value.courier.length < 2, 'Indica quién lleva el pedido (courier o motorizado).']]),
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
