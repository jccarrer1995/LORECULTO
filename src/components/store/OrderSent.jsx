import { MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { buttonClass } from '../ui/buttonClass.js'

/**
 * Confirmación del pedido registrado, con el enlace para enviarlo por WhatsApp.
 * El enlace queda visible porque algunos navegadores bloquean la ventana que se abre sola.
 * @param {{ code: string, link: string }} props
 */
export default function OrderSent({ code, link }) {
  return (
    <section className="mx-auto max-w-lg space-y-6 rounded-2xl border border-line bg-panel p-6 text-center sm:p-8">
      <h1 className="font-display text-3xl uppercase sm:text-4xl">¡Pedido registrado!</h1>
      <div className="space-y-1">
        <p className="text-sm text-bone/60">Tu código de pedido</p>
        <p className="font-display text-3xl tracking-wider text-culto-light">{code}</p>
      </div>
      <p className="text-bone/70">
        Envíanos el mensaje por WhatsApp para confirmar tu pedido. Guarda el código: con él puedes ver el estado en{' '}
        <Link to={`/seguimiento?codigo=${code}`} className="font-semibold text-culto-light underline-offset-4 hover:underline">
          Seguimiento
        </Link>
        .
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ size: 'lg', className: 'inline-flex items-center justify-center gap-2' })}
        >
          <MessageCircle aria-hidden className="size-5" />
          Enviar por WhatsApp
        </a>
        <Link to="/" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
          Seguir viendo
        </Link>
      </div>
    </section>
  )
}
