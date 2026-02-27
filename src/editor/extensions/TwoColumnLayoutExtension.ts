import { Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { TwoColumnLayoutNodeView } from '../../components/nodeviews/TwoColumnLayoutNodeView'
import { LayoutColumnNodeView } from '../../components/nodeviews/LayoutColumnNodeView'

// ── Two-Column Layout ─────────────────────────────────────────────────────────

export const TwoColumnLayout = Node.create({
  name: 'twoColumnLayout',
  group: 'block',
  content: 'layoutColumn{2}',
  isolating: true,

  addAttributes() {
    return {
      gap: { default: 'medium' }, // 'none' | 'small' | 'medium' | 'large'
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="twoColumnLayout"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'twoColumnLayout', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(TwoColumnLayoutNodeView)
  },
})

// ── Layout Column (child slot) ────────────────────────────────────────────────

export const LayoutColumn = Node.create({
  name: 'layoutColumn',
  content: 'block+',
  isolating: true,

  parseHTML() {
    return [{ tag: 'div[data-type="layoutColumn"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'layoutColumn', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(LayoutColumnNodeView)
  },
})
