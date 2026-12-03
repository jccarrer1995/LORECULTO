import { hasMockups } from './mockups.js'

/** Filtros vacíos del catálogo: todas las prendas y todos los colores. */
export const NO_FILTERS = Object.freeze({ prenda: '', color: '' })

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
  const prices = getDesignGarments(design, garmentsById).map(({ precio }) => precio)
  return prices.length > 0 ? Math.min(...prices) : null
}

/**
 * Colores del diseño que también existen para esa prenda.
 * @param {{ colores?: string[] }} design
 * @param {{ colores?: string[] }} garment
 * @returns {string[]}
 */
export const getGarmentColors = (design, garment) =>
  (design.colores ?? []).filter((color) => (garment?.colores ?? []).includes(color))

/**
 * Diseños que se pueden mostrar con los filtros elegidos (y que tienen al menos un mockup).
 * @param {Array<Record<string, any>>} designs
 * @param {{ prenda: string, color: string }} filters
 * @returns {Array<Record<string, any>>}
 */
export const filterDesigns = (designs, { prenda, color }) =>
  designs.filter(
    (design) =>
      hasMockups(design) &&
      (!prenda || design.prendas?.includes(prenda)) &&
      (!color || design.colores?.includes(color)),
  )
