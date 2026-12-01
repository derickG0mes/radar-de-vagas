import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, Send, Star } from 'lucide-react'
import { AVALIACOES_EXEMPLO, VAGAS_EXEMPLO } from '../data/dadosExemplo.js'
import { Button } from '../components/Button.jsx'
import { Tag } from '../components/Tag.jsx'

export default function DetalhesDaVaga() {
  const { id } = useParams()
  const vaga = VAGAS_EXEMPLO.find((item) => String(item.id) === id)

  if (!vaga) {
    return (
      <main className='container-page py-8'>
        <p className='mb-4'>Vaga não encontrada.</p>
        <Link to='/' className='inline-flex items-center gap-1 text-sm text-indigo-700 hover:underline'>
          <ArrowLeft className='size-4' aria-hidden='true' />
          Voltar para vagas
        </Link>
      </main>
    )
  }

  return (
    <main className='container-page py-8'>
      <Link to='/' className='mb-4 inline-flex items-center gap-1 text-sm text-indigo-700 hover:underline'>
        <ArrowLeft className='size-4' aria-hidden='true' />
        Voltar para vagas
      </Link>

      <div className='grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_20rem]'>
        <article className='flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
          <h1 className='text-3xl font-bold'>{vaga.titulo}</h1>
          <p className='text-sm text-neutral-600'>
            {vaga.empresa} · {vaga.local} · {vaga.salario ?? 'Salário não informado'}
          </p>
          <ul className='flex flex-wrap gap-2'>
            {vaga.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ul>

          <section>
            <h2 className='mb-2 text-xl font-semibold'>Sobre a vaga</h2>
            <p className='text-neutral-700'>{vaga.descricao}</p>
          </section>

          <section>
            <h2 className='mb-2 text-xl font-semibold'>Requisitos</h2>
            <ul className='list-inside list-disc text-neutral-700'>
              {vaga.requisitos.map((requisito) => (
                <li key={requisito}>{requisito}</li>
              ))}
            </ul>
          </section>

          <div className='flex gap-3'>
            <Button>
              <Send className='size-4' aria-hidden='true' />
              Candidatar-se
            </Button>
            <Button variant='outline'>
              <Bookmark className='size-4' aria-hidden='true' />
              Salvar vaga
            </Button>
          </div>
        </article>

        <aside className='flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
          <h2 className='text-xl font-semibold'>Avaliações do processo</h2>
          <ul className='flex flex-col gap-4'>
            {AVALIACOES_EXEMPLO.map((avaliacao) => (
              <li key={avaliacao.id} className='flex flex-col gap-1'>
                <p className='flex items-center gap-1.5 font-semibold'>
                  <Star className='size-4 text-amber-500' aria-hidden='true' />
                  Nota {avaliacao.nota} de 5
                </p>
                <p className='text-sm text-neutral-600'>{avaliacao.comentario}</p>
              </li>
            ))}
          </ul>
          <div>
            <Button variant='outline' to='/avaliar-processo'>
              Avaliar processo
            </Button>
          </div>
        </aside>
      </div>
    </main>
  )
}
