import { useCatalog } from '../../hooks/useCatalog.js'
import { getRelatedDesigns } from '../../utils/catalog.js'
import CatalogGrid from './CatalogGrid.jsx'

/**
 * "También te puede gustar": hasta 4 diseños del drop, primero los de la misma temática.
 * Reusa el catálogo en caché del inicio; si no carga o no hay otros, no muestra nada.
 * @param {{ design: { id: string, tematicaId?: string } }} props
 */
export default function RelatedDesigns({ design }) {
  const { designs, garmentsById } = useCatalog()
  const related = getRelatedDesigns(designs, design)
  if (related.length === 0) return null

  return (
    <section aria-labelledby="relacionados" className="space-y-4">
      <h2 id="relacionados" className="font-display text-2xl uppercase">
        También te puede gustar
      </h2>
      <CatalogGrid designs={related} garmentsById={garmentsById} />
    </section>
  )
}
