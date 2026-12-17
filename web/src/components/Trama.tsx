/** Curvas concéntricas del logotipo, generadas una sola vez. */
const curvas = Array.from({ length: 18 }, (_, i) => {
  const base = 46 + i * 21
  const k = 0.08 + i * 0.009
  const puntos = Array.from({ length: 72 }, (_, j) => {
    const a = (j / 72) * Math.PI * 2
    const r = base * (1 + k * Math.sin(a * 2 + 0.7 + i * 0.05) + k * 0.8 * Math.sin(a * 3 - 0.4 - i * 0.07) + k * 0.35 * Math.sin(a * 5 + i * 0.12))
    return `${Math.round(450 + r * Math.cos(a))} ${Math.round(450 + r * Math.sin(a))}`
  })
  return `M${puntos.join('L')}Z`
})

export function Trama({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 900 900" fill="none" stroke="currentColor" strokeLinejoin="round" className={`anim-trama pointer-events-none absolute overflow-visible ${className}`}>
      {curvas.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}
