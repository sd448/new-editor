import { Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { CarouselNodeView } from '../../components/nodeviews/CarouselNodeView'
import { CarouselSlideNodeView } from '../../components/nodeviews/CarouselSlideNodeView'

// ── Carousel (parent) ─────────────────────────────────────────────────────────

export const Carousel = Node.create({
  name: 'carousel',
  group: 'block',
  content: 'carouselSlide+',
  isolating: true,

  parseHTML() {
    return [{ tag: 'div[data-type="carousel"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'carousel', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(CarouselNodeView)
  },
})

// ── Carousel Slide (child slot) ───────────────────────────────────────────────

export const CarouselSlide = Node.create({
  name: 'carouselSlide',
  content: 'block+',
  isolating: true,

  parseHTML() {
    return [{ tag: 'div[data-type="carouselSlide"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'carouselSlide', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(CarouselSlideNodeView)
  },
})
