import { useEffect, useRef } from 'react'
import { animarLienzo } from '../lib/lienzo'

const LINEAS = 30

function encender(canvas: HTMLCanvasElement) {
  let t = 0
  let avance = scrollY
  return animarLienzo(canvas, {
    medir(ctx, w) {
      const g = ctx.createLinearGradient(0, 0, w, 0)
      ;['#2f6d95', '#66538c', '#815898', '#5fa9cc'].forEach((c, i) => g.addColorStop(i / 3, c))
      ctx.strokeStyle = g
      ctx.lineWidth = 1
    },
    dibujar(ctx, w, h, dt) {
      t += dt
      if (dt) avance += (scrollY - avance) * 0.06
      const paso = Math.max(w / 70, 12)
      // El scroll también empuja la cinta: cada área la encuentra en otra posición
      const f = t * 0.16 + avance * 0.0011
      const alto = Math.min(h, w * 1.1)
      for (let i = 0; i < LINEAS; i++) {
        const k = i / (LINEAS - 1) - 0.5
        // Las líneas del borde de la cinta son las más tenues
        ctx.globalAlpha = (w < 640 ? 0.36 : 0.55) * (1 - Math.abs(k) * 1.35)
        ctx.beginPath()
        for (let x = -paso; x <= w + paso; x += paso) {
          const u = x / w
          const centro = 0.5 + 0.2 * Math.sin(u * 3.1 + f) + 0.09 * Math.sin(u * 6.3 - f * 1.4)
          // Se angosta, pero nunca se cierra: un nudo de líneas taparía el texto
          const ancho = 0.36 + 0.2 * Math.sin(u * 3.4 - f * 0.8 + 0.6) + 0.07 * Math.sin(u * 6 + f)
          ctx.lineTo(x, h / 2 + (centro - 0.5 + k * ancho + 0.018 * Math.sin(u * 9 + f * 2 + k * 5)) * alto)
        }
        ctx.stroke()
      }
    },
  })
}

/**
 * Cinta de líneas finas que ondula detrás del contenido y lo acompaña al bajar.
 * Va dentro de un contenedor `relative isolate`.
 */
export function Ondas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => (ref.current ? encender(ref.current) : undefined), [])
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <canvas ref={ref} className="sticky top-0 block h-svh w-full" />
    </div>
  )
}
