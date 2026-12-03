/** Clave en localStorage. index.html usa la misma clave en su script inicial: si cambia aquí, cambiarla allá. */
export const THEME_STORAGE_KEY = 'loreculto:theme'

export const THEMES = Object.freeze({ DARK: 'dark', LIGHT: 'light' })

/** Color de la barra del navegador en móvil para cada tema (igual a --color-ink). */
const THEME_COLORS = Object.freeze({ dark: '#0a0a0a', light: '#faf7f2' })

/**
 * Tema aplicado actualmente en el documento.
 * @returns {'dark' | 'light'}
 */
export const getCurrentTheme = () =>
  document.documentElement.dataset.theme === THEMES.LIGHT ? THEMES.LIGHT : THEMES.DARK

/**
 * Aplica el tema al documento y a la barra del navegador.
 * @param {'dark' | 'light'} theme
 */
export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
}

/**
 * Guarda la elección del usuario. Si el navegador bloquea localStorage (modo privado), solo dura la visita.
 * @param {'dark' | 'light'} theme
 */
export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Sin almacenamiento disponible: el tema sigue aplicado en esta visita.
  }
}
