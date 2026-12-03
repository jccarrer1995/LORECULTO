const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

/**
 * URL optimizada de una imagen de Cloudinary.
 * f_auto y q_auto eligen el formato (WebP/AVIF) y la calidad según el navegador.
 * Con crop 'fill', g_auto centra el recorte en lo importante de la foto (modelo y prenda).
 * @param {string} publicId  public_id guardado en Firestore
 * @param {{ width?: number, height?: number, aspectRatio?: string, crop?: string }} [opts]
 */
export function imageUrl(publicId, { width, height, aspectRatio, crop = 'fill' } = {}) {
  const parts = ['f_auto', 'q_auto']
  if (width || height || aspectRatio) {
    parts.push(`c_${crop}`)
    if (crop === 'fill') parts.push('g_auto')
    if (aspectRatio) parts.push(`ar_${aspectRatio}`)
    if (width) parts.push(`w_${width}`)
    if (height) parts.push(`h_${height}`)
  }
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${parts.join(',')}/${publicId}`
}

/** srcset para imágenes responsive. */
export function imageSrcSet(publicId, widths = [400, 800, 1200], opts = {}) {
  return widths.map((w) => `${imageUrl(publicId, { ...opts, width: w })} ${w}w`).join(', ')
}

const MAX_BYTES = 10 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * Sube un mockup con el upload preset unsigned. Devuelve el public_id.
 * El preset ya fija la carpeta, los formatos y el tamaño máximo en Cloudinary;
 * esta validación evita subidas inútiles desde el panel.
 */
export async function uploadMockup(file) {
  if (!ALLOWED_TYPES.includes(file.type)) throw new Error('Formato no permitido: usa JPG, PNG o WebP.')
  if (file.size > MAX_BYTES) throw new Error('La imagen pesa más de 10 MB.')

  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', UPLOAD_PRESET)

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.error?.message ?? 'No se pudo subir la imagen.')
  return data.public_id
}
