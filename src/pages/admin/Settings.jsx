import { useState } from 'react'
import Placeholder from '../../components/Placeholder.jsx'
import WhatsAppSettings from '../../components/admin/WhatsAppSettings.jsx'
import Button from '../../components/ui/Button.jsx'
import { ensureStoreDefaults } from '../../services/configService.js'

const MESSAGES = {
  idle: '',
  loading: 'Revisando la base de datos…',
  error: 'No se pudo inicializar. Revisa tu conexión y que tu cuenta sea administradora.',
}

const createdMessage = (count) =>
  count === 0
    ? 'Todo estaba listo: no hubo que crear nada.'
    : `Listo: se crearon ${count} documento${count === 1 ? '' : 's'}.`

function StoreDefaultsCard() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState(MESSAGES.idle)

  const handleClick = async () => {
    setStatus('loading')
    setMessage(MESSAGES.loading)
    try {
      setMessage(createdMessage(await ensureStoreDefaults()))
      setStatus('done')
    } catch {
      setMessage(MESSAGES.error)
      setStatus('error')
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-line bg-panel p-6">
      <h2 className="font-display text-lg uppercase">Datos iniciales</h2>
      <p className="text-sm text-bone/60">
        Crea las prendas (clásica y oversize), las temáticas (Alegría, Tristeza, Farra, Cumpleaños) y la
        configuración de envíos con sus valores iniciales.
        Lo que ya exista no se modifica.
      </p>
      <Button onClick={handleClick} disabled={status === 'loading'}>
        Inicializar datos de la tienda
      </Button>
      {message && (
        <p role="status" className={status === 'error' ? 'text-sm text-crown' : 'text-sm text-bone/70'}>
          {message}
        </p>
      )}
    </div>
  )
}

export default function Settings() {
  return (
    <div className="space-y-6">
      <Placeholder title="Configuración">Precios, tarifas de envío y datos bancarios.</Placeholder>
      <WhatsAppSettings />
      <StoreDefaultsCard />
    </div>
  )
}
