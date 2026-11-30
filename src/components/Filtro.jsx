export function Filtro({ id, label, opcoes, valor, onChange, todas = 'Todas' }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={valor} onChange={({ target }) => onChange(target.value)}>
        <option value="">{todas}</option>
        {opcoes.map((opcao) => (
          <option key={opcao.value} value={opcao.value}>{opcao.label}</option>
        ))}
      </select>
    </div>
  )
}