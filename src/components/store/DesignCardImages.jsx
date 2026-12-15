import { useCardSlideshow } from '../../hooks/useCardSlideshow.js'
import { imageSrcSet, imageUrl } from '../../lib/cloudinary.js'
import { getFilteredMockups } from '../../utils/mockups.js'

const CARD_IMAGE = { aspectRatio: '4:5' }
const CARD_WIDTHS = [300, 450, 600, 900]

/**
 * La imagen que entra aparece encima; la que sale sigue opaca debajo hasta que termina el efecto.
 * Así nunca se trasluce el fondo entre una y otra.
 * GLITCH: cambios durante la reproducción. FADE: regreso tranquilo a la primera al salir el cursor.
 */
const GLITCH = { shown: 'z-10 animate-glitch-in', hidden: 'z-0 opacity-0 transition-opacity delay-400 duration-0' }
const FADE = {
  shown: 'z-10 transition-opacity duration-700 ease-in-out',
  hidden: 'z-0 opacity-0 transition-opacity delay-700 duration-0',
}

const GLITCH_LAYERS = ['bg-culto animate-glitch-culto', 'bg-crown animate-glitch-crown']

const getImageProps = (publicId) => ({
  src: imageUrl(publicId, { ...CARD_IMAGE, width: 600 }),
  srcSet: imageSrcSet(publicId, CARD_WIDTHS, CARD_IMAGE),
  sizes: '(min-width: 768px) 25vw, 50vw',
  width: 600,
  height: 750,
})

/** Franjas de la imagen que entra, teñidas con los colores de la marca. Se borran solas al terminar. */
function GlitchLayers({ publicId }) {
  return GLITCH_LAYERS.map((layerClass) => (
    <div key={layerClass} aria-hidden className={`pointer-events-none absolute inset-0 isolate z-10 ${layerClass}`}>
      <img {...getImageProps(publicId)} alt="" className="size-full object-cover mix-blend-multiply" />
    </div>
  ))
}

/**
 * Imágenes de la tarjeta: al pasar el cursor o tocarlas cambian una tras otra con un glitch corto.
 * Las demás se descargan recién en la primera interacción, para no hacer más pesado el home.
 * @param {{ design: Record<string, any>, filters?: { prenda?: string, color?: string }, priority?: boolean }} props
 */
export default function DesignCardImages({ design, filters, priority = false }) {
  const mockups = getFilteredMockups(design, filters)
  const { index, step, started, markLoaded, pointerHandlers } = useCardSlideshow(mockups.length)
  const rendered = started ? mockups : mockups.slice(0, 1)
  const isGlitching = step > 0
  const effect = isGlitching ? GLITCH : FADE

  return (
    <div
      {...pointerHandlers}
      className="relative isolate aspect-4/5 overflow-hidden transition-transform duration-300 group-hover:scale-105"
    >
      {rendered.map((publicId, position) => (
        <img
          key={publicId}
          {...getImageProps(publicId)}
          alt={position === 0 ? `Camiseta ${design.nombre}` : ''}
          loading={priority || position > 0 ? 'eager' : 'lazy'}
          onLoad={() => markLoaded(position)}
          className={`absolute inset-0 size-full object-cover ${position === index ? effect.shown : effect.hidden}`}
        />
      ))}
      {isGlitching && <GlitchLayers key={step} publicId={mockups[index]} />}
    </div>
  )
}
