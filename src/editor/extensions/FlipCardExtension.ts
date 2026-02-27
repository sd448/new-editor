import { Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { FlipCardNodeView } from '../../components/nodeviews/FlipCardNodeView'
import { FlipCardSideNodeView } from '../../components/nodeviews/FlipCardSideNodeView'

// ── Flip Card (parent) ────────────────────────────────────────────────────────

export const FlipCard = Node.create({
  name: 'flipCard',
  group: 'block',
  content: 'flipCardSide{2}',
  isolating: true,

  addAttributes() {
    return {
      activeFace: { default: 'front' }, // 'front' | 'back'
      minHeight:  { default: 160 },     // px
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="flipCard"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'flipCard', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(FlipCardNodeView)
  },
})

// ── Flip Card Side (child slot) ───────────────────────────────────────────────

export const FlipCardSide = Node.create({
  name: 'flipCardSide',
  content: 'block+',
  isolating: true,

  addAttributes() {
    return {
      face: { default: 'front' }, // 'front' | 'back'
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="flipCardSide"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'flipCardSide', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(FlipCardSideNodeView)
  },
})
