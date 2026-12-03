import { Link, NavLink, Outlet } from 'react-router'

const navClass = ({ isActive }) =>
  `text-sm font-semibold uppercase tracking-wide transition-colors ${
    isActive ? 'text-acid' : 'text-bone/70 hover:text-bone'
  }`

export default function StoreLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="font-display text-xl tracking-tight">
            LORE<span className="text-acid">CULTO</span>
          </Link>
          <nav className="flex items-center gap-6">
            <NavLink to="/" end className={navClass}>
              Drops
            </NavLink>
            <NavLink to="/seguimiento" className={navClass}>
              Seguimiento
            </NavLink>
            <Link
              to="/carrito"
              className="rounded-full bg-acid px-4 py-2 text-sm font-bold text-ink hover:brightness-110"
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
