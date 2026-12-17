import type { SplitText as Division } from 'gsap/SplitText'
import { useEffect } from 'react'

// GSAP se descarga después de mostrar la página: nunca retrasa el contenido
const cargar = () => Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText'), document.fonts.ready])

const EASE = 'power3.out'

/**
 * Animaciones al hacer scroll, declaradas en el HTML:
 * data-reveal (entrada; con "izquierda" o "derecha", desde ese lado), data-cascada (hijos en secuencia), data-lineas (titulares),
 * data-imagen (fotografías), data-parallax (decoración), data-trazo (líneas que se dibujan),
 * data-palabras (texto que se enciende con el scroll), data-contar (cifras) y data-camino (trazado del método).
 * data-activo recibe la clase en-pantalla mientras se ve, para pausar los bucles fuera de ella.
 * El contenido es visible sin JS; lo que ya está en pantalla al cargar no se anima.
 */
export function useMovimiento(clave: string) {
  useEffect(() => {
    let vivo = true
    let mm: gsap.MatchMedia | undefined
    const enPantalla = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('en-pantalla', e.isIntersecting)))
    document.querySelectorAll('main [data-activo]').forEach((el) => enPantalla.observe(el))

    // Los titulares se dividen en líneas, así que también hay que esperar a la tipografía
    cargar().then(([{ gsap }, { ScrollTrigger }, { SplitText }]) => {
      if (!vivo) return
      gsap.registerPlugin(ScrollTrigger, SplitText)
      mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const pendientes = (sel: string) =>
          gsap.utils.toArray<HTMLElement>(sel).filter((el) => el.getBoundingClientRect().top > innerHeight * 0.9)
        const al = (trigger: Element, start = 'top 88%') => ({ trigger, start, once: true })

        // Primero todas las mediciones, después los cambios
        const [reveal, cascada, titulares, imagenes, trazos, cifras] = ['reveal', 'cascada', 'lineas', 'imagen', 'trazo', 'contar'].map((n) => pendientes(`[data-${n}]`))

        reveal.forEach((el) => {
          const lado = { izquierda: -70, derecha: 70 }[el.dataset.reveal!]
          gsap.from(el, { x: lado ?? 0, y: lado ? 0 : 28, opacity: 0, duration: lado ? 0.9 : 0.7, ease: EASE, scrollTrigger: al(el) })
        })

        cascada.forEach((el) => {
          gsap.from(el.children, { y: 32, opacity: 0, duration: 0.6, stagger: 0.07, ease: EASE, clearProps: 'transform,opacity', scrollTrigger: al(el, 'top 82%') })
        })

        // Dividir un titular obliga a recalcular la página: se hace uno a uno, al acercarse
        const divisiones: Division[] = []
        const cerca = new IntersectionObserver((entradas) => entradas.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          cerca.unobserve(target)
          divisiones.push(SplitText.create(target, {
            type: 'lines', mask: 'lines', linesClass: 'linea', autoSplit: true,
            onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 0.9, stagger: 0.09, ease: EASE, scrollTrigger: al(target) }),
          }))
        }), { rootMargin: '0px 0px 300px' })
        titulares.forEach((el) => cerca.observe(el))

        imagenes.forEach((el, i) => {
          gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, delay: (i % 7) * 0.06, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: al(el) })
        })

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
        })

        new Set(trazos.map((t) => t.closest('svg')!)).forEach((svg) => {
          gsap.fromTo(svg.querySelectorAll('[data-trazo]'), { strokeDasharray: 1, strokeDashoffset: 1 }, {
            strokeDashoffset: 0, duration: 1.4, stagger: 0.06, ease: 'power2.inOut',
            clearProps: 'strokeDasharray,strokeDashoffset', scrollTrigger: al(svg, 'top 80%'),
          })
        })

        cifras.forEach((el) => {
          const final = el.dataset.contar!
          const n = { v: 0 }
          const pintar = () => { el.textContent = final.replace(/\d+/, String(Math.round(n.v))) }
          gsap.to(n, { v: parseInt(final.replace(/\D/g, '')), duration: 1.6, ease: 'power2.out', onUpdate: pintar, scrollTrigger: al(el) })
          pintar()
        })

        const tono = gsap.utils.interpolate(['#25506f', '#66538c', '#815898'])
        gsap.utils.toArray<HTMLElement>('[data-palabras]').forEach((el) => {
          const d = SplitText.create(el, { type: 'words' })
          divisiones.push(d)
          gsap.fromTo(d.words, { color: '#cfc9dc' }, {
            color: (i: number) => tono(i / d.words.length), stagger: 0.5, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.4 },
          })
        })

        // El camino se traza y los pasos se encienden con el avance de la lectura
        gsap.utils.toArray<HTMLElement>('[data-camino]').forEach((el) => {
          const t = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 70%', scrub: 0.5 } })
          t.fromTo(el.querySelectorAll('[data-linea]'), { clipPath: (_, n: Element) => (n.matches('[data-vertical]') ? 'inset(0% 0% 100% 0%)' : 'inset(-20% 100% -20% 0%)') }, { clipPath: (_, n: Element) => (n.matches('[data-vertical]') ? 'inset(0% 0% 0% 0%)' : 'inset(-20% 0% -20% 0%)'), duration: 4 }, 0)
          el.querySelectorAll('li').forEach((li, i) => t.from(li, { opacity: 0.25, y: 24, duration: 0.8 }, i * 0.95))
        })

        return () => {
          cerca.disconnect()
          divisiones.forEach((d) => {
            gsap.killTweensOf(d.lines)
            d.revert()
          })
          cifras.forEach((el) => { el.textContent = el.dataset.contar! })
        }
      })
    })

    return () => {
      vivo = false
      enPantalla.disconnect()
      mm?.revert()
    }
  }, [clave])
}
