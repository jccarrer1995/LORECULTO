import { doc, getDoc, setDoc, writeBatch } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS, DEFAULT_GARMENTS, DEFAULT_STORE_CONFIG, DEFAULT_TOPICS, STORE_CONFIG_ID } from '../utils/constants.js'
import { validateStoreContact } from '../utils/orderValidation.js'
import { assertValid, withTimestamps } from './shared.js'

/**
 * @typedef {Object} StoreConfig
 * @property {string} whatsapp  número con código de país, ej. '5939XXXXXXXX'
 * @property {{ guayaquil: number, nacional: number, especial: number, gratisDesde: number }} envio
 * @property {{ banco: string, tipoCuenta: string, numero: string, titular: string, cedulaRuc: string }} datosBancarios
 * @property {string} avisoEntrega
 */

const storeConfigRef = doc(db, COLLECTIONS.CONFIG, STORE_CONFIG_ID)

/**
 * Configuración de la tienda. Completa con los valores por defecto los campos que falten.
 * @returns {Promise<StoreConfig>}
 */
export async function getStoreConfig() {
  const data = (await getDoc(storeConfigRef)).data() ?? {}
  return {
    ...DEFAULT_STORE_CONFIG,
    ...data,
    envio: { ...DEFAULT_STORE_CONFIG.envio, ...data.envio },
    datosBancarios: { ...DEFAULT_STORE_CONFIG.datosBancarios, ...data.datosBancarios },
  }
}

/**
 * Guarda cambios parciales de la configuración (panel).
 * @param {Partial<StoreConfig>} changes  datos ya validados por el formulario
 * @returns {Promise<void>}
 */
export async function updateStoreConfig(changes) {
  await setDoc(storeConfigRef, withTimestamps(changes), { merge: true })
}

/**
 * Guarda el WhatsApp de la tienda, que recibe los pedidos. Acepta el formato local (0991234567).
 * @param {{ whatsapp: string }} input
 * @returns {Promise<string>} el número guardado, en formato internacional (593991234567)
 * @throws {import('../utils/validation.js').ValidationError} si el número no es válido
 */
export async function updateStoreContact(input) {
  const { whatsapp } = assertValid(validateStoreContact(input))
  await updateStoreConfig({ whatsapp })
  return whatsapp
}

/**
 * Crea config/tienda, las prendas y las temáticas iniciales si aún no existen. No toca lo que ya existe.
 * @returns {Promise<number>} cantidad de documentos creados
 */
export async function ensureStoreDefaults() {
  const defaults = [
    [storeConfigRef, DEFAULT_STORE_CONFIG],
    ...DEFAULT_GARMENTS.map((garment) => [doc(db, COLLECTIONS.GARMENTS, garment.slug), garment]),
    ...DEFAULT_TOPICS.map((topic) => [doc(db, COLLECTIONS.TOPICS, topic.slug), topic]),
  ]
  const snapshots = await Promise.all(defaults.map(([ref]) => getDoc(ref)))
  const missing = defaults.filter((_, index) => !snapshots[index].exists())
  if (missing.length === 0) return 0

  const batch = writeBatch(db)
  missing.forEach(([ref, data]) => batch.set(ref, withTimestamps(data, { isNew: true })))
  await batch.commit()
  return missing.length
}
