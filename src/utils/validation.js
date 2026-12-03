import { COLORS, DEFAULT_GARMENTS, DESIGN_TAGS } from './constants.js'
import { slugify } from './format.js'

/** Error lanzado por los servicios cuando los datos no pasan la validación. */
export class ValidationError extends Error {
  /** @param {Record<string, string>} errors  mensaje por campo */
  constructor(errors) {
    super('Revisa los campos marcados.')
    this.name = 'ValidationError'
    this.errors = errors
  }
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const CONTROL_AND_TAGS = /[\u0000-\u001f\u007f<>]/g
const DEFAULT_GARMENT_IDS = DEFAULT_GARMENTS.map(({ slug }) => slug)

/**
 * Limpia texto de formularios: quita caracteres de control y < >, colapsa espacios y recorta.
 * @param {unknown} value
 * @param {number} [maxLength]
 * @returns {string}
 */
export function sanitizeText(value, maxLength = 200) {
  return String(value ?? '')
    .replace(CONTROL_AND_TAGS, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength)
}

/** Deja solo los valores permitidos, sin repetidos. */
const pickAllowed = (values, allowed) => [...new Set(values ?? [])].filter((v) => allowed.includes(v))

const toInteger = (value) => (Number.isFinite(Number(value)) ? Math.trunc(Number(value)) : 0)

const toDateOrNull = (value) => {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

/** Convierte una lista de [campo, falló, mensaje] en un objeto de errores. */
const collectErrors = (checks) =>
  Object.fromEntries(checks.filter(([, failed]) => failed).map(([field, , message]) => [field, message]))

const result = (value, errors) => ({ valid: Object.keys(errors).length === 0, errors, value })

/**
 * Valida y normaliza un diseño antes de guardarlo.
 * @param {Record<string, any>} input  datos del formulario
 * @param {string[]} [garmentIds]  prendas existentes en Firestore
 * @returns {{ valid: boolean, errors: Record<string, string>, value: Record<string, any> }}
 */
export function validateDesign(input, garmentIds = DEFAULT_GARMENT_IDS) {
  const value = {
    nombre: sanitizeText(input.nombre, 80),
    slug: slugify(input.slug || input.nombre),
    descripcion: sanitizeText(input.descripcion, 280),
    dropId: sanitizeText(input.dropId, 80),
    prendas: pickAllowed(input.prendas, garmentIds),
    colores: pickAllowed(input.colores, Object.keys(COLORS)),
    etiquetas: pickAllowed(input.etiquetas, Object.keys(DESIGN_TAGS)),
    mockups: input.mockups ?? {},
    arteImpresion: sanitizeText(input.arteImpresion, 200),
    visible: Boolean(input.visible),
    orden: toInteger(input.orden),
  }
  const hasMockups = Object.values(value.mockups).some((ids) => ids?.length > 0)

  return result(
    value,
    collectErrors([
      ['nombre', value.nombre.length < 2, 'Escribe un nombre de al menos 2 caracteres.'],
      ['slug', !SLUG_PATTERN.test(value.slug), 'El slug solo admite letras, números y guiones.'],
      ['dropId', !value.dropId, 'Elige el drop al que pertenece.'],
      ['prendas', value.prendas.length === 0, 'Elige al menos una prenda.'],
      ['colores', value.colores.length === 0, 'Elige al menos un color.'],
      ['mockups', value.visible && !hasMockups, 'Un diseño visible necesita al menos un mockup.'],
    ]),
  )
}

/**
 * Valida los campos editables de una prenda.
 * @param {Record<string, any>} input  datos del formulario
 * @returns {{ valid: boolean, errors: Record<string, string>, value: Record<string, any> }}
 */
export function validateGarment(input) {
  const value = {
    nombre: sanitizeText(input.nombre, 60),
    descripcion: sanitizeText(input.descripcion, 160),
    precio: Math.round(Number(input.precio) * 100) / 100,
    activa: Boolean(input.activa),
  }

  return result(
    value,
    collectErrors([
      ['nombre', value.nombre.length < 2, 'Escribe un nombre de al menos 2 caracteres.'],
      ['precio', !(value.precio > 0 && value.precio <= 500), 'El precio debe estar entre $0.01 y $500.'],
    ]),
  )
}

/**
 * Valida y normaliza un drop antes de guardarlo.
 * @param {Record<string, any>} input  datos del formulario
 * @returns {{ valid: boolean, errors: Record<string, string>, value: Record<string, any> }}
 */
export function validateDrop(input) {
  const value = {
    nombre: sanitizeText(input.nombre, 80),
    slug: slugify(input.slug || input.nombre),
    activo: Boolean(input.activo),
    fechaInicio: toDateOrNull(input.fechaInicio),
    fechaFin: toDateOrNull(input.fechaFin),
  }
  const endsBeforeStart = value.fechaInicio && value.fechaFin && value.fechaFin < value.fechaInicio

  return result(
    value,
    collectErrors([
      ['nombre', value.nombre.length < 2, 'Escribe un nombre de al menos 2 caracteres.'],
      ['slug', !SLUG_PATTERN.test(value.slug), 'El slug solo admite letras, números y guiones.'],
      ['fechaInicio', !value.fechaInicio, 'Indica la fecha de inicio.'],
      ['fechaFin', Boolean(endsBeforeStart), 'La fecha de fin no puede ser anterior al inicio.'],
    ]),
  )
}
