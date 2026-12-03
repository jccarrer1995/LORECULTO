import { Link } from 'react-router'
import { imageSrcSet, imageUrl } from '../../lib/cloudinary.js'
import { formatUSD } from '../../utils/format.js'
import { getFirstMockup } from '../../utils/mockups.js'
import TagBadge from '../ui/TagBadge.jsx'

const CARD_IMAGE = { aspectRatio: '4:5' }
const CARD_WIDTHS = [300, 450, 600, 900]

/**
 * Tarjeta de un diseño en el catálogo.
 * @param {{ design: Record<string, any>, startingPrice: number | null, priority?: boolean }} props
 */
export default function DesignCard({ design, startingPrice, priority = false }) {
  const publicId = getFirstMockup(design)

  return (
    <Link to={`/d/${design.id}`} className="group block space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-panel">
        <img
          src={imageUrl(publicId, { ...CARD_IMAGE, width: 600 })}
          srcSet={imageSrcSet(publicId, CARD_WIDTHS, CARD_IMAGE)}
          sizes="(min-width: 768px) 25vw, 50vw"
          alt={`Camiseta ${design.nombre}`}
          width={600}
          height={750}
          loading={priority ? 'eager' : 'lazy'}
          className="aspect-4/5 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {design.etiquetas?.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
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
