import { useTheme } from '../../hooks/useTheme.js'

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'size-5',
  'aria-hidden': true,
}

const SunIcon = (
  <svg {...ICON_PROPS}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
  </svg>
)

const MoonIcon = (
  <svg {...ICON_PROPS}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

/**
 * Botón para alternar entre fondo oscuro y claro. Muestra el ícono del tema al que se cambiará.
 * @param {{ className?: string }} props
 */
export default function ThemeToggle({ className = '' }) {
  const { isLight, toggleTheme } = useTheme()
  const label = isLight ? 'Cambiar a fondo oscuro' : 'Cambiar a fondo claro'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`grid size-8 shrink-0 sm:size-9 place-items-center rounded-full border border-line text-bone/70 transition-colors hover:bg-line hover:text-bone ${className}`}
    >
      {isLight ? MoonIcon : SunIcon}
    </button>
  )
}
