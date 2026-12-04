import { roundMoney } from './cart.js'
import { ORDER_STATUS } from './constants.js'
import { toJsDate } from './format.js'
import { ORDER_FLOW } from './orderStatus.js'

/** Estados que cuentan como venta: el pago ya está confirmado. */
const SALE_STATUSES = ORDER_FLOW.slice(ORDER_FLOW.indexOf(ORDER_STATUS.PAID))

const DAY_MS = 24 * 60 * 60 * 1000

/** Periodos del Resumen y cómo calcular su inicio. */
export const SALES_PERIODS = Object.freeze({
  '7d': { label: 'Últimos 7 días', start: (now) => startOfDay(new Date(now.getTime() - 6 * DAY_MS)) },
  '30d': { label: 'Últimos 30 días', start: (now) => startOfDay(new Date(now.getTime() - 29 * DAY_MS)) },
  mes: { label: 'Este mes', start: (now) => new Date(now.getFullYear(), now.getMonth(), 1) },
})

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

/** Lunes de la semana de una fecha, a las 00:00. */
const startOfWeek = (date) => {
  const monday = startOfDay(date)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  return monday
}

/**
 * Fecha en que se confirmó el pago (del historial). Si no está, la de creación del pedido.
 * @param {Record<string, any>} order
 * @returns {Date | null}
 */
export function getPaidAt(order) {
  const paid = order.historial?.find(({ estado }) => estado === ORDER_STATUS.PAID)
  return toJsDate(paid?.fecha) ?? toJsDate(order.creadoEn)
}

/**
 * Ventas (pedidos pagados) cuyo pago se confirmó desde `start`.
 * @param {Array<Record<string, any>>} orders
 * @param {Date} start
 * @returns {Array<Record<string, any>>}
 */
export function getSalesSince(orders, start) {
  return orders.filter((order) => SALE_STATUSES.includes(order.estado) && getPaidAt(order) >= start)
}

const sum = (values) => roundMoney(values.reduce((total, value) => total + (Number(value) || 0), 0))
const countUnits = (orders) => orders.flatMap(({ items = [] }) => items).reduce((total, { cantidad }) => total + cantidad, 0)

/**
 * Totales de un grupo de ventas.
 * @param {Array<Record<string, any>>} sales
 * @returns {{ total: number, products: number, shipping: number, orders: number, units: number, average: number }}
 */
export function summarizeSales(sales) {
  const total = sum(sales.map(({ total }) => total))
  return {
    total,
    products: sum(sales.map(({ subtotal }) => subtotal)),
    shipping: sum(sales.map(({ costoEnvio }) => costoEnvio)),
    orders: sales.length,
    units: countUnits(sales),
    average: sales.length ? roundMoney(total / sales.length) : 0,
  }
}

/**
 * @typedef {{ key: string, label: string, value: number }} RankingRow
 */

const sortRanking = (counts, limit) =>
  [...counts.values()].sort((a, b) => b.value - a.value || a.label.localeCompare(b.label)).slice(0, limit)

const addTo = (counts, key, label, value) => {
  const row = counts.get(key) ?? { key, label, value: 0 }
  counts.set(key, { ...row, value: row.value + value })
}

/**
 * Camisetas vendidas agrupadas por un dato de la línea (diseño, talla, color, prenda), de más a menos.
 * @param {Array<Record<string, any>>} sales
 * @param {(item: Record<string, any>) => [string, string]} keyAndLabel  clave y texto de cada grupo
 * @param {number} [limit]
 * @returns {RankingRow[]}
 */
export function rankItems(sales, keyAndLabel, limit = Infinity) {
  const counts = new Map()
  sales.flatMap(({ items = [] }) => items).forEach((item) => addTo(counts, ...keyAndLabel(item), item.cantidad))
  return sortRanking(counts, limit)
}

/**
 * Pedidos agrupados por un campo del pedido (canal, zona de envío), de más a menos.
 * @param {Array<Record<string, any>>} sales
 * @param {string} field
 * @param {Record<string, string>} labels
 * @returns {RankingRow[]}
 */
export function rankOrders(sales, field, labels) {
  const counts = new Map()
  sales.forEach((order) => addTo(counts, order[field], labels[order[field]] ?? order[field], 1))
  return sortRanking(counts, Infinity)
}

/**
 * Ventas de cada una de las últimas semanas (de lunes a domingo), de la más antigua a la actual.
 * @param {Array<Record<string, any>>} orders
 * @param {Date} now
 * @param {number} [weeks]
 * @returns {Array<{ start: Date, total: number, orders: number }>}
 */
export function getWeeklySales(orders, now, weeks = 8) {
  const current = startOfWeek(now)
  const starts = Array.from({ length: weeks }, (_, index) => {
    const start = new Date(current)
    start.setDate(start.getDate() - 7 * (weeks - 1 - index))
    return start
  })
  const sales = getSalesSince(orders, starts[0])
  return starts.map((start, index) => {
    const end = starts[index + 1] ?? new Date(8.64e15)
    const week = sales.filter((order) => getPaidAt(order) >= start && getPaidAt(order) < end)
    return { start, total: sum(week.map(({ total }) => total)), orders: week.length }
  })
}

const byStatus = (orders, statuses) => orders.filter(({ estado }) => statuses.includes(estado))

/**
 * Lo que el equipo tiene pendiente: cobrar, producir y enviar.
 * @param {Array<Record<string, any>>} orders
 */
export function getPendingWork(orders) {
  const toCollect = byStatus(orders, [ORDER_STATUS.PENDING_PAYMENT])
  return {
    toCollect: { orders: toCollect.length, amount: sum(toCollect.map(({ total }) => total)) },
    toProduce: byStatus(orders, [ORDER_STATUS.PAID, ORDER_STATUS.IN_PRODUCTION]).length,
    toShip: byStatus(orders, [ORDER_STATUS.READY_TO_SHIP]).length,
  }
}
