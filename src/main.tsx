import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.tsx'
import './styles/base.css'

const root = document.getElementById('root')
if (!root) throw new Error('#root introuvable')

// La tête pré-rendue sert aux robots ; React la remplace par la sienne, qui suit la navigation.
for (const balise of document.head.querySelectorAll('[data-prerendu]')) balise.remove()

createRoot(root).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
