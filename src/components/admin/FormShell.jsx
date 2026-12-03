import Button from '../ui/Button.jsx'

/**
 * Contenedor de los formularios del panel: título, campos, error general y acciones.
 * @param {{ title: string, onSubmit: () => void, onCancel: () => void, saving: boolean, formError: string, children: import('react').ReactNode }} props
 */
export default function FormShell({ title, onSubmit, onCancel, saving, formError, children }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-line bg-panel p-6">
      <h2 className="font-display text-xl uppercase">{title}</h2>
      {children}
      {formError && (
        <p role="alert" className="text-sm font-semibold text-crown">
          {formError}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={saving}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={saving}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
