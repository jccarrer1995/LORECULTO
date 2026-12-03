import { DESIGN_TAGS } from '../../utils/constants.js'

/**
 * Etiqueta de un diseño (HOT, NUEVO, ÚLTIMOS DÍAS).
 * @param {{ tag: string }} props
 */
export default function TagBadge({ tag }) {
  return (
    <span className="rounded-full bg-crown px-2 py-0.5 text-xs font-bold text-on-crown">{DESIGN_TAGS[tag] ?? tag}</span>
  )
}
