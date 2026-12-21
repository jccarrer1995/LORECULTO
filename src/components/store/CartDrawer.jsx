import { CircleCheck, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useCart } from '../../hooks/useCart.js'
import { imageUrl } from '../../lib/cloudinary.js'
import { getSubtotal } from '../../utils/cart.js'
import { COLORS } from '../../utils/constants.js'
import { formatUSD } from '../../utils/format.js'
import { buttonClass } from '../ui/buttonClass.js'

const THUMBNAIL = { aspectRatio: '4:5', width: 192 }
const units = (count) => (count === 1 ? '1 prenda' : `${count} prendas`)

/**
 * Panel lateral que confirma lo que se agregó, con el subtotal del carrito y el paso siguiente.
 * Usa <dialog> nativo: Esc o tocar fuera lo cierra y el foco vuelve a la ficha.
 * @param {{ item: import('../../utils/cart.js').CartItem, onClose: () => void }} props
 */
export default function CartDrawer({ item, onClose }) {
  const dialogRef = useRef(null)
  const { items, count } = useCart()
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
      aria-labelledby="carrito-agregado"
      className="my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-sm border-l border-line bg-panel p-0 text-bone transition-transform duration-300 backdrop:bg-ink/70 starting:open:translate-x-full"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="carrito-agregado" className="flex items-center gap-2 font-bold">
            <CircleCheck className="size-5 text-culto-light" aria-hidden />
            Agregado al carrito
          </h2>
          <button type="button" onClick={close} aria-label="Cerrar" className="grid size-9 place-items-center rounded-full hover:bg-line">
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <div className="flex gap-4 px-5 py-5">
          {item.image && (
            <img src={imageUrl(item.image, THUMBNAIL)} alt="" className="w-24 shrink-0 rounded-xl bg-ink object-cover" />
          )}
          <div className="space-y-1 text-sm">
            <p className="text-base font-semibold">{item.nombre}</p>
            <p className="text-bone/60">
              {item.garmentNombre} · {COLORS[item.color] ?? item.color} · Talla {item.size}
            </p>
            <p className="text-bone/60">
              {item.quantity} × {formatUSD(item.unitPrice)}
            </p>
          </div>
        </div>

        <div className="mt-auto space-y-3 border-t border-line px-5 py-5">
          <p className="flex justify-between text-bone/70">
            <span>Tu carrito · {units(count)}</span>
            <span className="font-bold text-bone">{formatUSD(getSubtotal(items))}</span>
          </p>
          <Link to="/carrito" className={buttonClass({ size: 'lg', className: 'w-full text-center' })}>
            Ver carrito y pedir
          </Link>
          <button type="button" onClick={close} className={buttonClass({ variant: 'secondary', size: 'lg', className: 'w-full' })}>
            Seguir comprando
          </button>
        </div>
      </div>
    </dialog>
  )
}
