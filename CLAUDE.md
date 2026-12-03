# CLAUDE.md — LoreCulto

Actúa como un **Arquitecto Frontend Senior**. Estamos desarrollando el e-commerce **LoreCulto** (`loreculto.com`) usando **React 19, Vite 8, Tailwind CSS v4, React Router y Firebase (Firestore, Auth) + Cloudinary**, escrito en **JavaScript moderno (ES2024+, sin TypeScript)**.

Respeta estrictamente la estructura de carpetas ya creada en el proyecto y aplica estas reglas de arquitectura, seguridad y calidad (estándar SonarCloud / SonarQube) en cada archivo nuevo o modificado.

## Comandos

```bash
npm run dev       # Servidor de desarrollo (Vite)
npm run build     # Build de producción
npm run preview   # Previsualizar el build
```

## 1. Estructura de carpetas (respetar lo existente y escalar limpio)

```text
src/
├── components/          # Componentes UI reutilizables (dividir en ui/, store/, admin/ al crecer)
├── context/             # React Contexts globales (AuthContext.jsx, CartContext.jsx)
├── layouts/             # Plantillas base ya definidas:
│   ├── AdminLayout.jsx
│   └── StoreLayout.jsx
├── lib/                 # Inicialización de SDKs externos (NO lógica de negocio aquí):
│   ├── auth.js
│   ├── cloudinary.js
│   └── firebase.js
├── pages/               # Vistas conectadas a router.jsx (mantener ligeras, solo UI y estado de vista)
│   ├── admin/           # Dashboard.jsx, Designs.jsx, Drops.jsx, Inventory.jsx, Orders.jsx, Settings.jsx
│   └── store/           # Home.jsx, Design.jsx, Cart.jsx, Checkout.jsx, Tracking.jsx, NotFound.jsx
├── services/            # Consultas a Firestore y APIs externas (orderService.js, designService.js, dropService.js)
├── hooks/               # Custom Hooks (useCart.js, useOrders.js)
├── utils/               # Funciones puras, validaciones, formateo USD y constantes (SHIPPING_RATES, ORDER_STATUS)
├── index.css            # Configuración Tailwind v4 (@import "tailwindcss"; y variables @theme)
├── main.jsx
└── router.jsx           # Definición centralizada de rutas públicas y privadas (/admin)
```

`context/`, `services/`, `hooks/` y `utils/` se crean cuando se necesiten, siguiendo esta estructura.

## 2. Límites de tamaño y separación de capas

- **Máximo 150–200 líneas por componente o página (`.jsx`).** Si una vista en `pages/admin/` o `pages/store/` supera ese límite, extrae bloques visuales a `src/components/` o lógica de estado a un Custom Hook.
- **Máximo 30–40 líneas por función** y una sola responsabilidad por archivo.
- **Prohibido llamar a Firestore directo desde `pages/` o `components/`:** ningún archivo `.jsx` debe importar `getDocs`, `addDoc`, `updateDoc` o `deleteDoc`. Toda operación de base de datos vive en `src/services/` y se invoca desde las vistas o hooks.

## 3. Estándar SonarQube / SonarCloud (Cognitive Complexity & Clean Code)

- **Complejidad Cognitiva baja (< 15 por función):** evita `if/else` anidados. Usa early returns (cláusulas de guarda), ternarios simples o diccionarios de mapeo en lugar de `switch` extensos.
- **Cero código muerto o duplicado (DRY):** no dejes `console.log`, variables sin usar, imports huérfanos ni código comentado. Extrae cualquier bloque lógico o visual repetido 2 o más veces.
- **Convenciones de nombres:**
  - Componentes, Layouts y Páginas: `PascalCase.jsx` (ej. `StoreLayout.jsx`, `Orders.jsx`).
  - Hooks: `camelCase` iniciando con `use` (ej. `useCart.js`, `useOrders.js`).
  - Servicios, librerías y utilidades: `camelCase.js` (ej. `orderService.js`, `cloudinary.js`).
  - Constantes globales: `UPPER_SNAKE_CASE` (ej. `SHIPPING_RATES`, `SIZES`, `ORDER_STATUS`).
- **JSDoc en servicios:** documenta con JSDoc los parámetros y retornos de los métodos en `src/services/` para tener autocompletado claro sin TypeScript.

## 4. Seguridad y credenciales (cero fugas)

- **PROHIBIDO** hardcodear API Keys, tokens, secrets o credenciales en el código fuente.
- Toda variable sensible (`VITE_FIREBASE_*`, `VITE_CLOUDINARY_*`) se lee exclusivamente desde `import.meta.env` (configurada en `.env.local` y documentada sin valores en `.env.example`).
- Valida y sanitiza todos los formularios (checkout del cliente y creación/edición en `/admin`) antes de enviar datos a Firestore.

## 5. Buenas prácticas del stack (React 19 + Vite 8 + Tailwind 4 + Firebase)

- **React 19:** componentes funcionales limpios; evita `useEffect` innecesarios para calcular valores derivados (subtotales del carrito, costo de envío) que pueden resolverse directo en render.
- **Tailwind CSS v4:** usa variables `@theme` en `src/index.css` para la paleta de colores y tipografías de LoreCulto, evitando colores arbitrarios (`bg-[#...]`) en los componentes.
- **Rendimiento:** usa `React.lazy` + `Suspense` en `src/router.jsx` para cargar las rutas de `pages/admin/` bajo demanda, y aplica transformaciones automáticas de Cloudinary (`f_auto,q_auto`) al renderizar mockups de camisetas.

## Forma de trabajo

Antes de escribir código para una nueva tarea:

1. Indica qué archivos vas a crear o modificar dentro de la estructura actual.
2. Entrega código completo, limpio y listo para producción, sin placeholders ni bloques incompletos.
