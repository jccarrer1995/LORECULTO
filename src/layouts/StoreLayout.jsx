import { Link, NavLink, Outlet } from 'react-router'
import BrandLogo from '../components/BrandLogo.jsx'
import CartLink from '../components/store/CartLink.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import { CartProvider } from '../context/CartContext.jsx'

const navClass = ({ isActive }) =>
  `text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
    isActive ? 'text-culto-light' : 'text-bone/70 hover:text-bone'
  }`

const desktopOnlyNavClass = (state) => `hidden sm:inline ${navClass(state)}`

const footerLinkClass = 'hover:text-bone'

export default function StoreLayout() {
  return (
    <CartProvider>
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
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-bone/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} LoreCulto. Hecho en Ecuador.</p>
            <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-6 gap-y-2">
              <Link to="/nosotros" className={footerLinkClass}>
                Nosotros
              </Link>
              <Link to="/seguimiento" className={footerLinkClass}>
                Seguimiento de pedido
              </Link>
            </nav>
            <p>Se estampa bajo pedido · Envíos a todo el país</p>
          </div>
        </footer>
      </div>
    </CartProvider>
  )
}
