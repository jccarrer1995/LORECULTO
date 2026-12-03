import { useState } from 'react'
import { uploadMockup } from '../lib/cloudinary.js'

/**
 * Sube y quita mockups de un diseño, agrupados por combinación 'prenda_color'.
 * @param {(update: (mockups: Record<string, string[]>) => Record<string, string[]>) => void} onChange
 *   recibe una función para aplicar el cambio sobre el estado más reciente
 * @returns {{ uploading: Record<string, boolean>, uploadError: string, addFiles: (key: string, files: File[]) => Promise<void>, remove: (key: string, publicId: string) => void }}
 */
export function useMockupUploads(onChange) {
  const [uploading, setUploading] = useState({})
  const [uploadError, setUploadError] = useState('')

  const append = (key, publicId) =>
    onChange((mockups) => ({ ...mockups, [key]: [...(mockups[key] ?? []), publicId] }))

  const addFiles = async (key, files) => {
    setUploadError('')
    setUploading((current) => ({ ...current, [key]: true }))
    try {
      for (const file of files) append(key, await uploadMockup(file))
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setUploading((current) => ({ ...current, [key]: false }))
    }
  }

  const remove = (key, publicId) =>
    onChange((mockups) => ({ ...mockups, [key]: (mockups[key] ?? []).filter((id) => id !== publicId) }))

  return { uploading, uploadError, addFiles, remove }
}
