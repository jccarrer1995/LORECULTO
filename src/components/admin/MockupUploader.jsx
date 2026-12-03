import { useMockupUploads } from '../../hooks/useMockupUploads.js'
import { imageUrl } from '../../lib/cloudinary.js'

const ACCEPT = 'image/jpeg,image/png,image/webp'

function MockupThumb({ publicId, onRemove }) {
  return (
    <li className="relative">
      <img
        src={imageUrl(publicId, { width: 160, height: 200 })}
        alt=""
        width={80}
        height={100}
        loading="lazy"
        className="h-25 w-20 rounded-lg border border-line object-cover"
      />
      <button
        type="button"
        onClick={onRemove}
        aria-label="Quitar mockup"
        className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-ink text-xs font-bold ring-1 ring-line hover:text-crown"
      >
        ×
      </button>
    </li>
  )
}

/**
 * Mockups por combinación prenda × color. Sube a Cloudinary con el preset unsigned.
 * @param {{ combos: Array<{ key: string, label: string }>, mockups: Record<string, string[]>, onChange: (update: (mockups: Record<string, string[]>) => Record<string, string[]>) => void, error?: string }} props
 */
export default function MockupUploader({ combos, mockups, onChange, error }) {
  const { uploading, uploadError, addFiles, remove } = useMockupUploads(onChange)

  if (combos.length === 0) {
    return <p className="text-sm text-bone/50">Elige prendas y colores para subir sus mockups.</p>
  }

  return (
    <div className="space-y-4">
      {combos.map(({ key, label }) => (
        <div key={key} className="space-y-2 rounded-xl border border-line p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold">{label}</p>
            <label className="cursor-pointer rounded-full border border-line px-3 py-1 text-xs font-bold hover:bg-line">
              {uploading[key] ? 'Subiendo…' : 'Agregar imágenes'}
              <input
                type="file"
                accept={ACCEPT}
                multiple
                disabled={uploading[key]}
                className="sr-only"
                onChange={(event) => {
                  addFiles(key, [...event.target.files])
                  event.target.value = ''
                }}
              />
            </label>
          </div>
          <ul className="flex flex-wrap gap-3">
            {(mockups[key] ?? []).map((publicId) => (
              <MockupThumb key={publicId} publicId={publicId} onRemove={() => remove(key, publicId)} />
            ))}
          </ul>
        </div>
      ))}
      {(uploadError || error) && (
        <p role="alert" className="text-xs font-semibold text-crown">
          {uploadError || error}
        </p>
      )}
    </div>
  )
}
