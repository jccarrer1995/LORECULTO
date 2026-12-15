import { useState } from 'react'
import { getGarmentColors, getSellableGarments, indexById } from '../utils/catalog.js'
import { getComboMockups, getFirstMockup } from '../utils/mockups.js'

/** Primer valor de la lista si el elegido ya no está disponible (ej. al cambiar de prenda). */
const keepIfAvailable = (value, available, fallback = available[0] ?? '') =>
  available.includes(value) ? value : fallback

/**
 * Selección de prenda, color, talla y cantidad en la ficha de un diseño.
 * Solo se ofrecen las prendas y colores con mockups subidos.
 * Los valores derivados (precio, imágenes, colores posibles) se calculan en render.
 * @param {Record<string, any>} design
 * @param {Array<Record<string, any>>} garments  prendas activas
 * @param {{ prenda?: string, color?: string }} [initial]  prenda y color con que abrir la ficha (ej. los filtros del catálogo)
 */
export function useDesignSelection(design, garments, initial = {}) {
  const garmentOptions = getSellableGarments(design, indexById(garments))
  const [selection, setSelection] = useState({
    garmentId: initial.prenda ?? '',
    color: initial.color ?? '',
    size: '',
    quantity: 1,
  })

  const garment = garmentOptions.find(({ id }) => id === selection.garmentId) ?? garmentOptions[0] ?? null
  const colors = getGarmentColors(design, garment)
  const color = keepIfAvailable(selection.color, colors)
  const sizes = garment?.tallas ?? []
  const size = keepIfAvailable(selection.size, sizes, '')
  const comboMockups = getComboMockups(design, garment?.id, color)

  return {
    garmentOptions,
    colors,
    sizes,
    garment,
    color,
    size,
    quantity: selection.quantity,
    price: garment?.precio ?? null,
    images: comboMockups.length > 0 ? comboMockups : [getFirstMockup(design)].filter(Boolean),
    canAdd: Boolean(garment && color && size),
    /** @param {'garmentId' | 'color' | 'size' | 'quantity'} field */
    select: (field, value) => setSelection((current) => ({ ...current, [field]: value })),
  }
}
