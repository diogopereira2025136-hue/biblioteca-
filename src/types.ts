// Resultado de https://openlibrary.org/search.json
export interface Book {
  key: string // ex.: "/works/OL82563W"
  title: string
  author_name?: string[]
  first_publish_year?: number
  cover_i?: number
}

export interface SearchResponse {
  numFound: number
  docs: Book[]
}

// Resultado de https://openlibrary.org/works/{id}.json
export interface WorkDetail {
  key: string
  title: string
  description?: string | { value: string }
  covers?: number[]
  subjects?: string[]
  first_publish_date?: string
}

// Item da lista pessoal (vindo da API ou criado no formulário)
export interface ReadingItem {
  id: string
  title: string
  author: string
  year?: number
  coverId?: number
  note: string
}

export type Era = 'todas' | 'antes-1900' | '1900-1999' | '2000-hoje'
