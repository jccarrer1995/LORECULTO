import { Link } from 'react-router'
import ContactLinks from '../../components/store/ContactLinks.jsx'
import InfoPage, { InfoSection } from '../../components/store/InfoPage.jsx'
import { infoLinkClass } from '../../components/store/infoLinkClass.js'

export default function Exchanges() {
  return (
    <InfoPage
      title="Cambios y devoluciones"
      description="Política de cambios y devoluciones de LoreCulto para camisetas estampadas bajo pedido."
      intro="Cada camiseta se estampa cuando haces tu pedido, solo para ti. Por eso nuestra política es corta y clara."
      updated="diciembre de 2026"
    >
      <InfoSection title="Te la reponemos sin costo si">
        <ul>
          <li>El estampado llega con un defecto (manchado, incompleto, desprendido o torcido).</li>
          <li>La camiseta tiene una falla de fábrica (costura abierta, agujero o mancha).</li>
          <li>Te llegó un diseño, una prenda, un color o una talla distintos a los de tu pedido.</li>
        </ul>
        <p>
          En esos casos te enviamos una nueva igual a la que pediste y <strong>nosotros pagamos el envío</strong>.
        </p>
      </InfoSection>

      <InfoSection title="Cómo pedir la reposición">
        <ul>
          <li>Escríbenos dentro de los 7 días siguientes a recibir tu pedido.</li>
          <li>Envíanos el código del pedido (por ejemplo LC-7KQ2MX) y fotos donde se vea el problema.</li>
          <li>Guarda la camiseta sin usar ni lavar hasta que te respondamos.</li>
        </ul>
        <ContactLinks message="Hola LoreCulto, mi pedido llegó con un problema. Mi código es: " />
      </InfoSection>

      <InfoSection title="No hacemos cambios ni devoluciones por">
        <ul>
          <li>
            <strong>Talla.</strong> Tú eliges la talla al comprar; revisa la{' '}
            <Link to="/tallas" className={infoLinkClass}>
              tabla de tallas
            </Link>{' '}
            o pregúntanos antes de pagar.
          </li>
          <li>
            <strong>Arrepentimiento.</strong> Como la camiseta se estampa para ti, no devolvemos el dinero si cambias de
            opinión.
          </li>
          <li>
            <strong>Uso o lavado.</strong> El desgaste normal o un lavado que no siga los cuidados de las{' '}
            <Link to="/preguntas" className={infoLinkClass}>
              preguntas frecuentes
            </Link>
            .
          </li>
        </ul>
      </InfoSection>

      <InfoSection title="Antes de pagar">
        <p>
          Mientras no hayas pagado, tu pedido no se produce: puedes cambiarlo o cancelarlo escribiéndonos, sin ningún
          costo.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
