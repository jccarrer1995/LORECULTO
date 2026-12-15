/**
 * Cantidad de páginas para una lista (al menos 1, aunque esté vacía).
 * @param {number} total
 * @param {number} perPage
 * @returns {number}
 */
export const pageCount = (total, perPage) => Math.max(1, Math.ceil(total / perPage))

/**
 * Página válida entre 1 y la última; cualquier otro valor (vacío, texto, 0) vuelve a la 1.
 * @param {number} page
 * @param {number} totalPages
 * @returns {number}
 */
export const clampPage = (page, totalPages) => Math.min(Math.max(1, Math.trunc(page) || 1), totalPages)

/**
 * Elementos de una página.
 * @template T
 * @param {T[]} items
 * @param {number} page  desde 1
 * @param {number} perPage
 * @returns {T[]}
 */
export const pageSlice = (items, page, perPage) => items.slice((page - 1) * perPage, page * perPage)

/**
 * Botones de la paginación: la primera, la última y las vecinas de la actual, con saltos entre medio.
 * Ej. página 5 de 10 → 1 … 4 5 6 … 10.
 * @param {number} current
 * @param {number} totalPages
 * @returns {Array<{ page: number } | { gap: string }>}
 */
export function getPageItems(current, totalPages) {
  const pages = [...new Set([1, current - 1, current, current + 1, totalPages])]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b)
  return pages.flatMap((page, index) => {
    const previous = pages[index - 1]
    return index > 0 && page - previous > 1 ? [{ gap: `${previous}-${page}` }, { page }] : [{ page }]
  })
}
