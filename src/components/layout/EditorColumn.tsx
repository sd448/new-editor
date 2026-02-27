import { useState, useRef } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { EditorContent } from '@tiptap/react'
import { DragHandle } from '@tiptap/extension-drag-handle-react'
import { Plus, GripVertical } from 'lucide-react'
import { useEditorContext } from '../../store/editorContext'
import { BubbleMenuBar } from '../editor/BubbleMenuBar'
import { BlockActionMenu } from '../editor/BlockActionMenu'
import clsx from 'clsx'
import type { Node as PMNode } from '@tiptap/pm/model'

function EditorDropTarget({ isOver }: { isOver: boolean }) {
  const { editor } = useEditorContext()
  const { setNodeRef } = useDroppable({ id: 'editor-drop-zone' })

  /** Tracks the block currently under the drag handle (updated on hover) */
  const nodeDataRef = useRef<{ node: PMNode; pos: number } | null>(null)

  /** When non-null the action menu is visible */
  const [menuState, setMenuState] = useState<{
    anchor: DOMRect
    node: PMNode
    pos: number
  } | null>(null)

  function handleNodeChange({ node, pos }: { node: PMNode | null; pos: number }) {
    nodeDataRef.current = node ? { node, pos } : null
  }

  /** Insert a new empty paragraph after the hovered block */
  function handleAddBlock() {
    if (!editor || !nodeDataRef.current) return
    const { node, pos } = nodeDataRef.current
    editor.chain().focus().insertContentAt(pos + node.nodeSize, { type: 'paragraph' }).run()
  }

  /** Toggle the action menu anchored to the grip button */
  function handleGripClick(e: React.MouseEvent) {
    if (!nodeDataRef.current) return
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    setMenuState(prev => (prev ? null : { anchor: rect, ...nodeDataRef.current! }))
  }

  return (
    <div
      ref={setNodeRef}
      className={clsx(
        'flex-1 overflow-y-auto transition-colors relative',
        isOver && 'bg-indigo-50/40',
      )}
    >
      {editor && (
        <>
          <DragHandle editor={editor} className="block-handle" onNodeChange={handleNodeChange}>
            <button
              className="block-handle-btn"
              draggable={false}
              onMouseDown={e => e.stopPropagation()}
              onClick={handleAddBlock}
            >
              <Plus size={14} />
            </button>
            <button className="block-handle-btn block-handle-grip" onClick={handleGripClick}>
              <GripVertical size={14} />
            </button>
          </DragHandle>

          {menuState && (
            <BlockActionMenu
              editor={editor}
              node={menuState.node}
              pos={menuState.pos}
              anchorRect={menuState.anchor}
              onClose={() => setMenuState(null)}
            />
          )}

          <BubbleMenuBar />
          <EditorContent editor={editor} className="min-h-full" />
        </>
      )}
    </div>
  )
}

interface EditorColumnProps {
  isOver: boolean
}

export function EditorColumn({ isOver }: EditorColumnProps) {
  return (
    <div className="flex flex-col w-[390px] min-h-full bg-white shadow-lg rounded-xl overflow-hidden">
      <div className="shrink-0 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Editor</span>
        <span className="text-xs text-slate-300">— drag blocks from the left or type '/' for commands</span>
      </div>
      <EditorDropTarget isOver={isOver} />
    </div>
  )
}
