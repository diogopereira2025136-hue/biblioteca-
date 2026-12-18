import { useState, type FormEvent } from 'react'
import type { ReadingItem } from '../types'
import Button from './Button'
import StatusMessage from './StatusMessage'

interface BookFormProps {
  onSubmit: (item: ReadingItem) => void
}

const emptyForm = { title: '', author: '', year: '', note: '' }
const inputClass = 'w-full rounded-md border border-stone-300 px-3 py-2 focus:border-amber-600 focus:outline-none'

export default function BookForm({ onSubmit }: BookFormProps) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function update(field: keyof typeof emptyForm, value: string) {
    setForm({ ...form, [field]: value })
    setSuccess('')
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const year = form.year === '' ? undefined : Number(form.year)
    const currentYear = new Date().getFullYear()

    if (form.title.trim().length < 2) return setError('O título tem de ter pelo menos 2 caracteres.')
    if (form.author.trim() === '') return setError('O autor é obrigatório.')
    if (year !== undefined && (!Number.isInteger(year) || year < 1 || year > currentYear))
      return setError(`O ano tem de estar entre 1 e ${currentYear}.`)

    onSubmit({
      id: crypto.randomUUID(),
      title: form.title.trim(),
      author: form.author.trim(),
      year,
      note: form.note.trim(),
    })
    setForm(emptyForm)
    setError('')
    setSuccess(`"${form.title.trim()}" foi acrescentado à lista de leitura.`)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 rounded-lg border border-stone-200 bg-white p-4">
      <h2 className="text-lg font-semibold text-stone-900">Acrescentar livro manualmente</h2>
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium text-stone-700">Título *</label>
        <input id="title" value={form.title} onChange={(e) => update('title', e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="author" className="mb-1 block text-sm font-medium text-stone-700">Autor *</label>
        <input id="author" value={form.author} onChange={(e) => update('author', e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="year" className="mb-1 block text-sm font-medium text-stone-700">Ano</label>
        <input id="year" type="number" value={form.year} onChange={(e) => update('year', e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="note" className="mb-1 block text-sm font-medium text-stone-700">Nota pessoal</label>
        <textarea id="note" rows={3} value={form.note} onChange={(e) => update('note', e.target.value)} className={inputClass} />
      </div>
      {error && <StatusMessage type="error" message={error} />}
      {success && <StatusMessage type="success" message={success} />}
      <Button type="submit">Acrescentar</Button>
    </form>
  )
}
