import { COLORS, MAX_QUANTITY_PER_ITEM } from '../../utils/constants.js'
import { formatUSD } from '../../utils/format.js'
import Button from '../ui/Button.jsx'
import OptionGroup from '../ui/OptionGroup.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'
import TagBadge from '../ui/TagBadge.jsx'

const toOptions = (values, labels = {}) => values.map((value) => ({ value, label: labels[value] ?? value }))

/**
 * Información y selección de compra de un diseño.
 * @param {{ design: Record<string, any>, selection: ReturnType<typeof import('../../hooks/useDesignSelection.js').useDesignSelection>, deliveryNotice: string }} props
 */
export default function PurchasePanel({ design, selection, deliveryNotice }) {
  const { garmentOptions, garment, colors, color, sizes, size, quantity, price, select } = selection
  const garmentChoices = garmentOptions.map(({ id, nombre }) => ({ value: id, label: nombre }))

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        {design.etiquetas?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {design.etiquetas.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}
        <h1 className="font-display text-4xl uppercase leading-none sm:text-5xl">{design.nombre}</h1>
        {price !== null && <p className="text-2xl font-bold">{formatUSD(price)}</p>}
        {design.descripcion && <p className="text-bone/70">{design.descripcion}</p>}
      </header>

      <OptionGroup label="Prenda" options={garmentChoices} value={garment?.id ?? ''} onChange={(id) => select('garmentId', id)} />
      {garment?.descripcion && <p className="-mt-4 text-sm text-bone/50">{garment.descripcion}</p>}
      <OptionGroup label="Color" options={toOptions(colors, COLORS)} value={color} onChange={(value) => select('color', value)} />
      <OptionGroup label="Talla" options={toOptions(sizes)} value={size} onChange={(value) => select('size', value)} />
      <p className="-mt-4 text-xs text-bone/50">Corte unisex. ¿Necesitas XS o XXL? Pídela por WhatsApp.</p>
      <QuantityStepper
        label="Cantidad"
        value={quantity}
        max={MAX_QUANTITY_PER_ITEM}
        onChange={(value) => select('quantity', value)}
      />

      <div className="space-y-2">
        <Button size="lg" className="w-full sm:w-auto" disabled>
          {size ? 'Agregar al carrito' : 'Elige tu talla'}
        </Button>
        <p className="text-xs text-bone/50">El carrito se habilita en la siguiente versión de la tienda.</p>
      </div>

      <p className="rounded-xl border border-line bg-panel px-4 py-3 text-sm text-bone/70">{deliveryNotice}</p>
    </div>
  )
}
