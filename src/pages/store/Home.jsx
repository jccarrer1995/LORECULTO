import BrandLogo from '../../components/BrandLogo.jsx'
import CatalogSection from '../../components/store/CatalogSection.jsx'

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-culto-light">Drop actual</p>
          <h1 className="font-display text-5xl uppercase leading-none sm:text-7xl">
            El lore,
            <br />
            en tu pecho.
          </h1>
          <p className="max-w-xl text-bone/70">
            Camisetas con los memes y referencias que solo entiende quien vive en internet. Se estampan
            para ti y llegan a todo Ecuador.
          </p>
        </div>
        <BrandLogo variant="square" className="mx-auto h-auto w-56 sm:w-72 md:w-80" priority />
      </section>

      <CatalogSection />
    </div>
  )
}
