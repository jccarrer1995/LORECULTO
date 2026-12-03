import Button from './Button.jsx'

const DEFAULT_FALLBACK = <p className="text-bone/60">Cargando…</p>

/**
 * Muestra la carga o el error al leer datos, y el contenido cuando están listos.
 * Durante una recarga mantiene visible el contenido anterior.
 * En desarrollo muestra el detalle técnico del error (ej. el enlace para crear un índice de Firestore).
 * @param {{ loading: boolean, error: Error | null, onRetry: () => void, hasData: boolean, fallback?: import('react').ReactNode, children: import('react').ReactNode }} props
 */
export default function AsyncStatus({ loading, error, onRetry, hasData, fallback = DEFAULT_FALLBACK, children }) {
  if (error) {
    return (
      <div role="alert" className="space-y-3 rounded-2xl border border-line bg-panel p-6">
        <p className="text-bone/70">No se pudieron cargar los datos. Revisa tu conexión.</p>
        {import.meta.env.DEV && <p className="text-xs break-all text-bone/40">{error.message}</p>}
        <Button variant="secondary" onClick={onRetry}>
          Reintentar
        </Button>
      </div>
    )
  }
  if (loading && !hasData) return fallback
  return children
}
