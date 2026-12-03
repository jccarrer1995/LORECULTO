import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useState } from 'react'
import { useGallery } from '../../hooks/useGallery.js'
import { useSwipe } from '../../hooks/useSwipe.js'
import { imageSrcSet, imageUrl } from '../../lib/cloudinary.js'
import IconButton from '../ui/IconButton.jsx'
import GalleryLightbox from './GalleryLightbox.jsx'

const MAIN_IMAGE = { aspectRatio: '4:5' }
const MAIN_WIDTHS = [480, 720, 960, 1200]

function Thumbnails({ images, current, onSelect }) {
  return (
    <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
      {images.map((id, index) => (
        <li key={id} className="shrink-0">
          <button
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Ver imagen ${index + 1} de ${images.length}`}
            aria-current={index === current}
            className={`overflow-hidden rounded-lg ring-2 transition ${index === current ? 'ring-culto' : 'ring-transparent opacity-70 hover:opacity-100'}`}
          >
            <img src={imageUrl(id, { ...MAIN_IMAGE, width: 128 })} alt="" width={64} height={80} loading="lazy" className="h-20 w-16 object-cover" />
          </button>
        </li>
      ))}
    </ul>
  )
}

function SlideControls({ gallery, total }) {
  return (
    <>
      <IconButton label="Imagen anterior" onClick={gallery.previous} className="absolute top-1/2 left-3 -translate-y-1/2">
        <ChevronLeft className="size-6" aria-hidden />
      </IconButton>
      <IconButton label="Imagen siguiente" onClick={gallery.next} className="absolute top-1/2 right-3 -translate-y-1/2">
        <ChevronRight className="size-6" aria-hidden />
      </IconButton>
      <p className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-bone backdrop-blur">
        {gallery.current + 1} / {total}
      </p>
    </>
  )
}

/**
 * Galería de mockups de la combinación elegida: flechas, miniaturas, deslizar en móvil y vista ampliada al tocar.
 * Se reinicia con `key` al cambiar de prenda o color.
 * @param {{ images: string[], name: string }} props
 */
export default function DesignGallery({ images, name }) {
  const gallery = useGallery(images.length)
  const swipe = useSwipe({ onSwipeLeft: gallery.next, onSwipeRight: gallery.previous })
  const [zoomOpen, setZoomOpen] = useState(false)
  const publicId = images[gallery.current]
  const hasMany = images.length > 1

  if (!publicId) return <div className="aspect-4/5 rounded-2xl bg-panel" aria-hidden />

  return (
    <div className="space-y-3">
      <div className="relative" {...(hasMany ? swipe : {})}>
        <button type="button" onClick={() => setZoomOpen(true)} aria-label="Ampliar imagen" className="group block w-full cursor-zoom-in">
          <img
            src={imageUrl(publicId, { ...MAIN_IMAGE, width: 960 })}
            srcSet={imageSrcSet(publicId, MAIN_WIDTHS, MAIN_IMAGE)}
            sizes="(min-width: 768px) 50vw, 100vw"
            alt={`Camiseta ${name}, imagen ${gallery.current + 1} de ${images.length}`}
            width={960}
            height={1200}
            fetchPriority="high"
            className="aspect-4/5 w-full rounded-2xl bg-panel object-cover"
          />
          <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ink/70 text-bone opacity-80 backdrop-blur transition group-hover:opacity-100">
            <Expand className="size-5" aria-hidden />
          </span>
        </button>
        {hasMany && <SlideControls gallery={gallery} total={images.length} />}
      </div>
      {hasMany && <Thumbnails images={images} current={gallery.current} onSelect={gallery.goTo} />}
      {zoomOpen && <GalleryLightbox images={images} name={name} gallery={gallery} onClose={() => setZoomOpen(false)} />}
    </div>
  )
}
