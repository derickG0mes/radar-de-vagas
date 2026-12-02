import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './Button.jsx'

export function Paginacao({ paginaAtual, totalPaginas, onMudarPagina }) {
  if (totalPaginas === 0) return null

  return (
    <nav className='container-page flex items-center justify-center gap-3 pt-6' aria-label='Paginação das vagas'>
      <Button
        variant='outline'
        disabled={paginaAtual === 1}
        onClick={() => onMudarPagina(paginaAtual - 1)}
        aria-label='Ir para a página anterior'
      >
        <ChevronLeft className='size-4' aria-hidden='true' />
        Anterior
      </Button>
      <p className='text-sm text-neutral-600' aria-live='polite'>
        Página {paginaAtual} de {totalPaginas}
      </p>
      <Button
        variant='outline'
        disabled={paginaAtual === totalPaginas}
        onClick={() => onMudarPagina(paginaAtual + 1)}
        aria-label='Ir para a próxima página'
      >
        Próxima
        <ChevronRight className='size-4' aria-hidden='true' />
      </Button>
    </nav>
  )
}
