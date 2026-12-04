import ContactLinks from '../../components/store/ContactLinks.jsx'
import InfoPage, { InfoSection } from '../../components/store/InfoPage.jsx'
import { STORE_EMAIL } from '../../utils/constants.js'

export default function Privacy() {
  return (
    <InfoPage
      title="Privacidad"
      description="Qué datos personales guarda LoreCulto, para qué los usa y cómo puedes pedir que se corrijan o eliminen."
      intro="Solo pedimos los datos que necesitamos para hacerte llegar tu camiseta, y no los usamos para nada más."
      updated="diciembre de 2026"
    >
      <InfoSection title="Quiénes somos">
        <p>
          LoreCulto es una tienda de Guayaquil, Ecuador, y es responsable de los datos que nos das. Para cualquier tema
          de privacidad escríbenos por WhatsApp (es lo más rápido) o al correo <strong>{STORE_EMAIL}</strong>.
        </p>
      </InfoSection>

      <InfoSection title="Qué datos guardamos">
        <ul>
          <li>
            <strong>Tu pedido:</strong> los productos, la zona de envío, el total y su código.
          </li>
          <li>
            <strong>Tus datos de entrega:</strong> nombre, teléfono, ciudad, dirección y referencia, que nos das por
            WhatsApp.
          </li>
          <li>
            <strong>Tu pago:</strong> el comprobante de la transferencia o de DeUna. No guardamos datos de tarjetas.
          </li>
        </ul>
        <p>
          Tu carrito y si prefieres el modo claro u oscuro se guardan solo en tu navegador; no nos llegan. No usamos
          cookies de publicidad ni herramientas de analítica.
        </p>
      </InfoSection>

      <InfoSection title="Para qué los usamos">
        <ul>
          <li>Confirmar tu pago, estampar tu camiseta y enviártela.</li>
          <li>Responder tus consultas y resolver cualquier problema con tu pedido.</li>
          <li>Llevar nuestra contabilidad y cumplir con las obligaciones tributarias.</li>
        </ul>
        <p>No vendemos tus datos ni te escribimos con publicidad si no nos lo pides.</p>
      </InfoSection>

      <InfoSection title="Quién más los ve">
        <ul>
          <li>Solo el equipo de LoreCulto puede ver tus pedidos.</li>
          <li>El motorizado o el courier (Servientrega o Tramaco) recibe tu nombre, teléfono y dirección para entregarte.</li>
          <li>Los datos se guardan en los servidores de Google Firebase, protegidos con acceso restringido.</li>
          <li>Si nos escribes por WhatsApp, esa conversación también se rige por la política de privacidad de WhatsApp.</li>
        </ul>
        <p>
          La página de seguimiento es pública, pero solo muestra el estado del pedido, quién lo lleva y el número de
          guía: nunca tu nombre, teléfono ni dirección.
        </p>
      </InfoSection>

      <InfoSection title="Cuánto tiempo los guardamos">
        <p>
          Mientras tu pedido está en curso y, después, solo el tiempo que exigen las normas contables y tributarias del
          Ecuador.
        </p>
      </InfoSection>

      <InfoSection title="Tus derechos">
        <p>
          Según la Ley Orgánica de Protección de Datos Personales del Ecuador, puedes pedirnos ver los datos que tenemos
          sobre ti, corregirlos, eliminarlos u oponerte a que los usemos. Escríbenos con el código de tu pedido y lo
          resolvemos.
        </p>
        <ContactLinks message="Hola LoreCulto, quiero hacer una consulta sobre mis datos personales." />
      </InfoSection>
    </InfoPage>
  )
}
