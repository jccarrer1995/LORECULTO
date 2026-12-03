const TONES = {
  error: 'border-crown/40 text-crown',
  info: 'border-culto/40 text-culto-light',
}

/**
 * Aviso destacado. No muestra nada si no hay contenido.
 * @param {{ tone?: keyof TONES, children?: import('react').ReactNode }} props
 */
export default function Alert({ tone = 'info', children }) {
  if (!children) return null
  return (
    <p role={tone === 'error' ? 'alert' : 'status'} className={`rounded-xl border bg-panel px-4 py-3 text-sm ${TONES[tone]}`}>
      {children}
    </p>
  )
}
