import { BubbleMenu } from '@tiptap/react/menus'
import { Bold, Italic, Strikethrough, Code, Highlighter } from 'lucide-react'
import clsx from 'clsx'
import { useEditorContext } from '../../store/editorContext'

export function BubbleMenuBar() {
  const { editor } = useEditorContext()
  if (!editor) return null

  const buttons = [
    {
      label: 'Bold',
      Icon: Bold,
      isActive: editor.isActive('bold'),
      action: () => editor.chain().focus().toggleBold().run(),
    },
    {
      label: 'Italic',
      Icon: Italic,
      isActive: editor.isActive('italic'),
      action: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: 'Strikethrough',
      Icon: Strikethrough,
      isActive: editor.isActive('strike'),
      action: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      label: 'Inline code',
      Icon: Code,
      isActive: editor.isActive('code'),
      action: () => editor.chain().focus().toggleCode().run(),
    },
    {
      label: 'Highlight',
      Icon: Highlighter,
      isActive: editor.isActive('highlight'),
      action: () => editor.chain().focus().toggleHighlight().run(),
    },
  ]

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: 'top' }}
      className="bubble-menu"
    >
      {buttons.map(({ label, Icon, isActive, action }) => (
        <button
          key={label}
          title={label}
          onClick={action}
          className={clsx('bubble-btn', isActive && 'bubble-btn--active')}
        >
          <Icon size={13} />
        </button>
      ))}
    </BubbleMenu>
  )
}
