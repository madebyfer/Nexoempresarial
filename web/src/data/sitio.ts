export const sitio = {
  nombre: 'Nexo Empresarial',
  /** Dirección donde está publicada la web, sin barra final. De aquí sale también la subcarpeta (vite.config.ts). */
  url: 'https://madebyfer.github.io/Nexoempresarial',
  correo: 'contacto@nexoempresarial.cl',
  telefono: '+56 9 2373 5392',
  whatsapp: '56923735392',
  direccion: 'San Martín 553, oficina 901, Concepción, Biobío, Chile',
  mapa: 'https://www.google.com/maps/search/?api=1&query=San+Mart%C3%ADn+553+oficina+901+Concepci%C3%B3n+Chile',
  instagram: 'https://www.instagram.com/nexoempresarial.cl/',
}

export const enlaceWhatsapp = (texto = 'Hola, me gustaría conversar sobre mi empresa.') =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`

export const cifras = [
  { valor: '+3k', texto: 'Usuarios satisfechos' },
  { valor: '+65', texto: 'Proyectos terminados' },
  { valor: '100%', texto: 'Garantía de trabajo' },
]

export const valores = ['Honestidad', 'Transparencia', 'Responsabilidad', 'Trabajo en equipo', 'Excelencia', 'Ética profesional']

export const metodo = [
  { titulo: 'Diagnóstico', texto: 'Revisamos la empresa completa para entender qué la frena y qué la puede hacer crecer.' },
  { titulo: 'Plan de acción', texto: 'Definimos prioridades, responsables y objetivos que se puedan medir.' },
  { titulo: 'Acompañamiento', texto: 'Trabajamos junto a tu equipo mientras el plan se pone en marcha.' },
  { titulo: 'Seguimiento', texto: 'Contrastamos los resultados con los objetivos y ajustamos lo necesario.' },
]

export const preguntas = [
  {
    p: '¿Me pueden ayudar a postular a un fondo?',
    r: 'Sí. Preparamos, formulamos y evaluamos el proyecto, tanto para financiamiento estatal como para fondos privados. La adjudicación la decide siempre la institución que convoca.',
  },
  {
    p: 'Todavía no tengo empresa, solo una idea. ¿Sirve igual?',
    r: 'Sí. Podemos partir por revisar si la idea funciona como negocio y a qué precio conviene salir al mercado.',
  },
  {
    p: '¿Y si mi problema no calza en una sola área?',
    r: 'Es lo más común. Reunimos a los especialistas que hagan falta y lo trabajamos como un solo proyecto, con una misma conversación.',
  },
  {
    p: '¿Qué tengo que preparar para la primera reunión?',
    r: 'Nada formal. Ayuda tener claro qué quieres resolver y, si los tienes a mano, datos recientes de ventas, costos u operación.',
  },
]
