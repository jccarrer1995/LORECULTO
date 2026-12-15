import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getPageItems } from '../../utils/pagination.js'

const PAGE_CLASS = 'grid size-9 place-items-center rounded-lg text-sm font-semibold transition-colors'
const ARROW_CLASS = `${PAGE_CLASS} text-bone/70 hover:bg-line hover:text-bone disabled:pointer-events-none disabled:opacity-30`

/**
 * Paginación con anterior, siguiente y números de página. No se muestra si hay una sola página.
 * @param {{ page: number, totalPages: number, onChange: (page: number) => void, label?: string }} props
 */
export default function Pagination({ page, totalPages, onChange, label = 'Paginación' }) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-center gap-1">
      <button type="button" className={ARROW_CLASS} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      {getPageItems(page, totalPages).map((item) =>
        'gap' in item ? (
          <span key={item.gap} aria-hidden className="w-6 text-center text-bone/40">
            …
          </span>
        ) : (
          <button
            key={item.page}
            type="button"
            aria-current={item.page === page ? 'page' : undefined}
            aria-label={`Página ${item.page}`}
            onClick={() => onChange(item.page)}
            className={`${PAGE_CLASS} ${item.page === page ? 'bg-culto text-white' : 'text-bone/70 hover:bg-line hover:text-bone'}`}
          >
            {item.page}
          </button>
        ),
      )}
      <button
        type="button"
        className={ARROW_CLASS}
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Página siguiente"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </nav>
  )
}
