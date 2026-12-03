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
