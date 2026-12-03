/**
 * Fila de chips que en móvil se desliza de lado si no caben; desde tablet se acomoda normal.
 * @param {{ children: import('react').ReactNode }} props
 */
export default function ScrollRow({ children }) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] sm:overflow-visible">
      <div className="w-max sm:w-auto">{children}</div>
    </div>
  )
}
