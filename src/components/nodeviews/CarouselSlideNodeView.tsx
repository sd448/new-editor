import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'

/**
 * A single slide within a Carousel.
 * Width is set to 100% so each slide fills the carousel viewport;
 * flex-shrink: 0 prevents the slide from collapsing in the flex row.
 */
export function CarouselSlideNodeView({ node }: NodeViewProps) {
  const isEmpty =
    node.childCount === 1 &&
    node.firstChild?.type.name === 'paragraph' &&
    node.firstChild?.textContent === ''

  return (
    <NodeViewWrapper
      className="carousel-slide"
      data-empty={isEmpty || undefined}
      style={{ flexShrink: 0, width: '100%' }}
    >
      <NodeViewContent />
    </NodeViewWrapper>
  )
}
