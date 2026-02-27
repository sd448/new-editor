import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'

/**
 * Individual face of a FlipCard.
 * Visibility is controlled by CSS descendent selectors on the parent's
 * data-active-face attribute — this component just sets data-face on its wrapper.
 */
export function FlipCardSideNodeView({ node }: NodeViewProps) {
  const face = (node.attrs.face as string) ?? 'front'

  const isEmpty =
    node.childCount === 1 &&
    node.firstChild?.type.name === 'paragraph' &&
    node.firstChild?.textContent === ''

  return (
    <NodeViewWrapper
      className="flip-card-side"
      data-face={face}
      data-empty={isEmpty || undefined}
    >
      <NodeViewContent />
    </NodeViewWrapper>
  )
}
