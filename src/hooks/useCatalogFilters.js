import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { NO_FILTERS } from '../utils/catalog.js'

/** Parámetro de la URL con la temática elegida, ej. loreculto.com/?tema=farra (para compartir en redes). */
const TOPIC_PARAM = 'tema'

/**
 * Filtros del catálogo. La temática vive en la URL para poder compartir el enlace;
 * prenda y color son estado de la vista.
 * @param {Array<{ id: string }>} topics  temáticas que se ofrecen como pills
 * @returns {{ filters: { prenda: string, color: string, tematica: string }, isFiltered: boolean, setFilters: (filters: { prenda: string, color: string }) => void, setTopic: (topicId: string) => void, clearFilters: () => void }}
 */
export function useCatalogFilters(topics) {
  const [filters, setFilters] = useState(NO_FILTERS)
  const [searchParams, setSearchParams] = useSearchParams()

  // Una temática del enlace que no existe o no tiene diseños se ignora (se ven todas).
  const requested = searchParams.get(TOPIC_PARAM) ?? ''
  const tematica = topics.some(({ id }) => id === requested) ? requested : ''

  const setTopic = (topicId) =>
    setSearchParams(topicId ? { [TOPIC_PARAM]: topicId } : {}, { replace: true, preventScrollReset: true })

  return {
    filters: { ...filters, tematica },
    isFiltered: Boolean(filters.prenda || filters.color || tematica),
    setFilters: ({ prenda, color }) => setFilters({ prenda, color }),
    setTopic,
    clearFilters: () => {
      setFilters(NO_FILTERS)
      setTopic('')
    },
  }
}
