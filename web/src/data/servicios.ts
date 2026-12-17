export type AreaId = 'finanzas' | 'marketing' | 'comercio-exterior' | 'emprendimiento' | 'logistica'

export type Area = { id: AreaId; nombre: string; corto: string; resumen: string; servicios: string[]; /** Fondo y texto de sus tarjetas */ color: string }

export const areas: Area[] = [
  {
    id: 'finanzas',
    color: 'bg-azul text-white',
    nombre: 'Finanzas',
    corto: 'Finanzas',
    resumen: 'Ordenamos los números para que decidas con información clara y encuentres el financiamiento que tu empresa necesita.',
    servicios: [
      'Análisis integral de empresas',
      'Control de gestión financiero',
      'Gestión de capital de riesgos',
      'Preparación, formulación y evaluación de proyectos',
      'Financiamiento y estructuración financiera y patrimonial',
      'Postulación a financiamiento estatal',
    ],
  },
  {
    id: 'marketing',
    color: 'bg-violeta text-white',
    nombre: 'Marketing y administración',
    corto: 'Marketing',
    resumen: 'Revisamos cómo vende, atiende y se organiza tu empresa, y lo convertimos en un plan.',
    servicios: [
      'Consultoría empresarial',
      'Evaluación de equipos comerciales',
      'Desarrollo de planes de marketing',
      'Planes de desarrollo turístico (PLADETUR)',
      'Evaluación de calidad de servicio, interno y externo',
    ],
  },
  {
    id: 'comercio-exterior',
    color: 'bg-tinta text-niebla',
    nombre: 'Comercio exterior',
    corto: 'Comercio exterior',
    resumen: 'Te acompañamos a importar y exportar conociendo los costos, los trámites y los beneficios disponibles.',
    servicios: [
      'Evaluación de costos de importación y exportación',
      'Asesoría en tramitación aduanera de importación y exportación',
      'Negociación con proveedores',
      'Tramitación y obtención de beneficios de leyes de incentivo a los exportadores',
    ],
  },
  {
    id: 'emprendimiento',
    color: 'bg-lila text-tinta [--pulso:var(--color-violeta)]',
    nombre: 'Emprendimiento',
    corto: 'Emprendimiento',
    resumen: 'De la idea al negocio: precios, fondos y seguimiento para partir con base.',
    servicios: [
      'Asesoría en inicio de negocios y precios de mercado',
      'Postulación a fondos públicos y privados',
      'Seguimiento a proyectos',
    ],
  },
  {
    id: 'logistica',
    color: 'bg-violeta-medio text-white',
    nombre: 'Logística',
    corto: 'Logística',
    resumen: 'Analizamos el recorrido completo de tus productos, desde la bodega hasta el destino.',
    servicios: [
      'Evaluación de manejo de inventario',
      'Evaluación de almacenamiento',
      'Gestión de transporte nacional e internacional',
      'Análisis de la cadena de suministros',
    ],
  },
]

/** Cruces reales entre los servicios de dos áreas: alimentan la red de «Nuestro enfoque». */
export const conexiones: { entre: [AreaId, AreaId]; texto: string }[] = [
  { entre: ['finanzas', 'emprendimiento'], texto: 'Formular el proyecto y postularlo a un fondo' },
  { entre: ['finanzas', 'comercio-exterior'], texto: 'Evaluar el costo real de importar o exportar' },
  { entre: ['finanzas', 'logistica'], texto: 'Medir cuánto capital retiene el inventario' },
  { entre: ['comercio-exterior', 'logistica'], texto: 'Coordinar aduana y transporte internacional' },
  { entre: ['marketing', 'emprendimiento'], texto: 'Definir precios y salir al mercado' },
  { entre: ['marketing', 'finanzas'], texto: 'Financiar el plan comercial y controlar su resultado' },
]
