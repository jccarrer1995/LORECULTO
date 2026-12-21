import { useSearchParams } from 'react-router'
import { useDesignSelection } from '../../hooks/useDesignSelection.js'
import DesignGallery from './DesignGallery.jsx'
import PurchasePanel from './PurchasePanel.jsx'
import RelatedDesigns from './RelatedDesigns.jsx'

/**
 * Ficha de un diseño: galería de la combinación elegida y panel de compra.
 * Abre con la prenda y el color del enlace (?prenda=…&color=…) si el diseño los tiene.
 * @param {{ design: Record<string, any>, garments: Array<Record<string, any>>, deliveryNotice: string }} props
 */
export default function DesignDetail({ design, garments, deliveryNotice }) {
  const [searchParams] = useSearchParams()
  const selection = useDesignSelection(design, garments, {
    prenda: searchParams.get('prenda') ?? '',
    color: searchParams.get('color') ?? '',
  })
  const comboKey = `${selection.garment?.id}_${selection.color}`

  return (
    <div className="space-y-16 pb-20 md:pb-0">
      <article className="grid gap-8 md:grid-cols-2 md:gap-12">
        <title>{`${design.nombre} · LoreCulto`}</title>
        <meta name="description" content={design.descripcion || `Camiseta ${design.nombre} de LoreCulto.`} />
        <DesignGallery key={comboKey} images={selection.images} name={design.nombre} />
        <PurchasePanel design={design} selection={selection} deliveryNotice={deliveryNotice} />
      </article>
      <RelatedDesigns design={design} />
    </div>
  )
}
