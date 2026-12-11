import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Leccion } from './lecciones/02 primer-componente/Leccion.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leccion />
  </StrictMode>,
)
