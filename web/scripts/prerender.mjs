// Escribe un HTML completo por cada ruta pública, más sitemap.xml y robots.txt
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { base, render, rutaNoEncontrada, rutas, sitio } from '../.ssr/entry-server.js'

const plantilla = await readFile('dist/index.html', 'utf8')
const fuentes = (await readdir('dist/assets')).filter((f) => /-latin-wght-normal.*\.woff2$/.test(f))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// El hosting sirve cada ruta como carpeta: con barra final se evita una redirección
const direccion = (path) => sitio.url + (path === '/' ? path : `${path}/`)

const negocio = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: sitio.nombre,
  url: sitio.url,
  email: sitio.correo,
  telephone: sitio.telefono.replaceAll(' ', ''),
  image: `${sitio.url}/og.jpg`,
  address: { '@type': 'PostalAddress', streetAddress: 'San Martín 553, oficina 901', addressLocality: 'Concepción', addressRegion: 'Biobío', addressCountry: 'CL' },
  sameAs: [sitio.instagram],
}

function pagina(ruta, indexable = true) {
  const url = direccion(ruta.path)
  const meta = [
    `<title>${esc(ruta.titulo)}</title>`,
    `<meta name="description" content="${esc(ruta.descripcion)}" />`,
    indexable ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    ...fuentes.map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin />`),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_CL" />`,
    `<meta property="og:title" content="${esc(ruta.titulo)}" />`,
    `<meta property="og:description" content="${esc(ruta.descripcion)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${sitio.url}/og.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ruta.path === '/' && `<script type="application/ld+json">${JSON.stringify(negocio)}</script>`,
  ].filter(Boolean).join('\n    ')
  return plantilla
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, () => meta)
    .replace('<div id="root"><!--app-->', () => `<div id="root" data-ruta="${ruta.path}">${render(ruta.path)}`)
}

for (const ruta of rutas) {
  const carpeta = `dist${ruta.path === '/' ? '' : ruta.path}`
  await mkdir(carpeta, { recursive: true })
  await writeFile(`${carpeta}/index.html`, pagina(ruta))
}
await writeFile('dist/404.html', pagina(rutaNoEncontrada, false))
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `  <url><loc>${direccion(r.path)}</loc></url>`).join('\n')}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${sitio.url}/sitemap.xml\n`)
await rm('.ssr', { recursive: true, force: true })
console.log(`Prerenderizadas ${rutas.length} rutas + 404`)
