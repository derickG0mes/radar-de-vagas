import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Filtro } from './components/Filtro.jsx'
import { Button } from './components/Button.jsx'
import { CartaoVaga } from './components/CartaoVaga.jsx'
import { Paginacao } from './components/Paginacao.jsx'
import useFetch from './hooks/useFetch.jsx'
import './App.css'

const VAGAS_POR_PAGINA = 5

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

const FAIXAS_SALARIO = [
  { value: '0-5000', label: 'Até R$ 5.000' },
  { value: '5000-10000', label: 'R$ 5.000 a R$ 10.000' },
  { value: '10000-15000', label: 'R$ 10.000 a R$ 15.000' },
  { value: '15000-20000', label: 'R$ 15.000 a R$ 20.000' },
  { value: '20000-', label: 'Acima de R$ 20.000' },
]

const schemaOpcao = (opcoes) => z.string().refine(
  (valor) => valor === '' || opcoes.some((opcao) => opcao.value === valor),
  'Selecione uma opção válida.',
)

const schemaFiltros = z.object({
  busca: z.string(),
  categoria: schemaOpcao(CATEGORIAS),
  senioridade: schemaOpcao(SENIORIDADES),
  modalidade: schemaOpcao(MODALIDADES),
  salario: schemaOpcao(FAIXAS_SALARIO),
})

function App() {
  const [ paginaAtual, setPaginaAtual ] = useState(1);
  const [ filtrosAplicados, setFiltrosAplicados ] = useState({
    busca: '',
    categoria: '',
    senioridade: '',
    modalidade: '',
    salario: '',
  });
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schemaFiltros),
    defaultValues: {
      busca: '',
      categoria: '',
      senioridade: '',
      modalidade: '',
      salario: '',
    },
  });

  const { data: vagas, loading: loadingVagas, error: errorVagas, request: requestVagas } = useFetch();
  const { data: empresas, loading: loadingEmpresas, error: errorEmpresas, request: requestEmpresas } = useFetch();

  useEffect(() => {
    const url = '/data/db.jobs.json';
    requestVagas(url);
  }, [requestVagas]);

  useEffect(() => {
    const url = '/data/db.companies.json';
    requestEmpresas(url);
  }, [requestEmpresas]);

  if (errorVagas) return <p>Erro: {errorVagas}</p>;
  if (errorEmpresas) return <p>Erro: {errorEmpresas}</p>;
  if (loadingVagas || loadingEmpresas) return <p>Carregando...</p>;
  if (!vagas) return null;

  const termoBusca = filtrosAplicados.busca.trim().toLocaleLowerCase('pt-BR');
  const vagasFiltradas = vagas.filter((vaga) => {
    const empresa = empresas?.find((item) => item.id === vaga.company_id);
    const correspondeBusca = !termoBusca
      || vaga.title.toLocaleLowerCase('pt-BR').includes(termoBusca)
      || vaga.stack.some((tecnologia) => tecnologia.toLocaleLowerCase('pt-BR').includes(termoBusca))
      || empresa?.name.toLocaleLowerCase('pt-BR').includes(termoBusca);
    const correspondeSalario = !filtrosAplicados.salario || (() => {
      const [minimo, maximo] = filtrosAplicados.salario.split('-').map(Number);
      return vaga.salary.is_transparent
        && vaga.salary.max >= minimo
        && (Number.isNaN(maximo) || vaga.salary.min < maximo);
    })();

    return correspondeBusca
      && (!filtrosAplicados.categoria || vaga.category === filtrosAplicados.categoria)
      && (!filtrosAplicados.senioridade || vaga.seniority === filtrosAplicados.senioridade)
      && (!filtrosAplicados.modalidade || vaga.work_model === filtrosAplicados.modalidade)
      && correspondeSalario;
  });
  const totalPaginas = Math.ceil(vagasFiltradas.length / VAGAS_POR_PAGINA);
  const vagasDaPagina = vagasFiltradas.slice(
    (paginaAtual - 1) * VAGAS_POR_PAGINA,
    paginaAtual * VAGAS_POR_PAGINA,
  );

  function aplicarFiltros(dados) {
    setFiltrosAplicados(dados);
    setPaginaAtual(1);
  }

  return (
    <main className='w-full pb-10'>
      <section className='w-full border-b border-neutral-200 bg-white'>
        <div className='container-page py-8'>
          <div className='mb-6 flex flex-col gap-2'>
            <h1 className='text-3xl font-bold'>Encontre sua próxima vaga</h1>
            <p className='text-neutral-600'>Busque por cargo ou tecnologia e compare as oportunidades.</p>
          </div>

          <form
            className='flex flex-col gap-4'
            onSubmit={handleSubmit(aplicarFiltros)}
            noValidate
          >
            <div className='flex flex-col gap-1.5'>
              <label htmlFor='buscarVaga' className='text-sm font-medium text-neutral-800'>Buscar</label>
              <div className='flex gap-2'>
                <div className='relative flex-1'>
                  <Search className='pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500' aria-hidden='true' />
                  <input
                    type='text'
                    id='buscarVaga'
                    placeholder='Cargo ou tecnologia'
                    className='w-full rounded-md border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-2 focus:outline-indigo-200'
                    {...register('busca')}
                  />
                  {errors.busca && <p role='alert' className='mt-1 text-xs text-red-600'>{errors.busca.message}</p>}
                </div>
                <Button type='submit'>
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
                registro={register('categoria')}
                erro={errors.categoria?.message}
              />
              <Filtro
                id='senioridade'
                label='Senioridade'
                opcoes={SENIORIDADES}
                registro={register('senioridade')}
                erro={errors.senioridade?.message}
              />
              <Filtro
                id='modalidade'
                label='Modalidade'
                opcoes={MODALIDADES}
                registro={register('modalidade')}
                erro={errors.modalidade?.message}
              />
              <Filtro
                id='salario'
                label='Salário'
                opcoes={FAIXAS_SALARIO}
                registro={register('salario')}
                erro={errors.salario?.message}
                todas='Todos'
              />
            </div>
          </form>
        </div>
      </section>

      <section className='container-page pt-6'>
        <p className='mb-3 text-sm text-neutral-600'>{vagasFiltradas.length} vagas encontradas</p>

        <ul className='flex flex-col gap-3'>
          {vagasDaPagina.map((vaga) => (
            <CartaoVaga key={vaga.id} vaga={vaga} empresa={empresas?.find((e) => e.id === vaga.company_id)} />
          ))}
          {vagasFiltradas.length === 0 && (
            <li className='rounded-lg border border-neutral-200 bg-white p-5 text-sm text-neutral-600'>
              Nenhuma vaga encontrada com esses filtros.
            </li>
          )}
        </ul>
      </section>

      <Paginacao
        paginaAtual={paginaAtual}
        totalPaginas={totalPaginas}
        onMudarPagina={setPaginaAtual}
      />
    </main>
  )
}

export default App
