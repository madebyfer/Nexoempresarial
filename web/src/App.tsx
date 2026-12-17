import { MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { rutaNoEncontrada, rutas } from './data/rutas'
import { enlaceWhatsapp } from './data/sitio'
import { useMovimiento } from './lib/movimiento'
import { Contacto } from './pages/Contacto'
import { Inicio } from './pages/Inicio'
import { Blog, PaginaArticulo } from './pages/Blog'
import { NoEncontrada } from './pages/NoEncontrada'
import { QuienesSomos } from './pages/QuienesSomos'
import { Servicios } from './pages/Servicios'

function WhatsappFlotante() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const ver = () => setVisible(scrollY > innerHeight * 0.8)
    ver()
    addEventListener('scroll', ver, { passive: true })
    return () => removeEventListener('scroll', ver)
  }, [])
  return (
    <a href={enlaceWhatsapp()} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp" className={`fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center gap-2 rounded-full border border-niebla/25 bg-noche sm:w-auto sm:px-5 font-display text-sm font-bold text-niebla transition-[opacity,visibility,background-color] duration-200 hover:bg-azul sm:right-6 sm:bottom-6 ${visible ? '' : 'invisible opacity-0'}`}>
      <MessageCircle size={20} aria-hidden="true" /> <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}

export function App() {
  const { pathname: cruda, hash } = useLocation()
  const pathname = cruda.replace(/(.)\/+$/, '$1')
  const main = useRef<HTMLElement>(null)
  const previa = useRef(pathname)
  useMovimiento(pathname)

  useEffect(() => {
    const ruta = rutas.find((r) => r.path === pathname) ?? rutaNoEncontrada
    document.title = ruta.titulo
    document.querySelector('meta[name=description]')?.setAttribute('content', ruta.descripcion)
    const navego = previa.current !== pathname
    previa.current = pathname
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (navego) scrollTo(0, 0)
    if (navego) main.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <>
      <a href="#contenido" className="sr-only z-[60] rounded-full bg-niebla px-5 py-3 text-tinta focus:not-sr-only focus:fixed focus:top-4 focus:left-4">Saltar al contenido</a>
      <Header />
      <main key={pathname} id="contenido" ref={main} tabIndex={-1} className="anim-pagina">
        <Routes>
          <Route index element={<Inicio />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="quienes-somos" element={<QuienesSomos />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<PaginaArticulo />} />
          <Route path="contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <Footer />
      <WhatsappFlotante />
    </>
  )
}
