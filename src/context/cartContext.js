import { createContext } from 'react'

/**
 * Carrito de la tienda. Lo provee CartProvider (CartContext.jsx) y se lee con useCart().
 * @type {import('react').Context<ReturnType<typeof import('./CartContext.jsx').useCartState> | null>}
 */
export const CartContext = createContext(null)
