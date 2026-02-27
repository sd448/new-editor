import clsx from 'clsx'
import type { SelectHTMLAttributes } from 'react'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  options: SelectOption[]
  label?: string
  onChange: (value: string) => void
}

export function Select({ options, label, onChange, className, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</label>}
      <select
        {...props}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          'block w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-700',
          'focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent',
          'cursor-pointer',
          className,
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
