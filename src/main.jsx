import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Leccion} from './lecciones/03-jsx-variables/Leccion.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Leccion/>
  </StrictMode>,
)
