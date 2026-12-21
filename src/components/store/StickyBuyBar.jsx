import { formatUSD } from '../../utils/format.js'
import Button from '../ui/Button.jsx'

/**
 * Barra fija abajo en el celular con el precio y el botón de compra, para no tener que volver a subir.
 * @param {{ name: string, price: number | null, label: string, onClick: () => void }} props
 */
export default function StickyBuyBar({ name, price, label, onClick }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{name}</p>
          {price !== null && <p className="text-sm text-bone/70">{formatUSD(price)}</p>}
        </div>
        <Button onClick={onClick}>{label}</Button>
      </div>
    </div>
  )
}
