import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import ContactLinks from '../../components/store/ContactLinks.jsx'
import InfoPage, { InfoSection } from '../../components/store/InfoPage.jsx'
import { infoLinkClass } from '../../components/store/infoLinkClass.js'

const QUESTIONS = [
  {
    question: '¿Cómo hago un pedido?',
    answer: (
      <p>
        Elige tu diseño, la prenda, el color y la talla, y agrégalo al carrito. En el carrito escoge a dónde lo enviamos
        y toca «Pedir por WhatsApp»: se abre el chat con tu pedido ya escrito y su código. Ahí te pedimos tus datos
        de entrega.
      </p>
    ),
  },
  {
    question: '¿Cómo pago?',
    answer: (
      <p>
        Por transferencia bancaria o con DeUna. Te pasamos los datos por WhatsApp; nos envías el comprobante y, cuando
        confirmamos el pago, empezamos a estampar.
      </p>
    ),
  },
  {
    question: '¿Cuánto tarda en llegar?',
    answer: (
      <p>
        Estampar toma de 1 a 2 días hábiles y el envío, de 1 a 4 según tu ciudad. Mira los detalles en{' '}
        <Link to="/envios" className={infoLinkClass}>
          Envíos
        </Link>
        .
      </p>
    ),
  },
  {
    question: '¿Qué talla elijo?',
    answer: (
      <p>
        Mide una camiseta tuya y compárala con la{' '}
        <Link to="/tallas" className={infoLinkClass}>
          tabla de tallas
        </Link>
        . Si dudas, escríbenos antes de comprar y te ayudamos.
      </p>
    ),
  },
  {
    question: '¿Puedo cambiar la talla?',
    answer: (
      <p>
        No. Cada camiseta se estampa para ti, por eso no hacemos cambios de talla ni devoluciones por arrepentimiento.
        Si llega con un defecto o no es lo que pediste, te la reponemos sin costo. Lee la{' '}
        <Link to="/cambios" className={infoLinkClass}>
          política de cambios
        </Link>
        .
      </p>
    ),
  },
  {
    question: '¿Cómo sé en qué va mi pedido?',
    answer: (
      <p>
        Escribe tu código (por ejemplo LC-7KQ2MX) en{' '}
        <Link to="/seguimiento" className={infoLinkClass}>
          Seguimiento
        </Link>
        . Aparece desde que confirmamos tu pago.
      </p>
    ),
  },
  {
    question: '¿Tienen tallas XS o XXL?',
    answer: <p>Pregúntanos por WhatsApp: según la prenda y el color, a veces podemos conseguirlas.</p>,
  },
  {
    question: '¿Cómo cuido el estampado?',
    answer: (
      <ul>
        <li>Lava la camiseta al revés, con agua fría.</li>
        <li>No uses cloro ni la dejes en remojo.</li>
        <li>Sécala a la sombra; evita la secadora.</li>
        <li>Si la planchas, hazlo al revés y nunca directo sobre el estampado.</li>
      </ul>
    ),
  },
]

export default function Faq() {
  return (
    <InfoPage
      title="Preguntas frecuentes"
      description="Cómo comprar en LoreCulto: pagos, tallas, envíos, cambios y cuidado de tu camiseta."
    >
      <div className="divide-y divide-line rounded-2xl border border-line bg-panel">
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-bone">
              {question}
              <ChevronDown aria-hidden className="size-5 shrink-0 transition group-open:rotate-180" />
            </summary>
            <div className="mt-3 leading-relaxed text-bone/80 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">{answer}</div>
          </details>
        ))}
      </div>

      <InfoSection title="¿No encuentras tu respuesta?">
        <ContactLinks />
      </InfoSection>
    </InfoPage>
  )
}
