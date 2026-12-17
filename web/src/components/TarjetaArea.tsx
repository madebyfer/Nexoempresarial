import { ArrowRight, Check, Plus } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router'
import type { Area } from '../data/servicios'
import { iconos } from './iconos'

/** Por delante, el área; por detrás, sus servicios. El giro está en index.css (.tarjeta). */
export function TarjetaArea({ area: a, className = '' }: { area: Area; className?: string }) {
  const [vuelta, setVuelta] = useState(false)
  const Icono = iconos[a.id]

  // En pantallas táctiles no hay hover: se gira al tocar
  const tocar = (e: MouseEvent) => {
    if (!(e.target as Element).closest('a') && matchMedia('(hover: none)').matches) setVuelta(!vuelta)
  }

  return (
    <li className={`tarjeta ${className}`} data-vuelta={vuelta} onClick={tocar}>
      <div className="giro grid h-full grid-cols-1 min-h-[540px]">
        <div className={`cara flex flex-col rounded-2xl p-6 xl:p-5 2xl:p-6 ${a.color}`}>
          <div className="mb-10 flex items-start justify-between">
            <span className="grid size-22 place-items-center rounded-2xl bg-current/12"><Icono aria-hidden="true" size={48} strokeWidth={1.6} /></span>
            <Plus aria-hidden="true" />
          </div>
          <h3 className="mt-auto font-display text-[26px] leading-tight xl:text-[clamp(1.375rem,1.75vw,1.75rem)] font-bold tracking-[-.015em]">{a.nombre}</h3>
          <p className="mt-3 text-[17px] leading-normal">{a.resumen}</p>
        </div>
        <div className="cara dorso degradado relative xl:shadow-2xl xl:shadow-tinta/40 flex flex-col rounded-2xl p-6 text-white xl:p-5 2xl:p-6">
          <p aria-hidden="true" className="flex items-center gap-2.5 font-display text-[22px] leading-tight font-bold xl:max-2xl:text-xl"><Icono size={26} className="shrink-0" strokeWidth={1.8} />{a.corto}</p>
          <ul aria-label={`Servicios de ${a.nombre}`} className="my-5 grid gap-2.5 text-[17px] leading-[1.3]">
            {a.servicios.map((s) => (
              <li key={s} className="flex gap-2"><Check aria-hidden="true" size={17} className="mt-[3px] shrink-0 text-lila" />{s}</li>
            ))}
          </ul>
          <Link to={`/servicios#${a.id}`} className="mt-auto inline-flex items-center gap-2 self-start py-1 font-display font-bold pointer-fine:after:absolute pointer-fine:after:inset-0">
            Conocer más<span className="sr-only"> sobre {a.nombre}</span> <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </li>
  )
}
