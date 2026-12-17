import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Cabecera } from '../components/Secciones'
import { areas } from '../data/servicios'
import { enlaceWhatsapp, sitio } from '../data/sitio'

const campo = 'mt-2 block w-full rounded-xl border border-[#8a8798] bg-white px-4 py-3 text-base transition-colors duration-200 hover:border-violeta-medio focus:border-azul focus:outline-2 focus:outline-offset-0 focus:outline-azul'

const datos = [
  { titulo: 'WhatsApp', texto: sitio.telefono, href: enlaceWhatsapp() },
  { titulo: 'Correo', texto: sitio.correo, href: `mailto:${sitio.correo}` },
  { titulo: 'Oficina', texto: sitio.direccion, href: sitio.mapa },
  { titulo: 'Instagram', texto: '@nexoempresarial.cl', href: sitio.instagram },
]

export function Contacto() {
  const [params] = useSearchParams()
  const [area, setArea] = useState('')
  const [enviado, setEnviado] = useState('')

  // Después de hidratar: el HTML prerenderizado no conoce los parámetros de la URL
  useEffect(() => {
    const pedida = areas.find((a) => a.id === params.get('area'))
    if (pedida) setArea(pedida.nombre)
  }, [params])

  // El sitio es estático: el formulario prepara el mensaje y lo abre en el canal elegido.
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const canal = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value')
    const f = new FormData(e.currentTarget)
    const interes = f.get('area') ? `\nÁrea de interés: ${f.get('area')}` : ''
    const texto = `Hola, soy ${f.get('nombre')}.${interes}\n\n${f.get('mensaje')}`
    if (canal === 'correo') {
      location.href = `mailto:${sitio.correo}?subject=${encodeURIComponent(`Consulta de ${f.get('nombre')}`)}&body=${encodeURIComponent(texto)}`
      setEnviado('Abrimos tu programa de correo con el mensaje listo. Solo falta que lo envíes.')
    } else {
      window.open(enlaceWhatsapp(texto), '_blank', 'noopener')
      setEnviado('Abrimos WhatsApp con el mensaje listo. Solo falta que lo envíes.')
    }
  }

  return (
    <>
      <Cabecera titulo="Conversemos"><p>Cuéntanos en qué está tu empresa y qué necesitas resolver.</p></Cabecera>
      <section className="seccion bg-niebla">
        <div className="contenedor grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <form onSubmit={enviar} className="grid gap-6 sm:grid-cols-2">
            <h2 className="titulo-m sm:col-span-2">Escríbenos</h2>
            <label className="text-[15px] font-medium">Nombre y apellido
              <input name="nombre" required autoComplete="name" className={campo} />
            </label>
            <label className="text-[15px] font-medium">Área de interés <span className="font-normal text-pizarra">(opcional)</span>
              <select name="area" value={area} onChange={(e) => setArea(e.target.value)} className={campo}>
                <option value="">Aún no lo sé</option>
                {areas.map((a) => <option key={a.id}>{a.nombre}</option>)}
              </select>
            </label>
            <label className="text-[15px] font-medium sm:col-span-2">¿En qué podemos ayudarte?
              <textarea name="mensaje" required rows={6} className={`${campo} resize-y`} />
            </label>
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button value="whatsapp" className="min-h-12 rounded-full bg-azul px-7 font-display font-bold text-white transition-colors duration-200 hover:bg-[#1d4360]">Enviar por WhatsApp</button>
              <button value="correo" className="min-h-12 rounded-full border border-azul px-7 font-display font-bold text-azul transition-colors duration-200 hover:bg-azul hover:text-white">Enviar por correo</button>
            </div>
            <p role="status" className="min-h-6 text-[15px] text-pizarra sm:col-span-2">{enviado}</p>
          </form>
          <dl data-cascada className="degradado self-start rounded-2xl px-7 py-3 text-white lg:px-10 lg:py-5">
            {datos.map((d) => (
              <div key={d.titulo} className="border-t border-white/25 py-6 first:border-t-0">
                <dt className="text-sm text-white/90">{d.titulo}</dt>
                <dd className="mt-1 font-display text-lg font-bold break-words lg:text-xl">
                  <a href={d.href} {...(d.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} className="underline-offset-4 hover:underline">{d.texto}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
