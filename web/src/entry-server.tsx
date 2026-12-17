import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { rutaNoEncontrada, rutas } from './data/rutas'
export { sitio } from './data/sitio'

export const base = import.meta.env.BASE_URL

export const render = (ruta: string) =>
  renderToString(<StrictMode><StaticRouter basename={base} location={base + ruta.slice(1)}><App /></StaticRouter></StrictMode>)
