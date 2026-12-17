import type { AreaId } from '../data/servicios'

type Dibujo = { lineas: [d: string, opacidad: number][]; puntos: [x: number, y: number, r: number][] }

/** Iconografía propia: cada área dibujada con las mismas líneas finas de la trama. */
const dibujos: Record<AreaId, Dibujo> = {
  finanzas: {
    lineas: [0, 1, 2, 3, 4].map((i) => [`M8 ${84 - i * 5}C30 ${82 - i * 7} 46 ${70 - i * 8} 60 ${54 - i * 7}S84 ${30 - i * 3} 92 ${20 - i * 2}`, 1 - i * 0.18]),
    puntos: [[60, 54, 2], [92, 20, 3]],
  },
  marketing: {
    lineas: [
      ['M30 50H92', 1],
      ...[10, 19, 28, 37].map((r, i): [string, number] => [`M${30 + r * 0.5} ${50 - r * 0.87}A${r} ${r} 0 0 1 ${30 + r * 0.5} ${50 + r * 0.87}`, 1 - i * 0.18]),
    ],
    puntos: [[30, 50, 3], [92, 50, 2]],
  },
  'comercio-exterior': {
    lineas: [
      ['M22 66C30 30 62 22 78 36', 1],
      ['M12 50a38 38 0 1 1 76 0a38 38 0 1 1-76 0', 0.8],
      ['M33 50a17 38 0 1 1 34 0a17 38 0 1 1-34 0', 0.5],
      ['M12 50H88', 0.5],
    ],
    puntos: [[22, 66, 3], [78, 36, 3]],
  },
  emprendimiento: {
    lineas: [8, 16, 25, 35].map((r, i) => [`M50 88C${50 - r} ${88 - r * 0.5} ${50 - r} ${88 - r * 1.8} 50 ${88 - r * 2.2}C${50 + r} ${88 - r * 1.8} ${50 + r} ${88 - r * 0.5} 50 88`, 1 - i * 0.16]),
    puntos: [[50, 88, 3], [50, 11, 2]],
  },
  logistica: {
    lineas: [
      ['M12 76H40C52 76 48 50 60 50H70C82 50 78 24 90 24', 1],
      ['M12 84H42C60 84 54 58 64 58H72C90 58 84 32 92 32', 0.5],
      ['M12 68H36C44 68 42 42 56 42H66C74 42 72 16 86 16', 0.5],
    ],
    puntos: [[12, 76, 3], [64, 50, 2], [90, 24, 3]],
  },
}

/** Las líneas se trazan al entrar en pantalla y después las recorre un pulso de luz. */
export function Glifo({ area, grosor = 1.4, className = '' }: { area: AreaId; grosor?: number; className?: string }) {
  const { lineas, puntos } = dibujos[area]
  return (
    <svg data-activo aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" className={className}>
      {lineas.map(([d, opacidad]) => <path key={d} data-trazo d={d} pathLength={1} opacity={opacidad} />)}
      {lineas.map(([d], i) => <path key={d} d={d} pathLength={100} strokeWidth={grosor * 1.7} className="pulso" style={{ animationDelay: `${1 + i * 0.9}s` }} />)}
      {puntos.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" stroke="none" />)}
    </svg>
  )
}
