import { ArrowUpRight, Award, Handshake, Scale, SearchCheck, ShieldCheck, Target, Telescope, UsersRound, type LucideIcon } from 'lucide-react'
import { Manchas } from '../components/Manchas'
import { Nodos } from '../components/Nodos'
import { Cabecera, Cierre } from '../components/Secciones'
import { equipo } from '../data/equipo'
import { cifras, valores } from '../data/sitio'

const proposito = [
  { titulo: 'Misión', Icono: Target, color: 'bg-azul', desde: 'izquierda', texto: 'Aportar con la experiencia y el conocimiento de nuestro equipo de profesionales, entregando soluciones integrales a nuestros clientes, para satisfacer sus necesidades en un mundo en constante cambio y crear en ellos valor.' },
  { titulo: 'Visión', Icono: Telescope, color: 'bg-violeta', desde: 'derecha', texto: 'Posicionarnos a nivel regional y nacional como una empresa consultora que se distinga por sus servicios especializados, satisfaciendo necesidades integrales en el área de la administración y creando valor.' },
]

/** En el mismo orden que `valores`. */
const iconosValores: LucideIcon[] = [Handshake, SearchCheck, ShieldCheck, UsersRound, Award, Scale]
const coloresValores = ['bg-azul', 'bg-violeta', 'bg-[#1f7f99]', 'bg-violeta-medio', 'bg-[#2f6d95]', 'bg-violeta']

export function QuienesSomos() {
  return (
    <>
      <Cabecera titulo="Experiencia que trabaja junto a tu equipo" fondo={<Nodos />}>
        <p>Somos una consultora especializada en gestión de empresas, formada por especialistas con experiencia en los mercados donde operan.</p>
      </Cabecera>

      <div className="relative isolate bg-linear-to-b from-[#e9f1f7] via-[#efebf6] to-[#e6eff6]">
        <Manchas alturas={['-14%', '18%', '48%']} />

        <section className="contenedor grid gap-5 overflow-x-clip pt-[clamp(5rem,10vw,9rem)] lg:grid-cols-2">
          {proposito.map(({ titulo, Icono, color, desde, texto }) => (
            <div key={titulo} data-reveal={desde} className={`tinte rounded-2xl p-8 text-white lg:p-12 ${color}`}>
              <Icono aria-hidden="true" size={64} strokeWidth={1.4} />
              <h2 className="titulo-l mt-8">{titulo}</h2>
              <p className="mt-5 text-lg">{texto}</p>
            </div>
          ))}
        </section>

        <section className="contenedor seccion text-center">
          <h2 data-lineas className="titulo-l">Nuestros valores</h2>
          <ul data-cascada className="mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
            {valores.map((v, i) => {
              const Icono = iconosValores[i]
              return (
                <li key={v} className={`tinte flex flex-col items-center gap-5 rounded-2xl px-4 py-9 font-display text-lg leading-tight font-bold tracking-tight text-white sm:text-xl lg:py-12 lg:text-2xl ${coloresValores[i]}`}>
                  <Icono aria-hidden="true" size={48} strokeWidth={1.4} />
                  {v}
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section data-activo aria-label="Nexo en cifras" className="relative isolate overflow-hidden text-white">
        <div aria-hidden="true" className="correr absolute inset-y-0 left-0 -z-10 w-[400%]" />
        <dl className="contenedor grid gap-10 py-14 text-center sm:grid-cols-3 lg:py-20">
          {cifras.map((c) => (
            <div key={c.texto} className="flex flex-col-reverse gap-3 sm:not-first:border-l sm:not-first:border-white/30">
              <dt className="text-lg">{c.texto}</dt>
              <dd data-contar={c.valor} className="font-display text-[clamp(3.25rem,6vw,5.5rem)] leading-none font-extrabold tracking-[-.04em] tabular-nums">{c.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="relative isolate bg-noche text-niebla">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(60% 34% at 0% 18%, #25506fb3, transparent), radial-gradient(60% 34% at 100% 42%, #66538ca6, transparent), radial-gradient(60% 34% at 0% 78%, #81589880, transparent), radial-gradient(50% 24% at 100% 96%, #25506f99, transparent)' }} />
        <Nodos />
        <div className="contenedor seccion text-center">
          <h2 data-lineas className="titulo-l mx-auto max-w-3xl">Siete especialistas que también enseñan</h2>
          {/* 4 + 3 en escritorio y de a dos en tablet, siempre con la última fila al centro. Los siete aparecen juntos */}
          <ul data-cascada className="mt-16 flex flex-wrap justify-center gap-x-6 gap-y-14">
            {equipo.map((p) => (
              <li key={p.nombre} className="group w-full max-w-sm sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
                <div className="marco rounded-2xl p-[3px]">
                  <div className="aspect-[4/5] overflow-hidden rounded-[14px]">
                    <img src={p.foto} alt={`Retrato de ${p.nombre}`} width="720" height="1080" loading="lazy" className="size-full object-cover object-top transition-transform duration-1000 ease-nexo group-hover:scale-105" />
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{p.nombre}</h3>
                <p className="mt-1 font-medium text-lavanda">{p.especialidad}</p>
                <ul className="mt-3 space-y-1.5 text-sm leading-snug text-bruma">
                  {p.credenciales.map((c) => <li key={c}>{c}</li>)}
                </ul>
                {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-lavanda hover:underline">LinkedIn <ArrowUpRight size={15} /></a>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cierre />
    </>
  )
}
