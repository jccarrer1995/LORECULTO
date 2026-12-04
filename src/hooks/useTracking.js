import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import { getTracking } from '../services/trackingService.js'
import { normalizeOrderCode } from '../utils/orderCode.js'
import { useAsyncData } from './useAsyncData.js'

const CODE_PARAM = 'codigo'

/**
 * Seguimiento del pedido cuyo código está en la URL (?codigo=LC-7KQ2MX), así el enlace se puede compartir.
 * @returns {{ code: string, search: (input: string) => boolean, tracking: import('../services/trackingService.js').Tracking | null, searched: boolean, loading: boolean, error: Error | null, reload: () => Promise<void> }}
 */
export function useTracking() {
  const [params, setParams] = useSearchParams()
  const code = normalizeOrderCode(params.get(CODE_PARAM) ?? '')
  const loader = useCallback(() => (code ? getTracking(code) : Promise.resolve(null)), [code])
  const { data, loading, error, reload } = useAsyncData(`tracking:${code}`, loader)

  /**
   * Busca un código. Si es el mismo que ya está en pantalla, vuelve a consultar por si cambió el estado.
   * Devuelve false si no tiene el formato de un código de pedido.
   */
  const search = (input) => {
    const normalized = normalizeOrderCode(input)
    if (!normalized) return false
    if (normalized === code) reload()
    else setParams({ [CODE_PARAM]: normalized })
    return true
  }

  return { code, search, tracking: data, searched: Boolean(code) && !loading, loading: Boolean(code) && loading, error, reload }
}
