const cellClass = 'border-b border-line px-4 py-2'

/**
 * Tabla de medidas de una prenda (ancho y largo en cm por talla).
 * @param {{ garment: import('../../services/garmentService.js').Garment }} props
 */
export default function SizeTable({ garment }) {
  const sizes = garment.tallas.filter((size) => garment.tablaMedidas?.[size])

  return (
    <figure className="space-y-2">
      <figcaption className="font-bold text-bone">{garment.nombre}</figcaption>
      {sizes.length === 0 ? (
        <p className="rounded-xl border border-line bg-panel px-4 py-3 text-sm text-bone/70">
          Estamos midiendo esta prenda. Mientras tanto, escríbenos y te ayudamos a elegir tu talla.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-panel">
          <table className="w-full text-left text-sm">
            <thead className="text-bone">
              <tr>
                <th scope="col" className={cellClass}>Talla</th>
                <th scope="col" className={cellClass}>Ancho (cm)</th>
                <th scope="col" className={cellClass}>Largo (cm)</th>
              </tr>
            </thead>
            <tbody>
              {sizes.map((size) => (
                <tr key={size}>
                  <th scope="row" className={`${cellClass} text-bone`}>{size}</th>
                  <td className={cellClass}>{garment.tablaMedidas[size].ancho}</td>
                  <td className={cellClass}>{garment.tablaMedidas[size].largo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  )
}
