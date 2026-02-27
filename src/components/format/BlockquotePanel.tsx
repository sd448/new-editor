import { Quote } from 'lucide-react'
import { Button } from '../ui/Button'
import { useEditorContext } from '../../store/editorContext'

export function BlockquotePanel() {
  const { editor } = useEditorContext()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Quote size={15} />
        Blockquote
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        A styled indented quotation block. Type your quote inside the editor.
      </p>
      <Button
        size="sm"
        variant="ghost"
        className="w-full text-red-500 hover:bg-red-50 hover:text-red-600"
        onClick={() => editor?.chain().focus().toggleBlockquote().run()}
      >
        Remove blockquote
      </Button>
    </div>
  )
}
