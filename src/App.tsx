import { useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import Header from './components/Header'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'
import ReadingListPage from './pages/ReadingListPage'
import type { Book, ReadingItem } from './types'
import { workId } from './utils'

export default function App() {
  // A lista vive em memória (o enunciado aceita que se perca ao recarregar)
  const [readingList, setReadingList] = useState<ReadingItem[]>([])

  const isInList = (id: string) => readingList.some((item) => item.id === id)

  // Actualizações imutáveis: cria-se sempre um array novo
  function addItem(item: ReadingItem) {
    if (isInList(item.id)) return
    setReadingList([...readingList, item])
  }

  function addBook(book: Book) {
    addItem({
      id: workId(book.key),
      title: book.title,
      author: book.author_name?.join(', ') ?? 'Autor desconhecido',
      year: book.first_publish_year,
      coverId: book.cover_i,
      note: '',
    })
  }

  function removeItem(id: string) {
    setReadingList(readingList.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Header readingCount={readingList.length} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<ListPage isInList={isInList} onAdd={addBook} />} />
          <Route path="/livro/:id" element={<DetailPage isInList={isInList} onAdd={addItem} />} />
          <Route path="/lista" element={<ReadingListPage items={readingList} onAdd={addItem} onRemove={removeItem} />} />
          <Route path="*" element={<p>Página não encontrada. <Link to="/" className="text-amber-800 underline">Voltar</Link></p>} />
        </Routes>
      </main>
    </div>
  )
}
