import { Table, Plus, Trash2, Merge, Split } from 'lucide-react'
import { Button } from '../ui/Button'
import { useEditorContext } from '../../store/editorContext'

export function TablePanel() {
  const { editor } = useEditorContext()

  const cmd = (fn: () => boolean) => fn()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Table size={15} />
        Table
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Rows</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().addRowBefore().run() ?? false)}
          >
            <Plus size={12} /> Before
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().addRowAfter().run() ?? false)}
          >
            <Plus size={12} /> After
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => cmd(() => editor?.chain().focus().deleteRow().run() ?? false)}
            title="Delete row"
          >
            <Trash2 size={12} />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Columns</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().addColumnBefore().run() ?? false)}
          >
            <Plus size={12} /> Before
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().addColumnAfter().run() ?? false)}
          >
            <Plus size={12} /> After
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => cmd(() => editor?.chain().focus().deleteColumn().run() ?? false)}
            title="Delete column"
          >
            <Trash2 size={12} />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Cells</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().mergeCells().run() ?? false)}
          >
            <Merge size={12} /> Merge
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => cmd(() => editor?.chain().focus().splitCell().run() ?? false)}
          >
            <Split size={12} /> Split
          </Button>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100">
        <Button
          size="sm"
          variant="ghost"
          className="w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          onClick={() => cmd(() => editor?.chain().focus().deleteTable().run() ?? false)}
        >
          <Trash2 size={12} /> Delete table
        </Button>
      </div>
    </div>
  )
}
