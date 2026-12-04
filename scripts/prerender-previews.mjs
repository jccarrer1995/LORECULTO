/**
 * Después de `vite build`: crea dist/d/{slug}.html para cada diseño publicado, con la foto, el nombre y el precio
 * en las etiquetas Open Graph. WhatsApp no ejecuta JavaScript, así que solo ve lo que trae el HTML.
 * Hosting sirve esos archivos en /d/{slug} (cleanUrls) y la tienda carga igual que siempre encima.
 *
 * Un diseño publicado después del último deploy muestra la vista previa general hasta el siguiente deploy.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import { formatUSD } from '../src/utils/format.js'
import { getFirstMockup } from '../src/utils/mockups.js'
import { createFirestoreReader } from './lib/firestoreRest.mjs'
import { buildPreviewHtml } from './lib/previewHtml.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = new URL('../dist/', import.meta.url)
const DESIGNS_DIR = new URL('d/', DIST)
const REQUIRED_ENV = ['VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_API_KEY', 'VITE_CLOUDINARY_CLOUD_NAME', 'VITE_SITE_URL']

/** Imagen de 1200×630 en JPG (lo que mejor muestran WhatsApp y Facebook), con la camiseta completa y bordes de relleno. */
const previewImage = (cloudName, publicId) =>
  `https://res.cloudinary.com/${cloudName}/image/upload/c_pad,b_auto,w_1200,h_630,q_auto,f_jpg/${publicId}`

/** Diseños que la tienda muestra: visibles, con su drop activo y con al menos un mockup. */
async function loadPublishedDesigns(reader) {
  const [designs, drops, garments] = await Promise.all([
    reader.whereTrue('disenos', 'visible'),
    reader.list('drops'),
    reader.list('prendas'),
  ])
  const activeDrops = new Set(drops.filter(({ activo }) => activo).map(({ id }) => id))
  const prices = new Map(garments.filter(({ activa }) => activa).map(({ id, precio }) => [id, precio]))
  return designs
    .filter((design) => activeDrops.has(design.dropId) && getFirstMockup(design))
    .map((design) => ({ ...design, desde: Math.min(...(design.prendas ?? []).map((id) => prices.get(id) ?? Infinity)) }))
}

const DESCRIPTION_LENGTH = 130

/** Recorta en el último espacio antes del límite, para no cortar palabras. */
const truncateAtWord = (text, max) => {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max)).replace(/[\s,.;:—-]+$/, '')}…`
}

/** Precio primero (WhatsApp muestra solo un par de líneas) y después el texto del diseño. */
const describe = ({ descripcion, desde }) =>
  [
    Number.isFinite(desde) ? `Desde ${formatUSD(desde)} · Envíos a todo Ecuador.` : 'Envíos a todo Ecuador.',
    descripcion && truncateAtWord(descripcion, DESCRIPTION_LENGTH),
  ]
    .filter(Boolean)
    .join(' ')

const toPreview = (design, env) => ({
  url: `${env.VITE_SITE_URL}/d/${design.id}`,
  title: `${design.nombre} · LoreCulto`,
  description: describe(design),
  image: previewImage(env.VITE_CLOUDINARY_CLOUD_NAME, getFirstMockup(design)),
  imageAlt: `Camiseta ${design.nombre} de LoreCulto`,
})

async function main() {
  const env = loadEnv('production', ROOT, 'VITE_')
  const missing = REQUIRED_ENV.filter((key) => !env[key])
  if (missing.length > 0) throw new Error(`Faltan variables en .env.local: ${missing.join(', ')}`)

  const reader = createFirestoreReader({ projectId: env.VITE_FIREBASE_PROJECT_ID, apiKey: env.VITE_FIREBASE_API_KEY })
  const [template, designs] = await Promise.all([readFile(new URL('index.html', DIST), 'utf8'), loadPublishedDesigns(reader)])

  await rm(DESIGNS_DIR, { recursive: true, force: true })
  await mkdir(DESIGNS_DIR, { recursive: true })
  await Promise.all(
    designs.map((design) => writeFile(new URL(`${design.id}.html`, DESIGNS_DIR), buildPreviewHtml(template, toPreview(design, env)))),
  )
  process.stdout.write(`Vista previa al compartir: ${designs.length} diseño(s) en dist/d/\n`)
}

main().catch((error) => {
  process.stderr.write(`No se generaron las vistas previas por diseño: ${error.message}\n`)
  process.exitCode = 1
})
