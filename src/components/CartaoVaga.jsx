import { MapPin, Banknote, ArrowRight, Bookmark } from 'lucide-react'
import { Button } from './Button.jsx'
import { Tag } from './Tag.jsx'
import useVagasSalvas from '../hooks/useVagasSalvas.js'

export function CartaoVaga({ vaga, empresa }) {
  const { estaSalva, alternar } = useVagasSalvas()
  const salva = estaSalva(vaga.id)

  return (
    <li className='flex flex-col justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center'>
      <div className='flex flex-col gap-2'>
        <div className='flex items-start gap-2'>
          <button
            type='button'
            onClick={() => alternar(vaga.id)}
            aria-pressed={salva}
            aria-label={salva ? `Remover ${vaga.title} das vagas salvas` : `Salvar ${vaga.title}`}
            title={salva ? 'Remover das salvas' : 'Salvar vaga'}
            className={`mt-0.5 cursor-pointer rounded p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${salva ? 'text-indigo-600' : 'text-neutral-400 hover:text-neutral-700'}`}
          >
            <Bookmark className={`size-5 ${salva ? 'fill-current' : ''}`} aria-hidden='true' />
          </button>
          <p className='text-lg font-semibold'>{vaga.title}</p>
        </div>
        <p className='flex items-center gap-1.5 text-sm text-neutral-600'>
          <MapPin className='size-4' aria-hidden='true' />
          {empresa?.name} · {vaga.location.label}
        </p>
        <ul className='flex flex-wrap gap-2'>
          {vaga.stack.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </ul>
      </div>

      <div className='flex flex-col gap-5 sm:items-end'>
        <p className='flex items-center gap-2 text-lg font-semibold'>
          <Banknote className='size-5 text-neutral-500' aria-hidden='true' />
          { vaga.salary.is_transparent ? `R$ ${vaga.salary.min} - ${vaga.salary.max}` : "Salário não informado"
          }
        </p>
        <Button to={`/detalhes-da-vaga/${vaga.id}`}>
          Ver detalhes
          <ArrowRight className='size-4' aria-hidden='true' />
        </Button>
      </div>
    </li>
  )
}
