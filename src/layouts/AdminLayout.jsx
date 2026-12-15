import { Outlet } from 'react-router'
import AdminMobileBar from '../components/admin/AdminMobileBar.jsx'
import AdminNav, { AdminAccount } from '../components/admin/AdminNav.jsx'
import BrandLogo from '../components/BrandLogo.jsx'
import Button from '../components/ui/Button.jsx'
import ThemeToggle from '../components/ui/ThemeToggle.jsx'
import { logOut, signInWithGoogle, useAdminSession } from '../lib/auth.js'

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

export default function AdminLayout() {
  const { status, user } = useAdminSession()

  if (status === 'loading') {
    return <Screen><p className="text-bone/60">Cargando…</p></Screen>
  }

  if (status === 'signedOut') {
    return (
      <Screen>
        <Button size="lg" className="w-full" onClick={() => signInWithGoogle().catch(console.error)}>
          Entrar con Google
        </Button>
      </Screen>
    )
  }

  if (status === 'denied') {
    return (
      <Screen>
        <p className="text-bone/70">
          <span className="font-semibold text-bone">{user.email}</span> no tiene acceso al panel.
        </p>
        <Button size="lg" className="w-full" onClick={logOut}>
          Cambiar de cuenta
        </Button>
      </Screen>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <AdminMobileBar email={user.email} />
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 overflow-y-auto border-r border-line bg-panel p-4 md:flex">
        <BrandLogo className="h-auto w-44" />
        <AdminNav />
        <div className="mt-auto border-t border-line pt-4">
          <AdminAccount email={user.email} themeToggle={<ThemeToggle />} />
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}
