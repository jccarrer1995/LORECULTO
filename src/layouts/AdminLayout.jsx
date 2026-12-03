import { NavLink, Outlet } from 'react-router'
import BrandLogo from '../components/BrandLogo.jsx'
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
        <BrandLogo variant="square" className="mx-auto h-auto w-40" priority />
        <p className="text-sm font-semibold uppercase tracking-widest text-bone/50">Panel admin</p>
        {children}
      </div>
    </div>
  )
}

const button = 'w-full rounded-full bg-culto px-4 py-3 font-bold text-white hover:brightness-110'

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
          <BrandLogo className="h-auto w-32 md:w-44" />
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
                  isActive ? 'bg-culto text-white' : 'text-bone/70 hover:bg-line hover:text-bone'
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
