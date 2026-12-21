import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { useActionError } from '../../hooks/useActionError.js'
import { useDrops } from '../../hooks/useDrops.js'
import Alert from '../ui/Alert.jsx'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import Button from '../ui/Button.jsx'
import DropForm from './DropForm.jsx'
import DropList from './DropList.jsx'

const CLOSED = { open: false, drop: null, draft: null }

/** Parámetros con los que el Calendario abre un drop nuevo ya lleno. */
const DRAFT_PARAMS = ['nuevo', 'nombre', 'slug', 'inicio', 'fin']

/** Drop sugerido que llega en el enlace (?nuevo=1&nombre=…&slug=…&inicio=…&fin=…), o null. */
const readDraft = (params) =>
  params.get('nuevo')
    ? {
        nombre: params.get('nombre') ?? '',
        slug: params.get('slug') ?? '',
        fechaInicio: params.get('inicio') ?? '',
        fechaFin: params.get('fin') ?? '',
      }
    : null

/**
 * Pestaña Drops: colecciones por temporada.
 * @param {{ onChanged: () => void }} props  avisa tras guardar o activar, para refrescar los diseños (nombres y filtro)
 */
export default function DropsPanel({ onChanged }) {
  const { drops, ready, loading, error, reload, saveDrop, toggleDrop } = useDrops()
  const { actionError, guard } = useActionError()
  const [searchParams, setSearchParams] = useSearchParams()
  const [form, setForm] = useState(() => {
    const draft = readDraft(searchParams)
    return draft ? { open: true, drop: null, draft } : CLOSED
  })

  // Al cerrar se quitan los datos sugeridos del enlace, para que recargar no vuelva a abrir el formulario.
  const closeForm = () => {
    setForm(CLOSED)
    if (!searchParams.has('nuevo')) return
    const next = new URLSearchParams(searchParams)
    DRAFT_PARAMS.forEach((key) => next.delete(key))
    setSearchParams(next, { replace: true })
  }

  const afterChange = async (action) => {
    const result = await action()
    onChanged()
    return result
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bone/60">Al desactivar un drop, todos sus diseños salen de la tienda.</p>
        {!form.open && <Button onClick={() => setForm({ ...CLOSED, open: true })}>Nuevo drop</Button>}
      </div>
      {form.open && (
        <DropForm
          key={form.drop?.id ?? 'new'}
          drop={form.drop}
          draft={form.draft}
          onSave={(values) => afterChange(() => saveDrop(form.drop?.id ?? null, values))}
          onClose={closeForm}
        />
      )}
      <Alert tone="error">{actionError}</Alert>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        <DropList
          drops={drops}
          onToggle={guard((id, activo) => afterChange(() => toggleDrop(id, activo)))}
          onEdit={(drop) => setForm({ ...CLOSED, open: true, drop })}
        />
      </AsyncStatus>
    </div>
  )
}
