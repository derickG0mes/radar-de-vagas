import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CartaoVaga } from '../components/CartaoVaga.jsx'
import useFetch from '../hooks/useFetch.jsx'
import useVagasSalvas from '../hooks/useVagasSalvas.js'

export default function VagasSalvas() {
  const { ids } = useVagasSalvas()
  const { data: vagas, loading: carregandoVagas, error: erroVagas, request: buscarVagas } = useFetch()
  const { data: empresas, loading: carregandoEmpresas, error: erroEmpresas, request: buscarEmpresas } = useFetch()

  useEffect(() => {
    buscarVagas('/data/db.jobs.json')
  }, [buscarVagas])

  useEffect(() => {
    buscarEmpresas('/data/db.companies.json')
  }, [buscarEmpresas])

  const erro = erroVagas || erroEmpresas
  if (erro) return <p role='alert' className='container-page py-8 text-red-700'>Erro: {erro}</p>
  if (carregandoVagas || carregandoEmpresas || !vagas || !empresas) {
    return <p className='container-page py-8'>Carregando vagas salvas...</p>
  }

  // Mais recentes primeiro; ids que não existem mais no JSON são ignorados
  const vagasSalvas = [...ids]
    .reverse()
    .map((id) => vagas.find((vaga) => vaga.id === id))
    .filter(Boolean)

  return (
    <main className='container-page py-8'>
      <h1 className='text-3xl font-bold'>Minhas vagas salvas</h1>
      <p className='mt-3 mb-6 text-neutral-600'>
        {vagasSalvas.length} {vagasSalvas.length === 1 ? 'vaga salva' : 'vagas salvas'} neste navegador.
      </p>

      {vagasSalvas.length === 0 ? (
        <div className='rounded-lg border border-neutral-200 bg-white p-5 text-sm text-neutral-600'>
          <p className='mb-2'>Você ainda não salvou nenhuma vaga. Clique no ícone de bookmark em uma vaga para salvá-la.</p>
          <Link to='/' className='text-indigo-700 hover:underline'>Explorar vagas</Link>
        </div>
      ) : (
        <ul className='flex flex-col gap-3'>
          {vagasSalvas.map((vaga) => (
            <CartaoVaga
              key={vaga.id}
              vaga={vaga}
              empresa={empresas.find((empresa) => empresa.id === vaga.company_id)}
            />
          ))}
        </ul>
      )}
    </main>
  )
}
