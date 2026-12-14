/**
 * Clave de un mockup dentro de design.mockups, ej. ('oversize', 'negro') → 'oversize_negro'.
 * @param {string} garment
 * @param {string} color
 * @returns {string}
 */
export const mockupKey = (garment, color) => `${garment}_${color}`

/**
 * Combinaciones prenda × color que ofrece un diseño.
 * @param {string[]} garments
 * @param {string[]} colors
 * @returns {Array<{ key: string, garment: string, color: string }>}
 */
export const getMockupCombos = (garments = [], colors = []) =>
  garments.flatMap((garment) => colors.map((color) => ({ key: mockupKey(garment, color), garment, color })))

/**
 * Deja solo los mockups de las combinaciones ofrecidas y solo public_id de texto.
 * @param {Record<string, unknown>} mockups
 * @param {string[]} garments
 * @param {string[]} colors
 * @returns {Record<string, string[]>}
 */
export function pruneMockups(mockups, garments, colors) {
  const source = mockups ?? {}
  return Object.fromEntries(
    getMockupCombos(garments, colors)
      .map(({ key }) => [key, Array.isArray(source[key]) ? source[key].filter((id) => typeof id === 'string') : []])
      .filter(([, ids]) => ids.length > 0),
  )
}

/**
 * Primer mockup del diseño, para miniaturas y vista previa al compartir.
 * @param {{ mockups?: Record<string, string[]> }} design
 * @returns {string | null} public_id de Cloudinary
 */
export const getFirstMockup = (design) =>
  Object.values(design?.mockups ?? {}).find((ids) => ids?.length > 0)?.[0] ?? null

/**
 * Todos los mockups del diseño sin repetir. El primero coincide con getFirstMockup.
 * @param {{ mockups?: Record<string, string[]> }} design
 * @returns {string[]} public_id de Cloudinary
 */
export const getAllMockups = (design) => [...new Set(Object.values(design?.mockups ?? {}).flat())]

/**
 * @param {{ mockups?: Record<string, string[]> }} design
 * @returns {boolean}
 */
export const hasMockups = (design) => getFirstMockup(design) !== null
