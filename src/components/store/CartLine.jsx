import { Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { imageUrl } from '../../lib/cloudinary.js'
import { COLORS, MAX_QUANTITY_PER_ITEM } from '../../utils/constants.js'
import { formatUSD } from '../../utils/format.js'
import QuantityStepper from '../ui/QuantityStepper.jsx'

const THUMBNAIL = { aspectRatio: '4:5', width: 192 }

/**
 * Una prenda del carrito: foto, variante, cantidad y total de la línea.
 * @param {{ item: import('../../utils/cart.js').CartItem, onQuantityChange: (quantity: number) => void, onRemove: () => void }} props
 */
export default function CartLine({ item, onQuantityChange, onRemove }) {
  const variant = `${item.garmentNombre} · ${COLORS[item.color] ?? item.color} · Talla ${item.size}`

  return (
    <li className="flex gap-4 border-b border-line py-5 first:pt-0">
      <Link to={`/d/${item.designId}`} className="w-20 shrink-0 overflow-hidden rounded-xl bg-panel sm:w-24">
        {item.image && (
          <img
            src={imageUrl(item.image, THUMBNAIL)}
            alt={`Camiseta ${item.nombre}`}
            width={96}
            height={120}
            loading="lazy"
            className="aspect-4/5 w-full object-cover"
          />
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/d/${item.designId}`} className="font-semibold hover:text-culto-light">
              {item.nombre}
            </Link>
            <p className="text-sm text-bone/60">{variant}</p>
            <p className="text-sm text-bone/60">{formatUSD(item.unitPrice)} c/u</p>
          </div>
          <p className="font-bold">{formatUSD(item.unitPrice * item.quantity)}</p>
        </div>
        <div className="flex items-end justify-between gap-3">
          <QuantityStepper
            label="Cantidad"
            value={item.quantity}
            max={MAX_QUANTITY_PER_ITEM}
            onChange={onQuantityChange}
          />
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 text-sm text-bone/60 hover:text-crown"
          >
            <Trash2 aria-hidden className="size-4" />
            Quitar
          </button>
        </div>
      </div>
    </li>
  )
}
