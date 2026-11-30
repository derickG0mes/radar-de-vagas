import { useState } from 'react'
import { Filtro } from './components/Filtro.jsx'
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
    <>
      <header>
        <nav>
          <div>
            <p>Radar de Vagas</p>
          </div>
          <ul>
            <li>Explorar vagas</li>
            <li>Minhas vagas</li>
            <li>Minhas avaliações</li>
          </ul>
        </nav>
      </header>

      <main>
        <section>
          <h1>Encontre usa próxima vaga</h1>
          <h4>Busque por cargo ou tecnologia e compare as oportunidades.</h4>
          
          <form>
            <div>
              <label htmlFor="buscar">Buscar</label>
              <input
                type="text"
                id='buscarVaga'
                value={buscarCargoOuTecnologia}
                onChange={({ target }) => setBuscarCargoOuTecnologia(target.value)}
                placeholder='Cargo ou Tecnologia'
              />
            </div>
            <div>
              <Filtro
                id="categoria"
                label="Categoria"
                opcoes={CATEGORIAS}
                valor={categoria}
                onChange={setCategoria}
              />
              <Filtro
                id="senioridade"
                label="Senioridade"
                opcoes={SENIORIDADES}
                valor={senioridade}
                onChange={setSenioridade}
              />
              <Filtro
                id="modalidade"
                label="Modalidade"
                opcoes={MODALIDADES}
                valor={modalidade}
                onChange={setModalidade}
              />
              <Filtro
                id="salario"
                label="Salário"
                opcoes={FAIXAS_SALARIO}
                valor={salario}
                onChange={setSalario}
                todas="Todos"
              />
            </div>
            <div>
              <button type='button'>Pesquisar</button>
            </div>
          </form>
          
        </section>

        <section>
          <p>10 vagas encontradas</p>

          <div>
            <ul>
              {Array.from({ length: 10 }, (_, index) => (
                <li key={index + 1}>
                  <p>Desenvolvedor Front-end</p>
                  <span>Empresa Alfa</span>
                  <ul>
                    <li>Remoto</li>
                    <li>Junior</li>
                    <li>React</li>
                    <li>TypeScript</li>
                  </ul>
                  <p>Salário: R$ 3.500 - 5.000</p>
                  <button type='button'>Ver mais detalhes</button>
                </li>
              ))}
            </ul>
          </div>
        </section>
        
        <section>
          <button>Anterior</button>
          <p>Página 1 de 3</p>
          <button>Próximo</button>
        </section>
      </main>
    </>
  )
}

export default App
