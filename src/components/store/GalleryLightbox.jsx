import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useSwipe } from '../../hooks/useSwipe.js'
import { imageSrcSet, imageUrl } from '../../lib/cloudinary.js'
import IconButton from '../ui/IconButton.jsx'

/** Imagen completa, sin recorte, para ver detalles (c_limit respeta la proporción original). */
const FULL_IMAGE = { crop: 'limit' }
const FULL_WIDTHS = [800, 1200, 1600, 2000]

const KEY_ACTIONS = { ArrowLeft: 'previous', ArrowRight: 'next' }

/**
 * Vista a pantalla completa de las imágenes de un diseño. Esc o tocar fuera de la foto la cierra.
 * Usa <dialog> nativo: bloquea el fondo y devuelve el foco al cerrar.
 * @param {{ images: string[], name: string, gallery: ReturnType<typeof import('../../hooks/useGallery.js').useGallery>, onClose: () => void }} props
 */
export default function GalleryLightbox({ images, name, gallery, onClose }) {
  const dialogRef = useRef(null)
  const swipe = useSwipe({ onSwipeLeft: gallery.next, onSwipeRight: gallery.previous })
  const publicId = images[gallery.current]
  const hasMany = images.length > 1

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  const handleKeyDown = (event) => {
    const action = hasMany && KEY_ACTIONS[event.key]
    if (action) gallery[action]()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}
      aria-label={`Fotos de ${name}`}
      className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-4 backdrop:bg-ink/95 sm:p-10"
    >
      <div className="pointer-events-none grid h-full place-items-center" {...swipe}>
        <img
          src={imageUrl(publicId, { ...FULL_IMAGE, width: 1600 })}
          srcSet={imageSrcSet(publicId, FULL_WIDTHS, FULL_IMAGE)}
          sizes="100vw"
          alt={`Camiseta ${name}, imagen ${gallery.current + 1} de ${images.length}`}
          className="pointer-events-auto max-h-full max-w-full rounded-2xl object-contain"
        />
      </div>
      <IconButton label="Cerrar" onClick={() => dialogRef.current.close()} className="absolute top-4 right-4">
        <X className="size-5" aria-hidden />
      </IconButton>
      {hasMany && (
        <>
          <IconButton label="Imagen anterior" onClick={gallery.previous} className="absolute top-1/2 left-4 -translate-y-1/2">
            <ChevronLeft className="size-6" aria-hidden />
          </IconButton>
          <IconButton label="Imagen siguiente" onClick={gallery.next} className="absolute top-1/2 right-4 -translate-y-1/2">
            <ChevronRight className="size-6" aria-hidden />
          </IconButton>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1 text-sm text-bone">
            {gallery.current + 1} / {images.length}
          </p>
        </>
      )}
    </dialog>
  )
}
