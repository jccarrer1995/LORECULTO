const VARIANTS = {
  primary: 'bg-culto text-white hover:brightness-110',
  secondary: 'border border-line text-bone hover:bg-line',
  ghost: 'text-bone/60 hover:text-bone',
}

const SIZES = {
  lg: 'px-6 py-3 text-base',
  md: 'px-5 py-2 text-sm',
  sm: 'px-3 py-1 text-xs',
  /** Encabezado de la tienda: más angosto en móvil para que quepa el menú. */
  nav: 'px-3 py-2 text-sm sm:px-4',
}

/**
 * Clases de un botón de la marca. Sirve también para enlaces con aspecto de botón.
 * @param {{ variant?: keyof VARIANTS, size?: keyof SIZES, className?: string }} [options]
 * @returns {string}
 */
export const buttonClass = ({ variant = 'primary', size = 'md', className = '' } = {}) =>
  `inline-block whitespace-nowrap rounded-full font-bold transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`
