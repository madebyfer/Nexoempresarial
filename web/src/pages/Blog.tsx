import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Boton } from '../components/Boton'
import { Glifo } from '../components/Glifo'
import { Cabecera } from '../components/Secciones'
import { articulos, type Articulo } from '../data/articulos'
import { areas } from '../data/servicios'
import { NoEncontrada } from './NoEncontrada'

const area = (a: Articulo) => areas.find((x) => x.id === a.area)!
const Borrador = () => <span className="rounded-full bg-violeta px-3 py-1 text-xs font-semibold text-white">Borrador</span>

/** Foto de portada: public/blog/<slug>.webp (1300 px) y <slug>-m.webp (700 px). */
const Foto = ({ a, sizes }: { a: Articulo; sizes: string }) => (
  <img src={`${import.meta.env.BASE_URL}blog/${a.slug}.webp`} srcSet={`${import.meta.env.BASE_URL}blog/${a.slug}-m.webp 700w, ${import.meta.env.BASE_URL}blog/${a.slug}.webp 1300w`} sizes={sizes} width={1300} height={867} alt={a.portada} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-nexo group-hover:scale-105" />
)

/** Portada tipo blog, con el texto sobre la fotografía. */
export function PortadaArticulo({ articulo: a }: { articulo: Articulo }) {
  return (
    <article data-imagen className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-2xl bg-noche p-6 text-white max-lg:w-[min(82vw,340px)] lg:min-h-[500px] lg:p-8">
      <div className="absolute inset-0 -z-10">
        <Foto a={a} sizes="(min-width: 1024px) 750px, 690px" />
        <div className="absolute inset-0 bg-linear-to-t from-noche from-15% via-noche/85 via-50% to-transparent to-80%" />
      </div>
      <p className="mb-auto flex flex-wrap items-center gap-2 pb-24">
        <span className={`rounded-full px-3.5 py-1 text-[13px] font-semibold ${area(a).color}`}>{area(a).nombre}</span>
        {a.borrador && <Borrador />}
      </p>
      <h3 className="titulo-m">
        <Link to={`/blog/${a.slug}`} className="after:absolute after:inset-0">{a.titulo}</Link>
      </h3>
      <p className="mt-3 text-[15px] text-niebla/90">{a.bajada}</p>
      <span aria-hidden="true" className="mt-5 inline-flex items-center gap-2 font-display text-[15px] font-bold text-lila">
        Leer artículo <ArrowRight size={18} className="transition-transform duration-300 ease-nexo group-hover:translate-x-1.5" />
      </span>
    </article>
  )
}

export function TarjetaArticulo({ articulo: a }: { articulo: Articulo }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-noche">
        <Foto a={a} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        {a.borrador && <span className="absolute top-4 left-4"><Borrador /></span>}
      </div>
      <p className="mt-5 text-sm font-medium text-violeta-medio">{area(a).nombre}</p>
      <h3 className="titulo-m mt-2"><Link to={`/blog/${a.slug}`} className="after:absolute after:inset-0 group-hover:text-azul">{a.titulo}</Link></h3>
      <p className="mt-3 text-[15px] text-pizarra">{a.bajada}</p>
    </article>
  )
}

export function Blog() {
  return (
    <>
      <Cabecera titulo="Ideas para decidir mejor"><p>Conocimiento práctico de nuestras cinco áreas, escrito para quienes dirigen empresas.</p></Cabecera>
      <section className="seccion bg-niebla">
        <div className="contenedor grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {articulos.map((a) => <TarjetaArticulo key={a.slug} articulo={a} />)}
        </div>
      </section>
    </>
  )
}

export function PaginaArticulo() {
  const { slug } = useParams()
  const a = articulos.find((x) => x.slug === slug)
  if (!a) return <NoEncontrada />
  return (
    <article>
      <Cabecera titulo={a.titulo}><p>{a.bajada}</p></Cabecera>
      <div className="seccion bg-niebla">
        <div className="contenedor grid gap-12 lg:grid-cols-[1fr_2.2fr]">
          <aside className="flex flex-col items-start gap-4">
            {a.borrador && <Borrador />}
            <Glifo area={a.area} className="size-20 text-violeta-medio" />
            <p className="font-display font-bold">{area(a).nombre}</p>
            <Link to="/blog" className="inline-flex items-center gap-2 text-[15px] text-azul underline-offset-4 hover:underline"><ArrowLeft size={16} /> Todos los artículos</Link>
          </aside>
          <div className="max-w-[65ch] text-lg leading-[1.7]">
            {a.cuerpo.map((b, i) => (
              <section key={i} className="mb-10">
                {b.subtitulo && <h2 className="titulo-m mb-3">{b.subtitulo}</h2>}
                {b.parrafos.map((p) => <p key={p} className={i ? 'text-pizarra' : 'text-xl'}>{p}</p>)}
              </section>
            ))}
            <Boton a="/contacto" estilo="marca">Conversemos sobre tu caso</Boton>
          </div>
        </div>
      </div>
    </article>
  )
}
