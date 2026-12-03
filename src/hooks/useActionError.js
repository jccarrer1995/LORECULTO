import { useState } from 'react'

const DEFAULT_MESSAGE = 'No se pudo completar la acción. Revisa tu conexión e inténtalo de nuevo.'

/**
 * Envuelve acciones rápidas (interruptores, reordenar) para mostrar un mensaje si fallan.
 * @returns {{ actionError: string, guard: <A extends unknown[]>(action: (...args: A) => Promise<unknown>) => (...args: A) => Promise<void> }}
 */
export function useActionError() {
  const [actionError, setActionError] = useState('')

  const guard =
    (action) =>
    async (...args) => {
      setActionError('')
      try {
        await action(...args)
      } catch {
        setActionError(DEFAULT_MESSAGE)
      }
    }

  return { actionError, guard }
}
