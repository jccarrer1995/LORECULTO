/**
 * Clases de un chip seleccionable (prendas, colores, tallas, filtros).
 * @param {boolean} active
 * @returns {string}
 */
export const chipClass = (active) =>
  `rounded-full border px-3 py-1 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
    active ? 'border-culto bg-culto text-white' : 'border-line text-bone/70 hover:text-bone'
  }`
