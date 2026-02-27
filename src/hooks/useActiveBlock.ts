import { useEffect, useState } from 'react'
import type { Editor } from '@tiptap/core'
import type { ActiveBlockType } from '../types/activeBlock'

export function useActiveBlock(editor: Editor | null): ActiveBlockType {
  const [activeBlock, setActiveBlock] = useState<ActiveBlockType>({ type: 'none' })

  useEffect(() => {
    if (!editor) return

    const derive = () => {
      // Compute next block type
      let next: ActiveBlockType
      if (editor.isActive('heading', { level: 1 })) next = { type: 'heading', level: 1 }
      else if (editor.isActive('heading', { level: 2 })) next = { type: 'heading', level: 2 }
      else if (editor.isActive('heading', { level: 3 })) next = { type: 'heading', level: 3 }
      else if (editor.isActive('heading', { level: 4 })) next = { type: 'heading', level: 4 }
      else if (editor.isActive('heading', { level: 5 })) next = { type: 'heading', level: 5 }
      else if (editor.isActive('heading', { level: 6 })) next = { type: 'heading', level: 6 }
      else if (editor.isActive('codeBlock')) {
        const attrs = editor.getAttributes('codeBlock')
        next = { type: 'codeBlock', language: attrs.language ?? 'plaintext' }
      }
      else if (editor.isActive('taskList')) next = { type: 'taskList' }
      else if (editor.isActive('bulletList')) next = { type: 'bulletList' }
      else if (editor.isActive('orderedList')) next = { type: 'orderedList' }
      else if (editor.isActive('blockquote')) next = { type: 'blockquote' }
      else if (editor.isActive('horizontalRule')) next = { type: 'horizontalRule' }
      else if (editor.isActive('image')) {
        const attrs = editor.getAttributes('image')
        next = { type: 'image', src: attrs.src ?? '', alt: attrs.alt ?? '' }
      }
      else if (editor.isActive('table')) next = { type: 'table' }
      // Layout container blocks — checked before 'paragraph' so a cursor
      // inside a column/accordion paragraph doesn't report as plain paragraph
      else if (editor.isActive('twoColumnLayout')) next = { type: 'twoColumnLayout' }
      else if (editor.isActive('accordion')) {
        const a = editor.getAttributes('accordion')
        next = { type: 'accordion', title: (a.title as string) ?? '', open: (a.open as boolean) ?? true }
      }
      else if (editor.isActive('flipCard')) next = { type: 'flipCard' }
      else if (editor.isActive('carousel')) next = { type: 'carousel' }
      else if (editor.isActive('paragraph')) next = { type: 'paragraph' }
      else next = { type: 'none' }

      // Only update state if the value actually changed (prevents render loops)
      setActiveBlock(prev =>
        JSON.stringify(prev) === JSON.stringify(next) ? prev : next
      )
    }

    // 'selectionUpdate' covers cursor moves; 'update' covers attribute changes (e.g. code language)
    // Avoid 'transaction' — it fires too frequently and causes render loops
    editor.on('selectionUpdate', derive)
    editor.on('update', derive)
    derive() // run once immediately

    return () => {
      editor.off('selectionUpdate', derive)
      editor.off('update', derive)
    }
  }, [editor])

  return activeBlock
}
