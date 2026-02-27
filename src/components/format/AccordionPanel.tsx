import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'
import type { ActiveBlockType } from '../../types/activeBlock'

interface AccordionPanelProps {
  title: string
  open: boolean
}

export function AccordionPanel({ title, open }: AccordionPanelProps) {
  const { editor } = useEditorContext()

  if (!editor) return null

  const setTitle = (newTitle: string) =>
    editor.chain().focus().updateAttributes('accordion', { title: newTitle }).run()

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Accordion</p>

      {/* Title */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Title
        </label>
        <input
          type="text"
          className="mt-1 w-full rounded border border-slate-200 px-2 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Section title…"
        />
      </div>

      {/* Open / Closed toggle */}
      <div>
        <label className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          State
        </label>
        <div className="mt-1 flex gap-1">
          {[
            { label: 'Open',   value: true  },
            { label: 'Closed', value: false },
          ].map(opt => (
            <button
              key={String(opt.value)}
              onClick={() => editor.chain().focus().updateAttributes('accordion', { open: opt.value }).run()}
              className={clsx(
                'flex-1 py-1 text-xs rounded transition-colors cursor-pointer font-medium',
                open === opt.value
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Type-narrowing helper used in FormatPanel
export function isAccordionBlock(b: ActiveBlockType): b is Extract<ActiveBlockType, { type: 'accordion' }> {
  return b.type === 'accordion'
}
