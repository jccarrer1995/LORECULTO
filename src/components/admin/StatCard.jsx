import { Link } from 'react-router'

const CARD_CLASS = 'block space-y-1 rounded-2xl border border-line bg-panel p-5'

/**
 * Cifra destacada del Resumen. Con `to` la tarjeta es un enlace (ej. a Pedidos).
 * @param {{ label: string, value: import('react').ReactNode, detail?: import('react').ReactNode, to?: string }} props
 */
export default function StatCard({ label, value, detail, to }) {
  const content = (
    <>
      <p className="text-xs font-semibold uppercase tracking-wide text-bone/60">{label}</p>
      <p className="font-display text-3xl">{value}</p>
      {detail && <p className="text-sm text-bone/60">{detail}</p>}
    </>
  )

  return to ? (
    <Link to={to} className={`${CARD_CLASS} transition-colors hover:border-culto`}>
      {content}
    </Link>
  ) : (
    <div className={CARD_CLASS}>{content}</div>
  )
}
