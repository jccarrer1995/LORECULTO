import { createBrowserRouter } from 'react-router'
import StoreLayout from './layouts/StoreLayout.jsx'
import About from './pages/store/About.jsx'
import Home from './pages/store/Home.jsx'
import Design from './pages/store/Design.jsx'
import Cart from './pages/store/Cart.jsx'
import Checkout from './pages/store/Checkout.jsx'
import Tracking from './pages/store/Tracking.jsx'
import NotFound from './pages/store/NotFound.jsx'

// El panel se carga aparte (lazy), así la tienda no descarga el código de administración.
const admin = (load) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    Component: StoreLayout,
    children: [
      { index: true, Component: Home },
      { path: 'd/:slug', Component: Design },
      { path: 'carrito', Component: Cart },
      { path: 'checkout', Component: Checkout },
      { path: 'seguimiento', Component: Tracking },
      { path: 'nosotros', Component: About },
      { path: '*', Component: NotFound },
    ],
  },
  {
    path: '/admin',
    lazy: admin(() => import('./layouts/AdminLayout.jsx')),
    children: [
      { index: true, lazy: admin(() => import('./pages/admin/Dashboard.jsx')) },
      { path: 'disenos', lazy: admin(() => import('./pages/admin/Designs.jsx')) },
      { path: 'drops', lazy: admin(() => import('./pages/admin/Drops.jsx')) },
      { path: 'tematicas', lazy: admin(() => import('./pages/admin/Topics.jsx')) },
      { path: 'pedidos', lazy: admin(() => import('./pages/admin/Orders.jsx')) },
      { path: 'inventario', lazy: admin(() => import('./pages/admin/Inventory.jsx')) },
      { path: 'configuracion', lazy: admin(() => import('./pages/admin/Settings.jsx')) },
    ],
  },
])
