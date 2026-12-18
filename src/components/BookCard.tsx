import { Link } from 'react-router'
import type { Book } from '../types'
import { workId } from '../utils'
import BookCover from './BookCover'
import Button from './Button'

interface BookCardProps {
  book: Book
  inList: boolean
  onAdd: (book: Book) => void
}

export default function BookCard({ book, inList, onAdd }: BookCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
      <Link to={`/livro/${workId(book.key)}`}>
        <BookCover coverId={book.cover_i} title={book.title} className="h-64 w-full" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link to={`/livro/${workId(book.key)}`} className="font-semibold text-stone-900 hover:underline">
          {book.title}
        </Link>
        <p className="text-sm text-stone-600">{book.author_name?.join(', ') ?? 'Autor desconhecido'}</p>
        <p className="text-sm text-stone-500">{book.first_publish_year ?? 'Ano desconhecido'}</p>
        <Button className="mt-auto" disabled={inList} onClick={() => onAdd(book)}>
          {inList ? '✓ Na lista' : '+ Lista de leitura'}
        </Button>
      </div>
    </article>
  )
}
