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
