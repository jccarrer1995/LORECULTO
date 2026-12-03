import { useCallback } from 'react'
import { getStoreConfig } from '../services/configService.js'
import { getDesignBySlug } from '../services/designService.js'
import { getGarments } from '../services/garmentService.js'
import { DEFAULT_STORE_CONFIG } from '../utils/constants.js'
import { useAsyncData } from './useAsyncData.js'

const loadDesignDetail = async (slug) => {
  const [design, garments, config] = await Promise.all([
    getDesignBySlug(slug),
    getGarments({ onlyActive: true }),
    getStoreConfig(),
  ])
  return { design, garments, deliveryNotice: config.avisoEntrega }
}

/**
 * Datos de la ficha pública de un diseño.
 * @param {string} slug
 */
export function useDesignDetail(slug) {
  const loader = useCallback(() => loadDesignDetail(slug), [slug])
  const { data, loading, error, reload } = useAsyncData(loader)

  return {
    design: data?.design ?? null,
    garments: data?.garments ?? [],
    deliveryNotice: data?.deliveryNotice ?? DEFAULT_STORE_CONFIG.avisoEntrega,
    notFound: Boolean(data) && !data.design && !loading && !error,
    loading,
    error,
    reload,
  }
}
