import { Link } from 'react-router'
import CartLine from '../../components/store/CartLine.jsx'
import CartSummary from '../../components/store/CartSummary.jsx'
import OrderSent from '../../components/store/OrderSent.jsx'
import { buttonClass } from '../../components/ui/buttonClass.js'
import { useWhatsAppOrder } from '../../hooks/useWhatsAppOrder.js'

const EmptyCart = (
  <section className="mx-auto max-w-lg space-y-5 py-10 text-center">
    <h1 className="font-display text-3xl uppercase sm:text-4xl">Tu carrito está vacío</h1>
    <p className="text-bone/60">Elige un diseño, tu prenda y tu talla, y aparecerá aquí.</p>
    <Link to="/" className={buttonClass({ size: 'lg' })}>
      Ver diseños
    </Link>
  </section>
)

export default function Cart() {
  const order = useWhatsAppOrder()

  if (order.sent) return <OrderSent code={order.sent.code} link={order.sent.link} />
  if (order.items.length === 0) return EmptyCart

  return (
    <section className="space-y-6">
      <title>Carrito · LoreCulto</title>
      <h1 className="font-display text-3xl uppercase sm:text-4xl">Tu carrito</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        <ul>
          {order.items.map((item) => (
            <CartLine
              key={item.key}
              item={item}
              onQuantityChange={(quantity) => order.updateQuantity(item.key, quantity)}
              onRemove={() => order.removeItem(item.key)}
            />
          ))}
        </ul>
        <CartSummary order={order} />
      </div>
    </section>
  )
}
