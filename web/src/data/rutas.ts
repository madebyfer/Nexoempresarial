import { articulos } from './articulos'

export type Ruta = { path: string; titulo: string; descripcion: string }

export const navegacion = [
  { path: '/', texto: 'Inicio' },
  { path: '/servicios', texto: 'Servicios' },
  { path: '/quienes-somos', texto: 'Quiénes somos' },
  ...(articulos.length ? [{ path: '/blog', texto: 'Blog' }] : []),
  { path: '/contacto', texto: 'Contacto' },
]

export const rutas: Ruta[] = [
  {
    path: '/',
    titulo: 'Nexo Empresarial | Consultora en gestión empresarial en Concepción',
    descripcion: 'Consultora en gestión empresarial: finanzas, marketing, comercio exterior, logística y emprendimiento. Conectamos estrategia con crecimiento.',
  },
  {
    path: '/servicios',
    titulo: 'Servicios de consultoría empresarial | Nexo Empresarial',
    descripcion: 'Asesoría en finanzas, marketing y administración, comercio exterior, emprendimiento y logística desde Concepción, Chile.',
  },
  {
    path: '/quienes-somos',
    titulo: 'Quiénes somos y nuestro equipo | Nexo Empresarial',
    descripcion: 'Conoce al equipo de Nexo Empresarial: siete especialistas en finanzas, auditoría, comercio exterior, estadística y marketing, todos docentes.',
  },
  {
    path: '/contacto',
    titulo: 'Contacto | Nexo Empresarial',
    descripcion: 'Conversemos sobre tu empresa. WhatsApp +56 9 2373 5392, contacto@nexoempresarial.cl o San Martín 553, oficina 901, Concepción.',
  },
  ...(articulos.length
    ? [
        { path: '/blog', titulo: 'Blog | Nexo Empresarial', descripcion: 'Ideas prácticas sobre finanzas, comercio exterior, logística y emprendimiento del equipo de Nexo Empresarial.' },
        ...articulos.map((a) => ({ path: `/blog/${a.slug}`, titulo: `${a.titulo} | Nexo Empresarial`, descripcion: a.bajada })),
      ]
    : []),
]

export const rutaNoEncontrada: Ruta = {
  path: '/404',
  titulo: 'Página no encontrada | Nexo Empresarial',
  descripcion: 'La página que buscas no existe o cambió de dirección.',
}
