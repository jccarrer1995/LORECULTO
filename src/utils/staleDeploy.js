const LAST_RELOAD_KEY = 'loreculto:stale-reload'
const MIN_RELOAD_INTERVAL_MS = 10_000

/**
 * Tras un despliegue, una pestaña abierta con la versión anterior pide archivos de página que ya no existen.
 * Vite avisa con el evento `vite:preloadError`: se recarga una vez para traer la versión nueva.
 * Si vuelve a fallar enseguida (sin conexión, error real), no recarga otra vez y deja ver el error.
 */
export function reloadOnStaleDeploy() {
  window.addEventListener('vite:preloadError', (event) => {
    const lastReload = Number(sessionStorage.getItem(LAST_RELOAD_KEY) ?? 0)
    if (Date.now() - lastReload < MIN_RELOAD_INTERVAL_MS) return

    event.preventDefault()
    sessionStorage.setItem(LAST_RELOAD_KEY, String(Date.now()))
    window.location.reload()
  })
}
