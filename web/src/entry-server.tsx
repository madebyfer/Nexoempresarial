import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { App } from './App'

export { rutaNoEncontrada, rutas } from './data/rutas'
export { sitio } from './data/sitio'

export const render = (url: string) =>
  renderToString(<StrictMode><StaticRouter location={url}><App /></StaticRouter></StrictMode>)
