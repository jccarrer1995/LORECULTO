/** Nombres de las colecciones de Firestore (ver README, sección 7). */
export const COLLECTIONS = Object.freeze({
  GARMENTS: 'prendas',
  DESIGNS: 'disenos',
  DROPS: 'drops',
  CONFIG: 'config',
  ORDERS: 'pedidos',
  TRACKING: 'seguimiento',
})

/** ID del documento de configuración general dentro de `config`. */
export const STORE_CONFIG_ID = 'tienda'

export const SIZES = Object.freeze(['S', 'M', 'L', 'XL'])

export const COLORS = Object.freeze({
  negro: 'Negro',
  blanco: 'Blanco',
})

export const DESIGN_TAGS = Object.freeze({
  HOT: 'HOT',
  NUEVO: 'NUEVO',
  ULTIMOS_DIAS: 'ÚLTIMOS DÍAS',
})

/** Unidades máximas de una misma variante por pedido. */
export const MAX_QUANTITY_PER_ITEM = 10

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

export const DEFAULT_STORE_CONFIG = Object.freeze({
  whatsapp: '',
  envio: DEFAULT_SHIPPING_RATES,
  datosBancarios: { banco: '', tipoCuenta: '', numero: '', titular: '', cedulaRuc: '' },
  avisoEntrega: 'Se estampa para ti. Llega en 2 a 6 días hábiles según tu ciudad.',
})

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
