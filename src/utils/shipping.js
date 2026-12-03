import { DEFAULT_SHIPPING_RATES } from './constants.js'

/**
 * Costo de envío según la zona. Es gratis desde el umbral configurado.
 * @param {number} subtotal
 * @param {'guayaquil' | 'nacional' | 'especial'} zone
 * @param {typeof DEFAULT_SHIPPING_RATES} [rates]
 * @returns {number}
 */
export function getShippingCost(subtotal, zone, rates = DEFAULT_SHIPPING_RATES) {
  if (subtotal >= rates.gratisDesde) return 0
  return rates[zone] ?? rates.nacional
}

/**
 * Cuánto le falta al cliente para el envío gratis (0 si ya lo alcanzó).
 * @param {number} subtotal
 * @param {typeof DEFAULT_SHIPPING_RATES} [rates]
 * @returns {number}
 */
export function getAmountForFreeShipping(subtotal, rates = DEFAULT_SHIPPING_RATES) {
  return Math.max(0, rates.gratisDesde - subtotal)
}
