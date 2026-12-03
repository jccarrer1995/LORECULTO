import { useDesignSelection } from '../../hooks/useDesignSelection.js'
import DesignGallery from './DesignGallery.jsx'
import PurchasePanel from './PurchasePanel.jsx'

/**
 * Ficha de un diseño: galería de la combinación elegida y panel de compra.
 * @param {{ design: Record<string, any>, garments: Array<Record<string, any>>, deliveryNotice: string }} props
 */
export default function DesignDetail({ design, garments, deliveryNotice }) {
  const selection = useDesignSelection(design, garments)
  const comboKey = `${selection.garment?.id}_${selection.color}`

  return (
    <article className="grid gap-8 md:grid-cols-2 md:gap-12">
      <title>{`${design.nombre} · LORECULTO`}</title>
      <meta name="description" content={design.descripcion || `Camiseta ${design.nombre} de LORECULTO.`} />
      <DesignGallery key={comboKey} images={selection.images} name={design.nombre} />
      <PurchasePanel design={design} selection={selection} deliveryNotice={deliveryNotice} />
    </article>
  )
}
