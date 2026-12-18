import { NavLink } from 'react-router'

interface HeaderProps {
  readingCount: number
}

export default function Header({ readingCount }: HeaderProps) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-amber-100 text-amber-900' : 'text-stone-700 hover:bg-stone-100'}`

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-bold text-amber-900">📚 Biblioteca</h1>
        <nav className="flex gap-2">
          <NavLink to="/" end className={linkClass}>
            Catálogo
          </NavLink>
          <NavLink to="/lista" className={linkClass}>
            Lista de leitura ({readingCount})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
