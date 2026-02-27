import clsx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'active'
  size?: 'sm' | 'md'
}

export function Button({ variant = 'default', size = 'md', className, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        'inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed',
        size === 'sm' && 'px-2.5 py-1 text-xs',
        size === 'md' && 'px-3 py-1.5 text-sm',
        variant === 'default' && 'bg-slate-100 text-slate-700 hover:bg-slate-200',
        variant === 'ghost' && 'text-slate-600 hover:bg-slate-100 hover:text-slate-800',
        variant === 'active' && 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200',
        className,
      )}
    >
      {children}
    </button>
  )
}
