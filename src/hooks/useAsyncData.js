import { useCallback, useEffect, useState } from 'react'

/**
 * Carga datos de un servicio y permite recargarlos tras un cambio.
 * @template T
 * @param {() => Promise<T>} loader  función estable (definida fuera del componente)
 * @returns {{ data: T | null, loading: boolean, error: Error | null, reload: () => Promise<void>, mutate: <R>(action: () => Promise<R>) => Promise<R> }}
 */
export function useAsyncData(loader) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  const reload = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    try {
      setState({ data: await loader(), loading: false, error: null })
    } catch (error) {
      setState((current) => ({ ...current, loading: false, error }))
    }
  }, [loader])

  /** Ejecuta una escritura y recarga los datos al terminar. Propaga el error al llamador. */
  const mutate = useCallback(
    async (action) => {
      const result = await action()
      await reload()
      return result
    },
    [reload],
  )

  useEffect(() => {
    reload()
  }, [reload])

  return { ...state, reload, mutate }
}
