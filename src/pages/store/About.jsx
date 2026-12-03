import { Link } from 'react-router'
import BrandLogo from '../../components/BrandLogo.jsx'
import { buttonClass } from '../../components/ui/buttonClass.js'

const sectionTitle = 'font-display text-xl uppercase'
const bodyText = 'space-y-4 text-lg leading-relaxed text-bone/80'

export default function About() {
  return (
    <article className="mx-auto max-w-3xl space-y-14 py-6">
      <title>Nosotros · LORECULTO</title>
      <meta
        name="description"
        content="LoreCulto: ropa inspirada en memes y cultura de internet, estampada bajo pedido en Ecuador."
      />

      <header className="space-y-4">
        <h1 className="font-display text-5xl uppercase leading-none sm:text-6xl">Esto es LoreCulto.</h1>
        <p className="text-xl font-bold text-culto-light">No es solo ropa. Es entender la referencia.</p>
      </header>

      <section className={bodyText}>
        <p>
          Internet tiene su propio lenguaje: memes, bromas internas, tendencias y referencias que no necesitan
          explicación para quienes están dentro.
        </p>
        <p className="font-semibold text-bone">De ahí nace LoreCulto.</p>
        <p>
          <em>Lore</em> son las historias, los contextos y los códigos que se esconden detrás de la cultura de
          internet. <em>Culto</em> es la comunidad que comparte ese humor y esa manera particular de ver el mundo.
        </p>
        <p>
          Creamos ropa inspirada en memes, tendencias y expresiones de la cultura digital. Piezas para quienes no
          tienen miedo de llevar su humor puesto y convertir una referencia en parte de su estilo.
        </p>
      </section>

      <section className="space-y-4 rounded-2xl border border-line bg-panel p-6 sm:p-8">
        <h2 className={sectionTitle}>Hecho en Ecuador, pieza por pieza</h2>
        <p className="leading-relaxed text-bone/80">
          Somos un equipo pequeño en Guayaquil. Cada camiseta se estampa cuando haces tu pedido, nada de bodegas
          llenas de stock olvidado, y la enviamos a todo el país.
        </p>
      </section>

      <section className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
        <BrandLogo variant="square" className="mx-auto h-auto w-48 sm:w-56" />
        <div className="space-y-4">
          <h2 className={sectionTitle}>¿Y nuestro gato?</h2>
          <p className="text-lg leading-relaxed text-bone/80">
            Es el guardián de este universo: sarcástico, curioso, irreverente y siempre conectado. No necesita que
            le expliquen los memes. Simplemente sabe cuándo una referencia es buena.
          </p>
        </div>
      </section>

      <footer className="space-y-6 border-t border-line pt-10 text-center">
        <p className="font-display text-3xl uppercase">LoreCulto.</p>
        <p className="text-xl text-culto-light italic">Si entiendes el meme, eres parte del culto.</p>
        <Link to="/" className={buttonClass({ size: 'lg' })}>
          Ver el drop
        </Link>
      </footer>
    </article>
  )
}
