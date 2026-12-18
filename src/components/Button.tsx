import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger'
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const colors = variant === 'primary' ? 'bg-amber-700 hover:bg-amber-800' : 'bg-red-600 hover:bg-red-700'
  return (
    <button
      className={`rounded-md px-3 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50 ${colors} ${className}`}
      {...props}
    />
  )
}
