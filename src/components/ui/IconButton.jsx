/**
 * Botón redondo con un ícono sobre una imagen (flechas, cerrar). El texto para lectores de pantalla va en `label`.
 * @param {{ label: string, onClick: () => void, children: import('react').ReactNode, className?: string }} props
 */
export default function IconButton({ label, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid size-10 place-items-center rounded-full bg-ink/70 text-bone backdrop-blur transition-colors hover:bg-ink ${className}`}
    >
      {children}
    </button>
  )
}
