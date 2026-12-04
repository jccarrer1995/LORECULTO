import {
  Timestamp,
  arrayUnion,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS, ORDER_STATUS } from '../utils/constants.js'
import { generateOrderCode } from '../utils/orderCode.js'
import { getNextStatus } from '../utils/orderStatus.js'
import { validateOrder, validateOrderCustomer, validateShipment } from '../utils/orderValidation.js'
import { ValidationError } from '../utils/validation.js'
import { assertValid, mapDocs, withTimestamps } from './shared.js'

/** Pedidos que carga el panel (los más recientes). */
const ORDERS_PAGE_SIZE = 200

/**
 * @typedef {Object} CreatedOrder
 * @property {string} code  código público, también ID del documento en `pedidos`
 * @property {number} subtotal
 * @property {number} costoEnvio
 * @property {number} total
 */

/**
 * Crea un pedido en estado pendiente de pago. El público solo puede crear: no puede leerlo después,
 * por eso se devuelven los totales calculados. El pago se valida a mano en el panel antes de producir.
 * @param {{ canal: 'whatsapp' | 'web', items: import('../utils/cart.js').CartItem[], zonaEnvio: string }} draft
 * @param {{ guayaquil: number, nacional: number, especial: number, gratisDesde: number }} rates  tarifas vigentes
 * @returns {Promise<CreatedOrder>}
 * @throws {ValidationError} si el pedido no es válido
 */
export async function createOrder(draft, rates) {
  const order = assertValid(validateOrder(draft, rates))
  const code = generateOrderCode()

  await setDoc(doc(db, COLLECTIONS.ORDERS, code), {
    ...order,
    codigo: code,
    estado: ORDER_STATUS.PENDING_PAYMENT,
    creadoEn: serverTimestamp(),
  })
  return { code, subtotal: order.subtotal, costoEnvio: order.costoEnvio, total: order.total }
}

/**
 * Pedidos del panel, del más nuevo al más antiguo. Solo administradores.
 * @returns {Promise<Array<Record<string, any> & { id: string }>>}
 */
export async function getOrders() {
  const snapshot = await getDocs(
    query(collection(db, COLLECTIONS.ORDERS), orderBy('creadoEn', 'desc'), limit(ORDERS_PAGE_SIZE)),
  )
  return mapDocs(snapshot)
}

const isAllowedChange = (current, next) => next === getNextStatus(current) || next === ORDER_STATUS.CANCELLED

/**
 * Cambia el estado de un pedido, lo anota en su historial y actualiza su seguimiento público
 * (sin datos personales). Al pasar a "enviado" pide el courier y, si hay, el número de guía.
 * @param {{ id: string, estado: string, envio?: { courier: string, guia: string } }} order
 * @param {string} estado  siguiente estado del recorrido o 'cancelado'
 * @param {{ courier?: string, guia?: string }} [shipmentInput]  solo al marcar como enviado
 * @returns {Promise<void>}
 * @throws {ValidationError} si el cambio no está permitido o faltan datos del envío
 */
export async function updateOrderStatus(order, estado, shipmentInput) {
  if (!isAllowedChange(order.estado, estado)) throw new ValidationError({ estado: 'Ese cambio de estado no está permitido.' })
  const envio = estado === ORDER_STATUS.SHIPPED ? assertValid(validateShipment(shipmentInput ?? {})) : order.envio
  const changes = { estado, historial: arrayUnion({ estado, fecha: Timestamp.now() }), ...(envio && { envio }) }

  const batch = writeBatch(db)
  batch.update(doc(db, COLLECTIONS.ORDERS, order.id), withTimestamps(changes))
  batch.set(doc(db, COLLECTIONS.TRACKING, order.id), {
    estado,
    courier: envio?.courier ?? '',
    guia: envio?.guia ?? '',
    actualizadoEn: serverTimestamp(),
  })
  await batch.commit()
}

/**
 * Guarda los datos del cliente y las notas internas de un pedido (panel).
 * @param {string} id
 * @param {Record<string, any>} input  nombre, telefono, ciudad, direccion, referencia, notas
 * @returns {Promise<void>}
 * @throws {ValidationError}
 */
export async function updateOrderCustomer(id, input) {
  const value = assertValid(validateOrderCustomer(input))
  await updateDoc(doc(db, COLLECTIONS.ORDERS, id), withTimestamps(value))
}
