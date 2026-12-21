import { Link } from 'react-router'
import { formatUSD } from '../../utils/format.js'
import TagBadge from '../ui/TagBadge.jsx'
import DesignCardImages from './DesignCardImages.jsx'

/**
 * Enlace a la ficha que conserva la prenda y el color filtrados, ej. /d/good-days?color=blanco.
 * @param {string} designId
 * @param {{ prenda?: string, color?: string }} filters
 */
const designLink = (designId, { prenda = '', color = '' }) => {
  const query = new URLSearchParams(Object.entries({ prenda, color }).filter(([, value]) => value)).toString()
  return query ? `/d/${designId}?${query}` : `/d/${designId}`
}

/** "Desde $20.00" solo si las prendas tienen precios distintos; si cuestan igual, el precio a secas. */
const priceText = ({ min, max }) => (min === max ? formatUSD(min) : `Desde ${formatUSD(min)}`)

/**
 * Tarjeta de un diseño en el catálogo. Con un filtro de prenda o color muestra las fotos de esa combinación.
 * @param {{ design: Record<string, any>, priceRange: { min: number, max: number } | null, filters?: { prenda?: string, color?: string }, priority?: boolean }} props
 */
export default function DesignCard({ design, priceRange, filters = {}, priority = false }) {
  return (
    <Link to={designLink(design.id, filters)} className="group block space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-panel">
        {/* La key reinicia la reproducción al cambiar de filtro, porque cambian las fotos. */}
        <DesignCardImages
          key={`${filters.prenda ?? ''}_${filters.color ?? ''}`}
          design={design}
          filters={filters}
          priority={priority}
        />
        {design.etiquetas?.length > 0 && (
          <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap gap-1">
            {design.etiquetas.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>
      <div>
        <h3 className="font-semibold group-hover:text-culto-light">{design.nombre}</h3>
        {priceRange && <p className="text-sm text-bone/60">{priceText(priceRange)}</p>}
      </div>
    </Link>
  )
}
