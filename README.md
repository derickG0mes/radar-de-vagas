# Radar de Vagas

Plataforma frontend para descobrir oportunidades de tecnologia, visualizar detalhes das vagas e consultar ou compartilhar experiências sobre processos seletivos.

O projeto foi criado como uma base de interface responsiva em React e atualmente utiliza dados locais para demonstrar o fluxo de busca, navegação, candidaturas e avaliações.

## Funcionalidades

- Listagem de vagas com título, empresa, localização, faixa salarial e tecnologias.
- Filtros por categoria, senioridade, modalidade e faixa salarial.
- Pesquisa por cargo ou tecnologia.
- Página de detalhes com descrição, requisitos, benefícios e processo seletivo.
- Tela de vagas salvas.
- Formulário de avaliação de processos com validação dos campos obrigatórios.
- Navegação organizada por rotas públicas.
- Interface responsiva construída com Tailwind CSS.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| React 19 | Construção da interface |
| Vite 8 | Desenvolvimento e empacotamento |
| React Router 7 | Navegação entre páginas |
| Tailwind CSS 4 | Estilização responsiva |
| React Hook Form | Gerenciamento e validação de formulários |
| Lucide React | Biblioteca de ícones |
| ESLint | Padronização e análise estática |

## Estrutura do repositório

| Caminho | Conteúdo |
|---|---|
| `src/App.jsx` | Página inicial, pesquisa e filtros |
| `src/main.jsx` | Configuração das rotas e ponto de entrada |
| `src/components/` | Componentes reutilizáveis da interface |
| `src/pages/` | Páginas de detalhes, vagas salvas e avaliação |
| `src/data/dadosExemplo.js` | Dados demonstrativos usados pelas telas |
| `public/data/` | Conjuntos locais de vagas, empresas e avaliações |
| `src/App.css` | Configuração base e utilitário do Tailwind CSS |
| `vite.config.js` | Plugins e configuração do Vite |

## Dados disponíveis

O diretório `public/data/` contém dados fictícios preparados para uma futura integração:

- `db.jobs.json`: 200 vagas
- `db.companies.json`: 40 empresas
- `db.reviews.json`: 600 avaliações

Neste momento, as telas utilizam os dados demonstrativos de `src/data/dadosExemplo.js`. Os arquivos JSON não estão conectados ao carregamento das páginas.

> Os dados, empresas e vagas presentes no projeto são fictícios e destinados apenas a demonstração.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação e execução

Clone o repositório:

```bash
git clone https://github.com/derickG0mes/radar-de-vagas.git
cd radar-de-vagas
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível no endereço informado pelo Vite, normalmente em `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção na pasta `dist` |
| `npm run preview` | Serve localmente o build gerado |
| `npm run lint` | Executa o ESLint no projeto |

## Rotas

| Rota | Página |
|---|---|
| `/` | Busca e listagem de vagas |
| `/detalhes-da-vaga/:id` | Detalhes de uma vaga |
| `/vagas-salvas` | Lista de vagas salvas |
| `/avaliar-processo` | Formulário de avaliação |

## Estado atual do projeto

Esta versão é um protótipo frontend. Os principais comportamentos ainda simulados são:

- Os filtros e a pesquisa não alteram os resultados exibidos.
- As vagas salvas são calculadas a partir dos primeiros registros demonstrativos.
- Candidatar-se e salvar vaga ainda não persistem informações.
- A avaliação é exibida apenas por confirmação local e registrada no console.
- Não há autenticação, banco de dados ou API.

## Próximos passos

- Conectar os dados locais ou uma API a uma camada de serviços.
- Implementar a pesquisa e todos os filtros.
- Persistir vagas salvas no navegador ou em uma conta de usuário.
- Integrar o envio de avaliações a um backend.
- Adicionar testes unitários e de integração.
- Melhorar estados vazios, carregamento e tratamento de erros.
- Publicar o projeto em uma plataforma de hospedagem estática.

## Contribuição

Contribuições são bem-vindas.

1. Crie uma branch a partir da `main`.
2. Faça as alterações com commits objetivos.
3. Execute `npm run lint` e `npm run build`.
4. Abra um Pull Request descrevendo o problema e a solução.

## Autor

Desenvolvido por [Derick Gomes](https://github.com/derickG0mes).