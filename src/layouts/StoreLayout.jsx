import { Link, NavLink, Outlet } from 'react-router'
import BrandLogo from '../components/BrandLogo.jsx'

const navClass = ({ isActive }) =>
  `text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
    isActive ? 'text-culto-light' : 'text-bone/70 hover:text-bone'
  }`

export default function StoreLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" aria-label="LoreCulto, ir al inicio" className="shrink-0">
            <BrandLogo className="h-12 w-auto sm:h-18" priority />
          </Link>
          <nav className="flex items-center gap-3 sm:gap-6">
            <NavLink to="/" end className={navClass}>
              Drops
            </NavLink>
            <NavLink to="/seguimiento" className={navClass}>
              Seguimiento
            </NavLink>
            <Link
              to="/carrito"
              className="whitespace-nowrap rounded-full bg-culto px-3 py-2 text-sm font-bold text-white hover:brightness-110 sm:px-4"
            >
              Carrito (0)
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-bone/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} LORECULTO. Hecho en Ecuador.</p>
          <p>Se estampa bajo pedido · Envíos a todo el país</p>
        </div>
      </footer>
    </div>
  )
}
