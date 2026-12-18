import type { Era } from '../types'

interface SearchFiltersProps {
  query: string
  era: Era
  onQueryChange: (value: string) => void
  onEraChange: (value: Era) => void
}

const inputClass = 'w-full rounded-md border border-stone-300 bg-white px-3 py-2 focus:border-amber-600 focus:outline-none'

export default function SearchFilters({ query, era, onQueryChange, onEraChange }: SearchFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
      <div>
        <label htmlFor="search" className="mb-1 block text-sm font-medium text-stone-700">
          Pesquisar (título ou autor)
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="ex.: tolkien"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="era" className="mb-1 block text-sm font-medium text-stone-700">
          Época da 1.ª publicação
        </label>
        <select id="era" value={era} onChange={(e) => onEraChange(e.target.value as Era)} className={inputClass}>
          <option value="todas">Todas</option>
          <option value="antes-1900">Antes de 1900</option>
          <option value="1900-1999">1900 – 1999</option>
          <option value="2000-hoje">2000 – hoje</option>
        </select>
      </div>
    </div>
  )
}
