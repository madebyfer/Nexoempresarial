import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { iconos } from '../components/iconos'
import { Manchas } from '../components/Manchas'
import { Ondas } from '../components/Ondas'
import { Cabecera, Cierre } from '../components/Secciones'
import { Red } from '../components/Red'
import { areas, type Area } from '../data/servicios'

function SeccionArea({ area: a }: { area: Area }) {
  const Icono = iconos[a.id]
  return (
    <section id={a.id} data-activo className="py-20 lg:py-32">
      <div className="contenedor grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          {/* El lila de Emprendimiento se pierde sobre este fondo: aquí usa un turquesa derivado del cian de la marca */}
          <div data-imagen className={`grid aspect-[16/10] max-w-md place-items-center rounded-2xl ${a.id === 'emprendimiento' ? 'bg-[#1f7f99] text-white' : a.color}`}>
            <Icono aria-hidden="true" strokeWidth={1.3} className="mecer size-28 lg:size-32" />
          </div>
          <h2 data-lineas className="titulo-l mt-8">{a.nombre}</h2>
          <p className="mt-5 max-w-md text-lg text-tinta/90">{a.resumen}</p>
          <Link to={`/contacto?area=${a.id}`} className="group mt-7 inline-flex items-center gap-2 font-display font-bold text-[#1d4360] underline-offset-4 hover:underline">
            Consultar por {a.nombre.toLowerCase()} <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
        <ul data-cascada className="self-center">
          {a.servicios.map((s) => (
            <li key={s} className="pintar relative border-t border-tinta/15 py-6 font-display text-xl leading-snug font-semibold tracking-[-.01em] last:border-b lg:text-2xl"><span className="relative">{s}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Servicios() {
  return (
    <>
      <Cabecera titulo="Soluciones especializadas para potenciar tu negocio">
        <p>Finanzas, marketing, comercio exterior, emprendimiento y logística, con especialistas en cada área.</p>
      </Cabecera>
      <div className="relative isolate bg-linear-to-b from-[#e9f1f7] via-[#efebf6] to-[#e6eff6]">
        <Manchas alturas={['-4%', '17%', '37%', '57%', '76%']} />
        <Ondas />
        {areas.map((a) => <SeccionArea key={a.id} area={a} />)}
      </div>
      <section className="seccion overflow-hidden bg-tinta text-niebla">
        <div className="contenedor">
          <div className="mb-14 max-w-3xl">
            <h2 data-lineas className="titulo-l">Los desafíos de una empresa no vienen por separado</h2>
            <p data-reveal className="mt-6 max-w-2xl text-lg text-bruma">Por eso conectamos las áreas. Elige una y mira con cuáles se cruza.</p>
          </div>
          <Red />
        </div>
      </section>
      <Cierre />
    </>
  )
}
