import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useActionError } from '../../hooks/useActionError.js'
import { useDesignFilters } from '../../hooks/useDesignFilters.js'
import { MAX_VISIBLE_DESIGNS } from '../../utils/constants.js'
import Alert from '../ui/Alert.jsx'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import Button from '../ui/Button.jsx'
import Pagination from '../ui/Pagination.jsx'
import DesignFilters from './DesignFilters.jsx'
import DesignForm from './DesignForm.jsx'
import DesignList from './DesignList.jsx'

const CLOSED = { open: false, design: null }
const linkClass = 'font-semibold underline'

/** Lo que falta configurar antes de poder crear diseños (o null si nada). */
function MissingSetup({ hasGarments, hasDrops }) {
  if (!hasGarments) {
    return (
      <Alert>
        Primero crea las prendas desde <Link to="/admin/configuracion" className={linkClass}>Configuración</Link>.
      </Alert>
    )
  }
  if (!hasDrops) {
    return (
      <Alert>
        Primero crea un drop en la pestaña <Link to="/admin/disenos?pestana=drops" className={linkClass}>Drops</Link>: cada
        diseño pertenece a uno.
      </Alert>
    )
  }
  return null
}

const rangeText = (first, count, total) => (total === 0 ? '' : `${first + 1}–${first + count} de ${total}`)

/**
 * Pestaña Diseños: búsqueda, filtros, lista paginada en el orden de la tienda y formulario.
 * @param {{ data: ReturnType<typeof import('../../hooks/useDesigns.js').useDesigns> }} props
 */
export default function DesignsPanel({ data }) {
  const { designs, garments, drops, topics, ready, loading, error, reload, saveDesign, moveDesign, toggleVisibility } = data
  const view = useDesignFilters(designs)
  const { actionError, guard } = useActionError()
  const [form, setForm] = useState(CLOSED)
  const topRef = useRef(null)

  const canCreate = garments.length > 0 && drops.length > 0
  const visibleCount = designs.filter(({ visible }) => visible).length
  const dropNames = Object.fromEntries(drops.map(({ id, nombre }) => [id, nombre]))
  const topicNames = Object.fromEntries(topics.map(({ id, nombre }) => [id, nombre]))
  // Mientras se busca, las flechas se ocultan: mover entre resultados sueltos daría un orden confuso.
  const onMove = view.filters.q ? null : guard((index, direction) => moveDesign(view.filtered, index, direction))

  const openForm = (design) => {
    setForm({ open: true, design })
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const changePage = (page) => {
    view.setPage(page)
    topRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div ref={topRef} className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bone/60">
          {visibleCount} visibles de {designs.length}. El orden de esta lista es el de la tienda.
        </p>
        {!form.open && (
          <Button disabled={!canCreate} onClick={() => openForm(null)}>
            Nuevo diseño
          </Button>
        )}
      </div>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        <MissingSetup hasGarments={garments.length > 0} hasDrops={drops.length > 0} />
        {visibleCount > MAX_VISIBLE_DESIGNS && (
          <Alert>
            Hay {visibleCount} diseños visibles. Se recomienda un máximo de {MAX_VISIBLE_DESIGNS} para que el catálogo
            siga siendo corto.
          </Alert>
        )}
        {form.open && (
          <DesignForm
            key={form.design?.id ?? 'new'}
            design={form.design}
            garments={garments}
            drops={drops}
            topics={topics}
            onSave={(values) => saveDesign(form.design?.id ?? null, values)}
            onClose={() => setForm(CLOSED)}
          />
        )}
        <Alert tone="error">{actionError}</Alert>
        {designs.length === 0 ? (
          <p className="text-bone/60">Todavía no hay diseños.</p>
        ) : (
          <>
            <DesignFilters designs={designs} drops={drops} filters={view.filters} onChange={view.setFilter} />
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-bone/60">
              <p role="status">{rangeText(view.firstIndex, view.pageItems.length, view.filtered.length)}</p>
              {view.isFiltered && (
                <button type="button" onClick={view.clearFilters} className="font-semibold text-culto-light hover:text-bone">
                  Quitar filtros
                </button>
              )}
            </div>
            {view.filtered.length === 0 ? (
              <p className="rounded-2xl border border-line bg-panel p-6 text-sm text-bone/60">Ningún diseño coincide.</p>
            ) : (
              <DesignList
                designs={view.pageItems}
                firstIndex={view.firstIndex}
                orderTotal={view.filtered.length}
                dropNames={dropNames}
                topicNames={topicNames}
                onToggle={guard(toggleVisibility)}
                onMove={onMove}
                onEdit={openForm}
              />
            )}
            <Pagination page={view.page} totalPages={view.totalPages} onChange={changePage} label="Páginas de diseños" />
          </>
        )}
      </AsyncStatus>
    </div>
  )
}
