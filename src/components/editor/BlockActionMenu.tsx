import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Editor } from '@tiptap/core'
import type { Node as PMNode } from '@tiptap/pm/model'
import { Trash2, Copy } from 'lucide-react'

const TURN_INTO_OPTIONS = [
  { type: 'paragraph',   label: 'Text' },
  { type: 'heading1',    label: 'Heading 1' },
  { type: 'heading2',    label: 'Heading 2' },
  { type: 'heading3',    label: 'Heading 3' },
  { type: 'bulletList',  label: 'Bullet List' },
  { type: 'orderedList', label: 'Numbered List' },
  { type: 'taskList',    label: 'To-do List' },
  { type: 'blockquote',  label: 'Quote' },
  { type: 'codeBlock',   label: 'Code' },
]

const CONVERTIBLE_TYPES = new Set([
  'heading', 'paragraph', 'blockquote', 'codeBlock',
  'bulletList', 'orderedList', 'taskList',
])

function getCurrentTypeKey(node: PMNode): string | null {
  if (node.type.name === 'heading') return `heading${node.attrs.level}`
  if (CONVERTIBLE_TYPES.has(node.type.name)) return node.type.name
  return null
}

interface BlockActionMenuProps {
  editor: Editor
  node: PMNode
  pos: number
  anchorRect: DOMRect
  onClose: () => void
}

export function BlockActionMenu({ editor, node, pos, anchorRect, onClose }: BlockActionMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  function handleDelete() {
    editor.chain().focus().deleteRange({ from: pos, to: pos + node.nodeSize }).run()
    onClose()
  }

  function handleDuplicate() {
    editor.chain().focus().insertContentAt(pos + node.nodeSize, node.toJSON()).run()
    onClose()
  }

  function handleTurnInto(typeKey: string) {
    editor.chain().focus().setTextSelection(pos + 1).run()

    if (typeKey.startsWith('heading')) {
      const level = parseInt(typeKey.slice(7)) as 1 | 2 | 3 | 4 | 5 | 6
      editor.chain().focus().setHeading({ level }).run()
    } else {
      const c = editor.chain().focus().clearNodes()
      switch (typeKey) {
        case 'paragraph':   c.run();                     break
        case 'blockquote':  c.toggleBlockquote().run();  break
        case 'codeBlock':   c.toggleCodeBlock().run();   break
        case 'bulletList':  c.toggleBulletList().run();  break
        case 'orderedList': c.toggleOrderedList().run(); break
        case 'taskList':    c.toggleTaskList().run();    break
      }
    }
    onClose()
  }

  const currentTypeKey = getCurrentTypeKey(node)
  const showTurnInto = currentTypeKey !== null

  return createPortal(
    <div
      ref={menuRef}
      className="block-action-menu"
      style={{
        position: 'fixed',
        left: anchorRect.left,
        top: anchorRect.bottom + 4,
        zIndex: 50,
      }}
    >
      <button className="block-action-item block-action-item--danger" onClick={handleDelete}>
        <Trash2 size={14} />
        Delete
      </button>
      <button className="block-action-item" onClick={handleDuplicate}>
        <Copy size={14} />
        Duplicate
      </button>
      {showTurnInto && (
        <>
          <div className="block-action-divider" />
          <div className="block-action-label">Turn into</div>
          {TURN_INTO_OPTIONS.map(opt => (
            <button
              key={opt.type}
              className={`block-action-item${opt.type === currentTypeKey ? ' block-action-item--active' : ''}`}
              onClick={() => handleTurnInto(opt.type)}
            >
              {opt.label}
            </button>
          ))}
        </>
      )}
    </div>,
    document.body,
  )
}
