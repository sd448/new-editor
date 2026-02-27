import type { Editor } from '@tiptap/core'
import { Select } from '../ui/Select'
import type { ActiveBlockType } from '../../types/activeBlock'

// Block types the user can freely convert between
type ConvertibleValue =
  | 'heading1' | 'heading2' | 'heading3'
  | 'heading4' | 'heading5' | 'heading6'
  | 'paragraph' | 'blockquote' | 'codeBlock'
  | 'bulletList' | 'orderedList' | 'taskList'

const OPTIONS: { value: ConvertibleValue; label: string }[] = [
  { value: 'heading1',    label: 'Heading 1' },
  { value: 'heading2',    label: 'Heading 2' },
  { value: 'heading3',    label: 'Heading 3' },
  { value: 'heading4',    label: 'Heading 4' },
  { value: 'heading5',    label: 'Heading 5' },
  { value: 'heading6',    label: 'Heading 6' },
  { value: 'paragraph',   label: 'Paragraph' },
  { value: 'blockquote',  label: 'Blockquote' },
  { value: 'codeBlock',   label: 'Code Block' },
  { value: 'bulletList',  label: 'Bullet List' },
  { value: 'orderedList', label: 'Ordered List' },
  { value: 'taskList',    label: 'Task List' },
]

/** Map the discriminated union back to a dropdown value string */
function toValue(activeBlock: ActiveBlockType): ConvertibleValue | null {
  switch (activeBlock.type) {
    case 'heading':     return `heading${activeBlock.level}` as ConvertibleValue
    case 'paragraph':   return 'paragraph'
    case 'blockquote':  return 'blockquote'
    case 'codeBlock':   return 'codeBlock'
    case 'bulletList':  return 'bulletList'
    case 'orderedList': return 'orderedList'
    case 'taskList':    return 'taskList'
    default:            return null
  }
}

/** Convert the active block to the chosen type */
function applyType(editor: Editor, value: ConvertibleValue) {
  // Headings — setHeading handles the conversion from any block type
  if (value.startsWith('heading')) {
    const level = parseInt(value.slice(7)) as 1 | 2 | 3 | 4 | 5 | 6
    editor.chain().focus().setHeading({ level }).run()
    return
  }

  // For everything else: clearNodes first to normalise out of
  // blockquotes / lists / code blocks, then apply the target type.
  const c = editor.chain().focus().clearNodes()
  switch (value) {
    case 'paragraph':   c.run();                     break
    case 'blockquote':  c.toggleBlockquote().run();  break
    case 'codeBlock':   c.toggleCodeBlock().run();   break
    case 'bulletList':  c.toggleBulletList().run();  break
    case 'orderedList': c.toggleOrderedList().run(); break
    case 'taskList':    c.toggleTaskList().run();    break
  }
}

interface BlockTypeSwitcherProps {
  activeBlock: ActiveBlockType
  editor: Editor
}

export function BlockTypeSwitcher({ activeBlock, editor }: BlockTypeSwitcherProps) {
  const value = toValue(activeBlock)
  if (!value) return null

  return (
    <Select
      label="Block type"
      value={value}
      options={OPTIONS}
      onChange={(v) => applyType(editor, v as ConvertibleValue)}
    />
  )
}
