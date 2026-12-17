import type { AreaId } from './servicios'

export type Articulo = {
  slug: string
  titulo: string
  bajada: string
  area: AreaId
  /** Descripción de la foto de portada, para lectores de pantalla. */
  portada: string
  /** true = visible solo en desarrollo, hasta que el equipo lo revise. */
  borrador: boolean
  cuerpo: { subtitulo?: string; parrafos: string[] }[]
}

// Fotos de portada, de uso comercial libre y sin atribución obligatoria:
// - costos-antes-de-importar: Igor Ovsyannykov, CC0, https://commons.wikimedia.org/wiki/File:Shipping_containers_in_a_port_(Unsplash).jpg
// - ordenar-proyecto-antes-de-postular: rawpixel.com, CC0, https://commons.wikimedia.org/wiki/File:Marketing_plan_(Unsplash).jpg
// - cuanto-cuesta-el-inventario-quieto: USDA, dominio público, https://www.flickr.com/photos/usdagov/30770936088/
const todos: Articulo[] = [
  {
    slug: 'costos-antes-de-importar',
    titulo: 'Los costos de importar que no aparecen en la cotización',
    bajada: 'El precio del proveedor es solo el comienzo. Esto es lo que conviene sumar antes de cerrar la compra.',
    area: 'comercio-exterior',
    portada: 'Patio de un puerto con cientos de contenedores de colores',
    borrador: true,
    cuerpo: [
      { parrafos: ['Una cotización atractiva puede dejar de serlo cuando la carga llega a destino. Entre el valor del producto y el costo real en bodega hay varios gastos que dependen del volumen, del tipo de mercancía y de las condiciones pactadas con el proveedor.'] },
      { subtitulo: 'Parte por las condiciones de entrega', parrafos: ['El término de entrega acordado define quién paga el flete, el seguro y los gastos en origen. Dos cotizaciones con el mismo precio por unidad no son comparables si usan términos distintos.'] },
      { subtitulo: 'Suma lo que ocurre en la frontera', parrafos: ['Derechos, impuestos, servicios de agenciamiento, almacenaje y certificaciones se agregan al llegar. Algunos se calculan sobre el valor que incluye flete y seguro, por lo que un error en la base se arrastra a todo el cálculo.'] },
      { subtitulo: 'Calcula el costo por unidad vendible', parrafos: ['Divide el total por las unidades que realmente podrás vender, descontando mermas. Esa es la cifra que debes comparar con tu precio de venta y con un proveedor local.'] },
    ],
  },
  {
    slug: 'ordenar-proyecto-antes-de-postular',
    titulo: 'Cómo ordenar tu proyecto antes de postular a un fondo',
    bajada: 'Muchas postulaciones se debilitan antes de abrir el formulario. Cuatro definiciones que ayudan a llegar preparado.',
    area: 'emprendimiento',
    portada: 'Persona que anota metas, costos y un gráfico en una agenda',
    borrador: true,
    cuerpo: [
      { parrafos: ['Las bases de cada convocatoria cambian, pero las preguntas de fondo se repiten: qué problema resuelves, para quién, cuánto cuesta y cómo se sostiene después. Responderlas con calma, antes de que corra el plazo, mejora cualquier postulación.'] },
      { subtitulo: 'Define el problema en una frase', parrafos: ['Si necesitas un párrafo para explicarlo, todavía no está claro. Una buena frase nombra a quién le ocurre y qué consecuencia tiene.'] },
      { subtitulo: 'Construye el presupuesto desde las actividades', parrafos: ['Primero enumera lo que vas a hacer y luego cuánto cuesta cada cosa. Un presupuesto que calza justo con el monto máximo del fondo, pero no con las actividades, se nota.'] },
      { subtitulo: 'Elige pocos indicadores', parrafos: ['Dos o tres medidas que puedas comprobar valen más que una lista larga. Piensa desde el inicio de dónde saldrá cada dato.'] },
    ],
  },
  {
    slug: 'cuanto-cuesta-el-inventario-quieto',
    titulo: 'Cuánto cuesta el inventario que no se mueve',
    bajada: 'La bodega llena da tranquilidad, pero también inmoviliza capital. Cómo mirar el stock con criterio financiero.',
    area: 'logistica',
    portada: 'Pasillo de una bodega con las estanterías llenas y una grúa horquilla',
    borrador: true,
    cuerpo: [
      { parrafos: ['Cada producto guardado es dinero que no está disponible para otra cosa. El problema no es tener inventario, sino no saber cuál rota, cuál espera y cuál ya no se va a vender.'] },
      { subtitulo: 'Separa lo que rota de lo que espera', parrafos: ['Ordena los productos según su aporte a las ventas. Suele bastar con esa lista para ver que una parte importante del espacio está ocupada por artículos que aportan poco.'] },
      { subtitulo: 'Agrega los costos de mantenerlo', parrafos: ['Arriendo, seguros, manipulación, vencimientos y financiamiento forman parte del costo de guardar. Al repartirlos por producto, algunos márgenes cambian.'] },
      { subtitulo: 'Decide con una regla, no con intuición', parrafos: ['Define cuándo reponer y cuánto pedir según la demanda y el plazo del proveedor. Revisar esa regla de forma periódica evita tanto el quiebre de stock como el exceso.'] },
    ],
  },
]

export const articulos = todos.filter((a) => import.meta.env.DEV || !a.borrador)
