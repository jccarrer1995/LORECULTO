import { useState } from 'react'

/**
 * Imagen actual de una galería. Avanzar desde la última vuelve a la primera (y al revés).
 * Los pasos usan el estado más reciente, así dos toques rápidos avanzan dos imágenes.
 * @param {number} total  cantidad de imágenes
 * @returns {{ current: number, goTo: (index: number) => void, next: () => void, previous: () => void }}
 */
export function useGallery(total) {
  const [index, setIndex] = useState(0)
  const clamp = (value) => (total > 0 ? Math.min(value, total - 1) : 0)
  const step = (offset) => setIndex((value) => (clamp(value) + offset + total) % total)

  return {
    current: clamp(index),
    goTo: setIndex,
    next: () => step(1),
    previous: () => step(-1),
  }
}
