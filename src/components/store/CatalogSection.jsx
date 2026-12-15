import { useCatalog } from '../../hooks/useCatalog.js'
import { useCatalogFilters } from '../../hooks/useCatalogFilters.js'
import { filterDesigns, getTopicsWithDesigns } from '../../utils/catalog.js'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import Button from '../ui/Button.jsx'
import CatalogGrid, { CatalogSkeleton } from './CatalogGrid.jsx'
import CatalogToolbar from './CatalogToolbar.jsx'

function EmptyCatalog({ filtered, onClear }) {
  if (!filtered) {
    return <p className="text-bone/60">El próximo drop está por salir. Vuelve pronto.</p>
  }
  return (
    <div className="space-y-3">
      <p className="text-bone/60">No hay diseños con esos filtros.</p>
      <Button variant="secondary" onClick={onClear}>
        Ver todos
      </Button>
    </div>
  )
}

/** Catálogo público: temáticas a la vista y filtros de prenda y color en una hoja. */
export default function CatalogSection() {
  const { designs, garments, topics, garmentsById, ready, loading, error, reload } = useCatalog()
  const shownTopics = getTopicsWithDesigns(topics, designs)
  const { filters, isFiltered, setFilters, setTopic, clearFilters } = useCatalogFilters(shownTopics)
  const shown = filterDesigns(designs, filters)

  return (
    <section className="space-y-6" aria-labelledby="catalogo">
      <div className="space-y-4">
        <h2 id="catalogo" className="font-display text-2xl uppercase">
          El drop
        </h2>
        {designs.length > 0 && (
          <CatalogToolbar
            designs={designs}
            garments={garments}
            topics={shownTopics}
            filters={filters}
            shownCount={shown.length}
            onFilters={setFilters}
            onTopic={setTopic}
          />
        )}
      </div>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready} fallback={<CatalogSkeleton />}>
        {shown.length > 0 ? (
          <CatalogGrid
            designs={shown}
            garmentsById={garmentsById}
            filters={{ prenda: filters.prenda, color: filters.color }}
          />
        ) : (
          <EmptyCatalog filtered={isFiltered} onClear={clearFilters} />
        )}
      </AsyncStatus>
    </section>
  )
}
