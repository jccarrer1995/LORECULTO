import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import BrandLogo from '../BrandLogo.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import AdminNav, { AdminAccount, useCurrentSection } from './AdminNav.jsx'

/**
 * Barra superior del panel en móvil: logo y un botón con la sección actual que despliega el menú.
 * @param {{ email: string }} props
 */
export default function AdminMobileBar({ email }) {
  const [open, setOpen] = useState(false)
  const section = useCurrentSection()
  const close = () => setOpen(false)
  const MenuIcon = open ? X : Menu

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-panel/95 backdrop-blur md:hidden">
      <div className="flex h-16 items-center justify-between gap-3 px-4">
        <BrandLogo className="h-10 w-auto" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="admin-menu"
          aria-label={open ? 'Cerrar menú' : `Abrir menú. Sección actual: ${section}`}
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:bg-line"
        >
          {section}
          <MenuIcon className="size-4" aria-hidden />
        </button>
      </div>
      {open && (
        <div id="admin-menu" className="space-y-4 border-t border-line px-4 pt-4 pb-5">
          <AdminNav columns onNavigate={close} />
          <div className="border-t border-line pt-4">
            <AdminAccount email={email} themeToggle={<ThemeToggle />} />
          </div>
        </div>
      )}
    </header>
  )
}
