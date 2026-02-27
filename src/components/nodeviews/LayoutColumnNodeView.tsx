import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'

/**
 * Individual column slot — rendered inside TwoColumnLayoutNodeView.
 * NodeViewContent is the editable region for block content.
 *
 * When the column is "empty" (single empty paragraph), we set data-empty
 * so CSS can show a dashed placeholder border. Once the user adds real
 * content the attribute disappears and the block fills the full width.
 */
export function LayoutColumnNodeView({ node }: NodeViewProps) {
  const isEmpty =
    node.childCount === 1 &&
    node.firstChild?.type.name === 'paragraph' &&
    node.firstChild?.textContent === ''

  return (
    <NodeViewWrapper
      className="layout-column"
      data-empty={isEmpty || undefined}
      style={{ flex: 1, minWidth: 0 }}
    >
      <NodeViewContent />
    </NodeViewWrapper>
  )
}
