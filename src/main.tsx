import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'; // Router holen
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render( // ! = root gibt es sicher
  <StrictMode>
    <BrowserRouter> {/* Macht Routen möglich */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)
