import { useState } from 'react'
import { uploadMockup } from '../lib/cloudinary.js'

/**
 * Lista con el elemento `index` movido una posición (-1 izquierda, +1 derecha). Fuera de rango, la deja igual.
 * @param {string[]} list
 * @param {number} index
 * @param {number} direction
 * @returns {string[]}
 */
function moveItem(list, index, direction) {
  const target = index + direction
  if (target < 0 || target >= list.length) return list
  const next = [...list]
  ;[next[index], next[target]] = [next[target], next[index]]
  return next
}

/**
 * Sube, quita y ordena los mockups de un diseño, agrupados por combinación 'prenda_color'.
 * La primera imagen de cada combinación es la principal (portada en el catálogo).
 * @param {(update: (mockups: Record<string, string[]>) => Record<string, string[]>) => void} onChange
 *   recibe una función para aplicar el cambio sobre el estado más reciente
 * @returns {{ uploading: Record<string, boolean>, uploadError: string, addFiles: (key: string, files: File[]) => Promise<void>, remove: (key: string, publicId: string) => void, move: (key: string, index: number, direction: number) => void }}
 */
export function useMockupUploads(onChange) {
  const [uploading, setUploading] = useState({})
  const [uploadError, setUploadError] = useState('')

  const updateList = (key, change) => onChange((mockups) => ({ ...mockups, [key]: change(mockups[key] ?? []) }))

  const addFiles = async (key, files) => {
    setUploadError('')
    setUploading((current) => ({ ...current, [key]: true }))
    try {
      for (const file of files) {
        const publicId = await uploadMockup(file)
        updateList(key, (list) => [...list, publicId])
      }
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setUploading((current) => ({ ...current, [key]: false }))
    }
  }

  return {
    uploading,
    uploadError,
    addFiles,
    remove: (key, publicId) => updateList(key, (list) => list.filter((id) => id !== publicId)),
    move: (key, index, direction) => updateList(key, (list) => moveItem(list, index, direction)),
  }
}
