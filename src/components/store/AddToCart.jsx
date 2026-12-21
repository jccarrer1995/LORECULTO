import { useAddToCart } from '../../hooks/useAddToCart.js'
import { useInView } from '../../hooks/useInView.js'
import Button from '../ui/Button.jsx'
import CartDrawer from './CartDrawer.jsx'
import StickyBuyBar from './StickyBuyBar.jsx'

/**
 * Botón para agregar la variante elegida al carrito. Al agregar abre el panel lateral del carrito.
 * En el celular, cuando el botón sale de la vista, una barra fija abajo lo mantiene a mano.
 * @param {{ design: Record<string, any>, selection: ReturnType<typeof import('../../hooks/useDesignSelection.js').useDesignSelection> }} props
 */
export default function AddToCart({ design, selection }) {
  const cart = useAddToCart(design, selection)
  const button = useInView()
  const label = selection.size ? 'Agregar al carrito' : 'Elige tu talla'

  // Sin talla, la barra fija lleva de vuelta a las opciones en lugar de agregar.
  const showOptions = () => button.node?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <>
      <div ref={button.setNode}>
        <Button size="lg" className="w-full sm:w-auto" disabled={!cart.canAdd} onClick={cart.add}>
          {label}
        </Button>
      </div>
      {!button.inView && (
        <StickyBuyBar name={design.nombre} price={selection.price} label={label} onClick={cart.canAdd ? cart.add : showOptions} />
      )}
      {cart.added && <CartDrawer item={cart.added} onClose={cart.closeAdded} />}
    </>
  )
}
