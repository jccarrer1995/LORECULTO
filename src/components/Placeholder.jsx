/** Página provisional mientras se construye cada sección. */
export default function Placeholder({ title, children }) {
  return (
    <section className="space-y-4">
      <h1 className="font-display text-3xl uppercase sm:text-4xl">{title}</h1>
      <div className="rounded-2xl border border-dashed border-line p-6 text-bone/60">
        {children ?? 'En construcción.'}
      </div>
    </section>
  )
}
