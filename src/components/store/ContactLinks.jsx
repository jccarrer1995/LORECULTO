import { Mail, MessageCircle } from 'lucide-react'
import { useStoreInfo } from '../../hooks/useStoreInfo.js'
import { STORE_EMAIL } from '../../utils/constants.js'
import { whatsappLink } from '../../utils/whatsapp.js'
import { buttonClass } from '../ui/buttonClass.js'

const withIcon = 'inline-flex items-center gap-2'

/**
 * Formas de contactar a la tienda: WhatsApp (preferido) y correo.
 * @param {{ message?: string }} props  mensaje inicial del chat de WhatsApp
 */
export default function ContactLinks({ message = 'Hola LoreCulto, tengo una consulta.' }) {
  const { whatsapp } = useStoreInfo()

  return (
    <div className="flex flex-wrap items-center gap-3">
      {whatsapp && (
        <a href={whatsappLink(whatsapp, message)} target="_blank" rel="noreferrer" className={buttonClass({ className: withIcon })}>
          <MessageCircle aria-hidden className="size-4" />
          Escríbenos por WhatsApp
        </a>
      )}
      <a href={`mailto:${STORE_EMAIL}`} className={buttonClass({ variant: 'secondary', className: withIcon })}>
        <Mail aria-hidden className="size-4" />
        {STORE_EMAIL}
      </a>
    </div>
  )
}
