const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
})

/**
 * Formatea un monto en dólares, por ejemplo 25 → "$25.00", como se muestra en las tiendas de Ecuador.
 * @param {number} amount
 * @returns {string}
 */
export const formatUSD = (amount) => usdFormatter.format(Number(amount) || 0)

/**
 * Convierte un Timestamp de Firestore o un Date en Date (o null).
 * @param {unknown} value
 * @returns {Date | null}
 */
export function toJsDate(value) {
  if (!value) return null
  if (typeof value.toDate === 'function') return value.toDate()
  return value instanceof Date ? value : null
}

const pad = (number) => String(number).padStart(2, '0')

/**
 * Valor para un <input type="date">, en hora local: 'YYYY-MM-DD' (o '' si no hay fecha).
 * @param {unknown} value  Timestamp o Date
 * @returns {string}
 */
export function toDateInputValue(value) {
  const date = toJsDate(value)
  return date ? `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` : ''
}

const dateFormatter = new Intl.DateTimeFormat('es-EC', { day: 'numeric', month: 'short', year: 'numeric' })

/**
 * Fecha legible, ej. "10 ene 2027" (o '' si no hay fecha).
 * @param {unknown} value  Timestamp o Date
 * @returns {string}
 */
export function formatDate(value) {
  const date = toJsDate(value)
  return date ? dateFormatter.format(date) : ''
}

/**
 * Convierte un texto en slug para URLs: "Can I get a Hoo yaa?" → "can-i-get-a-hoo-yaa".
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const dateTimeFormatter = new Intl.DateTimeFormat('es-EC', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
})

/**
 * Fecha y hora legibles, ej. "3 dic, 20:54" (o '' si no hay fecha).
 * @param {unknown} value  Timestamp o Date
 * @returns {string}
 */
export function formatDateTime(value) {
  const date = toJsDate(value)
  return date ? dateTimeFormatter.format(date) : ''
}
