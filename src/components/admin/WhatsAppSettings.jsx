import { useState } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import { getStoreConfig, updateStoreContact } from '../../services/configService.js'
import Button from '../ui/Button.jsx'
import Field, { TextInput } from '../ui/Field.jsx'

/**
 * Número de WhatsApp que recibe los pedidos de la tienda.
 * Mientras esté vacío, el botón "Pedir por WhatsApp" del carrito queda desactivado.
 */
export default function WhatsAppSettings() {
  const { data, mutate } = useAsyncData('store-config', getStoreConfig)
  const [draft, setDraft] = useState(null)
  const [saved, setSaved] = useState(false)
  const { errors, saving, formError, submit } = useFormSubmit((values) => mutate(() => updateStoreContact(values)))
  const value = draft ?? data?.whatsapp ?? ''

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaved(false)
    if (await submit({ whatsapp: value })) {
      setDraft(null)
      setSaved(true)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-panel p-6">
      <h2 className="font-display text-lg uppercase">WhatsApp de la tienda</h2>
      <Field
        id="whatsapp"
        label="Celular que recibe los pedidos"
        hint="Puedes escribirlo como 0991234567: se guarda con el código de Ecuador (593)."
        error={errors.whatsapp ?? formError}
      >
        <TextInput
          id="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="off"
          value={value}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="0991234567"
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={saving || !data}>
          {saving ? 'Guardando…' : 'Guardar'}
        </Button>
        {saved && (
          <p role="status" className="text-sm text-bone/70">
            Guardado. El carrito ya puede enviar pedidos.
          </p>
        )}
      </div>
    </form>
  )
}
