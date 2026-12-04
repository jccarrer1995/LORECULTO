/**
 * Reemplaza en el index.html generado por Vite las etiquetas que leen WhatsApp, Facebook e Instagram.
 * Solo cambia el contenido de etiquetas que ya existen en index.html.
 */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (char) => ESCAPES[char])
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Cambia el atributo content de <meta {attr}="{key}" ...>. */
function setMeta(html, attr, key, value) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${escapeRegExp(key)}"\\s+content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`index.html no tiene <meta ${attr}="${key}">`)
  return html.replace(pattern, (_, start, end) => `${start}${escapeHtml(value)}${end}`)
}

const setLink = (html, rel, href) =>
  html.replace(new RegExp(`(<link\\s+rel="${rel}"\\s+href=")[^"]*(")`), (_, start, end) => `${start}${escapeHtml(href)}${end}`)

/** Los reemplazos usan funciones para que un "$25" del texto no se lea como referencia de la expresión regular. */
const setTitle = (html, title) => html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)

/**
 * HTML de una ficha con su propia vista previa al compartir.
 * @param {string} template  dist/index.html
 * @param {{ url: string, title: string, description: string, image: string, imageAlt: string }} preview
 * @returns {string}
 */
export function buildPreviewHtml(template, { url, title, description, image, imageAlt }) {
  const metas = [
    ['name', 'description', description],
    ['property', 'og:type', 'product'],
    ['property', 'og:url', url],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:image', image],
    ['property', 'og:image:alt', imageAlt],
  ]
  const withMetas = metas.reduce((html, [attr, key, value]) => setMeta(html, attr, key, value), template)
  return setTitle(setLink(withMetas, 'canonical', url), title)
}
