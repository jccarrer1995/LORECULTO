import { doc, serverTimestamp, setDoc } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS, ORDER_STATUS } from '../utils/constants.js'
import { generateOrderCode } from '../utils/orderCode.js'
import { validateOrder } from '../utils/orderValidation.js'
import { assertValid } from './shared.js'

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
 * @throws {import('../utils/validation.js').ValidationError} si el pedido no es válido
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
