import { useRef } from 'react'

/** Distancia horizontal mínima (px) para contar un deslizamiento y no un toque. */
const MIN_SWIPE_DISTANCE = 40

/**
 * Detecta deslizamientos horizontales con el dedo. Devuelve los manejadores para el elemento.
 * @param {{ onSwipeLeft: () => void, onSwipeRight: () => void }} handlers
 * @returns {{ onTouchStart: (event: TouchEvent) => void, onTouchEnd: (event: TouchEvent) => void }}
 */
export function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const start = useRef(null)

  return {
    onTouchStart: (event) => {
      const touch = event.touches[0]
      start.current = { x: touch.clientX, y: touch.clientY }
    },
    onTouchEnd: (event) => {
      if (!start.current) return
      const touch = event.changedTouches[0]
      const deltaX = touch.clientX - start.current.x
      const deltaY = touch.clientY - start.current.y
      start.current = null
      // Si el gesto es más vertical que horizontal, es scroll de la página.
      if (Math.abs(deltaX) < MIN_SWIPE_DISTANCE || Math.abs(deltaX) < Math.abs(deltaY)) return
      if (deltaX < 0) onSwipeLeft()
      else onSwipeRight()
    },
  }
}
