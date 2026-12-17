import type { ReactNode } from 'react'
import { enlaceWhatsapp } from '../data/sitio'
import { Boton } from './Boton'
import { Galaxia } from './Galaxia'
import { Trama } from './Trama'

/** Cabecera oscura de las páginas interiores. `fondo` reemplaza las curvas de la trama. */
export function Cabecera({ titulo, fondo, children }: { titulo: string; fondo?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-noche pt-40 pb-20 text-niebla lg:pt-52 lg:pb-28">
      <div aria-hidden="true" className="nebulosa absolute inset-0 -z-10 opacity-70" />
      {fondo ?? <Trama className="-top-40 -right-60 w-[900px] text-lila opacity-20 lg:-right-32" />}
      <div className="contenedor relative">
        <h1 className="titulo-xl anim-subir max-w-4xl">{titulo}</h1>
        {children && <div className="anim-subir mt-7 max-w-2xl text-lg text-bruma lg:text-[19px]" style={{ animationDelay: '120ms' }}>{children}</div>}
      </div>
    </section>
  )
}

export function Cierre() {
  return (
    <section className="relative isolate overflow-hidden bg-noche text-niebla">
      <Galaxia foco={[0.45, -0.05]} />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-noche via-noche/60 to-transparent" />
      <div className="contenedor relative flex min-h-[80svh] flex-col items-start justify-center py-28">
        <h2 data-lineas className="titulo-xl max-w-4xl">Conversemos sobre tu empresa</h2>
        <p data-reveal className="mt-7 max-w-xl text-lg text-bruma lg:text-[19px]">Cuéntanos en qué estás y qué te gustaría lograr. Desde ahí vemos juntos cuál es el primer paso.</p>
        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <Boton a="/contacto" magnetico>Agenda una reunión</Boton>
          <Boton a={enlaceWhatsapp()} estilo="linea">Escríbenos por WhatsApp</Boton>
        </div>
      </div>
    </section>
  )
}
