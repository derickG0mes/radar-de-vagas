import { useCallback, useSyncExternalStore } from 'react'

const CHAVE = 'radar-vagas-salvas'
const VAZIO = []

const ouvintes = new Set()
let cacheBruto = null
let cacheLista = VAZIO

function lerLista() {
  let bruto
  try {
    bruto = localStorage.getItem(CHAVE)
  } catch {
    return cacheLista
  }

  if (bruto === cacheBruto) return cacheLista

  cacheBruto = bruto
  try {
    const lista = JSON.parse(bruto)
    cacheLista = Array.isArray(lista) ? lista.filter((id) => typeof id === 'string') : VAZIO
  } catch {
    cacheLista = VAZIO
  }
  return cacheLista
}

function gravarLista(lista) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(lista))
  } catch {
    // Sem acesso ao localStorage (modo privado, cota cheia): mantém só em memória
    cacheBruto = null
    cacheLista = lista
  }
  ouvintes.forEach((ouvinte) => ouvinte())
}

function assinar(ouvinte) {
  ouvintes.add(ouvinte)
  const aoMudarEmOutraAba = (evento) => {
    if (evento.key === CHAVE || evento.key === null) ouvinte()
  }
  window.addEventListener('storage', aoMudarEmOutraAba)
  return () => {
    ouvintes.delete(ouvinte)
    window.removeEventListener('storage', aoMudarEmOutraAba)
  }
}

// Ids das vagas salvas (mais recente por último), compartilhados entre todos os componentes
export default function useVagasSalvas() {
  const ids = useSyncExternalStore(assinar, lerLista, () => VAZIO)

  const estaSalva = useCallback((id) => ids.includes(id), [ids])

  const alternar = useCallback((id) => {
    const atuais = lerLista()
    gravarLista(atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id])
  }, [])

  return { ids, estaSalva, alternar }
}
