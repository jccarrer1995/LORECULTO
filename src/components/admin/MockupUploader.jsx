import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useMockupUploads } from '../../hooks/useMockupUploads.js'
import { imageUrl } from '../../lib/cloudinary.js'

const ACCEPT = 'image/jpeg,image/png,image/webp'
const SMALL_BUTTON =
  'grid size-6 place-items-center rounded-full bg-ink ring-1 ring-line hover:text-culto-light disabled:pointer-events-none disabled:opacity-30'

function MockupThumb({ publicId, index, total, onMove, onRemove }) {
  return (
    <li className="space-y-1">
      <div className="relative">
        <img
          src={imageUrl(publicId, { width: 160, height: 200 })}
          alt=""
          width={80}
          height={100}
          loading="lazy"
          className="h-25 w-20 rounded-lg border border-line object-cover"
        />
        {index === 0 && (
          <span className="absolute bottom-1 left-1 rounded-full bg-culto px-1.5 text-[10px] font-bold text-white">Portada</span>
        )}
        <button type="button" onClick={onRemove} aria-label={`Quitar imagen ${index + 1}`} className={`absolute -top-2 -right-2 ${SMALL_BUTTON} hover:text-crown`}>
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
      <div className="flex justify-center gap-1">
        <button type="button" onClick={() => onMove(-1)} disabled={index === 0} aria-label={`Mover imagen ${index + 1} a la izquierda`} className={SMALL_BUTTON}>
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <button type="button" onClick={() => onMove(1)} disabled={index === total - 1} aria-label={`Mover imagen ${index + 1} a la derecha`} className={SMALL_BUTTON}>
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </li>
  )
}

function UploadButton({ busy, onFiles }) {
  return (
    <label className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-bold hover:bg-line">
      {busy ? 'Subiendo…' : 'Agregar imágenes'}
      <input
        type="file"
        accept={ACCEPT}
        multiple
        disabled={busy}
        className="sr-only"
        onChange={(event) => {
          onFiles([...event.target.files])
          event.target.value = ''
        }}
      />
    </label>
  )
}

/**
 * Mockups por combinación prenda × color (frente, espalda, detalle…). Sube a Cloudinary con el preset unsigned.
 * La primera imagen es la portada; las flechas cambian el orden en que se ven en la ficha.
 * @param {{ combos: Array<{ key: string, label: string }>, mockups: Record<string, string[]>, onChange: (update: (mockups: Record<string, string[]>) => Record<string, string[]>) => void, error?: string }} props
 */
export default function MockupUploader({ combos, mockups, onChange, error }) {
  const { uploading, uploadError, addFiles, remove, move } = useMockupUploads(onChange)

  if (combos.length === 0) {
    return <p className="text-sm text-bone/50">Elige prendas y colores para subir sus mockups.</p>
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-bone/50">
        Puedes subir varias fotos por combinación (frente, espalda, detalle). La primera es la portada; usa las flechas
        para ordenarlas. Un color sin fotos no se ofrece en la tienda.
      </p>
      {combos.map(({ key, label }) => {
        const images = mockups[key] ?? []
        return (
          <div key={key} className="space-y-3 rounded-xl border border-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold">
                {label} <span className="font-normal text-bone/50">· {images.length} foto{images.length === 1 ? '' : 's'}</span>
              </p>
              <UploadButton busy={uploading[key]} onFiles={(files) => addFiles(key, files)} />
            </div>
            <ul className="flex flex-wrap gap-3">
              {images.map((publicId, index) => (
                <MockupThumb
                  key={publicId}
                  publicId={publicId}
                  index={index}
                  total={images.length}
                  onMove={(direction) => move(key, index, direction)}
                  onRemove={() => remove(key, publicId)}
                />
              ))}
            </ul>
          </div>
        )
      })}
      {(uploadError || error) && (
        <p role="alert" className="text-xs font-semibold text-crown">
          {uploadError || error}
        </p>
      )}
    </div>
  )
}
