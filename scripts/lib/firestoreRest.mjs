/**
 * Lectura pública de Firestore por REST para los scripts del build (sin el SDK ni sesión).
 * Solo lee lo que las reglas permiten al público.
 */

const API_ROOT = 'https://firestore.googleapis.com/v1'

/** Convierte un valor de la API REST ({ stringValue: 'x' }, { mapValue: ... }) en un valor de JavaScript. */
function decodeValue(value) {
  if ('mapValue' in value) return decodeFields(value.mapValue.fields)
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(decodeValue)
  if ('integerValue' in value) return Number(value.integerValue)
  if ('nullValue' in value) return null
  const [scalar] = Object.values(value)
  return scalar
}

const decodeFields = (fields = {}) =>
  Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]))

const decodeDocument = ({ name, fields }) => ({ id: name.split('/').pop(), ...decodeFields(fields) })

/**
 * Cliente de solo lectura para un proyecto.
 * @param {{ projectId: string, apiKey: string }} config
 */
export function createFirestoreReader({ projectId, apiKey }) {
  const base = `${API_ROOT}/projects/${projectId}/databases/(default)/documents`

  const request = async (path, options) => {
    const response = await fetch(`${base}${path}${path.includes('?') ? '&' : '?'}key=${apiKey}`, options)
    if (!response.ok) throw new Error(`Firestore respondió ${response.status} en ${path.split('?')[0]}`)
    return response.json()
  }

  return {
    /** Todos los documentos de una colección de lectura pública. */
    async list(collection) {
      const { documents = [] } = await request(`/${collection}?pageSize=300`)
      return documents.map(decodeDocument)
    },

    /** Documentos de una colección donde `field` es igual a `true`. */
    async whereTrue(collection, field) {
      const structuredQuery = {
        from: [{ collectionId: collection }],
        where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { booleanValue: true } } },
      }
      const rows = await request(':runQuery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ structuredQuery }),
      })
      return rows.filter(({ document }) => document).map(({ document }) => decodeDocument(document))
    },
  }
}
