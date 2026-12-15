import { useRef } from 'react'

/** Flechas del teclado: mueven la pestaña elegida a la anterior o la siguiente, en bucle. */
const ARROW_STEP = { ArrowLeft: -1, ArrowRight: 1 }

/**
 * Pestañas internas de una página. Los paneles los pinta la página con <TabPanel>.
 * @param {{ label: string, tabs: Array<{ id: string, label: string }>, value: string, onChange: (id: string) => void, idPrefix: string }} props
 *   label: nombre del grupo para lectores de pantalla
 */
export default function Tabs({ label, tabs, value, onChange, idPrefix }) {
  const listRef = useRef(null)

  const handleKeyDown = (event) => {
    const step = ARROW_STEP[event.key]
    if (!step) return
    const index = tabs.findIndex(({ id }) => id === value)
    const next = tabs[(index + step + tabs.length) % tabs.length]
    onChange(next.id)
    listRef.current?.querySelector(`#${idPrefix}-tab-${next.id}`)?.focus()
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
      className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl border border-line bg-panel p-1 sm:inline-grid"
    >
      {tabs.map(({ id, label: tabLabel }) => {
        const selected = id === value
        return (
          <button
            key={id}
            id={`${idPrefix}-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors sm:px-5 ${
              selected ? 'bg-culto text-white' : 'text-bone/70 hover:bg-line hover:text-bone'
            }`}
          >
            {tabLabel}
          </button>
        )
      })}
    </div>
  )
}

/**
 * Contenido de una pestaña. Las ocultas siguen montadas para no perder lo que se esté editando.
 * @param {{ id: string, value: string, idPrefix: string, children: import('react').ReactNode }} props
 */
export function TabPanel({ id, value, idPrefix, children }) {
  return (
    <div
      id={`${idPrefix}-panel-${id}`}
      role="tabpanel"
      aria-labelledby={`${idPrefix}-tab-${id}`}
      hidden={id !== value}
      className="space-y-6"
    >
      {children}
    </div>
  )
}
