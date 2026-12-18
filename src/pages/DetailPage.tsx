import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import BookCover from '../components/BookCover'
import Button from '../components/Button'
import StatusMessage from '../components/StatusMessage'
import type { ReadingItem, WorkDetail } from '../types'

interface DetailPageProps {
  isInList: (id: string) => boolean
  onAdd: (item: ReadingItem) => void
}

interface AuthorResponse {
  name: string
}

export default function DetailPage({ isInList, onAdd }: DetailPageProps) {
  const { id } = useParams()
  const [work, setWork] = useState<WorkDetail | null>(null)
  const [author, setAuthor] = useState('Autor desconhecido')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setLoading(true)
      setError('')
      try {
        const resposta = await fetch(`https://openlibrary.org/works/${id}.json`, { signal: controller.signal })
        if (!resposta.ok) throw new Error(`O servidor respondeu com o código ${resposta.status}.`)
        const data: WorkDetail & { authors?: { author: { key: string } }[] } = await resposta.json()
        setWork(data)
        const authorKey = data.authors?.[0]?.author.key
        if (authorKey) {
          const r = await fetch(`https://openlibrary.org${authorKey}.json`, { signal: controller.signal })
          if (r.ok) setAuthor(((await r.json()) as AuthorResponse).name)
        }
      } catch (err) {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : 'Erro desconhecido.')
      }
      setLoading(false)
    }
    load()
    return () => controller.abort()
  }, [id])

  if (loading) return <StatusMessage type="loading" message="A carregar o livro..." />
  if (error || !work || !id) return <StatusMessage type="error" message={`Não foi possível obter o livro. ${error}`} />

  const description = typeof work.description === 'string' ? work.description : work.description?.value
  const coverId = work.covers?.find((c) => c > 0)
  const year = work.first_publish_date ? parseInt(work.first_publish_date.slice(-4)) : undefined

  return (
    <article className="flex flex-col gap-6 rounded-lg border border-stone-200 bg-white p-4 md:flex-row">
      <BookCover coverId={coverId} title={work.title} size="L" className="h-96 w-64 shrink-0 self-center rounded md:self-start" />
      <div className="flex flex-col gap-3">
        <Link to="/" className="text-sm text-amber-800 hover:underline">← Voltar ao catálogo</Link>
        <h2 className="text-2xl font-bold text-stone-900">{work.title}</h2>
        <p className="text-stone-700">
          {author}
          {work.first_publish_date && ` · ${work.first_publish_date}`}
        </p>
        <p className="whitespace-pre-line text-stone-700">{description ?? 'Sem descrição disponível.'}</p>
        {work.subjects && (
          <ul className="flex flex-wrap gap-2" aria-label="Assuntos">
            {work.subjects.slice(0, 10).map((s) => (
              <li key={s} className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-900">{s}</li>
            ))}
          </ul>
        )}
        <Button
          className="self-start"
          disabled={isInList(id)}
          onClick={() => onAdd({ id, title: work.title, author, year: Number.isNaN(year) ? undefined : year, coverId, note: '' })}
        >
          {isInList(id) ? '✓ Na lista de leitura' : '+ Lista de leitura'}
        </Button>
      </div>
    </article>
  )
}
