import { ORDER_STATUS } from './constants.js'

/** Recorrido normal de un pedido, en orden. Cancelado queda fuera del recorrido. */
export const ORDER_FLOW = Object.freeze([
  ORDER_STATUS.PENDING_PAYMENT,
  ORDER_STATUS.PAID,
  ORDER_STATUS.IN_PRODUCTION,
  ORDER_STATUS.READY_TO_SHIP,
  ORDER_STATUS.SHIPPED,
  ORDER_STATUS.DELIVERED,
])

/** Texto del botón que lleva un pedido a cada estado. */
export const ADVANCE_LABELS = Object.freeze({
  [ORDER_STATUS.PAID]: 'Confirmar pago',
  [ORDER_STATUS.IN_PRODUCTION]: 'Pasar a producción',
  [ORDER_STATUS.READY_TO_SHIP]: 'Listo para envío',
  [ORDER_STATUS.SHIPPED]: 'Marcar como enviado',
  [ORDER_STATUS.DELIVERED]: 'Marcar como entregado',
})

/**
 * Estado siguiente del recorrido, o null si el pedido ya terminó o está cancelado.
 * @param {string} status
 * @returns {string | null}
 */
export function getNextStatus(status) {
  const index = ORDER_FLOW.indexOf(status)
  if (index === -1 || index === ORDER_FLOW.length - 1) return null
  return ORDER_FLOW[index + 1]
}

/**
 * Un pedido se puede cancelar mientras no se haya enviado.
 * @param {string} status
 * @returns {boolean}
 */
export function canCancel(status) {
  const position = ORDER_FLOW.indexOf(status)
  return position !== -1 && position < ORDER_FLOW.indexOf(ORDER_STATUS.SHIPPED)
}

/**
 * Cuántos pedidos hay en cada estado.
 * @param {Array<{ estado: string }>} orders
 * @returns {Record<string, number>}
 */
export const countByStatus = (orders) =>
  orders.reduce((counts, { estado }) => ({ ...counts, [estado]: (counts[estado] ?? 0) + 1 }), {})
