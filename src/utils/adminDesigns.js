import { slugify } from './format.js'

/** Diseños por página en el panel. */
export const DESIGNS_PER_PAGE = 12

/** Filtro por estado del panel de diseños. La clave vacía es "todos". */
export const DESIGN_STATES = Object.freeze({
  '': 'Todos',
  visibles: 'Visibles',
  ocultos: 'Ocultos',
})

const MATCHES_STATE = {
  '': () => true,
  visibles: ({ visible }) => visible,
  ocultos: ({ visible }) => !visible,
}

/**
 * Diseños del panel que coinciden con la búsqueda, el drop y el estado. Conserva el orden de la tienda.
 * La búsqueda ignora mayúsculas, tildes y signos: "loco" encuentra "Loquito por ti loco loco".
 * @param {Array<Record<string, any>>} designs
 * @param {{ q?: string, drop?: string, estado?: string }} filters
 * @returns {Array<Record<string, any>>}
 */
export function filterAdminDesigns(designs, { q = '', drop = '', estado = '' }) {
  const needle = slugify(q)
  const matchesState = MATCHES_STATE[estado] ?? MATCHES_STATE['']
  return designs.filter(
    (design) =>
      (!drop || design.dropId === drop) && matchesState(design) && (!needle || slugify(design.nombre).includes(needle)),
  )
}

/**
 * Cantidad de diseños de cada drop, ej. { 'enero-2027': 12 }.
 * @param {Array<{ dropId?: string }>} designs
 * @returns {Record<string, number>}
 */
export const countDesignsByDrop = (designs) =>
  designs.reduce((counts, { dropId }) => {
    counts[dropId] = (counts[dropId] ?? 0) + 1
    return counts
  }, {})
