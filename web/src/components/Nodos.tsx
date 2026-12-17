import { useEffect, useRef } from 'react'
import { animarLienzo } from '../lib/lienzo'

const COLORES = ['#5fc8e0', '#b9a6d6', '#a67fc4', '#4f93bd']
const ALCANCE = 170

type Nodo = { x: number; y: number; vx: number; vy: number; r: number; color: string }
type Pulso = { a: Nodo; b: Nodo; p: number }

function encender(canvas: HTMLCanvasElement) {
  let nodos: Nodo[] = []
  let pulsos: Pulso[] = []
  let espera = 0
  let previo = { w: 0, h: 0 }
  const mouse = { x: -999, y: -999 }

  const alMover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = canvas.getBoundingClientRect()
    mouse.x = e.clientX - r.left
    mouse.y = e.clientY - r.top
  }
  addEventListener('pointermove', alMover, { passive: true })

  const apagar = animarLienzo(canvas, {
    medir(ctx, w, h) {
      ctx.lineWidth = 1
      const n = Math.min(Math.round((w * h) / 12000), 110)
      if (nodos.length === n) {
        // Un cambio chico de tamaño estira la red en vez de rehacerla
        for (const p of nodos) {
          p.x *= w / previo.w
          p.y *= h / previo.h
        }
        previo = { w, h }
        return
      }
      previo = { w, h }
      nodos = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 26,
        vy: (Math.random() - 0.5) * 26,
        r: 1.6 + Math.random() * 2.2,
        color: COLORES[i % COLORES.length],
      }))
      pulsos = []
    },
    dibujar(ctx, w, h, dt) {
      // Más tenue al centro, donde va el texto
      const fuerza = (x: number) => (w < 640 ? 0.7 : 1) * (0.28 + 0.72 * Math.min(Math.abs(x / w - 0.5) * 2.2, 1) ** 1.5)
      const union = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, alfa: number) => {
        ctx.globalAlpha = alfa
        ctx.strokeStyle = color
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      for (const n of nodos) {
        n.x += n.vx * dt
        n.y += n.vy * dt
        if (n.x < -20 || n.x > w + 20) n.vx *= -1
        if (n.y < -20 || n.y > h + 20) n.vy *= -1
        n.x = Math.min(Math.max(n.x, -20), w + 20)
        n.y = Math.min(Math.max(n.y, -20), h + 20)
      }

      const cercanos: [Nodo, Nodo][] = []
      nodos.forEach((a, i) => {
        for (let j = i + 1; j < nodos.length; j++) {
          const b = nodos[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d > ALCANCE) continue
          cercanos.push([a, b])
          union(a, b, a.color, (1 - d / ALCANCE) * 0.55 * fuerza((a.x + b.x) / 2))
        }
        // El cursor se suma a la red como un nodo más
        const m = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (m < ALCANCE * 1.3) union(a, mouse, a.color, (1 - m / (ALCANCE * 1.3)) * 0.8)
      })

      for (const n of nodos) {
        ctx.fillStyle = n.color
        ctx.globalAlpha = 0.16 * fuerza(n.x)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 3.4, 0, 7)
        ctx.fill()
        ctx.globalAlpha = 0.95 * fuerza(n.x)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, 7)
        ctx.fill()
      }

      // Señales que viajan de un nodo a otro
      espera -= dt
      if (dt && espera <= 0 && cercanos.length && pulsos.length < 8) {
        const [a, b] = cercanos[Math.floor(Math.random() * cercanos.length)]
        pulsos.push({ a, b, p: 0 })
        espera = 0.25
      }
      ctx.fillStyle = '#fff'
      pulsos = pulsos.filter((s) => (s.p += dt / 1.3) < 1)
      for (const { a, b, p } of pulsos) {
        const x = a.x + (b.x - a.x) * p
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.9 * fuerza(x)
        ctx.beginPath()
        ctx.arc(x, a.y + (b.y - a.y) * p, 2, 0, 7)
        ctx.fill()
      }
    },
  })

  return () => {
    removeEventListener('pointermove', alMover)
    apagar?.()
  }
}

/** Red de nodos en movimiento, para fondos oscuros. Va dentro de un contenedor `relative isolate`. */
export function Nodos() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => (ref.current ? encender(ref.current) : undefined), [])
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <canvas ref={ref} className="sticky top-0 block h-full max-h-svh w-full" />
    </div>
  )
}
