import { doc, runTransaction, serverTimestamp } from 'firebase/firestore/lite'
import { db } from '../lib/firebase.js'
import { ValidationError } from '../utils/validation.js'

/**
 * Convierte un DocumentSnapshot en un objeto plano con su id.
 * @param {import('firebase/firestore/lite').DocumentSnapshot} snap
 * @returns {Record<string, any> & { id: string }}
 */
export const mapDoc = (snap) => ({ id: snap.id, ...snap.data() })

/**
 * Convierte el resultado de una consulta en una lista de objetos planos.
 * @param {import('firebase/firestore/lite').QuerySnapshot} snapshot
 * @returns {Array<Record<string, any> & { id: string }>}
 */
export const mapDocs = (snapshot) => snapshot.docs.map(mapDoc)

/**
 * Agrega las marcas de tiempo del servidor.
 * @param {Record<string, any>} data
 * @param {{ isNew?: boolean }} [options]
 * @returns {Record<string, any>}
 */
export function withTimestamps(data, { isNew = false } = {}) {
  const now = serverTimestamp()
  return isNew ? { ...data, creadoEn: now, actualizadoEn: now } : { ...data, actualizadoEn: now }
}

/**
 * Lanza ValidationError si la validación falló; si no, devuelve los datos normalizados.
 * @param {{ valid: boolean, errors: Record<string, string>, value: Record<string, any> }} validation
 * @returns {Record<string, any>}
 */
export function assertValid({ valid, errors, value }) {
  if (!valid) throw new ValidationError(errors)
  return value
}

/**
 * Copia de los datos sin el slug, que no se puede editar porque es el ID del documento.
 * @param {Record<string, any>} data
 * @returns {Record<string, any>}
 */
export const withoutSlug = (data) => Object.fromEntries(Object.entries(data).filter(([key]) => key !== 'slug'))

/**
 * Crea un documento con un ID elegido (el slug) y falla si ya existe.
 * @param {string} collectionName
 * @param {string} id
 * @param {Record<string, any>} data
 * @returns {Promise<string>} el id creado
 */
export async function createWithId(collectionName, id, data) {
  const ref = doc(db, collectionName, id)
  await runTransaction(db, async (tx) => {
    const existing = await tx.get(ref)
    if (existing.exists()) throw new ValidationError({ slug: 'Ya existe otro con ese slug.' })
    tx.set(ref, withTimestamps(data, { isNew: true }))
  })
  return id
}

/**
 * Indica si un error de Firestore es por falta de permisos (documento oculto o inexistente para el público).
 * @param {unknown} error
 * @returns {boolean}
 */
export const isPermissionDenied = (error) => error?.code === 'permission-denied'
