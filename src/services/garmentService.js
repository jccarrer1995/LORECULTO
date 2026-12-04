import { collection, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { COLLECTIONS } from '../utils/constants.js'
import { validateGarment } from '../utils/validation.js'
import { assertValid, mapDocs, withTimestamps } from './shared.js'

/**
 * @typedef {Object} Garment
 * @property {string} id  igual al slug, ej. 'oversize'
 * @property {string} nombre
 * @property {string} slug
 * @property {string} descripcion
 * @property {number} precio  en USD
 * @property {string[]} colores
 * @property {string[]} tallas
 * @property {Record<string, { ancho: number, largo: number }>} tablaMedidas  en cm
 * @property {boolean} activa
 * @property {number} orden
 */

/**
 * Prendas en el orden definido. Son pocas, así que el filtro de activas se hace en memoria.
 * @param {{ onlyActive?: boolean }} [options]
 * @returns {Promise<Garment[]>}
 */
export async function getGarments({ onlyActive = false } = {}) {
  const snapshot = await getDocs(query(collection(db, COLLECTIONS.GARMENTS), orderBy('orden')))
  const garments = mapDocs(snapshot)
  return onlyActive ? garments.filter(({ activa }) => activa) : garments
}

/**
 * Actualiza nombre, descripción, precio, estado y tabla de medidas de una prenda (panel).
 * @param {string} id
 * @param {{ nombre: string, descripcion: string, precio: number | string, activa: boolean, tablaMedidas: Record<string, { ancho: number | string, largo: number | string }> }} input
 * @returns {Promise<void>}
 * @throws {import('../utils/validation.js').ValidationError}
 */
export async function updateGarment(id, input) {
  const changes = assertValid(validateGarment(input))
  await updateDoc(doc(db, COLLECTIONS.GARMENTS, id), withTimestamps(changes))
}
