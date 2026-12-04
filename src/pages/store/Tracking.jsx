import { useState } from 'react'
import TrackingResult from '../../components/store/TrackingResult.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import Button from '../../components/ui/Button.jsx'
import Field, { TextInput } from '../../components/ui/Field.jsx'
import { useTracking } from '../../hooks/useTracking.js'

const NotFoundYet = (
  <p className="rounded-2xl border border-line bg-panel p-6 text-bone/70">
    Todavía no hay novedades para ese código. Si acabas de hacer tu pedido, aparecerá aquí cuando confirmemos tu
    pago. Revisa también que el código esté bien escrito.
  </p>
)

export default function Tracking() {
  const { code, search, tracking, searched, loading, error, reload } = useTracking()
  const [input, setInput] = useState(code)
  const [inputError, setInputError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setInputError(search(input) ? '' : 'Escribe el código completo, por ejemplo LC-7KQ2MX.')
  }

  return (
    <section className="mx-auto max-w-lg space-y-6">
      <title>Seguimiento · LoreCulto</title>
      <header className="space-y-2">
        <h1 className="font-display text-3xl uppercase sm:text-4xl">Seguimiento</h1>
        <p className="text-bone/60">Escribe el código que te dimos al hacer tu pedido.</p>
      </header>
      <form onSubmit={handleSubmit} noValidate className="flex items-end gap-3">
        <div className="flex-1">
          <Field id="codigo" label="Código de pedido" error={inputError}>
            <TextInput
              id="codigo"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="LC-7KQ2MX"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
            />
          </Field>
        </div>
        <Button type="submit" className={inputError ? 'mb-6' : ''}>
          Buscar
        </Button>
      </form>
      <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={!loading}>
        {searched && (tracking ? <TrackingResult tracking={tracking} /> : NotFoundYet)}
      </AsyncStatus>
    </section>
  )
}
