import { ArrowRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Boton } from '../components/Boton'
import { GaleriaEquipo } from '../components/Equipo'
import { Galaxia } from '../components/Galaxia'
import { Cierre } from '../components/Secciones'
import { TarjetaArea } from '../components/TarjetaArea'
import { Trama } from '../components/Trama'
import { PortadaArticulo } from './Blog'
import { articulos } from '../data/articulos'
import { areas } from '../data/servicios'
import { cifras, metodo, preguntas } from '../data/sitio'

function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-noche text-niebla">
      <Galaxia />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-noche via-noche/55 to-transparent lg:bg-linear-to-r lg:from-noche lg:via-noche/50" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-noche to-transparent" />
      <div className="contenedor relative flex flex-1 flex-col justify-end pt-32 pb-14 lg:justify-center lg:pb-10">
        <p className="anim-subir mb-6 font-display text-xs font-semibold tracking-[.2em] text-lavanda uppercase sm:text-[13px] sm:tracking-[.28em]">Consultora en gestión empresarial</p>
        <h1 className="titulo-xl">
          {['Conectamos', 'estrategia con', 'crecimiento'].map((l, i) => (
            <span key={l} className="-mb-[.12em] block overflow-hidden pb-[.16em]">
              <span className="anim-linea block" style={{ animationDelay: `${100 + i * 90}ms` }}>{l} </span>
            </span>
          ))}
        </h1>
        <p className="anim-subir mt-7 max-w-[560px] text-lg text-bruma lg:text-[19px]" style={{ animationDelay: '350ms' }}>
          Un equipo especializado en finanzas, marketing, comercio exterior, logística y emprendimiento, que acompaña a tu empresa a crear valor en cada desafío.
        </p>
        <div className="anim-subir mt-9 flex flex-wrap gap-3" style={{ animationDelay: '450ms' }}>
          <Boton a="/contacto" magnetico>Agenda una reunión</Boton>
          <Boton a="/servicios" estilo="linea">Ver servicios</Boton>
        </div>
      </div>
      <div className="contenedor relative hidden items-center justify-between pb-10 lg:flex">
        <ul aria-label="Áreas de especialización" className="flex gap-8 text-[13px] font-medium text-bruma">
          {areas.map((a) => (
            <li key={a.id} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-lavanda shadow-[0_0_12px_var(--color-lavanda)]" />{a.nombre}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="flex h-9 w-[22px] justify-center rounded-xl border border-niebla/35 pt-[7px]"><span className="anim-pista h-2 w-[3px] rounded-sm bg-niebla" /></span>
      </div>
    </section>
  )
}

function Manifiesto() {
  return (
    <section className="relative overflow-hidden bg-niebla pt-[clamp(6rem,13vw,12rem)] pb-[clamp(5rem,9vw,8rem)]">
      <div data-parallax className="absolute -top-64 -right-96 size-[900px] text-violeta opacity-30"><Trama className="inset-0" /></div>
      <div className="contenedor relative">
        <h2 data-palabras className="max-w-6xl font-display text-[clamp(2.25rem,5.6vw,5rem)] leading-[1.06] font-extrabold tracking-[-.035em]">
          Una buena decisión necesita números claros, un plan realista y a alguien con experiencia al lado.
        </h2>
        <dl className="mt-20 grid gap-4 sm:grid-cols-3 lg:mt-32">
          {cifras.map((c, i) => (
            <div key={c.texto} data-reveal className={`flex flex-col-reverse justify-between gap-10 rounded-2xl p-6 lg:p-8 ${['bg-azul text-white', 'bg-violeta-medio text-white', 'bg-lila text-tinta'][i]}`}>
              <dt className="text-lg">{c.texto}</dt>
              <dd data-contar={c.valor} className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none font-extrabold tracking-[-.04em]">{c.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Servicios() {
  return (
    <section data-activo className="seccion relative isolate overflow-hidden bg-linear-to-b from-[#e2f2fa] to-[#b3d9ec]">
      <div aria-hidden="true" className="deriva absolute -inset-[30%] -z-10" style={{ background: 'radial-gradient(34% 42% at 28% 34%, #f6fcff, transparent 72%), radial-gradient(34% 44% at 76% 62%, #9bd0e8, transparent 74%)' }} />
      <div className="contenedor">
        <div className="mb-12 xl:mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 data-lineas className="titulo-l">Cinco áreas, <br />un mismo equipo</h2>
          <Link to="/servicios" className="group inline-flex items-center gap-2 font-display font-bold underline-offset-4 hover:underline">
            Ver todos los servicios <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      {/* La fila es más ancha que el resto del contenido para que las cinco tarjetas respiren */}
      <div className="contenedor xl:max-w-[1760px] xl:px-10">
        <ul data-cascada className="max-xl:fila xl:grid xl:grid-cols-5 xl:gap-4">
          {areas.map((a) => <TarjetaArea key={a.id} area={a} className="max-xl:w-[min(84vw,340px)]" />)}
        </ul>
      </div>
    </section>
  )
}

/** Altura de cada paso sobre la curva del camino (viewBox 1000 x 300, de 0 a 300 px). */
const alturas = ['lg:mt-[270px]', 'lg:mt-[180px]', 'lg:mt-[90px]', 'lg:mt-0']

function Metodo() {
  return (
    <section data-activo className="relative isolate overflow-hidden bg-violeta-medio text-white">
      <div aria-hidden="true" className="deriva absolute -inset-[30%] -z-10" style={{ background: 'radial-gradient(38% 46% at 24% 34%, #25506f, transparent 72%), radial-gradient(40% 50% at 78% 66%, #815898, transparent 74%), radial-gradient(24% 30% at 52% 88%, #1d3f5c, transparent 72%)' }} />
      <div className="contenedor seccion">
        <h2 data-lineas className="titulo-l max-w-xl">Así trabajamos, paso a paso</h2>
        <div data-camino className="relative mt-16 lg:mt-4">
          <svg data-linea aria-hidden="true" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" stroke="currentColor" className="absolute inset-x-0 top-0 hidden h-[300px] w-full overflow-visible lg:block">
            {[0, 9, 18].map((d, i) => <path key={d} d={`M0 ${270 + d}C90 ${270 + d} 160 ${180 + d} 250 ${180 + d}S410 ${90 + d} 500 ${90 + d}S660 ${d} 750 ${d}S910 ${d - 90} 1060 ${d - 110}`} vectorEffect="non-scaling-stroke" strokeWidth={i ? 1 : 2.5} opacity={i ? 0.35 : 1} />)}
          </svg>
          <span data-linea data-vertical aria-hidden="true" className="absolute top-2 bottom-0 left-[6px] w-0.5 bg-white/70 lg:hidden" />
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-0">
            {metodo.map((m, i) => (
              <li key={m.titulo} className={`relative pl-10 lg:pt-14 lg:pr-10 lg:pl-0 ${alturas[i]}`}>
                <span aria-hidden="true" className="absolute top-1.5 left-0 size-3.5 rounded-full bg-white shadow-[0_0_0_6px_rgb(255_255_255/.2),0_0_28px_4px_var(--color-cian)] lg:-top-[7px]" />
                <h3 className="titulo-m">{i + 1}. {m.titulo}</h3>
                <p className="mt-3 text-white/90">{m.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Equipo() {
  return (
    <section className="seccion overflow-hidden bg-noche text-niebla">
      <div className="contenedor">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 data-lineas className="titulo-l">Siete especialistas que también enseñan</h2>
          <p data-reveal className="max-w-md text-bruma lg:justify-self-end">Todos hacen docencia en educación superior. Explicar con claridad es parte del trabajo.</p>
        </div>
        <GaleriaEquipo />
        <div className="mt-10"><Boton a="/quienes-somos" estilo="linea">Ver su formación</Boton></div>
      </div>
    </section>
  )
}

/** Círculos de color del fondo, de mayor a menor */
const circulos = [
  '-bottom-56 -left-40 size-[620px] max-lg:-bottom-28 max-lg:-left-28 max-lg:size-72 bg-linear-to-tr from-azul/50 to-cian/10',
  '-top-40 -right-32 size-[560px] max-lg:-top-24 max-lg:-right-28 max-lg:size-72 bg-linear-to-bl from-violeta/50 to-lavanda/15',
  '-right-16 -bottom-28 size-80 max-lg:size-52 bg-linear-to-tl from-cian/50 to-cian/10',
  '-top-20 -left-16 size-64 bg-linear-to-br from-lavanda/75 to-lavanda/10 max-lg:hidden',
  'top-14 left-[60%] size-40 bg-linear-to-br from-violeta-medio/50 to-lavanda/20 max-lg:hidden',
]

function Conocimiento() {
  if (!articulos.length) return null
  return (
    <section className="seccion relative isolate overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {circulos.map((c) => <div key={c} data-parallax className={`absolute rounded-full ${c}`} />)}
      </div>
      <div className="contenedor">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 data-lineas className="titulo-l">Ideas para decidir mejor</h2>
          <Link to="/blog" className="group inline-flex items-center gap-2 font-display font-bold underline-offset-4 hover:underline">Ver todos <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" /></Link>
        </div>
        <div className="max-lg:fila lg:grid lg:grid-cols-3 lg:gap-5">
          {articulos.slice(0, 3).map((a) => <PortadaArticulo key={a.slug} articulo={a} />)}
        </div>
      </div>
    </section>
  )
}

function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(0)
  return (
    <section className="seccion relative overflow-hidden bg-lila">
      <div data-parallax className="absolute -bottom-96 -left-80 size-[860px] text-violeta opacity-40"><Trama className="inset-0" /></div>
      <div className="contenedor relative grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <h2 data-lineas className="titulo-l">Preguntas frecuentes</h2>
        <div data-cascada className="grid content-start gap-3">
          {preguntas.map((q, i) => {
            const on = abierta === i
            return (
              <div key={q.p} className={`rounded-2xl px-6 transition-colors duration-400 lg:px-8 ${on ? 'bg-azul text-white' : 'bg-niebla hover:bg-white'}`}>
                <h3>
                  <button type="button" id={`p${i}`} aria-expanded={on} aria-controls={`r${i}`} onClick={() => setAbierta(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-bold lg:text-xl">
                    {q.p}
                    <Plus aria-hidden="true" className={`shrink-0 transition-transform duration-400 ease-nexo ${on ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div id={`r${i}`} role="region" aria-labelledby={`p${i}`} className="acordeon" data-abierto={on}>
                  <div><p className="max-w-2xl pb-7">{q.r}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Inicio() {
  return (
    <>
      <Hero />
      <Manifiesto />
      <Servicios />
      <Metodo />
      <Equipo />
      <Conocimiento />
      <Preguntas />
      <Cierre />
    </>
  )
}
