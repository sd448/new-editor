import { createContext, useContext, type ReactNode } from 'react'
import { useEditor, type Editor } from '@tiptap/react'
import { useActiveBlock } from '../hooks/useActiveBlock'
import { editorExtensions } from '../editor/extensions'
import type { ActiveBlockType } from '../types/activeBlock'

interface EditorContextValue {
  editor: Editor | null
  activeBlock: ActiveBlockType
}

const EditorContext = createContext<EditorContextValue | null>(null)

export function EditorProvider({ children }: { children: ReactNode }) {
  const editor = useEditor({
    extensions: editorExtensions,
    content: `<p>Drag a block from the left panel to get started, or click here and start typing.</p>`,
    editorProps: {
      attributes: {
        class: 'tiptap',
      },
    },
  })

  const activeBlock = useActiveBlock(editor)

  return (
    <EditorContext.Provider value={{ editor, activeBlock }}>
      {children}
    </EditorContext.Provider>
  )
}

export function useEditorContext(): EditorContextValue {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error('useEditorContext must be used inside EditorProvider')
  return ctx
}
