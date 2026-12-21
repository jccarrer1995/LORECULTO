/** Nombres de las colecciones de Firestore (ver README, sección 7). */
export const COLLECTIONS = Object.freeze({
  GARMENTS: 'prendas',
  DESIGNS: 'disenos',
  DROPS: 'drops',
  TOPICS: 'tematicas',
  CONFIG: 'config',
  ORDERS: 'pedidos',
  TRACKING: 'seguimiento',
})

/** Correo público de la tienda (privacidad y contacto). El canal preferido es WhatsApp. */
export const STORE_EMAIL = 'lorecultostore@gmail.com'

/** Redes sociales de la tienda (usuario @loreculto). */
export const SOCIAL_LINKS = Object.freeze([
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/loreculto' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@loreculto' },
])

/** ID del documento de configuración general dentro de `config`. */
export const STORE_CONFIG_ID = 'tienda'

export const SIZES = Object.freeze(['S', 'M', 'L', 'XL'])

export const COLORS = Object.freeze({
  negro: 'Negro',
  blanco: 'Blanco',
})

/** Color de la tela de cada color, para las muestras redondas del filtro del catálogo. */
export const COLOR_SWATCHES = Object.freeze({
  negro: '#141414',
  blanco: '#f7f7f5',
})

export const DESIGN_TAGS = Object.freeze({
  HOT: 'HOT',
  NUEVO: 'NUEVO',
  ULTIMOS_DIAS: 'ÚLTIMOS DÍAS',
})

/** Unidades máximas de una misma variante por pedido. */
export const MAX_QUANTITY_PER_ITEM = 10

/** Líneas distintas que admite un pedido (las reglas de Firestore aceptan hasta 20). */
export const MAX_CART_LINES = 20

/** Canales por los que entra un pedido. */
export const ORDER_CHANNELS = Object.freeze({
  WHATSAPP: 'whatsapp',
  WEB: 'web',
})

export const ORDER_CHANNEL_LABELS = Object.freeze({
  [ORDER_CHANNELS.WHATSAPP]: 'WhatsApp',
  [ORDER_CHANNELS.WEB]: 'Web',
})

/** Máximo sugerido de diseños visibles a la vez (README, sección 5). */
export const MAX_VISIBLE_DESIGNS = 30

export const ORDER_STATUS = Object.freeze({
  PENDING_PAYMENT: 'pendiente_pago',
  PAID: 'pagado',
  IN_PRODUCTION: 'en_produccion',
  READY_TO_SHIP: 'listo_envio',
  SHIPPED: 'enviado',
  DELIVERED: 'entregado',
  CANCELLED: 'cancelado',
})

export const ORDER_STATUS_LABELS = Object.freeze({
  [ORDER_STATUS.PENDING_PAYMENT]: 'Pendiente de pago',
  [ORDER_STATUS.PAID]: 'Pagado',
  [ORDER_STATUS.IN_PRODUCTION]: 'En producción',
  [ORDER_STATUS.READY_TO_SHIP]: 'Listo para envío',
  [ORDER_STATUS.SHIPPED]: 'Enviado',
  [ORDER_STATUS.DELIVERED]: 'Entregado',
  [ORDER_STATUS.CANCELLED]: 'Cancelado',
})

export const SHIPPING_ZONES = Object.freeze({
  guayaquil: 'Guayaquil',
  nacional: 'Resto del Ecuador continental',
  especial: 'Galápagos y Oriente',
})

/** Tarifas iniciales; las vigentes viven en config/tienda y se editan desde el panel. */
export const DEFAULT_SHIPPING_RATES = Object.freeze({
  guayaquil: 3,
  nacional: 5,
  especial: 6,
  gratisDesde: 40,
})

/** Tipos de cuenta bancaria para recibir transferencias. */
export const BANK_ACCOUNT_TYPES = Object.freeze({
  ahorros: 'Ahorros',
  corriente: 'Corriente',
})

export const DEFAULT_STORE_CONFIG = Object.freeze({
  whatsapp: '',
  envio: DEFAULT_SHIPPING_RATES,
  datosBancarios: { banco: '', tipoCuenta: '', numero: '', titular: '', cedulaRuc: '' },
  avisoEntrega: 'Se estampa para ti. Llega en 2 a 6 días hábiles según tu ciudad.',
})

/**
 * Íconos que se pueden asignar a una temática, con su descripción para el panel.
 * Cada clave tiene su componente de Lucide en components/ui/TopicIcon.jsx.
 */
export const TOPIC_ICONS = Object.freeze({
  smile: 'Alegría',
  laugh: 'Risa',
  'cloud-rain': 'Tristeza',
  'heart-crack': 'Despecho',
  beer: 'Farra',
  wine: 'Vino',
  cake: 'Cumpleaños',
  'party-popper': 'Fiesta',
  gift: 'Regalo',
  heart: 'Amor',
  briefcase: 'Trabajo',
  coffee: 'Café',
  'gamepad-2': 'Gamer',
  music: 'Música',
  flame: 'Tendencia',
  skull: 'Humor negro',
  moon: 'Noche',
  trophy: 'Fútbol',
  dog: 'Mascotas',
  house: 'Familia',
  'mountain-snow': 'Ecuador',
  utensils: 'Comida',
  wifi: 'Internet',
  sparkles: 'Especial',
})

/**
 * Temáticas iniciales del catálogo (pills de la tienda). El ID del documento es el slug.
 * "Farra" en lugar de "Alcohol": las plataformas de anuncios restringen la palabra.
 */
export const DEFAULT_TOPICS = Object.freeze([
  { slug: 'alegria', nombre: 'Alegría', icono: 'smile', orden: 1, activa: true },
  { slug: 'tristeza', nombre: 'Tristeza', icono: 'cloud-rain', orden: 2, activa: true },
  { slug: 'farra', nombre: 'Farra', icono: 'beer', orden: 3, activa: true },
  { slug: 'cumpleanos', nombre: 'Cumpleaños', icono: 'cake', orden: 4, activa: true },
])

/** Prendas iniciales de la fase 1. El ID del documento es el slug. */
export const DEFAULT_GARMENTS = Object.freeze([
  {
    slug: 'clasica',
    nombre: 'Camiseta clásica',
    descripcion: 'Cuello redondo, 100 % algodón',
    precio: 20,
    colores: Object.keys(COLORS),
    tallas: [...SIZES],
    tablaMedidas: {},
    activa: true,
    orden: 1,
  },
  {
    slug: 'oversize',
    nombre: 'Camiseta oversize',
    descripcion: 'Gramaje alto, caída urbana',
    precio: 25,
    colores: Object.keys(COLORS),
    tallas: [...SIZES],
    tablaMedidas: {},
    activa: true,
    orden: 2,
  },
])
