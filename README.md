# Biblioteca — TP01 PWAFE 2026/2027

**Tema:** 6. Biblioteca — livros com autor, ano e capa.
**Interface de programação:** [Open Library](https://openlibrary.org/developers/api) (`search.json`, `works/{id}.json`, `authors/{id}.json`, `covers.openlibrary.org`).

## Elementos do grupo e responsabilidades

| Elemento | Responsabilidade | Ficheiros |
|---|---|---|
| Diogo Pereira | Listagem, pedidos à API, pesquisa e filtro | `pages/ListPage.tsx`, `components/SearchFilters.tsx`, `components/BookCard.tsx`, `utils.ts` |
| Diogo Barbosa | Ecrã de detalhe, rotas e navegação | `pages/DetailPage.tsx`, `App.tsx`, `main.tsx`, `components/Header.tsx`, `components/BookCover.tsx` |
| Tiago Peixoto | Lista de leitura e formulário | `pages/ReadingListPage.tsx`, `components/BookForm.tsx`, `components/ReadingListItem.tsx` |

Partilhados: `types.ts`, `components/Button.tsx`, `components/StatusMessage.tsx`.

## Executar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de produção
```

## Funcionalidades concluídas

- [x] React 19 + TypeScript + Vite + Tailwind CSS v4
- [x] Três rotas (React Router): `/` catálogo, `/livro/:id` detalhe, `/lista` lista de leitura (+ página 404)
- [x] Componentes reutilizáveis com propriedades tipadas, todos com menos de 200 linhas; sem `any`
- [x] Listagem obtida com `useEffect` + `fetch`, com estados a carregar / erro / dados
- [x] Verificação de `resposta.ok` e mensagem de erro visível no ecrã
- [x] Detalhe obtido pelo identificador da obra (com descrição, assuntos e autor)
- [x] Pesquisa por texto com `input` controlado (pedido à API, com espera de 400 ms)
- [x] Filtro por época da 1.ª publicação, a funcionar em conjunto com a pesquisa
- [x] Número de resultados visíveis e mensagem quando não há resultados
- [x] Acrescentar e remover livros da lista de leitura (estado imutável, sem `push`)
- [x] Formulário controlado (título, autor, ano, nota) com validação, limpeza e confirmação
- [x] Interface responsiva, imagens com `alt`, campos com `<label>` associado

A lista de leitura vive em memória e perde-se ao recarregar a página (aceite pelo enunciado).

## Utilização de inteligência artificial

Foi usado um assistente de programação (Claude) para gerar a estrutura inicial do projecto e o código dos componentes.
Todo o código foi revisto pelo grupo, e cada elemento é capaz de explicar e alterar as partes pelas quais é responsável.
