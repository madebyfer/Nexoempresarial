import { Boton } from '../components/Boton'
import { Cabecera } from '../components/Secciones'

export function NoEncontrada() {
  return (
    <Cabecera titulo="No encontramos esta página">
      <p>Puede que haya cambiado de dirección o que el enlace esté incompleto.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Boton a="/">Ir al inicio</Boton><Boton a="/servicios" estilo="linea">Ver servicios</Boton></div>
    </Cabecera>
  )
}
