import { coverUrl } from '../utils'

interface BookCoverProps {
  coverId?: number
  title: string
  size?: 'S' | 'M' | 'L'
  className?: string
}

export default function BookCover({ coverId, title, size = 'M', className = '' }: BookCoverProps) {
  if (coverId === undefined) {
    return (
      <div className={`flex items-center justify-center bg-stone-200 text-sm text-stone-500 ${className}`}>
        Sem capa
      </div>
    )
  }
  return <img src={coverUrl(coverId, size)} alt={`Capa do livro ${title}`} className={`object-cover ${className}`} />
}
