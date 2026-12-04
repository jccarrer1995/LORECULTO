import { use } from 'react'
import { CartContext } from '../context/cartContext.js'

/**
 * Carrito de la tienda: líneas, unidades y acciones para agregar, cambiar cantidad, quitar y vaciar.
 * Debe usarse dentro de CartProvider (StoreLayout).
 * @returns {ReturnType<typeof import('../context/CartContext.jsx').useCartState>}
 */
export function useCart() {
  const cart = use(CartContext)
  if (!cart) throw new Error('useCart debe usarse dentro de CartProvider.')
  return cart
}
