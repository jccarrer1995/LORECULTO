import { collection, doc, getDocs, orderBy, query, updateDoc, where } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS } from '../utils/constants.js'
import { validateDrop } from '../utils/validation.js'
import { assertValid, createWithId, mapDocs, withoutSlug, withTimestamps } from './shared.js'

/**
 * @typedef {Object} Drop
 * @property {string} id  igual al slug
 * @property {string} nombre
 * @property {string} slug
 * @property {boolean} activo
 * @property {import('firebase/firestore/lite').Timestamp} fechaInicio
 * @property {import('firebase/firestore/lite').Timestamp | null} fechaFin
 */

const dropsRef = collection(db, COLLECTIONS.DROPS)

/**
 * Todos los drops, del más reciente al más antiguo (panel).
 * @returns {Promise<Drop[]>}
 */
export async function getDrops() {
  const snapshot = await getDocs(query(dropsRef, orderBy('fechaInicio', 'desc')))
  return mapDocs(snapshot)
}

/**
 * IDs de los drops activos, para filtrar el catálogo público.
 * @returns {Promise<Set<string>>}
 */
export async function getActiveDropIds() {
  const snapshot = await getDocs(query(dropsRef, where('activo', '==', true)))
  return new Set(snapshot.docs.map(({ id }) => id))
}

/**
 * Crea un drop. Su ID es el slug.
 * @param {Record<string, any>} input  datos del formulario
 * @returns {Promise<string>} id del drop creado
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function createDrop(input) {
  const value = assertValid(validateDrop(input))
  return createWithId(COLLECTIONS.DROPS, value.slug, value)
}

/**
 * Actualiza un drop. El slug no cambia porque es el ID.
 * @param {string} id
 * @param {Record<string, any>} input  datos del formulario
 * @returns {Promise<void>}
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function updateDrop(id, input) {
  const changes = withoutSlug(assertValid(validateDrop({ ...input, slug: id })))
  await updateDoc(doc(db, COLLECTIONS.DROPS, id), withTimestamps(changes))
}

/**
 * Activa o desactiva un drop completo (y con él, todos sus diseños en la tienda).
 * @param {string} id
 * @param {boolean} activo
 * @returns {Promise<void>}
 */
export async function setDropActive(id, activo) {
  await updateDoc(doc(db, COLLECTIONS.DROPS, id), withTimestamps({ activo: Boolean(activo) }))
}
