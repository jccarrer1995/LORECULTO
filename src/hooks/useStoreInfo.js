import { getStoreConfig } from '../services/configService.js'
import { getGarments } from '../services/garmentService.js'
import { DEFAULT_STORE_CONFIG } from '../utils/constants.js'
import { useAsyncData } from './useAsyncData.js'

const loadStoreInfo = async () => {
  const [config, garments] = await Promise.all([getStoreConfig(), getGarments({ onlyActive: true })])
  return { config, garments }
}

/**
 * Datos públicos de la tienda para las páginas informativas: tarifas, WhatsApp y prendas activas.
 * Mientras cargan se usan los valores por defecto, así el texto no salta.
 */
export function useStoreInfo() {
  const { data, ready, loading, error, reload } = useAsyncData('store-info', loadStoreInfo)

  return {
    rates: data?.config.envio ?? DEFAULT_STORE_CONFIG.envio,
    whatsapp: data?.config.whatsapp ?? '',
    garments: data?.garments ?? [],
    ready,
    loading,
    error,
    reload,
  }
}
