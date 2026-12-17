import { useState } from 'react'
import { equipo } from '../data/equipo'

const tintes = ['#25506f', '#815898', '#66538c']

/** Galería que se expande: el retrato bajo el cursor toma el espacio y los demás se recogen. */
export function GaleriaEquipo() {
  const [activo, setActivo] = useState(3)
  return (
    <ul tabIndex={0} aria-label="Equipo" className="flex snap-x gap-3 overflow-x-auto pb-4 max-lg:mx-[calc(-1*clamp(1.25rem,5vw,5rem))] max-lg:scroll-px-5 max-lg:px-[clamp(1.25rem,5vw,5rem)] lg:h-[34rem] lg:overflow-visible lg:pb-0">
      {equipo.map((p, i) => (
        <li
          key={p.nombre}
          data-imagen
          onPointerEnter={(e) => e.pointerType === 'mouse' && setActivo(i)}
          className={`relative aspect-[2/3] w-64 shrink-0 snap-center overflow-hidden rounded-2xl bg-black transition-[flex-grow] duration-700 ease-nexo lg:aspect-auto lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 ${i === activo ? 'lg:grow-[2.7]' : 'lg:grow'}`}
        >
          <img src={p.foto} alt="" width="720" height="1080" loading="lazy" className={`absolute inset-0 size-full object-cover object-top transition-[filter] duration-700 ${i === activo ? '' : 'lg:brightness-[.72]'}`} />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(to top, ${tintes[i % 3]} 4%, ${tintes[i % 3]}b3 24%, transparent 58%)` }} />
          <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
            <h3 className="text-lg leading-tight font-bold lg:text-base xl:text-lg">{p.nombre}</h3>
            <p className="mt-1.5 text-sm leading-snug text-niebla/90">{p.especialidad}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
