import { useState } from 'react'
import { useActionError } from '../../hooks/useActionError.js'
import { useDrops } from '../../hooks/useDrops.js'
import Alert from '../ui/Alert.jsx'
import AsyncStatus from '../ui/AsyncStatus.jsx'
import Button from '../ui/Button.jsx'
import DropForm from './DropForm.jsx'
import DropList from './DropList.jsx'

const CLOSED = { open: false, drop: null }

/**
 * Pestaña Drops: colecciones por temporada.
 * @param {{ onChanged: () => void }} props  avisa tras guardar o activar, para refrescar los diseños (nombres y filtro)
 */
export default function DropsPanel({ onChanged }) {
  const { drops, ready, loading, error, reload, saveDrop, toggleDrop } = useDrops()
  const { actionError, guard } = useActionError()
  const [form, setForm] = useState(CLOSED)

  const afterChange = async (action) => {
    const result = await action()
    onChanged()
    return result
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bone/60">Al desactivar un drop, todos sus diseños salen de la tienda.</p>
        {!form.open && <Button onClick={() => setForm({ open: true, drop: null })}>Nuevo drop</Button>}
      </div>
      {form.open && (
        <DropForm
          key={form.drop?.id ?? 'new'}
          drop={form.drop}
          onSave={(values) => afterChange(() => saveDrop(form.drop?.id ?? null, values))}
          onClose={() => setForm(CLOSED)}
        />
      )}
      <Alert tone="error">{actionError}</Alert>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
        <DropList
          drops={drops}
          onToggle={guard((id, activo) => afterChange(() => toggleDrop(id, activo)))}
          onEdit={(drop) => setForm({ open: true, drop })}
        />
      </AsyncStatus>
    </div>
  )
}
