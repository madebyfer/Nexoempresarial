import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './index.css'

const raiz = document.getElementById('root')!
const app = <StrictMode><BrowserRouter basename={import.meta.env.BASE_URL}><App /></BrowserRouter></StrictMode>
// Solo se hidrata si el HTML prerenderizado es el de esta ruta (en desarrollo, o si el
// hosting entrega otra página como respaldo, se dibuja desde cero)
const ruta = `/${location.pathname.slice(import.meta.env.BASE_URL.length)}`.replace(/(.)\/+$/, '$1')
if (raiz.dataset.ruta === ruta) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
