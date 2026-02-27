import { Node } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { AccordionNodeView } from '../../components/nodeviews/AccordionNodeView'

export const Accordion = Node.create({
  name: 'accordion',
  group: 'block',
  content: 'block+',
  isolating: true,

  addAttributes() {
    return {
      title: { default: 'Section Title' },
      open:  { default: true },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="accordion"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', { 'data-type': 'accordion', ...HTMLAttributes }, 0]
  },

  addNodeView() {
    return ReactNodeViewRenderer(AccordionNodeView)
  },
})
