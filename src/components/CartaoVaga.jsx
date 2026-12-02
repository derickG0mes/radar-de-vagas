import { MapPin, Banknote, ArrowRight } from 'lucide-react'
import { Button } from './Button.jsx'
import { Tag } from './Tag.jsx'

export function CartaoVaga({ vaga, empresa }) {
  return (
    <li className='flex flex-col justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center'>
      <div className='flex flex-col gap-2'>
        <p className='text-lg font-semibold'>{vaga.title}</p>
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
