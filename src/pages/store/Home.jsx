import { Link } from 'react-router'

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <p className="text-sm font-bold uppercase tracking-widest text-acid">Drop actual</p>
        <h1 className="font-display text-5xl uppercase leading-none sm:text-7xl">
          El lore,
          <br />
          en tu pecho.
        </h1>
        <p className="max-w-xl text-bone/70">
          Camisetas con los memes y referencias que solo entiende quien vive en internet. Se estampan
          para ti y llegan a todo Ecuador.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl uppercase">Nuevos drops</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[4/5] rounded-2xl border border-dashed border-line bg-panel"
              aria-hidden
            />
          ))}
        </div>
        <p className="text-sm text-bone/50">
          Aquí irá el catálogo desde Firestore. Ejemplo de ficha:{' '}
          <Link to="/d/hoo-yaa" className="text-acid underline">
            /d/hoo-yaa
          </Link>
        </p>
      </section>
    </div>
  )
}
