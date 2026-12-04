/** Letras y números fáciles de dictar: sin 0/O ni 1/I, que se confunden por teléfono. */
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 6

/**
 * Código público del pedido, ej. "LC-7KQ2MX". Es aleatorio para que nadie pueda adivinar
 * los pedidos de otros en la página de seguimiento.
 * @returns {string}
 */
export function generateOrderCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH))
  const chars = Array.from(bytes, (byte) => CODE_ALPHABET[byte % CODE_ALPHABET.length])
  return `LC-${chars.join('')}`
}

const ORDER_CODE_PATTERN = new RegExp(`^LC-[${CODE_ALPHABET}]{${CODE_LENGTH}}$`)

/**
 * Normaliza el código que escribe el cliente: mayúsculas, sin espacios y con "LC-" aunque lo omita.
 * "lc 7kq2mx" → "LC-7KQ2MX".
 * @param {string} input
 * @returns {string} el código normalizado, o '' si no tiene el formato de un código de pedido
 */
export function normalizeOrderCode(input) {
  const compact = String(input ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
  const hasPrefix = compact.length === CODE_LENGTH + 2 && compact.startsWith('LC')
  const code = `LC-${hasPrefix ? compact.slice(2) : compact}`
  return ORDER_CODE_PATTERN.test(code) ? code : ''
}
