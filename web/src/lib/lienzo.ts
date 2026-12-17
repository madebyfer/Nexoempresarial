type Escena = {
  /** Se llama al partir y cada vez que cambia el tamaño. */
  medir: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
  /** dt: segundos desde el cuadro anterior; 0 cuando se dibuja quieto. */
  dibujar: (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => void
}

/**
 * Ciclo común de los fondos dibujados en canvas 2D: ajusta la resolución, se pausa
 * fuera de pantalla y queda como imagen fija con movimiento reducido.
 */
export function animarLienzo(canvas: HTMLCanvasElement, { medir, dibujar }: Escena) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const quieto = matchMedia('(prefers-reduced-motion: reduce)')
  let w = 0, h = 0, raf = 0, previo = 0, visible = false

  const cuadro = (dt: number) => {
    ctx.clearRect(0, 0, w, h)
    dibujar(ctx, w, h, dt)
  }
  const ajustar = () => {
    w = canvas.clientWidth
    h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio, 1.5)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    medir(ctx, w, h)
    cuadro(0)
  }
  const ciclo = (ahora: number) => {
    const dt = Math.min(previo ? ahora - previo : 16, 50) / 1000
    previo = ahora
    cuadro(dt)
    raf = requestAnimationFrame(ciclo)
  }
  const actualizar = () => {
    cancelAnimationFrame(raf)
    previo = 0
    if (visible && !document.hidden && !quieto.matches) raf = requestAnimationFrame(ciclo)
  }

  const ro = new ResizeObserver(ajustar)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    actualizar()
  })
  io.observe(canvas)
  document.addEventListener('visibilitychange', actualizar)
  quieto.addEventListener('change', actualizar)

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    document.removeEventListener('visibilitychange', actualizar)
    quieto.removeEventListener('change', actualizar)
  }
}
