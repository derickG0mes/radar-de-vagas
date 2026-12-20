import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Clock3,
  ExternalLink,
  MapPin,
  Star,
} from 'lucide-react'
import { Button } from '../components/Button.jsx'
import { Tag } from '../components/Tag.jsx'
import useFetch from '../hooks/useFetch.jsx'

const MODELOS_TRABALHO = {
  remote_brazil: 'Remoto (Brasil)',
  remote_global: 'Remoto (Global)',
  hybrid: 'Híbrido',
  onsite: 'Presencial',
}

function formatarSalario(salario) {
  if (!salario?.is_transparent) return 'Salário não informado'

  const formatarMoeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: salario.currency || 'BRL',
    maximumFractionDigits: 0,
  })
  const periodo = salario.period === 'month' ? 'por mês' : salario.period

  return `${formatarMoeda.format(salario.min)} - ${formatarMoeda.format(salario.max)} ${periodo ? `· ${periodo}` : ''}`
}

function ListaDetalhes({ titulo, itens }) {
  if (!itens?.length) return null

  return (
    <section>
      <h2 className='mb-2 text-xl font-semibold'>{titulo}</h2>
      <ul className='list-inside list-disc space-y-1 text-neutral-700'>
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function DetalhesDaVaga() {
  const { id } = useParams()
  const {
    data: vagas,
    loading: carregandoVagas,
    error: erroVagas,
    request: buscarVagas,
  } = useFetch()
  const {
    data: empresas,
    loading: carregandoEmpresas,
    error: erroEmpresas,
    request: buscarEmpresas,
  } = useFetch()
  const {
    data: dadosAvaliacoes,
    loading: carregandoAvaliacoes,
    error: erroAvaliacoes,
    request: buscarAvaliacoes,
  } = useFetch()

  useEffect(() => {
    buscarVagas('/data/db.jobs.json')
  }, [buscarVagas])

  useEffect(() => {
    buscarEmpresas('/data/db.companies.json')
  }, [buscarEmpresas])

  useEffect(() => {
    buscarAvaliacoes('/data/db.reviews.json')
  }, [buscarAvaliacoes])

  if (erroVagas || erroEmpresas || erroAvaliacoes) {
    const erro = erroVagas || erroEmpresas || erroAvaliacoes
    return (
      <main className='container-page py-8'>
        <p role='alert' className='mb-4 text-red-700'>Não foi possível carregar os detalhes da vaga: {erro}</p>
        <Link to='/' className='inline-flex items-center gap-1 text-sm text-indigo-700 hover:underline'>
          <ArrowLeft className='size-4' aria-hidden='true' />
          Voltar para vagas
        </Link>
      </main>
    )
  }

  if (carregandoVagas || carregandoEmpresas || carregandoAvaliacoes || !vagas || !empresas || !dadosAvaliacoes) {
    return <p className='container-page py-8'>Carregando detalhes da vaga...</p>
  }

  const vaga = vagas.find((item) => item.id === id)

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

  const empresa = empresas.find((item) => item.id === vaga.company_id)
  const resumoProcesso = vaga.process_summary
  const avaliacoes = dadosAvaliacoes.reviews.filter((item) => item.job_id === vaga.id)

  return (
    <main className='container-page py-8'>
      <Link to='/' className='mb-4 inline-flex items-center gap-1 text-sm text-indigo-700 hover:underline'>
        <ArrowLeft className='size-4' aria-hidden='true' />
        Voltar para vagas
      </Link>

      <div className='grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_20rem]'>
        <article className='flex flex-col gap-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
          <header className='flex flex-col gap-3'>
            <h1 className='text-3xl font-bold'>{vaga.title}</h1>
            <p className='flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-600'>
              <Building2 className='size-4' aria-hidden='true' />
              {empresa?.name || 'Empresa não informada'}
              <span aria-hidden='true'>·</span>
              <MapPin className='size-4' aria-hidden='true' />
              {vaga.location?.label || 'Localização não informada'}
            </p>
            <ul className='flex flex-wrap gap-2'>
              <Tag>{vaga.experience_label || vaga.seniority}</Tag>
              {vaga.work_model && <Tag>{MODELOS_TRABALHO[vaga.work_model] || vaga.work_model}</Tag>}
              {vaga.contract_types?.map((tipo) => <Tag key={tipo}>{tipo}</Tag>)}
              {vaga.stack?.map((tecnologia) => <Tag key={tecnologia}>{tecnologia}</Tag>)}
            </ul>
          </header>

          <section>
            <h2 className='mb-2 text-xl font-semibold'>Sobre a vaga</h2>
            <p className='whitespace-pre-line text-neutral-700'>{vaga.description}</p>
          </section>

          <ListaDetalhes titulo='Requisitos' itens={vaga.requirements} />
          <ListaDetalhes titulo='Diferenciais' itens={vaga.nice_to_have} />

          {vaga.benefits?.length > 0 && (
            <section>
              <h2 className='mb-2 text-xl font-semibold'>Benefícios</h2>
              <ul className='flex flex-col gap-3'>
                {vaga.benefits.map((beneficio) => (
                  <li key={beneficio.title}>
                    <h3 className='font-medium'>{beneficio.title}</h3>
                    <p className='text-sm text-neutral-600'>{beneficio.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className='flex flex-col gap-4'>
          <section className='flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
            <h2 className='text-xl font-semibold'>Resumo da vaga</h2>
            <p className='text-lg font-semibold'>{formatarSalario(vaga.salary)}</p>
            <p className='flex items-center gap-2 text-sm text-neutral-600'>
              <CalendarDays className='size-4' aria-hidden='true' />
              Publicada em {new Date(vaga.posted_at).toLocaleDateString('pt-BR')}
            </p>
            {vaga.applicants_count != null && (
              <p className='text-sm text-neutral-600'>{vaga.applicants_count} candidaturas</p>
            )}
            {vaga.external_apply_url ? (
              <a
                href={vaga.external_apply_url}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center justify-center gap-1.5 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
              >
                Candidatar-se
                <ExternalLink className='size-4' aria-hidden='true' />
              </a>
            ) : (
              <Button disabled>Candidatura indisponível</Button>
            )}
          </section>

          <section className='flex flex-col gap-3 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
            <h2 className='text-xl font-semibold'>Processo seletivo</h2>
            {resumoProcesso ? (
              <>
                <p className='flex items-center gap-1.5 font-semibold'>
                  <Star className='size-4 text-amber-500' aria-hidden='true' />
                  {resumoProcesso.rating_avg.toFixed(1)} de 5 ({resumoProcesso.reviews_count} avaliações)
                </p>
                <p className='text-sm text-neutral-600'>{resumoProcesso.health_label}</p>
                {resumoProcesso.avg_response_days != null && (
                  <p className='flex items-center gap-1.5 text-sm text-neutral-600'>
                    <Clock3 className='size-4' aria-hidden='true' />
                    Resposta média em {resumoProcesso.avg_response_days} dias
                  </p>
                )}
                {resumoProcesso.typical_stages?.length > 0 && (
                  <ol className='flex flex-col gap-2'>
                    {resumoProcesso.typical_stages.map((etapa) => (
                      <li key={etapa.order} className='text-sm'>
                        <span className='font-medium'>{etapa.order}. {etapa.name}</span>
                        <span className='ml-1 text-neutral-600'>({etapa.duration})</span>
                      </li>
                    ))}
                  </ol>
                )}
              </>
            ) : (
              <p className='text-sm text-neutral-600'>Ainda não há informações sobre o processo seletivo.</p>
            )}
            <Button variant='outline' to='/avaliar-processo'>Avaliar processo</Button>
          </section>

          <section className='flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'>
            <h2 className='text-xl font-semibold'>Avaliações de candidatos</h2>
            {avaliacoes.length > 0 ? (
              <ul className='flex flex-col gap-4'>
                {avaliacoes.map((avaliacao) => (
                  <li key={avaliacao.id} className='flex flex-col gap-2 border-b border-neutral-100 pb-4 last:border-0 last:pb-0'>
                    <p className='flex items-center gap-1.5 font-semibold'>
                      <Star className='size-4 text-amber-500' aria-hidden='true' />
                      Nota {avaliacao.overall_rating} de 5
                    </p>
                    <p className='text-sm text-neutral-700'>{avaliacao.pros}</p>
                    {avaliacao.cons && <p className='text-sm text-neutral-600'>Ponto de melhoria: {avaliacao.cons}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className='text-sm text-neutral-600'>Ainda não há avaliações para esta vaga.</p>
            )}
          </section>
        </aside>
      </div>
    </main>
  )
}
