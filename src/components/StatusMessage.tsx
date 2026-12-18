interface StatusMessageProps {
  type: 'loading' | 'error' | 'empty' | 'success'
  message: string
}

const styles: Record<StatusMessageProps['type'], string> = {
  loading: 'bg-stone-100 text-stone-700',
  error: 'bg-red-100 text-red-800',
  empty: 'bg-amber-50 text-amber-900',
  success: 'bg-green-100 text-green-800',
}

export default function StatusMessage({ type, message }: StatusMessageProps) {
  return (
    <p role={type === 'error' ? 'alert' : 'status'} className={`rounded-md p-4 text-center ${styles[type]}`}>
      {type === 'loading' && '⏳ '}
      {message}
    </p>
  )
}
