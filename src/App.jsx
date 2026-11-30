import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Radar, Search, MapPin, Banknote, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Filtro } from './components/Filtro.jsx'
import { Button } from './components/Button.jsx'
import './App.css'

// Os "value" correspondem aos valores de public/data/db.jobs.json
const CATEGORIAS = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'fullstack', label: 'Fullstack' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'data', label: 'Dados' },
  { value: 'devops', label: 'DevOps' },
  { value: 'qa', label: 'QA' },
]

const SENIORIDADES = [
  { value: 'junior', label: 'Júnior' },
  { value: 'pleno', label: 'Pleno' },
  { value: 'senior', label: 'Sênior' },
  { value: 'lead', label: 'Lead' },
]

const MODALIDADES = [
  { value: 'remote_brazil', label: 'Remoto (Brasil)' },
  { value: 'remote_global', label: 'Remoto (Global)' },
  { value: 'hybrid', label: 'Híbrido' },
  { value: 'onsite', label: 'Presencial' },
]

// Faixas sobre salary.min / salary.max (no JSON vai de 2.500 a 34.500)
const FAIXAS_SALARIO = [
  { value: '0-5000', label: 'Até R$ 5.000' },
  { value: '5000-10000', label: 'R$ 5.000 a R$ 10.000' },
  { value: '10000-15000', label: 'R$ 10.000 a R$ 15.000' },
  { value: '15000-20000', label: 'R$ 15.000 a R$ 20.000' },
  { value: '20000-', label: 'Acima de R$ 20.000' },
]

// Dados de exemplo enquanto a lista não vem do jobsService
const VAGAS_EXEMPLO = [
  { id: 1, titulo: 'Desenvolvedor Front-end Júnior', empresa: 'Empresa Alfa', local: 'Brasil', salario: 'R$ 3.500 – 4.500', tags: ['Remoto', 'Júnior', 'React'] },
  { id: 2, titulo: 'Estágio em Desenvolvimento Web', empresa: 'Empresa Beta', local: 'São Paulo, SP', salario: 'R$ 1.800', tags: ['Híbrido', 'Estágio', 'JavaScript'] },
  { id: 3, titulo: 'Jovem Aprendiz em TI', empresa: 'Empresa Gama', local: 'Campinas, SP', salario: null, tags: ['Presencial', 'Aprendiz', 'HTML e CSS'] },
  { id: 4, titulo: 'Desenvolvedor React', empresa: 'Empresa Delta', local: 'Brasil', salario: 'R$ 4.000 – 5.000', tags: ['Remoto', 'Júnior', 'Tailwind'] },
]

function App() {
  const [ buscarCargoOuTecnologia, setBuscarCargoOuTecnologia ] = useState('');
  const [ categoria, setCategoria ] = useState('');
  const [ senioridade, setSenioridade ] = useState('');
  const [ modalidade, setModalidade ] = useState('');
  const [ salario, setSalario ] = useState('');

  return (
    <div className='min-h-screen bg-neutral-100 text-neutral-900'>
      <header className='h-16 w-full border-b border-neutral-200 bg-white'>
        <nav className='container-page flex h-full items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Radar className='size-6 text-indigo-600' aria-hidden='true' />
            <p className='text-xl font-semibold'>Radar de Vagas</p>
          </div>
          <ul className='flex items-center gap-6 text-sm text-neutral-700'>
            <li><Link to='/' className='font-medium text-neutral-900'>Explorar vagas</Link></li>
            <li><Link to='/vagas-salvas' className='hover:text-neutral-900'>Minhas vagas</Link></li>
            <li><Link to='/minhas-avaliacoes' className='hover:text-neutral-900'>Minhas avaliações</Link></li>
          </ul>
        </nav>
      </header>

      <main className='w-full pb-10'>
        <section className='w-full border-b border-neutral-200 bg-white'>
          <div className='container-page py-8'>
            <div className='mb-6 flex flex-col gap-2'>
              <h1 className='text-3xl font-bold'>Encontre sua próxima vaga</h1>
              <p className='text-neutral-600'>Busque por cargo ou tecnologia e compare as oportunidades.</p>
            </div>

            <form className='flex flex-col gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='buscarVaga' className='text-sm font-medium text-neutral-800'>Buscar</label>
                <div className='flex gap-2'>
                  <div className='relative flex-1'>
                    <Search className='pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500' aria-hidden='true' />
                    <input
                      type='text'
                      id='buscarVaga'
                      value={buscarCargoOuTecnologia}
                      onChange={({ target }) => setBuscarCargoOuTecnologia(target.value)}
                      placeholder='Cargo ou tecnologia'
                      className='w-full rounded-md border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-2 focus:outline-indigo-200'
                    />
                  </div>
                  <Button>
                    <Search className='size-4' aria-hidden='true' />
                    Pesquisar
                  </Button>
                </div>
              </div>

              <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                <Filtro
                  id='categoria'
                  label='Categoria'
                  opcoes={CATEGORIAS}
                  valor={categoria}
                  onChange={setCategoria}
                />
                <Filtro
                  id='senioridade'
                  label='Senioridade'
                  opcoes={SENIORIDADES}
                  valor={senioridade}
                  onChange={setSenioridade}
                />
                <Filtro
                  id='modalidade'
                  label='Modalidade'
                  opcoes={MODALIDADES}
                  valor={modalidade}
                  onChange={setModalidade}
                />
                <Filtro
                  id='salario'
                  label='Salário'
                  opcoes={FAIXAS_SALARIO}
                  valor={salario}
                  onChange={setSalario}
                  todas='Todos'
                />
              </div>
            </form>
          </div>
        </section>

        <section className='container-page pt-6'>
          <p className='mb-3 text-sm text-neutral-600'>{VAGAS_EXEMPLO.length} vagas encontradas</p>

          <ul className='flex flex-col gap-3'>
            {VAGAS_EXEMPLO.map((vaga) => (
              <li
                key={vaga.id}
                className='flex flex-col justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center'
              >
                <div className='flex flex-col gap-2'>
                  <p className='text-lg font-semibold'>{vaga.titulo}</p>
                  <p className='flex items-center gap-1.5 text-sm text-neutral-600'>
                    <MapPin className='size-4' aria-hidden='true' />
                    {vaga.empresa} · {vaga.local}
                  </p>
                  <ul className='flex flex-wrap gap-2'>
                    {vaga.tags.map((tag) => (
                      <li key={tag} className='rounded bg-neutral-200 px-2 py-0.5 text-xs text-neutral-700'>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='flex flex-col gap-5 sm:items-end'>
                  <p className='flex items-center gap-2 text-lg font-semibold'>
                    <Banknote className='size-5 text-neutral-500' aria-hidden='true' />
                    {vaga.salario ?? 'Salário não informado'}
                  </p>
                  <Button>
                    Ver detalhes
                    <ArrowRight className='size-4' aria-hidden='true' />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className='container-page flex items-center justify-center gap-3 pt-6'>
          <Button variant='outline'>
            <ChevronLeft className='size-4' aria-hidden='true' />
            Anterior
          </Button>
          <p className='text-sm text-neutral-600'>Página 1 de 3</p>
          <Button variant='outline'>
            Próxima
            <ChevronRight className='size-4' aria-hidden='true' />
          </Button>
        </section>
      </main>
    </div>
  )
}

export default App
