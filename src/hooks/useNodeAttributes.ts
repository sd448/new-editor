import { useEffect, useState } from 'react'
import type { Editor } from '@tiptap/core'

/**
 * Returns the ProseMirror attributes of the current node matching `nodeType`,
 * and re-renders the caller whenever those attributes change (via editor update
 * or selection change). Uses a JSON-equality bail-out to avoid spurious renders.
 */
export function useNodeAttributes(
  editor: Editor | null,
  nodeType: string,
): Record<string, unknown> {
  const [attrs, setAttrs] = useState<Record<string, unknown>>({})

  useEffect(() => {
    if (!editor) return

    const sync = () => {
      const next = editor.getAttributes(nodeType)
      setAttrs(prev =>
        JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
      )
    }

    editor.on('selectionUpdate', sync)
    editor.on('update', sync)
    sync() // seed initial value

    return () => {
      editor.off('selectionUpdate', sync)
      editor.off('update', sync)
    }
  }, [editor, nodeType])

  return attrs
}
