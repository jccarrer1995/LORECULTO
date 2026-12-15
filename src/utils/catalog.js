import { DEFAULT_TOPICS } from './constants.js'
import { getComboMockups, getFilteredMockups, hasMockups } from './mockups.js'

/** Filtros vacíos del catálogo: todas las prendas y todos los colores. */
export const NO_FILTERS = Object.freeze({ prenda: '', color: '' })

const DEFAULT_TOPIC_ICONS = Object.fromEntries(DEFAULT_TOPICS.map(({ slug, icono }) => [slug, icono]))

/**
 * Ícono de una temática. Las temáticas iniciales creadas antes de existir los íconos usan el suyo por defecto.
 * @param {{ id: string, icono?: string }} topic
 * @returns {string}  clave de TOPIC_ICONS, o '' si no tiene
 */
export const getTopicIcon = ({ id, icono }) => icono || DEFAULT_TOPIC_ICONS[id] || ''

/**
 * Cantidad de diseños de cada temática, ej. { farra: 3 }.
 * @param {Array<{ tematicaId?: string }>} designs
 * @returns {Record<string, number>}
 */
export const countDesignsByTopic = (designs) =>
  designs.reduce((counts, { tematicaId }) => {
    if (tematicaId) counts[tematicaId] = (counts[tematicaId] ?? 0) + 1
    return counts
  }, {})

/**
 * Temáticas que tienen al menos un diseño que mostrar, para no ofrecer pills vacías.
 * @param {Array<{ id: string }>} topics  temáticas activas, en orden
 * @param {Array<{ tematicaId?: string }>} designs  diseños del catálogo
 * @returns {Array<Record<string, any>>}
 */
export function getTopicsWithDesigns(topics, designs) {
  const used = new Set(designs.filter(hasMockups).map(({ tematicaId }) => tematicaId))
  return topics.filter(({ id }) => used.has(id))
}

/**
 * Convierte una lista con id en un objeto { id: elemento }.
 * @template {{ id: string }} T
 * @param {T[]} items
 * @returns {Record<string, T>}
 */
export const indexById = (items) => Object.fromEntries(items.map((item) => [item.id, item]))

/**
 * Prendas activas en las que se ofrece un diseño, en el orden de la tienda.
 * @param {{ prendas?: string[] }} design
 * @param {Record<string, { orden?: number }>} garmentsById  solo prendas activas
 * @returns {Array<Record<string, any>>}
 */
export const getDesignGarments = (design, garmentsById) =>
  (design.prendas ?? [])
    .map((id) => garmentsById[id])
    .filter(Boolean)
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))

/**
 * Precio más bajo entre las prendas del diseño (para "Desde $20.00"), o null.
 * @param {{ prendas?: string[] }} design
 * @param {Record<string, { precio: number }>} garmentsById
 * @returns {number | null}
 */
export function getStartingPrice(design, garmentsById) {
  const prices = getSellableGarments(design, garmentsById).map(({ precio }) => precio)
  return prices.length > 0 ? Math.min(...prices) : null
}

/**
 * Colores del diseño que existen para esa prenda y tienen mockups subidos.
 * Un color sin fotos no se ofrece en la tienda.
 * @param {{ colores?: string[], mockups?: Record<string, string[]> }} design
 * @param {{ id: string, colores?: string[] }} garment
 * @returns {string[]}
 */
export const getGarmentColors = (design, garment) =>
  (design.colores ?? []).filter(
    (color) => (garment?.colores ?? []).includes(color) && getComboMockups(design, garment.id, color).length > 0,
  )

/**
 * Prendas activas del diseño que tienen al menos un color con mockups: las que se pueden comprar.
 * @param {{ prendas?: string[], colores?: string[], mockups?: Record<string, string[]> }} design
 * @param {Record<string, any>} garmentsById  solo prendas activas
 * @returns {Array<Record<string, any>>}
 */
export const getSellableGarments = (design, garmentsById) =>
  getDesignGarments(design, garmentsById).filter((garment) => getGarmentColors(design, garment).length > 0)

/**
 * Diseños que se pueden mostrar con los filtros elegidos: tienen mockups de esa prenda y ese color.
 * @param {Array<Record<string, any>>} designs
 * @param {{ prenda: string, color: string, tematica?: string }} filters
 * @returns {Array<Record<string, any>>}
 */
export const filterDesigns = (designs, { prenda, color, tematica = '' }) =>
  designs.filter(
    (design) =>
      (!tematica || design.tematicaId === tematica) && getFilteredMockups(design, { prenda, color }).length > 0,
  )
