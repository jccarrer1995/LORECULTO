import { collection, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS } from '../utils/constants.js'
import { validateTopic } from '../utils/validation.js'
import { assertValid, createWithId, mapDocs, withoutSlug, withTimestamps } from './shared.js'

/**
 * @typedef {Object} Topic
 * @property {string} id  igual al slug, ej. 'farra'
 * @property {string} nombre  ej. 'Farra'
 * @property {string} slug
 * @property {string} icono  clave de TOPIC_ICONS (ej. 'beer'), opcional; se muestra en la pill
 * @property {number} orden  posición de la pill en la tienda
 * @property {boolean} activa  si es false, la pill no aparece en la tienda
 */

const topicsRef = collection(db, COLLECTIONS.TOPICS)

/**
 * Temáticas en el orden de la tienda. Son pocas, así que el filtro de activas se hace en memoria
 * (evita un índice compuesto activa + orden).
 * @param {{ onlyActive?: boolean }} [options]
 * @returns {Promise<Topic[]>}
 */
export async function getTopics({ onlyActive = false } = {}) {
  const topics = mapDocs(await getDocs(query(topicsRef, orderBy('orden'))))
  return onlyActive ? topics.filter(({ activa }) => activa) : topics
}

/**
 * Crea una temática. Su ID es el slug, que también se usa en el enlace del catálogo (/?tema=slug).
 * @param {Record<string, any>} input  datos del formulario
 * @returns {Promise<string>} id de la temática creada
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function createTopic(input) {
  const value = assertValid(validateTopic(input))
  return createWithId(COLLECTIONS.TOPICS, value.slug, value)
}

/**
 * Actualiza una temática. El slug no cambia porque es el ID y está en los diseños que la usan.
 * @param {string} id
 * @param {Record<string, any>} input  datos del formulario
 * @returns {Promise<void>}
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function updateTopic(id, input) {
  const changes = withoutSlug(assertValid(validateTopic({ ...input, slug: id })))
  await updateDoc(doc(db, COLLECTIONS.TOPICS, id), withTimestamps(changes))
}

/**
 * Muestra u oculta la pill de una temática en la tienda. Sus diseños siguen en "Todas".
 * @param {string} id
 * @param {boolean} activa
 * @returns {Promise<void>}
 */
export async function setTopicActive(id, activa) {
  await updateDoc(doc(db, COLLECTIONS.TOPICS, id), withTimestamps({ activa: Boolean(activa) }))
}
