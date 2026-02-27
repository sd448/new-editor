import React from 'react'
import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'

const GAP_MAP: Record<string, string> = {
  none:   '0px',
  small:  '8px',
  medium: '12px',
  large:  '24px',
}

/** Converts the BlockStyle attrs stored on the node into inline CSS */
function blockStyleAttrs(attrs: Record<string, unknown>) {
  return {
    backgroundColor: (attrs.backgroundColor as string | null) ?? undefined,
    boxShadow: attrs.borderColor ? `0 0 0 1.5px ${attrs.borderColor as string}` : undefined,
    borderRadius: attrs.borderRadius != null ? `${attrs.borderRadius}px` : undefined,
  }
}

export function TwoColumnLayoutNodeView({ node }: NodeViewProps) {
  const gap = GAP_MAP[node.attrs.gap ?? 'medium'] ?? '12px'

  return (
    /*
      Tiptap inserts a [data-node-view-content-react] wrapper div between our
      NodeViewContent and the actual LayoutColumn react-renderer divs.
      We pass the gap as a CSS variable so the CSS rule can target that wrapper:
        .layout-two-column [data-node-view-content-react] { display: flex; gap: var(--col-gap) }
    */
    <NodeViewWrapper
      className="layout-two-column"
      style={{ '--col-gap': gap, ...blockStyleAttrs(node.attrs) } as React.CSSProperties}
    >
      <NodeViewContent />
    </NodeViewWrapper>
  )
}
