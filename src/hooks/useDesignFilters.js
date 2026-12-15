import { useSearchParams } from 'react-router'
import { DESIGNS_PER_PAGE, filterAdminDesigns } from '../utils/adminDesigns.js'
import { clampPage, pageCount, pageSlice } from '../utils/pagination.js'

/**
 * Búsqueda, filtros y página del panel de diseños. Viven en la URL (?q=…&drop=…&estado=…&pagina=…),
 * así se conservan al recargar o al volver de editar.
 * @param {Array<Record<string, any>>} designs  todos los diseños, en el orden de la tienda
 */
export function useDesignFilters(designs) {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = {
    q: searchParams.get('q') ?? '',
    drop: searchParams.get('drop') ?? '',
    estado: searchParams.get('estado') ?? '',
  }
  const filtered = filterAdminDesigns(designs, filters)
  const totalPages = pageCount(filtered.length, DESIGNS_PER_PAGE)
  const page = clampPage(Number(searchParams.get('pagina')), totalPages)

  /** Cambia parámetros de la URL; un valor vacío lo quita. Los demás (ej. la pestaña) se conservan. */
  const update = (changes) =>
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current)
        Object.entries(changes).forEach(([name, value]) => (value ? next.set(name, String(value)) : next.delete(name)))
        return next
      },
      { replace: true },
    )

  return {
    filters,
    filtered,
    page,
    totalPages,
    firstIndex: (page - 1) * DESIGNS_PER_PAGE,
    pageItems: pageSlice(filtered, page, DESIGNS_PER_PAGE),
    isFiltered: Object.values(filters).some(Boolean),
    /** Cambiar un filtro vuelve a la primera página. */
    setFilter: (name, value) => update({ [name]: value, pagina: '' }),
    setPage: (next) => update({ pagina: next > 1 ? next : '' }),
    clearFilters: () => update({ q: '', drop: '', estado: '', pagina: '' }),
  }
}
