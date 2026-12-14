import { Link } from 'react-router'
import { formatUSD } from '../../utils/format.js'
import TagBadge from '../ui/TagBadge.jsx'
import DesignCardImages from './DesignCardImages.jsx'

/**
 * Tarjeta de un diseño en el catálogo.
 * @param {{ design: Record<string, any>, startingPrice: number | null, priority?: boolean }} props
 */
export default function DesignCard({ design, startingPrice, priority = false }) {
  return (
    <Link to={`/d/${design.id}`} className="group block space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-panel">
        <DesignCardImages design={design} priority={priority} />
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
        {startingPrice !== null && <p className="text-sm text-bone/60">Desde {formatUSD(startingPrice)}</p>}
      </div>
    </Link>
  )
}
