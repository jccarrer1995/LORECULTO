import { doc, getDoc } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS } from '../utils/constants.js'

/**
 * @typedef {Object} Tracking
 * @property {string} codigo
 * @property {string} estado
 * @property {string} courier
 * @property {string} guia
 * @property {import('firebase/firestore/lite').Timestamp | null} actualizadoEn
 */

/**
 * Seguimiento público de un pedido por su código. No incluye datos personales.
 * Existe desde que el equipo cambia el estado por primera vez (al confirmar el pago).
 * @param {string} code  código normalizado, ej. 'LC-7KQ2MX'
 * @returns {Promise<Tracking | null>} null si todavía no hay seguimiento para ese código
 */
export async function getTracking(code) {
  const snap = await getDoc(doc(db, COLLECTIONS.TRACKING, code))
  return snap.exists() ? { codigo: snap.id, ...snap.data() } : null
}
