import { useEffect, useState } from 'react'

/** El primer cambio llega antes para que se note que la imagen reacciona. En táctil, casi al instante. */
const FIRST_DELAY_MS = { hover: 600, touch: 200 }
const SLIDE_DELAY_MS = { hover: 2000, touch: 1400 }

const prefersReducedMotion = () => globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Pasa las imágenes de una tarjeta. No avanza hasta que la siguiente haya cargado.
 * - Mouse: en bucle mientras el cursor está encima; al salir vuelve a la primera.
 * - Táctil: al tocar (o deslizar) da una vuelta completa y termina en la primera, aunque se levante
 *   el dedo: mantenerlo presionado taparía la foto y abriría el menú del navegador.
 * `step` cuenta los cambios de la reproducción actual (0 = en reposo).
 * @param {number} count  cantidad de imágenes
 * @returns {{ index: number, step: number, started: boolean, markLoaded: (index: number) => void, pointerHandlers: { onPointerEnter: (event: PointerEvent) => void, onPointerLeave: (event: PointerEvent) => void } }}
 */
export function useCardSlideshow(count) {
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState(null)
  const [started, setStarted] = useState(false)
  const [loaded, setLoaded] = useState(() => new Set([0]))

  const isTourDone = mode === 'touch' && step >= count
  const canAdvance = mode !== null && !isTourDone && count > 1 && loaded.has((step + 1) % count)

  useEffect(() => {
    if (!canAdvance) return undefined
    const delays = step === 0 ? FIRST_DELAY_MS : SLIDE_DELAY_MS
    const timer = setTimeout(() => setStep(step + 1), delays[mode])
    return () => clearTimeout(timer)
  }, [canAdvance, mode, step])

  return {
    index: count > 0 ? step % count : 0,
    step,
    started,
    markLoaded: (loadedIndex) => setLoaded((current) => new Set(current).add(loadedIndex)),
    pointerHandlers: {
      onPointerEnter: (event) => {
        if (prefersReducedMotion()) return
        setStarted(true)
        setMode(event.pointerType === 'touch' ? 'touch' : 'hover')
        if (isTourDone) setStep(0)
      },
      onPointerLeave: (event) => {
        if (event.pointerType === 'touch') return
        setMode(null)
        setStep(0)
      },
    },
  }
}
