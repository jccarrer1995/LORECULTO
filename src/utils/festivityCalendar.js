/**
 * Calendario de festividades de Ecuador 2027 con ideas de drops y diseños, para la sección Calendario del panel.
 * Las fechas son las de la celebración; algunos feriados oficiales se trasladan a viernes o lunes.
 * `lanzamientoDias`: cuántos días antes conviene abrir el drop (estampado bajo pedido + 2 a 6 días de envío).
 */
export const FESTIVITIES_2027 = Object.freeze([
  {
    id: 'ano-nuevo',
    nombre: 'Año Nuevo',
    fecha: '2027-01-01',
    fechaTexto: 'Viernes 1 de enero',
    drops: ['Propósitos fallidos', 'Año nuevo, mismo yo', 'Ya mismo empiezo'],
    slug: 'ano-nuevo-2027',
    disenos: [
      '"Este año sí" (en la espalda: "mentira")',
      '"Ya mismo empiezo el gym"',
      '"Nuevo año, mismo chuchaqui"',
      '"Propósito 2027: dormir más"',
      'Lista de propósitos todos tachados',
      '"Cargando 2027… 3%"',
      '"Sobreviví al 2026"',
      '"La cuesta de enero me ganó"',
      '"Año nuevo, mismas deudas"',
      '"Modo ahorro: enero"',
    ],
  },
  {
    id: 'carnaval',
    nombre: 'Carnaval',
    fecha: '2027-02-09',
    fechaTexto: 'Lunes 8 y martes 9 de febrero',
    drops: ['Mojado pero con estilo', 'Carnaval sin filtro', 'Espuma y Lore'],
    slug: 'carnaval-2027',
    disenos: [
      '"Mojado pero con estilo"',
      '"Llevo carioca y no tengo miedo de usarla"',
      '"Zona libre de espuma (mentira)"',
      '"Inmune al agua"',
      'Globo de agua con cara de meme',
      '"Achachay, el agua está fría"',
      '"Ya mismo te mojo"',
      '"Seco hasta el martes"',
      '"Guaranda o nada"',
      '"Este año no me mojan", con un tachón',
    ],
  },
  {
    id: 'san-valentin',
    nombre: 'San Valentín',
    fecha: '2027-02-14',
    fechaTexto: 'Domingo 14 de febrero',
    drops: ['Amor de meme', 'Soltero pero con WiFi', 'Visto a las 3:00'],
    slug: 'san-valentin-2027',
    disenos: [
      '"Te quiero más que a mi WiFi"',
      '"Visto ✓✓"',
      '"Red flag certificado"',
      '"Tóxico pero leal"',
      '"Player 1 / Player 2" (en pareja)',
      '"Mi crush ni sabe que existo"',
      '"Soltero por elección (de ellas)"',
      '"Amor de lejos, amor de WhatsApp"',
      '"Contigo hasta que se acabe la batería"',
      '"Te dejé en visto por amor"',
    ],
  },
  {
    id: 'dia-mujer',
    nombre: 'Día de la Mujer',
    fecha: '2027-03-08',
    fechaTexto: 'Lunes 8 de marzo',
    drops: ['Ñaña power', 'Ella manda', 'Reina del lore'],
    slug: 'dia-mujer-2027',
    nota: 'El 8M también es una fecha de lucha: tono de orgullo y poder, sin chistes de "regalito" ni de cocina.',
    disenos: [
      '"Ñaña power"',
      '"Main character"',
      '"Calladita no me veo más bonita"',
      '"No soy mandona, tengo ideas de líder"',
      '"La que sabe, sabe"',
      '"Hecha de café y paciencia"',
      '"Mente de jefa"',
      '"Ella no te debe nada"',
      '"Ñaña, tú puedes"',
      '"Bendecida y estresada"',
    ],
  },
  {
    id: 'semana-santa',
    nombre: 'Semana Santa',
    fecha: '2027-03-26',
    fechaTexto: 'Viernes Santo 26 de marzo · Pascua 28 de marzo',
    drops: ['Team fanesca', 'Fanesca de culto', 'Feriado sagrado'],
    slug: 'semana-santa-2027',
    disenos: [
      '"Team fanesca"',
      '"Fanesca: 12 granos, 0 arrepentimientos"',
      '"Segundo plato y sin culpa"',
      '"Rey de la fanesca"',
      '"Prueba de fe: la fanesca de mi abuela"',
      '"Con molo y sin miedo"',
      '"Bacalao lover"',
      '"Feriado = sagrado"',
      '"Fanesca antes que todo"',
      '"Huevito de pascua hunter"',
    ],
  },
  {
    id: 'regreso-clases',
    nombre: 'Regreso a clases',
    fecha: '2027-04-26',
    fechaAproximada: true,
    fechaTexto: 'Costa: abril o mayo · Sierra y Amazonía: septiembre',
    drops: ['Lunes otra vez', 'Modo clases', 'Guambra estudioso'],
    slug: 'regreso-clases-2027',
    nota: 'Fecha aproximada: la confirma el Ministerio de Educación. El mismo drop sirve para Costa y Sierra. Público: universitarios, profes y papás.',
    disenos: [
      '"No hice la tarea"',
      '"Profe, se me fue el internet"',
      '"Ya mismo estudio"',
      '"Mañana empiezo a estudiar"',
      '"Sobreviviente del lunes"',
      '"Mi cerebro en modo avión"',
      '"El chat del curso me tiene loco"',
      '"Copiando con estilo"',
      '"Recreo es lo mejor"',
      '"Nerd pero bacán"',
    ],
  },
  {
    id: 'dia-madre',
    nombre: 'Día de la Madre',
    fecha: '2027-05-09',
    fechaTexto: 'Domingo 9 de mayo',
    drops: ['Porque lo digo yo', 'Mamá de culto', 'Mamá tenía razón'],
    slug: 'dia-madre-2027',
    nota: 'Fecha límite para pedir y recibir a tiempo: 30 de abril. Ponla en la descripción.',
    disenos: [
      '"Porque lo digo yo"',
      '"¿Y si tu amigo se tira de un puente?"',
      '"No estoy gritando, así hablo"',
      '"Cuando lleguemos hablamos"',
      '"¿Ya comiste?"',
      '"Hay comida en la casa"',
      '"Precisión nivel chancla"',
      '"Apaga esa luz, ¿la pagas tú?"',
      '"Mamá de perrhijos"',
      '"Mi mamá tenía razón (no le digan)"',
    ],
  },
  {
    id: 'dia-padre',
    nombre: 'Día del Padre',
    fecha: '2027-06-20',
    fechaTexto: 'Domingo 20 de junio',
    drops: ['Papá de culto', 'Pregúntale a tu mamá', 'Papá chiste certificado'],
    slug: 'dia-padre-2027',
    disenos: [
      '"Pregúntale a tu mamá"',
      '"Papá chiste certificado"',
      '"No toques el control"',
      '"¿Quién dejó la luz prendida?"',
      '"Experto en asados"',
      '"Siesta nivel campeón"',
      '"Lo arreglo con cinta"',
      '"Yo a tu edad ya trabajaba"',
      '"Te espero en el carro"',
      '"Papá de perrhijos"',
    ],
  },
  {
    id: 'inti-raymi',
    nombre: 'Inti Raymi',
    fecha: '2027-06-21',
    fechaTexto: 'Lunes 21 de junio (solsticio)',
    drops: ['Fiesta del Sol', 'Inti', 'Solsticio'],
    slug: 'inti-raymi-2027',
    nota: 'Fiesta indígena sagrada: sin memes. Lo ideal es colaborar con artistas de Otavalo o Cotacachi; si no, mejor no hacer este drop.',
    disenos: [
      'Sol andino geométrico',
      '"Inti"',
      'Volcanes Imbabura y Cotacachi',
      '"Gracias, Pachamama"',
      'Colibrí andino',
      'Mazorca de maíz ilustrada',
      '"Hecho bajo el sol"',
      'Atardecer en la laguna de Cuicocha',
      'Patrón de bordado otavaleño (en colaboración)',
      '"Hijo del sol"',
    ],
  },
  {
    id: 'guayaquil',
    nombre: 'Fiestas de Guayaquil',
    fecha: '2027-07-25',
    fechaTexto: 'Domingo 25 de julio · se reactiva el sábado 9 de octubre',
    drops: ['Guayaco de culto', 'Arrarray', 'Mi pana Guayaquil'],
    slug: 'guayaquil-2027',
    nota: 'Reactiva el mismo drop para el 9 de octubre. No uses escudos de Barcelona ni de Emelec: son marcas registradas.',
    disenos: [
      '"Guayaco de corazón"',
      '"Arrarray"',
      '"Qué fue, mi pana"',
      '"Encebollado power"',
      '"Calor nivel Guayaquil"',
      '"Simón, de una"',
      '"Bielas los viernes"',
      '"Malecón vibes"',
      '"Ñaño, ¿qué más?"',
      '"Amarillo o azul, pero guayaco"',
    ],
  },
  {
    id: 'orgullo-ecuador',
    nombre: 'Primer Grito de Independencia',
    fecha: '2027-08-10',
    fechaTexto: 'Martes 10 de agosto',
    drops: ['Orgullo tricolor', 'Ecuatoriano de culto', 'Hecho en Ecuador'],
    slug: 'orgullo-ecuador-2027',
    nota: 'Serie de jerga ecuatoriana en lugar de bandera o escudo: los símbolos patrios tienen restricciones de uso.',
    disenos: [
      '"¿Mande?"',
      '"Ya mismo (hora ecuatoriana)"',
      '"Chuta"',
      '"Achachay"',
      '"Bacán"',
      '"De una"',
      '"Chévere"',
      '"Ecuatoriano 100%"',
      '"Mitad del mundo, todo el sabor"',
      '"Pan de yuca en el corazón"',
    ],
  },
  {
    id: 'difuntos',
    nombre: 'Halloween y Difuntos',
    fecha: '2027-10-31',
    fechaTexto: 'Domingo 31 de octubre · martes 2 de noviembre',
    drops: ['Dead inside', 'Colada morada', 'Muerto de risa'],
    slug: 'difuntos-2027',
    disenos: [
      '"Dead inside" (ya existe: reutilízalo)',
      'Guagua de pan ilustrada',
      '"Team colada morada"',
      '"Muerto de sueño"',
      '"Vivo de milagro"',
      '"Fantasma del chat"',
      '"Me dejaron en visto desde el más allá"',
      'Calavera meme',
      '"Disfraz: ninguno"',
      '"Colada y guagua, lo demás no importa"',
    ],
  },
  {
    id: 'black-friday',
    nombre: 'Black Friday',
    fecha: '2027-11-26',
    fechaTexto: 'Viernes 26 de noviembre',
    lanzamientoDias: 7,
    drops: ['Carrito lleno', 'Black Friday de culto', 'Viernes negro, memes blancos'],
    slug: 'black-friday-2027',
    nota: 'Combina descuentos en lo que ya tienes con una edición limitada en negro.',
    disenos: [
      '"Carrito lleno, billetera vacía"',
      '"Lo compré porque estaba en oferta"',
      '"No lo necesitaba, pero…"',
      '"Agregado al carrito"',
      '"Solo vine a ver"',
      '"Mi cuenta en negativo"',
      '"Pagué con lágrimas"',
      '"Oferta = obligación"',
      '"Sobreviví al Black Friday"',
      '"Cuotas sin intereses, problemas con intereses"',
    ],
  },
  {
    id: 'quito',
    nombre: 'Fiestas de Quito',
    fecha: '2027-12-06',
    fechaTexto: 'Lunes 6 de diciembre',
    drops: ['Quiteño de culto', 'Achachay', 'Chiva de culto'],
    slug: 'quito-2027',
    disenos: [
      '"¡Viva Quito!"',
      '"Achachay"',
      '"4 estaciones en un día"',
      '"Canelazo oficial"',
      '"Chiva rumbera"',
      '"Guambra quiteño"',
      '"Sobreviviente del trole"',
      '"Panecillo vibes"',
      '"Quiteño hasta el hueso"',
      '"¿Mande?"',
    ],
  },
  {
    id: 'navidad',
    nombre: 'Navidad',
    fecha: '2027-12-25',
    fechaTexto: 'Sábado 25 de diciembre',
    drops: ['Navidad de culto', 'Feliz Navi-meme', 'Solo vine por la cena'],
    slug: 'navidad-2027',
    disenos: [
      '"Rey del pristiño"',
      '"Rompope power"',
      '"Este año me porté más o menos"',
      '"Amigo secreto: soy yo"',
      '"Ugly sweater", pero en camiseta',
      '"Navidad sin chisme no es Navidad"',
      '"La tía que pregunta por tu novia"',
      '"Solo vine por la cena"',
      '"Experto en buñuelos"',
      '"Papá Noel ya mismo llega"',
    ],
  },
  {
    id: 'ano-viejo',
    nombre: 'Año Viejo',
    fecha: '2027-12-31',
    fechaTexto: 'Viernes 31 de diciembre',
    drops: ['Quemando el 2027', 'Monigote de culto', 'Viuda alegre'],
    slug: 'ano-viejo-2027',
    disenos: [
      'Monigote meme',
      '"Yo era el monigote"',
      '"Quemando el 2027"',
      '"Viuda oficial del Año Viejo"',
      '"12 uvas, 0 deseos cumplidos"',
      '"Calzón amarillo oficial"',
      '"Corriendo con la maleta"',
      '"Feliz año, mismo yo"',
      '"Sobreviví al 2027"',
      '"Uvas a medianoche, deseos a medias"',
    ],
  },
])

const DEFAULT_LAUNCH_DAYS = 28
const DAY_MS = 24 * 60 * 60 * 1000

/** "2027-02-08" → fecha local a medianoche (sin corrimiento por zona horaria). */
const parseDay = (isoDay) => {
  const [year, month, day] = isoDay.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/** Fecha local → "2027-02-08", el formato de los campos de fecha. */
export const toIsoDay = (date) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')

const startOfToday = (now) => new Date(now.getFullYear(), now.getMonth(), now.getDate())

/**
 * Fechas sugeridas del drop: abre `lanzamientoDias` antes y cierra el día de la festividad.
 * @param {{ fecha: string, lanzamientoDias?: number }} festivity
 * @returns {{ inicio: Date, fin: Date }}
 */
export function getDropWindow({ fecha, lanzamientoDias = DEFAULT_LAUNCH_DAYS }) {
  const fin = parseDay(fecha)
  return { inicio: new Date(fin.getTime() - lanzamientoDias * DAY_MS), fin }
}

/**
 * En qué momento está la festividad respecto de hoy.
 * @param {{ fecha: string, lanzamientoDias?: number }} festivity
 * @param {Date} [now]
 * @returns {{ estado: 'pasada' | 'lanzar' | 'proxima', dias: number }}  dias: días hasta la festividad
 */
export function getFestivityStatus(festivity, now = new Date()) {
  const today = startOfToday(now)
  const { inicio, fin } = getDropWindow(festivity)
  const dias = Math.round((fin - today) / DAY_MS)
  if (dias < 0) return { estado: 'pasada', dias }
  return { estado: today >= inicio ? 'lanzar' : 'proxima', dias }
}

/**
 * Enlace a la pestaña Drops con el formulario de nuevo drop ya lleno.
 * @param {{ slug: string, fecha: string, lanzamientoDias?: number }} festivity
 * @param {string} nombre  uno de los nombres sugeridos
 * @returns {string}
 */
export function newDropLink(festivity, nombre) {
  const { inicio, fin } = getDropWindow(festivity)
  const query = new URLSearchParams({
    pestana: 'drops',
    nuevo: '1',
    nombre,
    slug: festivity.slug,
    inicio: toIsoDay(inicio),
    fin: toIsoDay(fin),
  })
  return `/admin/disenos?${query}`
}
