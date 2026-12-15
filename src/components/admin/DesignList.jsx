import { imageUrl } from '../../lib/cloudinary.js'
import { getFirstMockup } from '../../utils/mockups.js'
import Button from '../ui/Button.jsx'
import TagBadge from '../ui/TagBadge.jsx'
import Toggle from '../ui/Toggle.jsx'

function Thumbnail({ publicId }) {
  if (!publicId) {
    return <div className="grid h-15 w-12 place-items-center rounded-md border border-dashed border-line text-xs text-bone/40">—</div>
  }
  return (
    <img
      src={imageUrl(publicId, { width: 96, height: 120 })}
      alt=""
      width={48}
      height={60}
      loading="lazy"
      className="h-15 w-12 rounded-md object-cover"
    />
  )
}

function MoveButtons({ index, total, onMove }) {
  return (
    <div className="flex gap-1">
      <Button variant="secondary" size="sm" aria-label="Subir" disabled={index === 0} onClick={() => onMove(index, -1)}>
        ↑
      </Button>
      <Button variant="secondary" size="sm" aria-label="Bajar" disabled={index === total - 1} onClick={() => onMove(index, 1)}>
        ↓
      </Button>
    </div>
  )
}

function DesignRow({ design, dropName, topicName, actions }) {
  const firstMockup = getFirstMockup(design)
  const details = [dropName ?? 'Sin drop', topicName ?? 'Sin temática'].join(' · ')

  return (
    <li className="flex flex-wrap items-center gap-4 p-4">
      <Thumbnail publicId={firstMockup} />
      <div className="min-w-40 flex-1">
        <p className="font-semibold">{design.nombre}</p>
        <p className="text-xs text-bone/50">{details}</p>
        <p className="mt-1 flex flex-wrap gap-1">
          {design.etiquetas?.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </p>
      </div>
      <Toggle
        checked={design.visible}
        onChange={(visible) => actions.onToggle(design.id, visible)}
        label={design.visible ? 'Visible' : 'Oculto'}
        disabled={!design.visible && !firstMockup}
        title={firstMockup ? undefined : 'Sube al menos un mockup para mostrarlo'}
      />
      {actions.moveButtons}
      <Button variant="secondary" size="sm" onClick={() => actions.onEdit(design)}>
        Editar
      </Button>
    </li>
  )
}

/**
 * Diseños en el orden del catálogo, con visibilidad, orden y edición.
 * @param {{ designs: Array<Record<string, any>>, firstIndex: number, orderTotal: number, dropNames: Record<string, string>, topicNames: Record<string, string>, onToggle: (id: string, visible: boolean) => void, onMove: ((index: number, direction: number) => void) | null, onEdit: (design: Record<string, any>) => void }} props
 *   designs: los de la página actual. firstIndex: posición del primero dentro de la lista filtrada, de orderTotal diseños.
 *   onMove: null oculta las flechas (ej. mientras se busca).
 */
export default function DesignList({ designs, firstIndex, orderTotal, dropNames, topicNames, onToggle, onMove, onEdit }) {
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-panel">
      {designs.map((design, offset) => (
        <DesignRow
          key={design.id}
          design={design}
          dropName={dropNames[design.dropId]}
          topicName={topicNames[design.tematicaId]}
          actions={{
            onToggle,
            onEdit,
            moveButtons: onMove && <MoveButtons index={firstIndex + offset} total={orderTotal} onMove={onMove} />,
          }}
        />
      ))}
    </ul>
  )
}
