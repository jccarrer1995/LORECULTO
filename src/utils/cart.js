import { MAX_CART_LINES, MAX_QUANTITY_PER_ITEM } from './constants.js'

/** Clave de localStorage donde se guarda el carrito entre visitas. */
export const CART_STORAGE_KEY = 'loreculto:cart'

/**
 * @typedef {Object} CartItem
 * @property {string} key  combinación única diseño + prenda + color + talla
 * @property {string} designId
 * @property {string} nombre  nombre del diseño
 * @property {string} garmentId
 * @property {string} garmentNombre
 * @property {string} color
 * @property {string} size
 * @property {number} quantity
 * @property {number} unitPrice  precio al momento de agregarlo
 * @property {string} image  public_id de Cloudinary (puede ser '')
 */

/**
 * Clave de una línea del carrito: la misma variante se suma en vez de repetirse.
 * @param {{ designId: string, garmentId: string, color: string, size: string }} item
 * @returns {string}
 */
export const cartItemKey = ({ designId, garmentId, color, size }) => [designId, garmentId, color, size].join('_')

const clampQuantity = (quantity) => Math.min(Math.max(Math.trunc(quantity) || 1, 1), MAX_QUANTITY_PER_ITEM)

/**
 * Agrega una variante al carrito o suma su cantidad si ya estaba. Respeta los límites por línea y de líneas.
 * @param {CartItem[]} items
 * @param {Omit<CartItem, 'key'>} item
 * @returns {CartItem[]}
 */
export function addCartItem(items, item) {
  const key = cartItemKey(item)
  const existing = items.find((line) => line.key === key)
  if (existing) return setCartItemQuantity(items, key, existing.quantity + item.quantity)
  if (items.length >= MAX_CART_LINES) return items
  return [...items, { ...item, key, quantity: clampQuantity(item.quantity) }]
}

/**
 * @param {CartItem[]} items
 * @param {string} key
 * @param {number} quantity
 * @returns {CartItem[]}
 */
export const setCartItemQuantity = (items, key, quantity) =>
  items.map((line) => (line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line))

/**
 * @param {CartItem[]} items
 * @param {string} key
 * @returns {CartItem[]}
 */
export const removeCartItem = (items, key) => items.filter((line) => line.key !== key)

/** Redondea a centavos para evitar errores de coma flotante (0.1 + 0.2). */
export const roundMoney = (amount) => Math.round(amount * 100) / 100

/**
 * @param {CartItem[]} items
 * @returns {number}
 */
export const getSubtotal = (items) => roundMoney(items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0))

/**
 * @param {CartItem[]} items
 * @returns {number} unidades en total
 */
export const countUnits = (items) => items.reduce((sum, line) => sum + line.quantity, 0)

/**
 * Actualiza el precio de cada línea con el precio vigente de su prenda (si cambió desde que se agregó).
 * @param {CartItem[]} items
 * @param {Record<string, { precio?: number }>} garmentsById
 * @returns {CartItem[]}
 */
export const withCurrentPrices = (items, garmentsById) =>
  items.map((line) => ({ ...line, unitPrice: garmentsById[line.garmentId]?.precio ?? line.unitPrice }))

const isCartItem = (line) =>
  line && typeof line.key === 'string' && typeof line.nombre === 'string' && Number.isFinite(line.unitPrice)

/**
 * Carrito guardado en el navegador. Si no hay o está dañado, devuelve uno vacío.
 * @returns {CartItem[]}
 */
export function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter(isCartItem).slice(0, MAX_CART_LINES) : []
  } catch {
    return []
  }
}

/**
 * Guarda el carrito. Si el navegador no lo permite (modo privado lleno), sigue funcionando en memoria.
 * @param {CartItem[]} items
 */
export function saveCart(items) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Sin almacenamiento disponible: el carrito dura mientras la pestaña esté abierta.
  }
}
