import logoSquare from '../assets/brand/logo-square.webp'
import logoWide from '../assets/brand/logo-wide.webp'

const LOGOS = {
  square: { src: logoSquare, width: 1254, height: 1254 },
  wide: { src: logoWide, width: 1774, height: 887 },
}

/**
 * Logo oficial de LoreCulto.
 * @param {{ variant?: 'square' | 'wide', className?: string, priority?: boolean }} props
 */
export default function BrandLogo({ variant = 'wide', className = '', priority = false }) {
  const { src, width, height } = LOGOS[variant]

  return (
    <img
      src={src}
      width={width}
      height={height}
      alt="LoreCulto, ropa con memes"
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
