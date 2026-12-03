import { collection, doc, getDoc, getDocs, orderBy, query, updateDoc, where, writeBatch } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS } from '../utils/constants.js'
import { validateDesign } from '../utils/validation.js'
import { getActiveDropIds } from './dropService.js'
import {
  assertValid,
  createWithId,
  isPermissionDenied,
  mapDoc,
  mapDocs,
  withoutSlug,
  withTimestamps,
} from './shared.js'

/**
 * @typedef {Object} Design
 * @property {string} id  igual al slug
 * @property {string} nombre
 * @property {string} slug
 * @property {string} descripcion
 * @property {string} dropId
 * @property {string} tematicaId  slug de la temática, o '' si no tiene
 * @property {string[]} prendas  slugs de prendas, ej. ['clasica', 'oversize']
 * @property {string[]} colores  ej. ['negro']
 * @property {Record<string, string[]>} mockups  public_id de Cloudinary por 'prenda_color'
 * @property {string} arteImpresion  public_id del arte (privado)
 * @property {string[]} etiquetas  HOT | NUEVO | ULTIMOS_DIAS
 * @property {boolean} visible
 * @property {number} orden
 */

const designsRef = collection(db, COLLECTIONS.DESIGNS)

/**
 * Catálogo público: diseños visibles cuyo drop está activo, en el orden definido en el panel.
 * Usa el índice compuesto disenos (visible, orden) de firestore.indexes.json.
 * @returns {Promise<Design[]>}
 */
export async function getPublicDesigns() {
  const visibleQuery = query(designsRef, where('visible', '==', true), orderBy('orden'))
  const [snapshot, activeDropIds] = await Promise.all([getDocs(visibleQuery), getActiveDropIds()])
  return mapDocs(snapshot).filter(({ dropId }) => activeDropIds.has(dropId))
}

/**
 * Ficha pública de un diseño. Devuelve null si no existe, está oculto o su drop está inactivo.
 * @param {string} slug
 * @returns {Promise<Design | null>}
 */
export async function getDesignBySlug(slug) {
  try {
    const snap = await getDoc(doc(db, COLLECTIONS.DESIGNS, slug))
    if (!snap.exists()) return null
    const design = mapDoc(snap)
    const drop = await getDoc(doc(db, COLLECTIONS.DROPS, design.dropId))
    return drop.data()?.activo ? design : null
  } catch (error) {
    if (isPermissionDenied(error)) return null
    throw error
  }
}

/**
 * Todos los diseños, visibles u ocultos (panel).
 * @returns {Promise<Design[]>}
 */
export async function getAllDesigns() {
  const snapshot = await getDocs(query(designsRef, orderBy('orden')))
  return mapDocs(snapshot)
}

/**
 * Crea un diseño. Su ID es el slug, que también es su enlace público (/d/:slug).
 * @param {Record<string, any>} input  datos del formulario
 * @param {string[]} [garmentIds]  prendas existentes, para validar
 * @returns {Promise<string>} id del diseño creado
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function createDesign(input, garmentIds) {
  const value = assertValid(validateDesign(input, garmentIds))
  return createWithId(COLLECTIONS.DESIGNS, value.slug, value)
}

/**
 * Actualiza un diseño. El slug no cambia para no romper enlaces ya compartidos.
 * @param {string} id
 * @param {Record<string, any>} input  datos del formulario
 * @param {string[]} [garmentIds]  prendas existentes, para validar
 * @returns {Promise<void>}
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function updateDesign(id, input, garmentIds) {
  const changes = withoutSlug(assertValid(validateDesign({ ...input, slug: id }, garmentIds)))
  await updateDoc(doc(db, COLLECTIONS.DESIGNS, id), withTimestamps(changes))
}

/**
 * Intercambia la posición de dos diseños vecinos en el catálogo, en una sola escritura.
 * @param {Design} upper  el que está más arriba
 * @param {Design} lower  el que está más abajo
 * @returns {Promise<void>}
 */
export async function swapDesignOrder(upper, lower) {
  // Si comparten orden, el de arriba baja un puesto para que el cambio se note.
  const upperOrder = upper.orden === lower.orden ? lower.orden + 1 : lower.orden
  const batch = writeBatch(db)
  batch.update(doc(db, COLLECTIONS.DESIGNS, upper.id), withTimestamps({ orden: upperOrder }))
  batch.update(doc(db, COLLECTIONS.DESIGNS, lower.id), withTimestamps({ orden: upper.orden }))
  await batch.commit()
}

/**
 * Muestra u oculta un diseño en la tienda sin borrarlo.
 * @param {string} id
 * @param {boolean} visible
 * @returns {Promise<void>}
 */
export async function setDesignVisibility(id, visible) {
  await updateDoc(doc(db, COLLECTIONS.DESIGNS, id), withTimestamps({ visible: Boolean(visible) }))
}
