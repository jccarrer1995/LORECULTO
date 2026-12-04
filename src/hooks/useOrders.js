import { useState } from 'react'
import { getOrders, updateOrderCustomer, updateOrderStatus } from '../services/orderService.js'
import { ORDER_STATUS } from '../utils/constants.js'
import { countByStatus } from '../utils/orderStatus.js'
import { useAsyncData } from './useAsyncData.js'

/**
 * Pedidos del panel filtrados por estado, con las acciones para avanzarlos, cancelarlos y completar datos.
 * Por defecto muestra los pendientes de pago, que son los que requieren atención primero.
 */
export function useOrders() {
  const { data, ready, loading, error, reload, mutate } = useAsyncData('admin:orders', getOrders)
  const [status, setStatus] = useState(ORDER_STATUS.PENDING_PAYMENT)
  const orders = data ?? []

  return {
    orders: orders.filter(({ estado }) => estado === status),
    counts: countByStatus(orders),
    status,
    setStatus,
    ready,
    loading,
    error,
    reload,
    /** Lleva el pedido al estado indicado. `shipment` solo se usa al marcarlo como enviado. */
    changeStatus: (order, estado, shipment) => mutate(() => updateOrderStatus(order, estado, shipment)),
    saveCustomer: (id, values) => mutate(() => updateOrderCustomer(id, values)),
  }
}
