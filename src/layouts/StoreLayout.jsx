import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import BrandLogo from '../components/BrandLogo.jsx'
import CartLink from '../components/store/CartLink.jsx'
import SocialLinks from '../components/store/SocialLinks.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import { CartProvider } from '../context/CartContext.jsx'

const navClass = ({ isActive }) =>
  `text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
    isActive ? 'text-culto-light' : 'text-bone/70 hover:text-bone'
  }`

const desktopOnlyNavClass = (state) => `hidden sm:inline ${navClass(state)}`

/** Enlaces del pie de página, en dos grupos. */
const FOOTER_GROUPS = [
  {
    title: 'Ayuda',
    links: [
      { to: '/seguimiento', label: 'Seguimiento de pedido' },
      { to: '/tallas', label: 'Tabla de tallas' },
      { to: '/envios', label: 'Envíos' },
      { to: '/preguntas', label: 'Preguntas frecuentes' },
    ],
  },
  {
    title: 'LoreCulto',
    links: [
      { to: '/nosotros', label: 'Nosotros' },
      { to: '/cambios', label: 'Cambios y devoluciones' },
      { to: '/privacidad', label: 'Privacidad' },
    ],
  },
]

export default function StoreLayout() {
  return (
    <CartProvider>
      {/* Cada página nueva empieza arriba; al volver atrás se recupera donde estaba. */}
      <ScrollRestoration />
      <div className="flex min-h-dvh flex-col">
        <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3">
            <Link to="/" aria-label="LoreCulto, ir al inicio" className="shrink-0">
              <BrandLogo className="h-12 w-auto sm:h-18" priority />
            </Link>
            {/* En móvil el logo lleva a los drops y Nosotros está en el pie: se ocultan para que quepa el resto. */}
            <nav className="flex items-center gap-2 sm:gap-6">
              <NavLink to="/" end className={desktopOnlyNavClass}>
                Drops
              </NavLink>
              <NavLink to="/nosotros" className={desktopOnlyNavClass}>
                Nosotros
              </NavLink>
              <NavLink to="/seguimiento" className={navClass}>
                Seguimiento
              </NavLink>
              <ThemeToggle />
              <CartLink />
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-10">
          <Outlet />
        </main>

        <footer className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-bone/50 sm:grid-cols-[2fr_1fr_1fr]">
            <div className="space-y-2">
              <p className="font-display text-base uppercase text-bone">LoreCulto</p>
              <p>Se estampa bajo pedido · Envíos a todo el país</p>
              <p>© {new Date().getFullYear()} LoreCulto. Hecho en Ecuador.</p>
              <SocialLinks className="pt-2" />
            </div>
            {FOOTER_GROUPS.map(({ title, links }) => (
              <nav key={title} aria-label={title} className="space-y-2">
                <p className="font-bold text-bone">{title}</p>
                <ul className="space-y-1">
                  {links.map(({ to, label }) => (
                    <li key={to}>
                      <Link to={to} className="hover:text-bone">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </footer>
      </div>
    </CartProvider>
  )
}
