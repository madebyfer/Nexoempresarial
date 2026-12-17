import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from 'react-router'

const estilos = {
  claro: 'bg-niebla text-tinta hover:bg-white',
  marca: 'bg-azul text-white hover:bg-[#1d4360]',
  linea: 'border border-niebla/30 bg-niebla/5 text-niebla hover:bg-niebla/15',
}

type Props = {
  a: string
  estilo?: keyof typeof estilos
  /** Atracción sutil hacia el cursor, solo para el botón principal de cada sección. */
  magnetico?: boolean
  className?: string
  children: ReactNode
}

export function Boton({ a, estilo = 'claro', magnetico, className = '', children }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !magnetico || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const mover = (e: PointerEvent) => {
      el.style.translate = `${(e.offsetX - el.offsetWidth / 2) * 0.1}px ${(e.offsetY - el.offsetHeight / 2) * 0.2}px`
    }
    const soltar = () => { el.style.translate = '' }
    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', soltar)
    return () => {
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', soltar)
    }
  }, [magnetico])

  const clases = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-display text-base font-bold whitespace-nowrap transition-[background-color,translate] duration-200 ease-nexo ${estilos[estilo]} ${className}`
  return a.startsWith('/')
    ? <Link ref={ref} to={a} className={clases}>{children}</Link>
    : <a ref={ref} href={a} target="_blank" rel="noreferrer" className={clases}>{children}</a>
}
