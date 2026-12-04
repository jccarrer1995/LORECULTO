import { useState } from 'react'
import { useFormSubmit } from './useFormSubmit.js'

/**
 * Formulario de configuración que parte de los datos guardados: mientras no se edite, muestra lo guardado.
 * @template {Record<string, any>} T
 * @param {T | null} saved  valores guardados (null mientras cargan)
 * @param {(values: T) => Promise<unknown>} save
 */
export function useSettingsForm(saved, save) {
  const [draft, setDraft] = useState(null)
  const [done, setDone] = useState(false)
  const { errors, saving, formError, submit } = useFormSubmit(save)
  const values = draft ?? saved

  /** Cambia un campo del formulario. */
  const setField = (name, value) => {
    setDone(false)
    setDraft({ ...values, [name]: value })
  }

  const handleSubmit = async () => {
    setDone(false)
    if (await submit(values)) {
      setDraft(null)
      setDone(true)
    }
  }

  return { values, setField, errors, saving, formError, saved: done, dirty: draft !== null, handleSubmit }
}
