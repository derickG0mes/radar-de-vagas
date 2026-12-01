export function Filtro({ id, label, opcoes, valor, onChange, todas = 'Todas' }) {
  return (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={id} className='text-sm font-medium text-neutral-800'>{label}</label>
      <select
        id={id}
        value={valor}
        onChange={({ target }) => onChange(target.value)}
        className='w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-700 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-200'
      >
        <option value="">{todas}</option>
        {opcoes.map((opcao) => (
          <option key={opcao.value} value={opcao.value}>{opcao.label}</option>
        ))}
      </select>
    </div>
  )
}
