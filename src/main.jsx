import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import App from './App.jsx'

const router = createBrowserRouter([
  { path: '*', element: <p>Página não encontrada</p>},
  { path: '/', element: <App />},
  { path: '/vagas-salvas', element: <p>Minhas vagas salvas</p>},
  { path: '/detalhes-da-vaga/:id', element: <p>Vaga - ID</p>},
  { path: '/minhas-avaliacoes', element: <p>Minhas avaliaçoes</p>}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
