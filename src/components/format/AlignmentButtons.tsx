import { AlignLeft, AlignCenter, AlignRight, AlignJustify } from 'lucide-react'
import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'

const ALIGNMENTS = [
  { value: 'left', Icon: AlignLeft },
  { value: 'center', Icon: AlignCenter },
  { value: 'right', Icon: AlignRight },
  { value: 'justify', Icon: AlignJustify },
] as const

export function AlignmentButtons() {
  const { editor } = useEditorContext()

  return (
    <div>
      <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">Alignment</label>
      <div className="mt-1 flex gap-1">
        {ALIGNMENTS.map(({ value, Icon }) => (
          <button
            key={value}
            onClick={() => editor?.chain().focus().setTextAlign(value).run()}
            className={clsx(
              'flex-1 flex items-center justify-center rounded-md p-1.5 text-slate-500 transition-colors cursor-pointer',
              editor?.isActive({ textAlign: value })
                ? 'bg-indigo-100 text-indigo-700'
                : 'hover:bg-slate-100',
            )}
            title={`Align ${value}`}
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  )
}
