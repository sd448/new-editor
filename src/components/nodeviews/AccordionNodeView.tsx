import { NodeViewWrapper, NodeViewContent } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'
import { ChevronDown, ChevronRight } from 'lucide-react'

export function AccordionNodeView({ node, updateAttributes }: NodeViewProps) {
  const isOpen = (node.attrs.open as boolean) ?? true
  const title  = (node.attrs.title as string) ?? 'Section Title'

  const isEmpty =
    node.childCount === 1 &&
    node.firstChild?.type.name === 'paragraph' &&
    node.firstChild?.textContent === ''

  const blockStyle = {
    backgroundColor: (node.attrs.backgroundColor as string | null) ?? undefined,
    boxShadow:   node.attrs.borderColor ? `0 0 0 1.5px ${node.attrs.borderColor as string}` : undefined,
    borderRadius: node.attrs.borderRadius != null ? `${node.attrs.borderRadius}px` : undefined,
  }

  return (
    <NodeViewWrapper className="accordion-node" style={blockStyle}>

      {/* ── Header (non-editable chrome) ── */}
      <div className="accordion-header" contentEditable={false}>
        <button
          className="accordion-toggle"
          onClick={() => updateAttributes({ open: !isOpen })}
          title={isOpen ? 'Collapse' : 'Expand'}
        >
          {isOpen
            ? <ChevronDown size={14} />
            : <ChevronRight size={14} />
          }
        </button>

        <input
          type="text"
          className="accordion-title-input"
          value={title}
          onChange={e => updateAttributes({ title: e.target.value })}
          placeholder="Section title…"
        />
      </div>

      {/* ── Body (editable blocks) ── */}
      {/*
        Always render NodeViewContent so ProseMirror keeps its contentDOM.
        Visibility is controlled by display:none via the data-hidden attr + CSS.
      */}
      <div className="accordion-body" data-empty={isEmpty || undefined} data-hidden={isOpen ? undefined : 'true'}>
        <NodeViewContent />
      </div>

    </NodeViewWrapper>
  )
}
