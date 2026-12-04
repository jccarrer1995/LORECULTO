/**
 * Marco de las páginas informativas (tallas, envíos, preguntas, políticas): título, descripción y estilo de texto.
 * @param {{ title: string, description: string, intro?: import('react').ReactNode, updated?: string, children: import('react').ReactNode }} props
 */
export default function InfoPage({ title, description, intro, updated, children }) {
  return (
    <article className="mx-auto max-w-3xl space-y-10 py-6">
      <title>{`${title} · LoreCulto`}</title>
      <meta name="description" content={description} />

      <header className="space-y-3">
        <h1 className="font-display text-4xl uppercase leading-none sm:text-5xl">{title}</h1>
        {intro && <p className="text-lg leading-relaxed text-bone/80">{intro}</p>}
        {updated && <p className="text-sm text-bone/50">Última actualización: {updated}</p>}
      </header>

      {children}
    </article>
  )
}

/**
 * Sección con título dentro de una página informativa.
 * @param {{ title: string, children: import('react').ReactNode }} props
 */
export function InfoSection({ title, children }) {
  return (
    <section className="space-y-3 leading-relaxed text-bone/80 [&_strong]:text-bone [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      <h2 className="font-display text-xl uppercase text-bone">{title}</h2>
      {children}
    </section>
  )
}
