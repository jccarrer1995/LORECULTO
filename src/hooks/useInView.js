import { useEffect, useState } from 'react'

/**
 * Indica si un elemento está a la vista. Se conecta con `ref={setNode}`.
 * Mientras no hay elemento se considera visible, para no mostrar nada de más al cargar.
 * @returns {{ setNode: (node: Element | null) => void, node: Element | null, inView: boolean }}
 */
export function useInView() {
  const [node, setNode] = useState(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  return { setNode, node, inView }
}
