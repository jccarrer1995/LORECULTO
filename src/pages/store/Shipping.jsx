import { Link } from 'react-router'
import InfoPage, { InfoSection } from '../../components/store/InfoPage.jsx'
import { infoLinkClass } from '../../components/store/infoLinkClass.js'
import { useStoreInfo } from '../../hooks/useStoreInfo.js'
import { SHIPPING_ZONES } from '../../utils/constants.js'
import { formatUSD } from '../../utils/format.js'

/** Cómo y en cuánto tiempo llega cada zona, después de estampar. */
const ZONE_DETAILS = Object.freeze({
  guayaquil: { method: 'Motorizado', time: '1 a 2 días hábiles' },
  nacional: { method: 'Servientrega o Tramaco', time: '2 a 4 días hábiles' },
  especial: { method: 'Servientrega o Tramaco', time: '3 a 6 días hábiles' },
})

const cellClass = 'border-b border-line px-4 py-2'

export default function Shipping() {
  const { rates } = useStoreInfo()

  return (
    <InfoPage
      title="Envíos"
      description="Tarifas y tiempos de envío de LoreCulto a todo el Ecuador."
      intro={`Enviamos a todo el Ecuador. Desde ${formatUSD(rates.gratisDesde)} en productos el envío es gratis.`}
    >
      <InfoSection title="Tarifas y tiempos">
        <div className="overflow-x-auto rounded-xl border border-line bg-panel">
          <table className="w-full text-left text-sm">
            <thead className="text-bone">
              <tr>
                <th scope="col" className={cellClass}>Zona</th>
                <th scope="col" className={cellClass}>Entrega</th>
                <th scope="col" className={cellClass}>Tiempo</th>
                <th scope="col" className={cellClass}>Tarifa</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(SHIPPING_ZONES).map(([zone, label]) => (
                <tr key={zone}>
                  <th scope="row" className={`${cellClass} text-bone`}>{label}</th>
                  <td className={cellClass}>{ZONE_DETAILS[zone].method}</td>
                  <td className={cellClass}>{ZONE_DETAILS[zone].time}</td>
                  <td className={cellClass}>{formatUSD(rates[zone])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm">Los tiempos de entrega empiezan a contar cuando la camiseta sale de producción.</p>
      </InfoSection>

      <InfoSection title="Cómo funciona">
        <ul>
          <li>
            <strong>Confirmamos tu pago.</strong> Revisamos la transferencia o el pago con DeUna y te avisamos.
          </li>
          <li>
            <strong>Estampamos tu camiseta.</strong> Toma de 1 a 2 días hábiles, porque se hace solo para ti.
          </li>
          <li>
            <strong>La enviamos.</strong> En Guayaquil la lleva un motorizado; al resto del país, un courier con número
            de guía.
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Sigue tu pedido">
        <p>
          Con el código que te dimos al comprar (por ejemplo LC-7KQ2MX) puedes ver en qué va tu pedido en{' '}
          <Link to="/seguimiento" className={infoLinkClass}>
            Seguimiento
          </Link>
          . Cuando lo enviemos, ahí verás también quién lo lleva y el número de guía.
        </p>
        <p>
          Revisa que la dirección, la referencia y el teléfono que nos das estén completos: así el motorizado o el
          courier te encuentra a la primera.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
