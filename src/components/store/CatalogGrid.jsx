import { getStartingPrice } from '../../utils/catalog.js'
import DesignCard from './DesignCard.jsx'

/** Las primeras tarjetas se ven sin hacer scroll: se cargan de inmediato. */
const ABOVE_THE_FOLD = 4

export const GRID_CLASS = 'grid grid-cols-2 gap-4 md:grid-cols-4'

/** Recuadros vacíos mientras carga el catálogo. */
export function CatalogSkeleton() {
  return (
    <div className={GRID_CLASS} aria-hidden>
      {Array.from({ length: ABOVE_THE_FOLD }, (_, index) => (
        <div key={index} className="aspect-4/5 animate-pulse rounded-2xl bg-panel" />
      ))}
    </div>
  )
}

/**
 * Grilla de diseños del catálogo.
 * @param {{ designs: Array<Record<string, any>>, garmentsById: Record<string, any>, filters: { prenda: string, color: string } }} props
 */
export default function CatalogGrid({ designs, garmentsById, filters }) {
  return (
    <div className={GRID_CLASS}>
      {designs.map((design, index) => (
        <DesignCard
          key={design.id}
          design={design}
          startingPrice={getStartingPrice(design, garmentsById)}
          filters={filters}
          priority={index < ABOVE_THE_FOLD}
        />
      ))}
    </div>
  )
}
