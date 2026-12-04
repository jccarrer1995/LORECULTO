import ContactLinks from '../../components/store/ContactLinks.jsx'
import InfoPage, { InfoSection } from '../../components/store/InfoPage.jsx'
import SizeTable from '../../components/store/SizeTable.jsx'
import AsyncStatus from '../../components/ui/AsyncStatus.jsx'
import { useStoreInfo } from '../../hooks/useStoreInfo.js'

export default function SizeGuide() {
  const { garments, ready, loading, error, reload } = useStoreInfo()

  return (
    <InfoPage
      title="Tabla de tallas"
      description="Medidas de las camisetas LoreCulto por talla y cómo elegir la tuya."
      intro="Cada camiseta se estampa para ti, así que no hacemos cambios de talla. Tómate un minuto para elegir bien."
    >
      <InfoSection title="Medidas por prenda">
        <p>Todas nuestras camisetas son de corte unisex. Las medidas son de la prenda extendida, en centímetros.</p>
        <AsyncStatus loading={loading} error={error} onRetry={reload} hasData={ready}>
          <div className="space-y-6">
            {garments.map((garment) => (
              <SizeTable key={garment.id} garment={garment} />
            ))}
          </div>
        </AsyncStatus>
      </InfoSection>

      <InfoSection title="Cómo saber tu talla">
        <ul>
          <li>Busca una camiseta tuya que te quede como te gusta y extiéndela sobre una mesa.</li>
          <li>
            <strong>Ancho:</strong> mide en línea recta de axila a axila.
          </li>
          <li>
            <strong>Largo:</strong> mide desde el punto más alto del hombro, junto al cuello, hasta el borde de abajo.
          </li>
          <li>Compara con la tabla y elige la talla con las medidas más parecidas.</li>
        </ul>
        <p>
          La <strong>oversize</strong> ya viene holgada: elige tu talla de siempre para lograr ese efecto. Si quieres
          que te quede más ajustada, baja una talla.
        </p>
      </InfoSection>

      <InfoSection title="¿Todavía con dudas?">
        <p>Envíanos tus medidas antes de comprar y te decimos qué talla te conviene.</p>
        <ContactLinks message="Hola LoreCulto, quiero ayuda para elegir mi talla." />
      </InfoSection>
    </InfoPage>
  )
}
