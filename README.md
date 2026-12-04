# LORECULTO

> Camisetas con el lore de internet. Piezas de culto para quienes entienden la referencia.

Tienda en línea de ropa estampada con memes y tendencias de redes sociales, con impresión bajo pedido para todo Ecuador.
Dominio: **loreculto.com**

Este documento es a la vez la **documentación técnica** y la **hoja de ruta operativa** para lanzar en **enero de 2027**.

---

## Índice

1. [Visión de marca](#1-visión-de-marca)
2. [Producto y precios](#2-producto-y-precios)
3. [Operación: producción y envíos](#3-operación-producción-y-envíos)
4. [Flujo del cliente](#4-flujo-del-cliente)
5. [Panel de administración](#5-panel-de-administración)
6. [Stack tecnológico](#6-stack-tecnológico)
7. [Modelo de datos (Firestore)](#7-modelo-de-datos-firestore)
8. [Imágenes: artes y mockups](#8-imágenes-artes-y-mockups)
9. [Seguridad y privacidad](#9-seguridad-y-privacidad)
10. [Fases de lanzamiento](#10-fases-de-lanzamiento)
11. [Roles del equipo](#11-roles-del-equipo)
12. [Decisiones pendientes](#12-decisiones-pendientes)

---

## 1. Visión de marca

**LORECULTO** une dos ideas:

- **Lore:** el trasfondo, las historias internas, los memes y códigos que solo entienden quienes viven conectados a internet.
- **Culto:** piezas icónicas con una comunidad fiel.

**Tono:** urbano, irreverente, ingenioso y actual. Streetwear moderno con humor inteligente de internet.

**Público objetivo:** jóvenes y adultos jóvenes de **18 a 32 años**, hombres y mujeres (corte unisex), nativos digitales activos en **TikTok e Instagram**.

**Mercado:** lanzamiento fuerte en **Guayaquil** (entrega local rápida) y **Quito**, con envíos a todo el Ecuador.

### Propuesta de valor

- **Diseños en tendencia, rápido:** de 2 a 4 diseños nuevos por semana, sobre memes y referencias del momento.
- **Catálogo corto a propósito:** máximo ~30 diseños activos. Menos opciones significa decisiones de compra más rápidas.
- **Drops por temporada:** las colecciones rotan, lo que genera urgencia ("se va pronto") y motivos para volver.
- **Precio plano por prenda:** el precio no depende del diseño, así que no hay fricción en la compra por impulso.
- **Compra fácil:** pedido por WhatsApp o pago en la web, como el cliente prefiera.

---

## 2. Producto y precios

### Prendas (fase 1)

| Prenda | Descripción | Precio |
|---|---|---|
| **Camiseta clásica** | Cuello redondo, 100 % algodón | **$20.00** *(alternativa: $25.00, por confirmar)* |
| **Camiseta oversize** | Gramaje alto, caída urbana | **$25.00** *(alternativa: $28.00, por confirmar)* |

> El precio pertenece a la **prenda**, no al diseño. Así se pueden lanzar decenas de diseños sin manejar una tarifa por cada meme.

### Variantes

- **Colores:** Negro y Blanco. *(Segunda tanda opcional: Gris jaspe y Crema/Bone.)*
- **Tallas:** S, M, L, XL. Corte **100 % unisex**.
- **XS y XXL:** solo bajo pedido especial, coordinado por WhatsApp. No aparecen en la web.

Cada diseño puede estar disponible en una o ambas prendas y en uno o ambos colores. Por ejemplo, un diseño con letras blancas solo se ofrece en negro.

### Expansión futura (fase 2 de producto)

Hoodies, gorras estampadas o bordadas, tote bags y packs de stickers (regalo o venta cruzada).
El modelo de datos ya contempla nuevas prendas sin rehacer nada (ver la colección `prendas`).

---

## 3. Operación: producción y envíos

### Producción bajo demanda (Print-on-Demand)

Se estampa **solo cuando el pedido está pagado**. No hay stock de camisetas estampadas, solo un **inventario base de camisetas lisas** por prenda, color y talla.

| Etapa | Tiempo |
|---|---|
| Producción / estampado | 1 a 2 días hábiles |
| Entrega en Guayaquil | 1 a 2 días hábiles (motorizado local) |
| Entrega en el resto del Ecuador | 2 a 4 días hábiles (Servientrega / Tramaco) |

Cada ficha de producto muestra el aviso: *"Se estampa para ti. Llega en 2 a 6 días hábiles según tu ciudad."*

### Envíos

| Zona | Método | Tarifa |
|---|---|---|
| Guayaquil | Delivery motorizado | **$3.00** *(o $3.50 según sector, por confirmar)* |
| Resto del Ecuador continental | Servientrega / Tramaco | **$5.00** |
| Galápagos y Oriente | Servientrega / Tramaco | **$6.00** |
| **Pedidos desde $40.00** | Cualquier zona | **Gratis** |

> El envío gratis desde $40 empuja a comprar 2 camisetas en un solo pedido.
> Las tarifas y el umbral se guardan en Firestore (`config/tienda`), así que se cambian desde el panel sin tocar código.

---

## 4. Flujo del cliente

```
Redes (TikTok / IG)  →  Catálogo / Drops  →  Ficha del diseño  →  Carrito
                                                                    │
                                    ┌───────────────────────────────┴──────────────┐
                                    ▼                                              ▼
                           Pedir por WhatsApp                           Checkout en la web
                     (mensaje armado con código)                (datos, envío, método de pago)
                                    │                                              │
                                    └──────────────► Pago confirmado ◄─────────────┘
                                                          │
                                         Producción → Envío → Entregado
                                                          │
                                           Seguimiento con código del pedido
```

### Paso a paso

1. **Llega desde redes.** Cada diseño tiene su propio enlace (`loreculto.com/d/hoo-yaa`) para compartir en TikTok, Instagram y WhatsApp.
2. **Catálogo / Drops.** Portada con el drop actual, etiquetas (`HOT`, `NUEVO`, `ÚLTIMOS DÍAS`) y filtros por prenda y color.
3. **Ficha del diseño.** Mockups por color, selector de **prenda** (clásica u oversize), **color**, **talla** y **cantidad**. Incluye tabla de medidas, precio, tiempo de entrega y botón de compartir.
4. **Carrito.** Resumen con subtotal, costo de envío según la zona y el aviso *"Te faltan $X para envío gratis"*.
5. **Dos caminos de compra:**
   - **Pedir por WhatsApp:** el sitio guarda el pedido en Firestore con estado `pendiente_pago` y abre WhatsApp con un mensaje listo, por ejemplo:
     > *Hola LoreCulto, quiero hacer este pedido (LC-7KQ2MX): 2× "Can I get a Hoo yaa?" · Camiseta oversize · Negro · M — $50.00. Envío: Guayaquil (gratis). Total: $50.00*
   - **Checkout en la web:** nombre, teléfono, ciudad, dirección y método de pago:
     - **MVP:** transferencia bancaria o **DeUna**. El cliente sube o envía el comprobante y el equipo lo valida en el panel.
     - **Fase 3:** pago con tarjeta mediante **PayPhone**, confirmado de forma automática.
6. **Pago confirmado.** El equipo marca el pedido como `pagado` y entra a producción.
7. **Seguimiento.** En `loreculto.com/seguimiento`, el cliente ingresa su código (`LC-7KQ2MX`) y ve el estado y, cuando aplique, la guía de envío.

### Estados de un pedido

| Estado | Significado |
|---|---|
| `pendiente_pago` | Pedido creado, esperando pago o comprobante |
| `pagado` | Pago validado, listo para producir |
| `en_produccion` | Estampando |
| `listo_envio` | Empacado, esperando al courier o motorizado |
| `enviado` | En camino (con número de guía) |
| `entregado` | Recibido por el cliente |
| `cancelado` | No se concretó (sin pago, error, etc.) |

---

## 5. Panel de administración

Ruta privada `/admin`, con acceso **solo para Juan y Sergio** (Firebase Auth y lista de correos autorizados).

### Diseños

- Crear y editar diseños: nombre, slug, descripción corta, prendas y colores disponibles, mockups, arte de impresión y etiquetas.
- **Interruptor Visible / Oculto:** quita un diseño de la tienda sin borrarlo.
- **Orden manual:** decidir qué diseño sale primero en la portada.
- **Etiquetas:** `HOT`, `NUEVO`, `ÚLTIMOS DÍAS`.

### Drops y temporadas

- Crear colecciones, por ejemplo "Drop Enero 2027" o "Mundial".
- **Activar o desactivar un drop completo** de un golpe. Los diseños viejos quedan archivados y pueden volver.
- Límite sugerido: aviso visual cuando haya más de 30 diseños visibles.

### Pedidos

- Lista filtrable por estado, fecha, ciudad y canal (WhatsApp o web).
- Detalle: cliente, ítems, total, comprobante de pago y dirección.
- Cambiar estado con un clic y registrar el **número de guía** del courier.
- **Hoja de producción:** lista de lo que hay que estampar hoy, agrupada por diseño, prenda, color y talla, con enlace al arte de impresión.

### Inventario base (camisetas lisas)

- Stock por prenda, color y talla. Por ejemplo, *Oversize, Negro, M: 14 unidades*.
- Se descuenta al pasar un pedido a `en_produccion`.
- Alerta de stock bajo, configurable por variante.

### Configuración

- Precios, descripción, visibilidad y medidas por talla de cada prenda; tarifas de envío, umbral de envío gratis, número de WhatsApp, datos bancarios para transferencia y aviso de entrega.

### Métricas básicas

- Pedidos y ventas por semana, diseños más vendidos, tallas y colores más pedidos, y canal (WhatsApp o web).

---

## 6. Stack tecnológico

| Capa | Tecnología | Uso |
|---|---|---|
| Frontend | **React + Vite** | Tienda y panel de administración (SPA) |
| Estilos | **Tailwind CSS** | Diseño propio, mobile-first |
| Rutas | React Router | `/`, `/d/:slug`, `/carrito`, `/checkout`, `/seguimiento`, `/admin/*` |
| Base de datos | **Firebase Firestore** | Diseños, prendas, drops, pedidos, clientes, inventario, configuración |
| Autenticación | **Firebase Auth** | Login del panel (Google o correo) |
| Hosting | **Firebase Hosting** | Sitio estático en CDN, dominio `loreculto.com` |
| Imágenes | **Cloudinary** | Mockups optimizados (WebP/AVIF, tamaños automáticos) y artes de impresión |
| Funciones de servidor | **Cloud Functions** *(fase 3)* | Webhook de PayPhone, validación de totales, notificaciones |
| Pagos | Transferencia / **DeUna** (MVP) y **PayPhone** (fase 3) | Pasarelas disponibles para comercios en Ecuador |
| Pedidos por chat | **WhatsApp** (enlace `wa.me` con mensaje armado) | Canal principal en el MVP |

### Plan de Firebase

- **MVP en plan Spark (gratis):** Hosting, Firestore y Auth alcanzan de sobra para este volumen. Las imágenes van en Cloudinary (plan gratis), así que no hace falta Firebase Storage.
- **Fase 3, plan Blaze (pago por uso):** necesario para Cloud Functions (PayPhone). Con este tráfico el costo esperado es de centavos. Configurar una **alerta de presupuesto** al activarlo.

### Variables de entorno

Nada sensible va en el repositorio. Archivo `.env.local` (no versionado):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

> El número de WhatsApp y los datos bancarios viven en `config/tienda` (Firestore), editables desde el panel.

---

## 7. Modelo de datos (Firestore)

```
prendas/{prendaId}            Tipos de prenda y su precio
disenos/{disenoId}            Los diseños (memes) del catálogo
drops/{dropId}                Colecciones / temporadas
tematicas/{slug}              Temáticas del catálogo (pills: Alegría, Farra, Cumpleaños…)
pedidos/{pedidoId}            Pedidos completos (privado)
seguimiento/{codigo}          Estado público mínimo de cada pedido
clientes/{telefono}           Datos de clientes (privado)
inventario/{prenda_color_talla}   Stock de camisetas lisas (privado)
config/tienda                 Precios de envío, WhatsApp, datos bancarios
contadores/pedidos            Correlativo para códigos LC-0001
```

### `prendas`

```js
{
  nombre: "Camiseta oversize",
  slug: "oversize",
  precio: 25.00,
  colores: ["negro", "blanco"],
  tallas: ["S", "M", "L", "XL"],
  descripcion: "Gramaje alto, caída urbana",
  tablaMedidas: { S: { ancho: 52, largo: 70 }, M: { ... } }, // cm
  activa: true,
  orden: 2
}
```

### `disenos`

```js
{
  nombre: "Can I get a Hoo yaa?",
  slug: "hoo-yaa",
  descripcion: "Para los que siempre llegan con energía.",
  dropId: "drop-enero-2027",
  tematicaId: "farra",                  // opcional: pill del catálogo donde aparece
  prendas: ["clasica", "oversize"],     // en qué prendas se ofrece
  colores: ["negro"],                   // en qué colores se ofrece
  mockups: {                            // public_id de Cloudinary por prenda y color
    "oversize_negro": ["loreculto/mockups/hoo-yaa-ov-negro-1", "..."],
    "clasica_negro":  ["loreculto/mockups/hoo-yaa-cl-negro-1"]
  },
  arteImpresion: "loreculto/artes/hoo-yaa-v2",  // archivo para el estampado (privado)
  etiquetas: ["HOT"],                   // HOT | NUEVO | ULTIMOS_DIAS
  visible: true,
  orden: 1,
  creadoEn: Timestamp,
  actualizadoEn: Timestamp
}
```

> **Las variantes no se guardan como documentos.** Se calculan como *prendas × colores × tallas* del diseño y de la prenda. El precio sale siempre de `prendas`.

### `tematicas`

```js
// tematicas/farra
{ nombre: "Farra", icono: "beer", orden: 3, activa: true }   // icono: clave de TOPIC_ICONS (íconos Lucide)
```

Los diseños siguen siendo memes; la temática solo los organiza. En la tienda aparece una pill por cada temática activa que tenga diseños visibles, y el enlace `loreculto.com/?tema=farra` abre el catálogo filtrado (útil para redes). Se usa "Farra" y no "Alcohol" porque las plataformas de anuncios restringen esa palabra.

### `drops`

```js
{
  nombre: "Drop Enero 2027",
  slug: "drop-enero-2027",
  activo: true,           // si es false, sus diseños no se muestran aunque estén visibles
  fechaInicio: Timestamp,
  fechaFin: Timestamp | null
}
```

Un diseño aparece en la tienda solo si `diseno.visible == true` **y** su drop está `activo`.

### `pedidos`

```js
{
  codigo: "LC-7KQ2MX",               // también es el ID del documento. Aleatorio (sin 0/O ni 1/I) para que nadie adivine pedidos ajenos
  canal: "whatsapp",                 // whatsapp | web
  estado: "pagado",
  cliente: { nombre, telefono, correo, ciudad, provincia, direccion, referencia },
  items: [
    {                                // copia de los datos al momento de la compra
      disenoId, disenoNombre: "Can I get a Hoo yaa?",
      prenda: "oversize", color: "negro", talla: "M",
      cantidad: 2, precioUnitario: 25.00
    }
  ],
  subtotal: 50.00,
  zonaEnvio: "guayaquil",            // guayaquil | nacional | especial
  costoEnvio: 0.00,
  total: 50.00,
  pago: {
    metodo: "transferencia",         // transferencia | deuna | payphone | efectivo
    comprobanteUrl: "...",
    referencia: "...",
    confirmadoEn: Timestamp
  },
  envio: { courier: "Servientrega", guia: "123456789" },
  historial: [ { estado: "pendiente_pago", fecha: Timestamp }, ... ],
  notas: "",
  creadoEn: Timestamp
}
```

### `seguimiento`

Documento público mínimo, **sin datos personales**, para la página de seguimiento. Lo crea y actualiza el panel en cada cambio de estado (el primero, al confirmar el pago), así que un pedido recién hecho todavía no tiene seguimiento:

```js
// seguimiento/LC-7KQ2MX
{ estado: "enviado", courier: "Servientrega", guia: "123456789", actualizadoEn: Timestamp }
```

### `clientes`

```js
// clientes/0991234567
{ nombre, correo, ciudad, direccion, pedidos: 3, totalGastado: 75.00, ultimoPedido: Timestamp }
```

### `inventario`

```js
// inventario/oversize_negro_M
{ prenda: "oversize", color: "negro", talla: "M", stock: 14, minimo: 5 }
```

### `config/tienda`

```js
{
  whatsapp: "5939XXXXXXXX",          // se edita en el panel: Configuración → WhatsApp de la tienda
  envio: { guayaquil: 3.00, nacional: 5.00, especial: 6.00, gratisDesde: 40.00 },
  datosBancarios: { banco, tipoCuenta, numero, titular, cedulaRuc },
  avisoEntrega: "Se estampa para ti. Llega en 2 a 6 días hábiles según tu ciudad."
}
```

---

## 8. Imágenes: artes y mockups

Hay dos tipos de imagen por diseño:

| Tipo | Qué es | Dónde | Quién lo ve |
|---|---|---|---|
| **Mockup** | Foto o render de la camiseta puesta (como en las fichas del catálogo) | Cloudinary, carpeta `loreculto/mockups/` | Público |
| **Arte de impresión** | Archivo en alta resolución (PNG transparente) para estampar | Cloudinary, carpeta `loreculto/artes/`, **tipo autenticado** | Solo el panel |

**Pautas para los mockups:**

- Formato cuadrado (1:1) o 4:5, mínimo 1200 px, misma luz y encuadre en todo el catálogo.
- Al menos 1 mockup por cada combinación prenda + color ofrecida.
- La primera imagen de cada diseño es también la vista previa al compartir en redes.
- Cloudinary entrega cada imagen en el formato y tamaño justo para cada pantalla, así el sitio carga rápido con datos móviles.

---

## 9. Seguridad y privacidad

- **Reglas de Firestore:**
  - `prendas`, `disenos`, `drops` y `seguimiento`: lectura pública. Escritura solo para administradores.
  - `pedidos`: el público puede **crear** (con validación de campos), pero no leer ni editar. Solo los administradores leen y editan.
  - `clientes`, `inventario` y `contadores`: solo administradores.
  - `config/tienda`: lectura pública de los campos necesarios. Escritura solo para administradores.
- **Administradores:** definidos por correo en las reglas o mediante *custom claims*.
- **Totales:** en el MVP el cliente calcula el total, pero **ningún pedido se produce sin validación manual del pago**. En la fase 3 una Cloud Function recalcula el total en el servidor antes de cobrar con PayPhone.
- **Datos personales:** el teléfono y la dirección nunca se exponen públicamente. El seguimiento usa solo el código del pedido.
- **Claves:** fuera del repositorio (`.env.local`, en `.gitignore`).

---

## 10. Fases de lanzamiento

### Fase 1: MVP (diciembre 2026)

**Objetivo:** tienda funcional con pedidos por WhatsApp y transferencia, y un panel para gestionar diseños y pedidos.

- [ ] Proyecto React + Vite + Tailwind, repositorio y despliegue en Firebase Hosting
- [ ] Proyecto Firebase (Firestore, Auth) y cuenta de Cloudinary
- [ ] Dominio `loreculto.com` conectado
- [ ] Identidad visual: logo, colores, tipografías
- [ ] Tienda: portada / drop, catálogo con filtros, ficha del diseño, carrito
- [ ] Pedido por WhatsApp con código y registro en Firestore
- [ ] Checkout web con transferencia / DeUna y envío de comprobante
- [ ] Página de seguimiento
- [ ] Panel: login, CRUD de diseños, drops, visibilidad y orden
- [ ] Panel: pedidos por estado y hoja de producción
- [ ] Reglas de seguridad de Firestore
- [ ] Carga de los primeros 8 a 12 diseños con sus mockups
- [x] Páginas: tabla de tallas, envíos, preguntas frecuentes, políticas de cambio y privacidad
- [ ] Prueba interna completa: pedido, pago, producción y entrega real

### Fase 2: salida a producción (enero 2027)

**Objetivo:** lanzamiento público y operación diaria.

- [ ] Lanzamiento coordinado con contenido en TikTok e Instagram
- [ ] Inventario base en el panel, con descuento automático
- [x] Métricas básicas en el panel
- [ ] Ritmo de 2 a 4 diseños nuevos por semana hasta llegar a ~30
- [x] Vista previa al compartir cada diseño en WhatsApp e Instagram
- [ ] Ajustes según los primeros pedidos (tallas, tiempos, envíos)

### Fase 3: automatización y escalado (febrero 2027 en adelante)

- [ ] Plan Blaze y Cloud Functions
- [ ] Pago con tarjeta vía **PayPhone**, con confirmación automática
- [ ] Notificaciones al cliente por cambio de estado (correo o WhatsApp)
- [ ] Cupones y packs (por ejemplo, 2 camisetas a precio especial)
- [ ] Nuevas prendas: hoodies, gorras, tote bags, stickers
- [ ] Nuevos colores: Gris jaspe y Crema/Bone
- [ ] Facturación electrónica (SRI) cuando el volumen lo requiera

---

## 11. Roles del equipo

| Persona | Responsabilidades |
|---|---|
| **Juan** | Desarrollo web, infraestructura (Firebase, Cloudinary, dominio), automatización, carga y mantenimiento del catálogo digital, métricas |
| **Sergio** | Estampado y producción, control de calidad, empaque, logística de envíos (motorizados y courier), manejo del inventario base |
| **Ambos** | Búsqueda de tendencias y memes, creación de diseños y mockups con IA y modelos, contenido para redes, atención por WhatsApp |

---

## 12. Decisiones pendientes

| Tema | Opciones | Estado |
|---|---|---|
| Precio camiseta clásica | $20.00 / $25.00 | Por definir |
| Precio camiseta oversize | $25.00 / $28.00 | Por definir |
| Envío Guayaquil | $3.00 fijo / $3.50 según sector | Por definir |
| Vista previa al compartir (SPA con Vite) | Prerender por diseño en el build / Cloud Function que sirva las etiquetas Open Graph | Prerender en el build (`scripts/prerender-previews.mjs`) |
| Proveedor de camisetas lisas | — | Por definir |
| Técnica de estampado | DTF / vinil / serigrafía | Por definir |
| Política de cambios por talla | Sin cambios por talla ni por arrepentimiento; reposición sin costo por defecto o error (/cambios) | Definido |
| Cuenta bancaria del negocio y RUC (RIMPE) | — | Por definir |

---

## Desarrollo local

Requisitos: Node 20 o superior.

```bash
npm install
cp .env.example .env.local   # y completar los valores de Firebase y Cloudinary
npm run dev                  # http://localhost:5173
npm run build                # genera dist/ y la vista previa al compartir de cada diseño
npm run publicar             # build + deploy a Firebase Hosting
```

WhatsApp no ejecuta JavaScript: para que un enlace /d/{slug} muestre la foto, el nombre y el precio del diseño, el build crea `dist/d/{slug}.html` con sus etiquetas Open Graph (Hosting los sirve con `cleanUrls`). Un diseño publicado desde el panel tiene su vista previa propia después del siguiente `npm run publicar`; mientras tanto muestra la general.

### Estructura

```
src/
  main.jsx, router.jsx      Entrada y rutas (el panel /admin se carga aparte)
  lib/firebase.js           Firebase App + Firestore
  lib/auth.js               Login con Google y verificación de administrador (solo panel)
  lib/cloudinary.js         URLs optimizadas y subida de mockups
  layouts/                  StoreLayout (tienda) y AdminLayout (panel con login)
  pages/store/              Portada, ficha, carrito, checkout, seguimiento, 404
  pages/admin/              Resumen, diseños, drops, pedidos, inventario, configuración
scripts/                    Vista previa al compartir de cada diseño (se ejecuta en el build)
firestore.rules             Reglas de seguridad
firebase.json, .firebaserc  Hosting (SPA) y Firestore del proyecto loreculto-prd
```

### Acceso al panel

Un correo es administrador si existe el documento `admins/{correo}` en Firestore (sin campos obligatorios). Se crea a mano desde la consola de Firebase; nadie puede crearlo desde la web.
