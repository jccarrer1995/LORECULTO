import { useState } from 'react'
import Placeholder from '../../components/Placeholder.jsx'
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
        Crea las prendas (clásica y oversize) y la configuración de envíos con sus valores iniciales.
        Lo que ya exista no se modifica.
      </p>
      <button
        type="button"
        onClick={handleClick}
        disabled={status === 'loading'}
        className="rounded-full bg-culto px-5 py-2 text-sm font-bold text-white hover:brightness-110 disabled:opacity-60"
      >
        Inicializar datos de la tienda
      </button>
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
      <Placeholder title="Configuración">Precios, tarifas de envío, WhatsApp y datos bancarios.</Placeholder>
      <StoreDefaultsCard />
    </div>
  )
}
