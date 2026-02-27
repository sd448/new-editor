import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'
import { useNodeAttributes } from '../../hooks/useNodeAttributes'

const GAPS: { label: string; value: string }[] = [
  { label: 'None',   value: 'none'   },
  { label: 'Small',  value: 'small'  },
  { label: 'Medium', value: 'medium' },
  { label: 'Large',  value: 'large'  },
]

export function TwoColumnLayoutPanel() {
  const { editor } = useEditorContext()
  const attrs = useNodeAttributes(editor, 'twoColumnLayout')

  if (!editor) return null

  const currentGap = (attrs.gap as string) ?? 'medium'

  const setGap = (gap: string) =>
    editor.chain().focus().updateAttributes('twoColumnLayout', { gap }).run()

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Two-Column Layout</p>

      {/* Column gap */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Column Gap
        </label>
        <div className="mt-1 flex gap-1">
          {GAPS.map(g => {
            const isActive = g.value === currentGap
            return (
              <button
                key={g.value}
                onClick={() => setGap(g.value)}
                className={clsx(
                  'flex-1 py-1 text-xs rounded transition-colors cursor-pointer font-medium',
                  isActive
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
                )}
              >
                {g.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
