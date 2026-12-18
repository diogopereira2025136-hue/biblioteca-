import { useEffect, useState } from 'react'
import BookCard from '../components/BookCard'
import SearchFilters from '../components/SearchFilters'
import StatusMessage from '../components/StatusMessage'
import type { Book, Era, SearchResponse } from '../types'
import { matchesEra, workId } from '../utils'

interface ListPageProps {
  isInList: (id: string) => boolean
  onAdd: (book: Book) => void
}

const DEFAULT_QUERY = 'tolkien'
const FIELDS = 'key,title,author_name,first_publish_year,cover_i'

export default function ListPage({ isInList, onAdd }: ListPageProps) {
  const [query, setQuery] = useState('')
  const [era, setEra] = useState<Era>('todas')
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const term = query.trim() || DEFAULT_QUERY
    // Espera 400 ms depois da última tecla para não fazer um pedido por cada letra
    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(term)}&fields=${FIELDS}&limit=24`
        const resposta = await fetch(url, { signal: controller.signal })
        if (!resposta.ok) throw new Error(`O servidor respondeu com o código ${resposta.status}.`)
        const data: SearchResponse = await resposta.json()
        setBooks(data.docs)
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Erro desconhecido.')
      }
      setLoading(false)
    }, 400)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  const visible = books.filter((b) => matchesEra(b.first_publish_year, era))

  return (
    <section className="flex flex-col gap-4">
      <SearchFilters query={query} era={era} onQueryChange={setQuery} onEraChange={setEra} />
      {loading && <StatusMessage type="loading" message="A carregar livros..." />}
      {!loading && error && <StatusMessage type="error" message={`Não foi possível obter os livros. ${error}`} />}
      {!loading && !error && (
        <>
          <p className="text-sm text-stone-600">
            {visible.length} {visible.length === 1 ? 'livro visível' : 'livros visíveis'}
          </p>
          {visible.length === 0 ? (
            <StatusMessage type="empty" message="Nenhum livro corresponde à pesquisa e ao filtro escolhidos." />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {visible.map((book) => (
                <BookCard key={book.key} book={book} inList={isInList(workId(book.key))} onAdd={onAdd} />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}
