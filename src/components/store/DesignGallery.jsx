import { useState } from 'react'
import { imageSrcSet, imageUrl } from '../../lib/cloudinary.js'

const MAIN_IMAGE = { aspectRatio: '4:5' }
const MAIN_WIDTHS = [480, 720, 960, 1200]

/**
 * Galería de mockups de la combinación elegida. Se reinicia con `key` al cambiar de prenda o color.
 * @param {{ images: string[], name: string }} props
 */
export default function DesignGallery({ images, name }) {
  const [current, setCurrent] = useState(0)
  const publicId = images[current] ?? images[0]

  if (!publicId) return <div className="aspect-4/5 rounded-2xl bg-panel" aria-hidden />

  return (
    <div className="space-y-3">
      <img
        src={imageUrl(publicId, { ...MAIN_IMAGE, width: 960 })}
        srcSet={imageSrcSet(publicId, MAIN_WIDTHS, MAIN_IMAGE)}
        sizes="(min-width: 768px) 50vw, 100vw"
        alt={`Camiseta ${name}`}
        width={960}
        height={1200}
        fetchPriority="high"
        className="aspect-4/5 w-full rounded-2xl bg-panel object-cover"
      />
      {images.length > 1 && (
        <ul className="flex gap-2">
          {images.map((id, index) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Ver imagen ${index + 1} de ${images.length}`}
                aria-current={index === current}
                className={`overflow-hidden rounded-lg ring-2 ${index === current ? 'ring-culto' : 'ring-transparent'}`}
              >
                <img
                  src={imageUrl(id, { ...MAIN_IMAGE, width: 128 })}
                  alt=""
                  width={64}
                  height={80}
                  loading="lazy"
                  className="h-20 w-16 object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
