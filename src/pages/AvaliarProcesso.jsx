import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Send } from 'lucide-react'
import { Button } from '../components/Button.jsx'

const NOTAS = [1, 2, 3, 4, 5]

const estiloCampo =
  'w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-2 focus:outline-indigo-200'

function Campo({ id, label, erro, children }) {
  return (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={id} className='text-sm font-medium text-neutral-800'>{label}</label>
      {children}
      {erro && <p role='alert' className='text-xs text-red-600'>{erro}</p>}
    </div>
  )
}

export default function AvaliarProcesso() {
  const [enviado, setEnviado] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  function aoEnviar(dados) {
    // Dados fictícios: por enquanto só exibe a confirmação
    console.log('Avaliação enviada:', dados)
    setEnviado(true)
    reset()
  }

  return (
    <main className='container-page py-8'>
      <h1 className='text-3xl font-bold'>Avaliar processo seletivo</h1>
      <p className='mt-3 mb-6 text-neutral-600'>
        Conte como foi sua experiência para ajudar outras pessoas.
      </p>

      <form
        onSubmit={handleSubmit(aoEnviar)}
        noValidate
        className='flex flex-col gap-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm'
      >
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <Campo id='empresa' label='Empresa' erro={errors.empresa?.message}>
            <input
              id='empresa'
              type='text'
              placeholder='Nome da empresa'
              className={estiloCampo}
              {...register('empresa', { required: 'Informe a empresa' })}
            />
          </Campo>
          <Campo id='cargo' label='Cargo' erro={errors.cargo?.message}>
            <input
              id='cargo'
              type='text'
              placeholder='Cargo da vaga'
              className={estiloCampo}
              {...register('cargo', { required: 'Informe o cargo' })}
            />
          </Campo>
        </div>

        <Campo id='nota' label='Nota' erro={errors.nota?.message}>
          <select
            id='nota'
            className={estiloCampo}
            defaultValue=''
            {...register('nota', { required: 'Selecione uma nota' })}
          >
            <option value=''>Selecione de 1 a 5</option>
            {NOTAS.map((nota) => (
              <option key={nota} value={nota}>{nota}</option>
            ))}
          </select>
        </Campo>

        <Campo id='feedback' label='Feedback'>
          <textarea
            id='feedback'
            rows={4}
            placeholder='Como foi o processo?'
            className={estiloCampo}
            {...register('feedback')}
          />
        </Campo>

        <Campo id='pontoPositivo' label='Ponto positivo'>
          <textarea
            id='pontoPositivo'
            rows={2}
            placeholder='O que funcionou bem?'
            className={estiloCampo}
            {...register('pontoPositivo')}
          />
        </Campo>

        <Campo id='pontoMelhoria' label='Ponto de melhoria'>
          <textarea
            id='pontoMelhoria'
            rows={2}
            placeholder='O que poderia melhorar?'
            className={estiloCampo}
            {...register('pontoMelhoria')}
          />
        </Campo>

        <div className='flex items-center gap-4'>
          <Button type='submit'>
            <Send className='size-4' aria-hidden='true' />
            Enviar avaliação
          </Button>
          {enviado && (
            <p role='status' className='text-sm text-green-700'>Avaliação enviada. Obrigado!</p>
          )}
        </div>
      </form>
    </main>
  )
}
