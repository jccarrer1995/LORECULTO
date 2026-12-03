import { getPublicDesigns } from '../services/designService.js'
import { getGarments } from '../services/garmentService.js'
import { indexById } from '../utils/catalog.js'
import { useAsyncData } from './useAsyncData.js'

const EMPTY = { designs: [], garments: [] }

const loadCatalog = async () => {
  const [designs, garments] = await Promise.all([getPublicDesigns(), getGarments({ onlyActive: true })])
  return { designs, garments }
}

/** Catálogo público: diseños visibles de drops activos y prendas activas (para precios y filtros). */
export function useCatalog() {
  const { data, ready, loading, error, reload } = useAsyncData('catalog', loadCatalog)
  const { designs, garments } = data ?? EMPTY

  return { designs, garments, garmentsById: indexById(garments), ready, loading, error, reload }
}
