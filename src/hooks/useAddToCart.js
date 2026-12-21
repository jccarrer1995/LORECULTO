import { useState } from 'react'
import { useCart } from './useCart.js'

/**
 * Línea del carrito con la variante elegida en la ficha.
 * @param {Record<string, any>} design
 * @param {ReturnType<typeof import('./useDesignSelection.js').useDesignSelection>} selection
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
 * Agrega la variante elegida al carrito y recuerda la última agregada, para mostrarla en el panel lateral.
 * @param {Record<string, any>} design
 * @param {ReturnType<typeof import('./useDesignSelection.js').useDesignSelection>} selection
 */
export function useAddToCart(design, selection) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(null)
  const canAdd = selection.canAdd && selection.price !== null

  const add = () => {
    if (!canAdd) return
    const item = toCartItem(design, selection)
    addItem(item)
    setAdded(item)
  }

  return { canAdd, add, added, closeAdded: () => setAdded(null) }
}
