import { Link, useLocation } from 'react-router-dom'
import { Radar } from 'lucide-react'

const LINKS = [
  { to: '/', label: 'Vagas', ativo: (path) => path === '/' || path.startsWith('/detalhes-da-vaga') },
  { to: '/vagas-salvas', label: 'Salvas', ativo: (path) => path.startsWith('/vagas-salvas') },
  { to: '/avaliar-processo', label: 'Avaliar processo', ativo: (path) => path.startsWith('/avaliar-processo') },
]

export function Header() {
  const { pathname } = useLocation()

  return (
    <header className='h-16 w-full border-b border-neutral-200 bg-white'>
      <nav className='container-page flex h-full items-center justify-between'>
        <Link to='/' className='flex items-center gap-2'>
          <Radar className='size-6 text-indigo-600' aria-hidden='true' />
          <span className='text-xl font-semibold'>Radar de Vagas</span>
        </Link>
        <ul className='flex items-center gap-6 text-sm'>
          {LINKS.map((link) => {
            const ativo = link.ativo(pathname)
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={ativo ? 'page' : undefined}
                  className={ativo ? 'font-semibold text-indigo-700' : 'text-neutral-700 hover:text-neutral-900'}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
