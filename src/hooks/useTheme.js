import { useState } from 'react'
import { applyTheme, getCurrentTheme, saveTheme, THEMES } from '../utils/theme.js'

/**
 * Tema claro u oscuro elegido por el usuario, guardado entre visitas.
 * El valor inicial lo deja el script de index.html en <html data-theme>, así no hay destello al cargar.
 * @returns {{ theme: 'dark' | 'light', isLight: boolean, toggleTheme: () => void }}
 */
export function useTheme() {
  const [theme, setTheme] = useState(getCurrentTheme)

  const toggleTheme = () => {
    const next = theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT
    applyTheme(next)
    saveTheme(next)
    setTheme(next)
  }

  return { theme, isLight: theme === THEMES.LIGHT, toggleTheme }
}
