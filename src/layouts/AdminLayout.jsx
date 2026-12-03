import { NavLink, Outlet } from 'react-router'
import { logOut, signInWithGoogle, useAdminSession } from '../lib/auth.js'

const links = [
  { to: '/admin', label: 'Resumen', end: true },
  { to: '/admin/disenos', label: 'Diseños' },
  { to: '/admin/drops', label: 'Drops' },
  { to: '/admin/pedidos', label: 'Pedidos' },
  { to: '/admin/inventario', label: 'Inventario' },
  { to: '/admin/configuracion', label: 'Configuración' },
]

function Screen({ children }) {
  return (
    <div className="grid min-h-dvh place-items-center px-4">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border border-line bg-panel p-8 text-center">
        <p className="font-display text-2xl">
          LORE<span className="text-acid">CULTO</span> <span className="text-bone/50">admin</span>
        </p>
        {children}
      </div>
    </div>
  )
}

const button = 'w-full rounded-full bg-acid px-4 py-3 font-bold text-ink hover:brightness-110'

export default function AdminLayout() {
  const { status, user } = useAdminSession()

  if (status === 'loading') {
    return <Screen><p className="text-bone/60">Cargando…</p></Screen>
  }

  if (status === 'signedOut') {
    return (
      <Screen>
        <button type="button" className={button} onClick={() => signInWithGoogle().catch(console.error)}>
          Entrar con Google
        </button>
      </Screen>
    )
  }

  if (status === 'denied') {
    return (
      <Screen>
        <p className="text-bone/70">
          <span className="font-semibold text-bone">{user.email}</span> no tiene acceso al panel.
        </p>
        <button type="button" className={button} onClick={logOut}>
          Cambiar de cuenta
        </button>
      </Screen>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <aside className="border-b border-line bg-panel md:w-60 md:border-r md:border-b-0">
        <div className="flex items-center justify-between p-4 md:block">
          <p className="font-display text-lg">
            LORE<span className="text-acid">CULTO</span>
          </p>
          <p className="text-xs text-bone/50 md:mt-1">{user.email}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-2 md:flex-col md:pb-4">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold ${
                  isActive ? 'bg-acid text-ink' : 'text-bone/70 hover:bg-line hover:text-bone'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={logOut}
            className="whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm text-bone/50 hover:text-bone md:mt-4"
          >
            Cerrar sesión
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}
