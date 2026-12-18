import { Link } from 'react-router'
import type { ReadingItem } from '../types'
import BookCover from './BookCover'
import Button from './Button'

interface ReadingListItemProps {
  item: ReadingItem
  onRemove: (id: string) => void
}

export default function ReadingListItem({ item, onRemove }: ReadingListItemProps) {
  // Itens criados no formulário têm id UUID; os da API têm id "OL...W"
  const fromApi = item.id.startsWith('OL')
  return (
    <li className="flex gap-3 rounded-lg border border-stone-200 bg-white p-3">
      <BookCover coverId={item.coverId} title={item.title} size="S" className="h-24 w-16 shrink-0 rounded" />
      <div className="flex flex-1 flex-col gap-1">
        {fromApi ? (
          <Link to={`/livro/${item.id}`} className="font-semibold hover:underline">{item.title}</Link>
        ) : (
          <span className="font-semibold">{item.title}</span>
        )}
        <span className="text-sm text-stone-600">
          {item.author}
          {item.year !== undefined && ` · ${item.year}`}
        </span>
        {item.note && <p className="text-sm italic text-stone-500">“{item.note}”</p>}
      </div>
      <Button variant="danger" className="self-start" onClick={() => onRemove(item.id)} aria-label={`Remover ${item.title}`}>
        Remover
      </Button>
    </li>
  )
}
