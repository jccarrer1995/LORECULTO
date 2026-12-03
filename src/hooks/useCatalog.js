import { getPublicDesigns } from '../services/designService.js'
import { getGarments } from '../services/garmentService.js'
import { getTopics } from '../services/topicService.js'
import { indexById } from '../utils/catalog.js'
import { useAsyncData } from './useAsyncData.js'

const EMPTY = { designs: [], garments: [], topics: [] }

/** Las temáticas son un extra de navegación: si no cargan, el catálogo se muestra igual, sin pills. */
const loadTopicsOrNone = () => getTopics({ onlyActive: true }).catch(() => [])

const loadCatalog = async () => {
  const [designs, garments, topics] = await Promise.all([
    getPublicDesigns(),
    getGarments({ onlyActive: true }),
    loadTopicsOrNone(),
  ])
  return { designs, garments, topics }
}

/** Catálogo público: diseños visibles de drops activos, prendas activas (precios y filtros) y temáticas activas. */
export function useCatalog() {
  const { data, ready, loading, error, reload } = useAsyncData('catalog', loadCatalog)
  const { designs, garments, topics } = data ?? EMPTY

  return { designs, garments, topics, garmentsById: indexById(garments), ready, loading, error, reload }
}
