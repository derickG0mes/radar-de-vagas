import { VAGAS_EXEMPLO } from '../data/dadosExemplo.js'
import { CartaoVaga } from '../components/CartaoVaga.jsx'

// Dados fictícios: as 3 primeiras vagas fazem o papel de "salvas"
const VAGAS_SALVAS = VAGAS_EXEMPLO.slice(0, 3)

export default function VagasSalvas() {
  return (
    <main className='container-page py-8'>
      <h1 className='text-3xl font-bold'>Minhas vagas salvas</h1>
      <p className='mt-3 mb-6 text-neutral-600'>
        {VAGAS_SALVAS.length} vagas salvas neste navegador.
      </p>

      <ul className='flex flex-col gap-3'>
        {VAGAS_SALVAS.map((vaga) => (
          <CartaoVaga key={vaga.id} vaga={vaga} />
        ))}
      </ul>
    </main>
  )
}
