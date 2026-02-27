import clsx from 'clsx'

export interface ColorEntry {
  label: string
  value: string | null
}

interface ColorSwatchesProps {
  label: string
  colors: ColorEntry[]
  value: string | null | undefined
  onChange: (value: string | null) => void
}

export function ColorSwatches({ label, colors, value, onChange }: ColorSwatchesProps) {
  const current = value ?? null

  return (
    <div>
      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </label>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {colors.map(c => {
          const isActive = c.value === current
          return (
            <button
              key={c.label}
              title={c.label}
              onClick={() => onChange(isActive ? null : c.value)}
              className={clsx(
                'w-6 h-6 rounded-full transition-all cursor-pointer',
                // "None" swatch — dashed outline, white fill
                c.value === null && 'border-2 border-dashed bg-white',
                c.value === null && (isActive ? 'border-indigo-500' : 'border-slate-300 hover:border-slate-400'),
                // Colour swatch — solid fill
                c.value !== null && 'border-2',
                c.value !== null && (isActive ? 'border-indigo-500 scale-110 shadow-sm' : 'border-transparent hover:border-slate-300 hover:scale-105'),
              )}
              style={c.value ? { backgroundColor: c.value } : undefined}
            />
          )
        })}
      </div>
    </div>
  )
}
