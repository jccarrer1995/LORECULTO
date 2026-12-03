import { useState } from 'react'
import { Link } from 'react-router'
import DesignForm from '../../components/admin/DesignForm.jsx'
import DesignList from '../../components/admin/DesignList.jsx'
import PageHeader from '../../components/admin/PageHeader.jsx'
import Alert from '../../components/ui/Alert.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import Button from '../../components/ui/Button.jsx'
import { useActionError } from '../../hooks/useActionError.js'
import { useDesigns } from '../../hooks/useDesigns.js'
import { MAX_VISIBLE_DESIGNS } from '../../utils/constants.js'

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
        Primero crea un drop en <Link to="/admin/drops" className={linkClass}>Drops</Link>: cada diseño pertenece a uno.
      </Alert>
    )
  }
  return null
}

export default function Designs() {
  const { designs, garments, drops, topics, ready, loading, error, reload, saveDesign, moveDesign, toggleVisibility } =
    useDesigns()
  const { actionError, guard } = useActionError()
  const [form, setForm] = useState(CLOSED)

  const canCreate = garments.length > 0 && drops.length > 0
  const visibleCount = designs.filter(({ visible }) => visible).length
  const dropNames = Object.fromEntries(drops.map(({ id, nombre }) => [id, nombre]))
  const topicNames = Object.fromEntries(topics.map(({ id, nombre }) => [id, nombre]))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Diseños"
        description={`${visibleCount} visibles de ${designs.length}. El orden de esta lista es el de la tienda.`}
        action={
          !form.open && (
            <Button disabled={!canCreate} onClick={() => setForm({ open: true, design: null })}>
              Nuevo diseño
            </Button>
          )
        }
      />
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
        <DesignList
          designs={designs}
          dropNames={dropNames}
          topicNames={topicNames}
          onToggle={guard(toggleVisibility)}
          onMove={guard(moveDesign)}
          onEdit={(design) => setForm({ open: true, design })}
        />
      </AsyncStatus>
    </div>
  )
}
