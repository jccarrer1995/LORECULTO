import { useState } from 'react'
import { ValidationError } from '../utils/validation.js'

/**
 * Estado de envío de un formulario: errores por campo y mensaje general.
 * @param {(values: Record<string, any>) => Promise<unknown>} onSave
 * @returns {{ errors: Record<string, string>, saving: boolean, formError: string, submit: (values: Record<string, any>) => Promise<boolean> }}
 */
export function useFormSubmit(onSave) {
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')

  const submit = async (values) => {
    setSaving(true)
    setErrors({})
    setFormError('')
    try {
      await onSave(values)
      return true
    } catch (error) {
      const isValidation = error instanceof ValidationError
      setErrors(isValidation ? error.errors : {})
      setFormError(isValidation ? error.message : 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.')
      return false
    } finally {
      setSaving(false)
    }
  }

  return { errors, saving, formError, submit }
}
