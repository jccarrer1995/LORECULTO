import {
  createDesign,
  getAllDesigns,
  setDesignVisibility,
  swapDesignOrder,
  updateDesign,
} from '../services/designService.js'
import { getDrops } from '../services/dropService.js'
import { getGarments } from '../services/garmentService.js'
import { useAsyncData } from './useAsyncData.js'

const EMPTY = { designs: [], garments: [], drops: [] }

const loadDesignsPage = async () => {
  const [designs, garments, drops] = await Promise.all([getAllDesigns(), getGarments(), getDrops()])
  return { designs, garments, drops }
}

const nextOrder = (designs) => Math.max(0, ...designs.map(({ orden }) => orden ?? 0)) + 1

/** Diseños del panel, con las prendas y drops que necesita el formulario, y sus acciones. */
export function useDesigns() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:designs', loadDesignsPage)
  const { designs, garments, drops } = data ?? EMPTY
  const garmentIds = garments.map(({ id }) => id)

  /** Crea (id null, al final del catálogo) o actualiza un diseño. */
  const saveDesign = (id, input) =>
    mutate(() =>
      id ? updateDesign(id, input, garmentIds) : createDesign({ ...input, orden: nextOrder(designs) }, garmentIds),
    )

  /** Mueve un diseño una posición arriba (-1) o abajo (+1). */
  const moveDesign = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= designs.length) return Promise.resolve()
    const [upper, lower] = direction < 0 ? [designs[target], designs[index]] : [designs[index], designs[target]]
    return mutate(() => swapDesignOrder(upper, lower))
  }

  return {
    designs,
    garments,
    drops,
    ready,
    loading,
    error,
    reload,
    saveDesign,
    moveDesign,
    toggleVisibility: (id, visible) => mutate(() => setDesignVisibility(id, visible)),
  }
}
