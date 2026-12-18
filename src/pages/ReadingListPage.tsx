import BookForm from '../components/BookForm'
import ReadingListItem from '../components/ReadingListItem'
import StatusMessage from '../components/StatusMessage'
import type { ReadingItem } from '../types'

interface ReadingListPageProps {
  items: ReadingItem[]
  onAdd: (item: ReadingItem) => void
  onRemove: (id: string) => void
}

export default function ReadingListPage({ items, onAdd, onRemove }: ReadingListPageProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-stone-900">A minha lista de leitura ({items.length})</h2>
        {items.length === 0 ? (
          <StatusMessage type="empty" message="A lista está vazia. Acrescente livros a partir do catálogo ou do formulário." />
        ) : (
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <ReadingListItem key={item.id} item={item} onRemove={onRemove} />
            ))}
          </ul>
        )}
      </div>
      <BookForm onSubmit={onAdd} />
    </section>
  )
}
