import { useState } from 'react'
import { useCatalog } from '../../hooks/useCatalog.js'
import { filterDesigns, NO_FILTERS } from '../../utils/catalog.js'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import Button from '../ui/Button.jsx'
import CatalogFilters from './CatalogFilters.jsx'
import CatalogGrid, { CatalogSkeleton } from './CatalogGrid.jsx'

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

/** Catálogo público con filtros por prenda y color. */
export default function CatalogSection() {
  const { designs, garments, garmentsById, loading, error, reload } = useCatalog()
  const [filters, setFilters] = useState(NO_FILTERS)
  const shown = filterDesigns(designs, filters)
  const isFiltered = filters !== NO_FILTERS

  return (
    <section className="space-y-6" aria-labelledby="catalogo">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="catalogo" className="font-display text-2xl uppercase">
          El drop
        </h2>
        {designs.length > 0 && <CatalogFilters garments={garments} filters={filters} onChange={setFilters} />}
      </div>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={designs.length > 0} fallback={<CatalogSkeleton />}>
        {shown.length > 0 ? (
          <CatalogGrid designs={shown} garmentsById={garmentsById} />
        ) : (
          <EmptyCatalog filtered={isFiltered} onClear={() => setFilters(NO_FILTERS)} />
        )}
      </AsyncStatus>
    </section>
  )
}
