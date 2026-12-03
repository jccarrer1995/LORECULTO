import BrandLogo from '../../components/BrandLogo.jsx'
import CatalogSection from '../../components/store/CatalogSection.jsx'

export default function Home() {
  return (
    <div className="space-y-8 md:space-y-12">
      <section className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="space-y-3 sm:space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-culto-light">Drop actual</p>
          <h1 className="font-display text-4xl uppercase leading-none sm:text-7xl">
            El lore,
            <br />
            en tu pecho.
          </h1>
          <p className="max-w-xl text-sm text-bone/70 sm:text-base">
            Camisetas con los memes y referencias que solo entiende quien vive en internet. Se estampan
            para ti y llegan a todo Ecuador.
          </p>
        </div>
        {/* Solo desde tablet: en móvil el encabezado ya muestra la marca y el catálogo sube. Lazy: oculto no se descarga. */}
        <BrandLogo variant="square" className="hidden h-auto md:block md:w-80" />
      </section>

      <CatalogSection />
    </div>
  )
}
