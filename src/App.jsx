import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { Filtro } from './components/Filtro.jsx'
import { Button } from './components/Button.jsx'
import { CartaoVaga } from './components/CartaoVaga.jsx'
import { VAGAS_EXEMPLO } from './data/dadosExemplo.js'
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

function App() {
  const [ buscarCargoOuTecnologia, setBuscarCargoOuTecnologia ] = useState('');
  const [ categoria, setCategoria ] = useState('');
  const [ senioridade, setSenioridade ] = useState('');
  const [ modalidade, setModalidade ] = useState('');
  const [ salario, setSalario ] = useState('');

  return (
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
            <CartaoVaga key={vaga.id} vaga={vaga} />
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
  )
}

export default App
