import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navegacion } from '../data/rutas'

export function Marca() {
  return (
    <Link to="/" className="flex items-center gap-3 text-niebla" aria-label="Nexo Empresarial, ir al inicio">
      <img src={`${import.meta.env.BASE_URL}isotipo.webp`} alt="" width="40" height="40" className="size-10 rounded-[10px] bg-niebla p-[5px]" />
      <span className="font-display text-[17px] font-extrabold tracking-[.02em]">
        NEXO <span className="text-[13px] font-normal tracking-[.18em] text-bruma">EMPRESARIAL</span>
      </span>
    </Link>
  )
}

export function Header() {
  const { pathname } = useLocation()
  const [bajo, setBajo] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const alBajar = () => setBajo(scrollY > 24)
    alBajar()
    addEventListener('scroll', alBajar, { passive: true })
    return () => removeEventListener('scroll', alBajar)
  }, [])

  useEffect(() => setAbierto(false), [pathname])

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAbierto(false)
      boton.current?.focus()
    }
    const ancho = matchMedia('(min-width: 1024px)')
    const cerrar = () => setAbierto(false)
    document.documentElement.style.overflow = 'hidden'
    addEventListener('keydown', alTeclear)
    ancho.addEventListener('change', cerrar)
    return () => {
      document.documentElement.style.overflow = ''
      removeEventListener('keydown', alTeclear)
      ancho.removeEventListener('change', cerrar)
    }
  }, [abierto])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b text-niebla transition-colors duration-400 ${abierto ? 'border-niebla/10 bg-noche' : bajo ? 'border-niebla/10 bg-noche/95 backdrop-blur-md' : 'border-transparent'}`}>
      <div className="contenedor flex h-18 items-center justify-between lg:h-22">
        <Marca />
        <nav aria-label="Principal" className="hidden gap-8 text-[15px] font-medium lg:flex">
          {navegacion.map((n) => (
            <NavLink key={n.path} to={n.path} end={n.path === '/'} className={({ isActive }) => `relative py-2 transition-colors duration-200 hover:text-niebla after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-lavanda after:transition-transform after:duration-200 ${isActive ? 'text-niebla after:scale-x-100' : 'text-bruma after:scale-x-0 hover:after:scale-x-100'}`}>
              {n.texto}
            </NavLink>
          ))}
        </nav>
        <Link to="/contacto" className="hidden rounded-full border border-niebla/35 px-5 py-2.5 font-display text-sm font-bold transition-colors duration-200 hover:bg-niebla hover:text-tinta lg:block">
          Conversemos
        </Link>
        <button ref={boton} type="button" aria-expanded={abierto} aria-controls="menu" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto(!abierto)} className="-mr-2 grid size-11 place-items-center lg:hidden">
          {abierto ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="menu" aria-label="Menú móvil" hidden={!abierto} className="h-[calc(100dvh-4.5rem)] overflow-y-auto lg:hidden">
        <ul className="contenedor flex flex-col py-6">
          {navegacion.map((n, i) => (
            <li key={n.path} className="anim-subir border-b border-niebla/10" style={{ animationDelay: `${i * 40}ms` }}>
              <NavLink to={n.path} end={n.path === '/'} onClick={() => setAbierto(false)} className={({ isActive }) => `block py-4 font-display text-3xl font-bold tracking-tight ${isActive ? 'text-niebla' : 'text-bruma'}`}>{n.texto}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
