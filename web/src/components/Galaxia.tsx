import { useEffect, useRef } from 'react'
import { fragmento, vertice } from '../lib/nebulosa.glsl'

function crearPrograma(gl: WebGL2RenderingContext) {
  const programa = gl.createProgram()
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, vertice], [gl.FRAGMENT_SHADER, fragmento]] as const) {
    const s = gl.createShader(tipo)
    if (!s) return null
    gl.shaderSource(s, fuente)
    gl.compileShader(s)
    gl.attachShader(programa, s)
  }
  gl.linkProgram(programa)
  if (gl.getProgramParameter(programa, gl.LINK_STATUS)) return programa
  if (import.meta.env.DEV) console.error(gl.getProgramInfoLog(programa))
  return null
}

/** Enciende la nebulosa en el canvas y devuelve la función que la apaga. */
function encender(canvas: HTMLCanvasElement, fx: number, fy: number) {
  // Sin aceleración gráfica no hay contexto y queda el degradado CSS
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true })
  if (!gl) return
  const programa = crearPrograma(gl)
  if (!programa) return

  gl.useProgram(programa)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(programa, 'pos')
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
  const u = (n: string) => gl.getUniformLocation(programa, n)
  const uRes = u('uRes'), uT = u('uT'), uMouse = u('uMouse'), uFoco = u('uFoco'), uDpr = u('uDpr')

  const quieto = matchMedia('(prefers-reduced-motion: reduce)')
  let escala = 1
  let visible = false
  let detenido = false
  let raf = 0
  let t = 20
  let previo = 0
  let cuadros = 0
  let suma = 0
  const meta = { x: 0, y: 0 }
  const mouse = { x: 0, y: 0 }

  const dibujar = () => {
    gl.uniform1f(uT, t)
    gl.uniform2f(uMouse, mouse.x, mouse.y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const medir = () => {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const dpr = Math.min(devicePixelRatio, 1.5) * escala
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uDpr, dpr)
    // En pantallas verticales la luz sube para dejar el texto sobre la zona oscura
    const aspecto = width / height
    if (aspecto < 1) gl.uniform2f(uFoco, aspecto * 0.35, 0.3)
    else gl.uniform2f(uFoco, fx * Math.min(aspecto / 1.6, 1.25), fy)
    dibujar()
    canvas.style.opacity = '1'
  }

  const ciclo = (ahora: number) => {
    const dt = previo ? ahora - previo : 16
    previo = ahora
    t += Math.min(dt, 50) / 1000
    mouse.x += (meta.x - mouse.x) * 0.04
    mouse.y += (meta.y - mouse.y) * 0.04
    dibujar()

    suma += dt
    if (++cuadros === 45) {
      if (suma / cuadros > 26) {
        if (escala > 0.5) {
          escala *= 0.7
          medir()
        } else {
          detenido = true
        }
      }
      cuadros = suma = 0
    }
    raf = detenido ? 0 : requestAnimationFrame(ciclo)
  }

  const actualizar = () => {
    cancelAnimationFrame(raf)
    raf = 0
    previo = cuadros = suma = 0
    if (visible && !document.hidden && !quieto.matches && !detenido) raf = requestAnimationFrame(ciclo)
  }

  const alMover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    meta.x = e.clientX / innerWidth - 0.5
    meta.y = 0.5 - e.clientY / innerHeight
  }
  const alPerder = () => {
    detenido = true
    actualizar()
    canvas.style.opacity = '0'
  }

  const ro = new ResizeObserver(medir)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    actualizar()
  })
  io.observe(canvas)
  document.addEventListener('visibilitychange', actualizar)
  quieto.addEventListener('change', actualizar)
  addEventListener('pointermove', alMover, { passive: true })
  canvas.addEventListener('webglcontextlost', alPerder)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    document.removeEventListener('visibilitychange', actualizar)
    quieto.removeEventListener('change', actualizar)
    removeEventListener('pointermove', alMover)
    canvas.removeEventListener('webglcontextlost', alPerder)
    gl.deleteProgram(programa)
  }
}

/**
 * Fondo galáctico. Parte cuando la página ya respondió y el canvas está cerca de la pantalla,
 * se pausa fuera de ella, baja la resolución en equipos lentos y queda como imagen fija
 * con movimiento reducido. Sin WebGL se ve el degradado CSS.
 */
export function Galaxia({ foco = [0.5, 0.05] }: { foco?: [number, number] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [fx, fy] = foco

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    let espera = 0
    let apagar: (() => void) | undefined
    const cerca = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      cerca.disconnect()
      espera = window.setTimeout(() => { apagar = encender(canvas, fx, fy) }, 150)
    }, { rootMargin: '400px' })
    cerca.observe(canvas)
    return () => {
      cerca.disconnect()
      clearTimeout(espera)
      apagar?.()
    }
  }, [fx, fy])

  return (
    <div aria-hidden="true" className="nebulosa absolute inset-0">
      <canvas ref={ref} className="size-full opacity-0 transition-opacity duration-1000" />
    </div>
  )
}
