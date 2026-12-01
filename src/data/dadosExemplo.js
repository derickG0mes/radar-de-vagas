// Dados fictícios, usados até as páginas lerem de public/data/*.json
export const VAGAS_EXEMPLO = [
  {
    id: 1,
    titulo: 'Desenvolvedor Front-end Júnior',
    empresa: 'Empresa Alfa',
    local: 'Brasil',
    salario: 'R$ 3.500 – 4.500',
    tags: ['Remoto', 'Júnior', 'React'],
    descricao: 'Você vai criar e manter telas em React junto com o time de produto, corrigindo problemas e melhorando a experiência de quem usa o sistema.',
    requisitos: ['HTML, CSS e JavaScript', 'Noções de React', 'Git e GitHub'],
  },
  {
    id: 2,
    titulo: 'Estágio em Desenvolvimento Web',
    empresa: 'Empresa Beta',
    local: 'São Paulo, SP',
    salario: 'R$ 1.800',
    tags: ['Híbrido', 'Estágio', 'JavaScript'],
    descricao: 'Você vai acompanhar o time de desenvolvimento, ajudar na criação de páginas e aprender as práticas de uma equipe de produto.',
    requisitos: ['Cursando Tecnologia ou áreas afins', 'Lógica de programação', 'Vontade de aprender'],
  },
  {
    id: 3,
    titulo: 'Jovem Aprendiz em TI',
    empresa: 'Empresa Gama',
    local: 'Campinas, SP',
    salario: null,
    tags: ['Presencial', 'Aprendiz', 'HTML e CSS'],
    descricao: 'Programa de aprendizagem com rotação entre as áreas de tecnologia, com apoio de mentores durante todo o período.',
    requisitos: ['Ensino médio em andamento ou completo', 'Noções de HTML e CSS', 'Disponibilidade de horário'],
  },
  {
    id: 4,
    titulo: 'Desenvolvedor React',
    empresa: 'Empresa Delta',
    local: 'Brasil',
    salario: 'R$ 4.000 – 5.000',
    tags: ['Remoto', 'Júnior', 'Tailwind'],
    descricao: 'Você vai desenvolver interfaces com React e Tailwind, em colaboração com design e back-end.',
    requisitos: ['React e hooks', 'Tailwind CSS', 'Consumo de APIs REST'],
  },
]

export const AVALIACOES_EXEMPLO = [
  { id: 1, nota: 4, comentario: 'Respostas rápidas e etapas claras.' },
  { id: 2, nota: 3, comentario: 'Bom contato, mas o retorno final demorou.' },
]
