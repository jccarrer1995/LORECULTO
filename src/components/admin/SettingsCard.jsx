import Button from '../ui/Button.jsx'

/**
 * Tarjeta de Configuración: título, campos, botón Guardar y estado del guardado.
 * @param {{ title: string, description?: string, form: ReturnType<typeof import('../../hooks/useSettingsForm.js').useSettingsForm>, savedMessage?: string, children: import('react').ReactNode }} props
 */
export default function SettingsCard({ title, description, form, savedMessage = 'Guardado.', children }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    form.handleSubmit()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-line bg-panel p-6">
      <header className="space-y-1">
        <h2 className="font-display text-lg uppercase">{title}</h2>
        {description && <p className="text-sm text-bone/60">{description}</p>}
      </header>
      {children}
      {form.formError && (
        <p role="alert" className="text-sm font-semibold text-crown">
          {form.formError}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={form.saving || !form.values}>
          {form.saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {form.saved && (
          <p role="status" className="text-sm text-bone/70">
            {savedMessage}
          </p>
        )}
        {form.dirty && !form.saving && <p className="text-sm text-bone/50">Hay cambios sin guardar.</p>}
      </div>
    </form>
  )
}
