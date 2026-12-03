import { createDrop, getDrops, setDropActive, updateDrop } from '../services/dropService.js'
import { useAsyncData } from './useAsyncData.js'

/** Lista de drops del panel y sus acciones. */
export function useDrops() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:drops', getDrops)

  return {
    drops: data ?? [],
    ready,
    loading,
    error,
    reload,
    /** Crea (id null) o actualiza un drop. */
    saveDrop: (id, input) => mutate(() => (id ? updateDrop(id, input) : createDrop(input))),
    toggleDrop: (id, activo) => mutate(() => setDropActive(id, activo)),
  }
}
