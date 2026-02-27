import { List, ListOrdered, IndentDecrease, IndentIncrease } from 'lucide-react'
import { Button } from '../ui/Button'
import { useEditorContext } from '../../store/editorContext'

interface ListPanelProps {
  type: 'bulletList' | 'orderedList'
}

export function ListPanel({ type }: ListPanelProps) {
  const { editor } = useEditorContext()
  const Icon = type === 'bulletList' ? List : ListOrdered
  const label = type === 'bulletList' ? 'Bullet List' : 'Ordered List'

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Icon size={15} />
        {label}
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Indentation</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            onClick={() => editor?.chain().focus().liftListItem('listItem').run()}
          >
            <IndentDecrease size={12} /> Outdent
          </Button>
          <Button
            size="sm"
            className="flex-1"
            onClick={() => editor?.chain().focus().sinkListItem('listItem').run()}
          >
            <IndentIncrease size={12} /> Indent
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">Convert to</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1"
            variant={type === 'bulletList' ? 'active' : 'default'}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
          >
            <List size={12} /> Bullet
          </Button>
          <Button
            size="sm"
            className="flex-1"
            variant={type === 'orderedList' ? 'active' : 'default'}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          >
            <ListOrdered size={12} /> Ordered
          </Button>
        </div>
      </div>
    </div>
  )
}
