import { Link } from 'react-router'
import { areas } from '../data/servicios'
import { navegacion } from '../data/rutas'
import { enlaceWhatsapp, sitio } from '../data/sitio'
import { Marca } from './Header'

const enlace = 'inline-block py-1 text-bruma underline-offset-4 transition-colors duration-200 hover:text-niebla hover:underline'

export function Footer() {
  return (
    <footer className="border-t border-niebla/10 bg-noche text-[15px] text-bruma">
      <div className="contenedor grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1.5fr]">
        <div className="flex flex-col items-start gap-5">
          <Marca />
          <p className="max-w-xs">Años de experiencia nos avalan en nuestra área. Damos soluciones integrales con expertos.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="mb-3 text-base font-bold text-niebla">Navegación</h2>
          <ul>{navegacion.map((n) => <li key={n.path}><Link to={n.path} className={enlace}>{n.texto}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Servicios">
          <h2 className="mb-3 text-base font-bold text-niebla">Servicios</h2>
          <ul>{areas.map((a) => <li key={a.id}><Link to={`/servicios#${a.id}`} className={enlace}>{a.nombre}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-base font-bold text-niebla">Contacto</h2>
          <ul>
            <li><a href={`mailto:${sitio.correo}`} className={enlace}>{sitio.correo}</a></li>
            <li><a href={enlaceWhatsapp()} target="_blank" rel="noreferrer" className={enlace}>WhatsApp {sitio.telefono}</a></li>
            <li><a href={sitio.instagram} target="_blank" rel="noreferrer" className={enlace}>Instagram</a></li>
            <li><a href={sitio.mapa} target="_blank" rel="noreferrer" className={enlace}>{sitio.direccion}</a></li>
          </ul>
        </div>
      </div>
      <div className="contenedor"><p className="border-t border-niebla/10 py-6 text-[13px]">© {new Date().getFullYear()} Nexo Empresarial</p></div>
    </footer>
  )
}
