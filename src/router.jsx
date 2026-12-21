import { createBrowserRouter, redirect } from 'react-router'
import StoreLayout from './layouts/StoreLayout.jsx'
import About from './pages/store/About.jsx'
import Home from './pages/store/Home.jsx'
import Design from './pages/store/Design.jsx'
import Cart from './pages/store/Cart.jsx'
import Checkout from './pages/store/Checkout.jsx'
import Tracking from './pages/store/Tracking.jsx'
import NotFound from './pages/store/NotFound.jsx'
import SizeGuide from './pages/store/SizeGuide.jsx'
import Shipping from './pages/store/Shipping.jsx'
import Faq from './pages/store/Faq.jsx'
import Exchanges from './pages/store/Exchanges.jsx'
import Privacy from './pages/store/Privacy.jsx'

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
      { path: 'tallas', Component: SizeGuide },
      { path: 'envios', Component: Shipping },
      { path: 'preguntas', Component: Faq },
      { path: 'cambios', Component: Exchanges },
      { path: 'privacidad', Component: Privacy },
      { path: '*', Component: NotFound },
    ],
  },
  {
    path: '/admin',
    lazy: admin(() => import('./layouts/AdminLayout.jsx')),
    children: [
      { index: true, lazy: admin(() => import('./pages/admin/Dashboard.jsx')) },
      { path: 'disenos', lazy: admin(() => import('./pages/admin/Designs.jsx')) },
      // Drops vive ahora como pestaña de Diseños; el enlace viejo lleva ahí.
      { path: 'drops', loader: () => redirect('/admin/disenos?pestana=drops') },
      { path: 'tematicas', lazy: admin(() => import('./pages/admin/Topics.jsx')) },
      { path: 'calendario', lazy: admin(() => import('./pages/admin/Calendar.jsx')) },
      { path: 'pedidos', lazy: admin(() => import('./pages/admin/Orders.jsx')) },
      { path: 'inventario', lazy: admin(() => import('./pages/admin/Inventory.jsx')) },
      { path: 'configuracion', lazy: admin(() => import('./pages/admin/Settings.jsx')) },
    ],
  },
])
