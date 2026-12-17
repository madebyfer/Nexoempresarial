export type Persona = {
  nombre: string
  foto: string
  especialidad: string
  credenciales: string[]
  /** URL del perfil. Mientras no exista, el enlace no se muestra. */
  linkedin?: string
}

export const equipo: Persona[] = [
  {
    nombre: 'Claudio Sánchez Díaz',
    foto: '/equipo/claudio-sanchez.webp',
    especialidad: 'Finanzas aplicadas',
    credenciales: ['Ingeniero Comercial', 'Licenciado en ciencias de la administración de empresas', 'Magíster en Finanzas Aplicadas', 'Docente de educación superior'],
  },
  {
    nombre: 'Marcelo Carrasco Carmona',
    foto: '/equipo/marcelo-carrasco.webp',
    especialidad: 'Negocios internacionales',
    credenciales: ['Contador Auditor', 'Magíster en finanzas y negocios internacionales', 'Docente de educación superior'],
  },
  {
    nombre: 'Julio Flores Flores',
    foto: '/equipo/julio-flores.webp',
    especialidad: 'Comercio exterior y logística',
    credenciales: ['Ingeniero Comercial', 'Licenciado en ciencias de la administración de empresas', 'Experto en comercio exterior y logística', 'Docente de educación superior'],
  },
  {
    nombre: 'Cecilia Agurto Retamal',
    foto: '/equipo/cecilia-agurto.webp',
    especialidad: 'Gestión tributaria',
    credenciales: ['Contador Auditor', 'Magíster en gestión tributaria y financiera', 'Asesora de empresas', 'Docente de educación superior'],
  },
  {
    nombre: 'Rodolfo Rivera Riffo',
    foto: '/equipo/rodolfo-rivera.webp',
    especialidad: 'Economía financiera',
    credenciales: ['Licenciado en matemáticas', 'Diplomado en probabilidades y métodos estadísticos', 'Magíster en economía financiera', 'Docente de educación superior'],
  },
  {
    nombre: 'Carolina Núñez Henríquez',
    foto: '/equipo/carolina-nunez.webp',
    especialidad: 'Estadística',
    credenciales: ['Ingeniera Estadística', 'Licenciada en estadística', 'Magíster en docencia para la educación superior', 'Consultora de empresas', 'Docente de educación superior'],
  },
  {
    nombre: 'Robinson Ramírez Alarcón',
    foto: '/equipo/robinson-ramirez.webp',
    especialidad: 'Marketing y gestión comercial',
    credenciales: ['Ingeniero en administración de empresas', 'Ingeniero en marketing', 'Licenciado en marketing y dirección de empresas', 'Máster en marketing y gestión comercial', 'Docente de educación superior'],
  },
]
