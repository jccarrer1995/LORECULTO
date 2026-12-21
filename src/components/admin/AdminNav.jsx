import { CalendarDays, LayoutDashboard, LogOut, Package, Settings, Shirt, ShoppingBag, Tags } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import { logOut } from '../../lib/auth.js'

/** Secciones del panel, en el orden del menú. */
const ADMIN_LINKS = [
  { to: '/admin', label: 'Resumen', Icon: LayoutDashboard, end: true },
  { to: '/admin/disenos', label: 'Diseños', Icon: Shirt },
  { to: '/admin/tematicas', label: 'Temáticas', Icon: Tags },
  { to: '/admin/calendario', label: 'Calendario', Icon: CalendarDays },
  { to: '/admin/pedidos', label: 'Pedidos', Icon: ShoppingBag },
  { to: '/admin/inventario', label: 'Inventario', Icon: Package },
  { to: '/admin/configuracion', label: 'Configuración', Icon: Settings },
]

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
    isActive ? 'bg-culto text-white' : 'text-bone/70 hover:bg-line hover:text-bone'
  }`

/** Nombre de la sección abierta, para el botón del menú en móvil. */
export function useCurrentSection() {
  const { pathname } = useLocation()
  const current = ADMIN_LINKS.find(({ to, end }) => (end ? pathname === to : pathname.startsWith(to)))
  return current?.label ?? 'Menú'
}

/**
 * Enlaces del panel con ícono: en lista (barra lateral) o en dos columnas (menú móvil).
 * @param {{ columns?: boolean, onNavigate?: () => void }} props
 */
export default function AdminNav({ columns = false, onNavigate }) {
  return (
    <nav aria-label="Secciones del panel" className={columns ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-1'}>
      {ADMIN_LINKS.map(({ to, label, Icon, end }) => (
        <NavLink key={to} to={to} end={end} onClick={onNavigate} className={linkClass}>
          <Icon className="size-4 shrink-0" aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

/**
 * Correo de la sesión, cambio de tema y salida, para el pie del menú.
 * @param {{ email: string, themeToggle: import('react').ReactNode }} props
 */
export function AdminAccount({ email, themeToggle }) {
  return (
    <div className="space-y-2">
      <p className="truncate text-xs text-bone/50" title={email}>
        {email}
      </p>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={logOut}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-bone/60 hover:bg-line hover:text-bone"
        >
          <LogOut className="size-4" aria-hidden />
          Cerrar sesión
        </button>
        {themeToggle}
      </div>
    </div>
  )
}
