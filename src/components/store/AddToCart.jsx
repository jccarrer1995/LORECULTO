import { useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../hooks/useCart.js'
import { cartItemKey } from '../../utils/cart.js'
import Button from '../ui/Button.jsx'

/**
 * Línea del carrito con la variante elegida en la ficha.
 * @param {Record<string, any>} design
 * @param {ReturnType<typeof import('../../hooks/useDesignSelection.js').useDesignSelection>} selection
 */
const toCartItem = (design, { garment, color, size, quantity, price, images }) => ({
  designId: design.id,
  nombre: design.nombre,
  garmentId: garment.id,
  garmentNombre: garment.nombre,
  color,
  size,
  quantity,
  unitPrice: price,
  image: images[0] ?? '',
})

/**
 * Botón para agregar la variante elegida al carrito, con confirmación y enlace al carrito.
 * @param {{ design: Record<string, any>, selection: ReturnType<typeof import('../../hooks/useDesignSelection.js').useDesignSelection> }} props
 */
export default function AddToCart({ design, selection }) {
  const { addItem } = useCart()
  const [lastAddedKey, setLastAddedKey] = useState('')
  const canAdd = selection.canAdd && selection.price !== null

  const handleAdd = () => {
    const item = toCartItem(design, selection)
    addItem(item)
    setLastAddedKey(cartItemKey(item))
  }

  // El aviso solo se muestra mientras la selección sea la misma que se agregó.
  const justAdded =
    canAdd &&
    lastAddedKey ===
      cartItemKey({ designId: design.id, garmentId: selection.garment.id, color: selection.color, size: selection.size })

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button size="lg" className="w-full sm:w-auto" disabled={!canAdd} onClick={handleAdd}>
        {selection.size ? 'Agregar al carrito' : 'Elige tu talla'}
      </Button>
      <p role="status" className="text-sm text-bone/70">
        {justAdded && (
          <>
            Se agregó al carrito.{' '}
            <Link to="/carrito" className="font-semibold text-culto-light underline-offset-4 hover:underline">
              Ver carrito
            </Link>
          </>
        )}
      </p>
    </div>
  )
}
