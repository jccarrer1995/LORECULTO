/**
 * Encabezado de una sección del panel con su acción principal.
 * @param {{ title: string, description?: string, action?: import('react').ReactNode }} props
 */
export default function PageHeader({ title, description, action }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1">
        <h1 className="font-display text-3xl uppercase sm:text-4xl">{title}</h1>
        {description && <p className="text-sm text-bone/60">{description}</p>}
      </div>
      {action}
    </header>
  )
}
