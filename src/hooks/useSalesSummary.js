import { useState } from 'react'
import { getOrders } from '../services/orderService.js'
import { COLORS, ORDER_CHANNEL_LABELS, SHIPPING_ZONES } from '../utils/constants.js'
import {
  SALES_PERIODS,
  getPendingWork,
  getSalesSince,
  getWeeklySales,
  rankItems,
  rankOrders,
  summarizeSales,
} from '../utils/salesStats.js'
import { useAsyncData } from './useAsyncData.js'

const TOP_DESIGNS = 5

/** Cómo agrupar las camisetas vendidas en cada ranking: [clave, texto]. */
const ITEM_GROUPS = {
  designs: ({ disenoId, disenoNombre }) => [disenoId, disenoNombre],
  sizes: ({ talla }) => [talla, talla],
  colors: ({ color }) => [color, COLORS[color] ?? color],
  garments: ({ prenda, prendaNombre }) => [prenda, prendaNombre ?? prenda],
}

const buildRankings = (sales) => ({
  designs: rankItems(sales, ITEM_GROUPS.designs, TOP_DESIGNS),
  sizes: rankItems(sales, ITEM_GROUPS.sizes),
  colors: rankItems(sales, ITEM_GROUPS.colors),
  garments: rankItems(sales, ITEM_GROUPS.garments),
  channels: rankOrders(sales, 'canal', ORDER_CHANNEL_LABELS),
  zones: rankOrders(sales, 'zonaEnvio', SHIPPING_ZONES),
})

/**
 * Datos del Resumen del panel: pendientes, ventas del periodo elegido, semanas y rankings.
 * Usa los mismos pedidos (y la misma caché) que la sección Pedidos.
 */
export function useSalesSummary() {
  const { data, ready, loading, error, reload } = useAsyncData('admin:orders', getOrders)
  const [period, setPeriod] = useState('7d')
  const orders = data ?? []
  const now = new Date()
  const sales = getSalesSince(orders, SALES_PERIODS[period].start(now))

  return {
    period,
    setPeriod,
    pending: getPendingWork(orders),
    summary: summarizeSales(sales),
    weekly: getWeeklySales(orders, now),
    rankings: buildRankings(sales),
    ready,
    loading,
    error,
    reload,
  }
}
