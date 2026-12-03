import { useParams } from 'react-router'
import Placeholder from '../../components/Placeholder.jsx'

export default function Design() {
  const { slug } = useParams()
  return (
    <Placeholder title="Ficha del diseño">
      Diseño <code className="text-culto-light">{slug}</code>: mockups, prenda, color, talla, cantidad y
      tabla de medidas.
    </Placeholder>
  )
}
