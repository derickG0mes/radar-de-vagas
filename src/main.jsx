import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { Layout } from './components/Layout.jsx'
import App from './App.jsx'
import VagasSalvas from './pages/VagasSalvas.jsx'
import DetalhesDaVaga from './pages/DetalhesDaVaga.jsx'
import AvaliarProcesso from './pages/AvaliarProcesso.jsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <App /> },
      { path: '/vagas-salvas', element: <VagasSalvas /> },
      { path: '/detalhes-da-vaga/:id', element: <DetalhesDaVaga /> },
      { path: '/avaliar-processo', element: <AvaliarProcesso /> },
      { path: '*', element: <p className='container-page py-8'>Página não encontrada</p> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
