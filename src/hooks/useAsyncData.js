import { useCallback, useEffect, useState } from 'react'

/**
 * Última respuesta de cada consulta, compartida entre páginas mientras la pestaña esté abierta.
 * Al volver a una página se muestra al instante y se actualiza en segundo plano.
 */
const cache = new Map()

const stateFor = (key) => ({ key, data: cache.get(key) ?? null, loading: true, error: null })

/**
 * Carga datos de un servicio con caché en memoria (mostrar lo guardado y revalidar).
 * @template T
 * @param {string} key  identifica la consulta en la caché, ej. 'drops' o 'design:friday-beer'
 * @param {() => Promise<T>} loader  función estable (definida fuera del componente o con useCallback)
 * @returns {{ data: T | null, ready: boolean, loading: boolean, error: Error | null, reload: () => Promise<void>, mutate: <R>(action: () => Promise<R>) => Promise<R> }}
 */
export function useAsyncData(key, loader) {
  const [state, setState] = useState(() => stateFor(key))
  // Si cambia la clave (otro slug), se usa lo guardado para esa clave y no lo de la anterior.
  const current = state.key === key ? state : stateFor(key)

  const reload = useCallback(async () => {
    setState((previous) => ({ ...(previous.key === key ? previous : stateFor(key)), loading: true, error: null }))
    try {
      const data = await loader()
      cache.set(key, data)
      // Una respuesta tardía de otra clave no pisa los datos de la página actual.
      setState((previous) => (previous.key === key ? { key, data, loading: false, error: null } : previous))
    } catch (error) {
      setState((previous) => (previous.key === key ? { ...previous, loading: false, error } : previous))
    }
  }, [key, loader])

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

  return { data: current.data, ready: current.data !== null, loading: current.loading, error: current.error, reload, mutate }
}
