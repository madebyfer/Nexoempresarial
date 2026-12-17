# Web de Nexo Empresarial

React, Vite, TypeScript, Tailwind CSS, GSAP y WebGL. Sitio estático: cada ruta se prerenderiza a HTML.

```
npm install
npm run dev       # desarrollo (muestra los artículos en borrador)
npm run build     # genera dist/, que es lo que se sube al hosting
npm run preview   # revisa dist/ en local
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Colores, tipografía y tamaños | `src/index.css` |
| Contacto, cifras, valores, método, preguntas frecuentes | `src/data/sitio.ts` |
| Áreas, servicios y conexiones entre áreas | `src/data/servicios.ts` |
| Equipo (el enlace a LinkedIn aparece al agregar `linkedin`) | `src/data/equipo.ts` |
| Artículos (`borrador: false` los publica y activa Blog en el menú) | `src/data/articulos.ts`, con su portada en `public/blog/<slug>.webp` (hasta 1300 px) y `<slug>-m.webp` (700 px) |
| Títulos y descripciones para buscadores | `src/data/rutas.ts` |
| Fondo galáctico | `src/lib/nebulosa.glsl.ts` |

## Publicación

Cada `git push` a `main` publica la web en https://madebyfer.github.io/Nexoempresarial/ (`.github/workflows/deploy.yml`).

La dirección publicada está en `sitio.url`, en `src/data/sitio.ts`. De ella salen la subcarpeta, las URL canónicas y el sitemap:
para pasar a un dominio propio, cámbiala ahí (por ejemplo `https://nexoempresarial.cl`) y configura el dominio en GitHub Pages.
