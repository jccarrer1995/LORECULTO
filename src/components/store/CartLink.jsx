import { Link } from 'react-router'
import { useCart } from '../../hooks/useCart.js'
import { buttonClass } from '../ui/buttonClass.js'

/** Botón del encabezado con la cantidad de prendas en el carrito. */
export default function CartLink() {
  const { count } = useCart()
  const label = count === 1 ? '1 prenda en el carrito' : `${count} prendas en el carrito`

  return (
    <Link to="/carrito" aria-label={label} className={buttonClass({ size: 'nav' })}>
      Carrito ({count})
    </Link>
  )
}
