import { Link } from 'react-router'

/** En móvil van de a tres por fila: menos relleno y letra más chica. La cifra se alinea abajo en toda la fila. */
const CARD_CLASS = 'flex flex-col gap-1 rounded-2xl border border-line bg-panel p-3 sm:p-5'

/**
 * Cifra destacada del Resumen. Con `to` la tarjeta es un enlace (ej. a Pedidos).
 * @param {{ label: string, value: import('react').ReactNode, detail?: import('react').ReactNode, to?: string, featured?: boolean, className?: string }} props
 *   featured: cifra principal, a lo ancho en móvil y con la letra grande también ahí.
 *   className: para ubicarla en la grilla, ej. 'col-span-3'
 */
export default function StatCard({ label, value, detail, to, featured = false, className = '' }) {
  const content = (
    <>
      <p className="text-[10px] leading-tight font-semibold tracking-wide text-bone/60 uppercase sm:text-xs">{label}</p>
      <p className={`mt-auto font-display ${featured ? 'text-3xl' : 'text-xl sm:text-3xl'}`}>{value}</p>
      {detail && <p className="text-xs leading-snug text-bone/60 sm:text-sm">{detail}</p>}
    </>
  )

  return to ? (
    <Link to={to} className={`${CARD_CLASS} transition-colors hover:border-culto ${className}`}>
      {content}
    </Link>
  ) : (
    <div className={`${CARD_CLASS} ${className}`}>{content}</div>
  )
}
