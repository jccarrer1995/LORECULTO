import { useState } from 'react'
import DropForm from '../../components/admin/DropForm.jsx'
import DropList from '../../components/admin/DropList.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import Alert from '../../components/ui/Alert.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import Button from '../../components/ui/Button.jsx'
import { useActionError } from '../../hooks/useActionError.js'
import { useDrops } from '../../hooks/useDrops.js'

const CLOSED = { open: false, drop: null }

export default function Drops() {
  const { drops, loading, error, reload, saveDrop, toggleDrop } = useDrops()
  const { actionError, guard } = useActionError()
  const [form, setForm] = useState(CLOSED)

  const closeForm = () => setForm(CLOSED)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Drops"
        description="Colecciones por temporada. Al desactivar un drop, todos sus diseños salen de la tienda."
        action={!form.open && <Button onClick={() => setForm({ open: true, drop: null })}>Nuevo drop</Button>}
      />
      {form.open && (
        <DropForm
          key={form.drop?.id ?? 'new'}
          drop={form.drop}
          onSave={(values) => saveDrop(form.drop?.id ?? null, values)}
          onClose={closeForm}
        />
      )}
      <Alert tone="error">{actionError}</Alert>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={drops.length > 0}>
        <DropList drops={drops} onToggle={guard(toggleDrop)} onEdit={(drop) => setForm({ open: true, drop })} />
      </AsyncStatus>
    </div>
  )
}
