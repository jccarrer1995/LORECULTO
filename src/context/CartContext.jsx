import { useEffect, useState } from 'react'
import {
  CART_STORAGE_KEY,
  addCartItem,
  countUnits,
  loadCart,
  removeCartItem,
  saveCart,
  setCartItemQuantity,
} from '../utils/cart.js'
import { CartContext } from './cartContext.js'

/**
 * Estado del carrito guardado en localStorage y sincronizado entre pestañas abiertas.
 */
export function useCartState() {
  const [items, setItems] = useState(loadCart)

  useEffect(() => saveCart(items), [items])

  useEffect(() => {
    const syncFromOtherTab = (event) => {
      if (event.key === CART_STORAGE_KEY) setItems(loadCart())
    }
    window.addEventListener('storage', syncFromOtherTab)
    return () => window.removeEventListener('storage', syncFromOtherTab)
  }, [])

  return {
    items,
    count: countUnits(items),
    addItem: (item) => setItems((current) => addCartItem(current, item)),
    updateQuantity: (key, quantity) => setItems((current) => setCartItemQuantity(current, key, quantity)),
    removeItem: (key) => setItems((current) => removeCartItem(current, key)),
    clear: () => setItems([]),
  }
}

/** Da acceso al carrito a toda la tienda. */
export function CartProvider({ children }) {
  const cart = useCartState()
  return <CartContext value={cart}>{children}</CartContext>
}
