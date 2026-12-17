import { useState } from 'react'
import { areas, conexiones, type AreaId } from '../data/servicios'

const nodos: Record<AreaId, { x: number; y: number; dy: number }> = {
  finanzas: { x: 300, y: 70, dy: -30 },
  marketing: { x: 92, y: 205, dy: -30 },
  'comercio-exterior': { x: 508, y: 205, dy: -30 },
  emprendimiento: { x: 170, y: 420, dy: 44 },
  logistica: { x: 430, y: 420, dy: 44 },
}

const arco = (a: AreaId, b: AreaId) => {
  const p = nodos[a], q = nodos[b]
  // Las curvas se inclinan hacia el centro, como la trama
  const cx = ((p.x + q.x) / 2) * 0.55 + 300 * 0.45
  const cy = ((p.y + q.y) / 2) * 0.55 + 260 * 0.45
  return `M${p.x} ${p.y}Q${cx} ${cy} ${q.x} ${q.y}`
}

const nombre = (id: AreaId) => areas.find((a) => a.id === id)!.nombre

/** Las cinco áreas como nodos: al elegir una se ven los servicios que la unen con las demás. */
export function Red() {
  const [activa, setActiva] = useState<AreaId>('finanzas')
  const propias = conexiones.filter((c) => c.entre.includes(activa))

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <svg viewBox="0 0 600 490" aria-hidden="true" className="w-full overflow-visible">
        <defs>
          <linearGradient id="red-linea" x1="0" y1="0" x2="600" y2="490" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5fc8e0" /><stop offset=".5" stopColor="#b9a6d6" /><stop offset="1" stopColor="#b98fd0" />
          </linearGradient>
          <radialGradient id="red-halo"><stop stopColor="#5fc8e0" stopOpacity=".5" /><stop offset="1" stopColor="#5fc8e0" stopOpacity="0" /></radialGradient>
        </defs>
        {conexiones.map(({ entre: [a, b] }) => {
          const on = a === activa || b === activa
          return (
            <g key={a + b} className="transition-opacity duration-400" opacity={on ? 1 : 0.25} fill="none" stroke={on ? 'url(#red-linea)' : '#d9d0e6'}>
              <path data-trazo d={arco(a, b)} pathLength={1} strokeWidth={on ? 2 : 1} />
              <path data-trazo d={arco(a, b)} pathLength={1} strokeWidth=".8" opacity=".45" transform="translate(-5 4)" />
              <path data-trazo d={arco(a, b)} pathLength={1} strokeWidth=".8" opacity=".45" transform="translate(5 -4)" />
            </g>
          )
        })}
        {areas.map(({ id, corto }) => {
          const n = nodos[id]
          const on = id === activa
          return (
            <g key={id} onClick={() => setActiva(id)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActiva(id)} className="cursor-pointer">
              <circle cx={n.x} cy={n.y} r="44" fill="url(#red-halo)" opacity={on ? 1 : 0} className="transition-opacity duration-400" />
              <circle cx={n.x} cy={n.y} r={on ? 9 : 6} fill={on ? '#f4f3f8' : '#b9a6d6'} className="transition-all duration-200" />
              <circle cx={n.x} cy={n.y} r="16" fill="none" stroke="#d9d0e6" opacity={on ? 0.8 : 0.3} />
              <text x={n.x} y={n.y + n.dy} textAnchor="middle" fontWeight="700" className="font-display text-[26px] sm:text-[18px]" fill={on ? '#f4f3f8' : '#c9c4d8'}>{corto}</text>
              <circle cx={n.x} cy={n.y} r="52" fill="transparent" />
            </g>
          )
        })}
      </svg>

      <div>
        <div role="group" aria-label="Elige un área" className="flex flex-wrap gap-2">
          {areas.map((a) => (
            <button key={a.id} type="button" aria-pressed={a.id === activa} onClick={() => setActiva(a.id)} className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-200 ${a.id === activa ? 'border-niebla bg-niebla text-tinta' : 'border-niebla/25 text-bruma hover:border-niebla/60 hover:text-niebla'}`}>{a.corto}</button>
          ))}
        </div>
        <ul aria-live="polite" className="mt-8 border-t border-niebla/15 lg:min-h-[22rem]">
          {propias.map((c) => (
            <li key={activa + c.texto} className="anim-pagina border-b border-niebla/15 py-4">
              <span className="text-sm text-lavanda">con {nombre(c.entre.find((x) => x !== activa)!)}</span>
              <p className="font-display text-lg leading-snug font-semibold text-niebla">{c.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
