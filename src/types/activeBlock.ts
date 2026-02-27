export type ActiveBlockType =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6 }
  | { type: 'paragraph' }
  | { type: 'codeBlock'; language: string }
  | { type: 'blockquote' }
  | { type: 'bulletList' }
  | { type: 'orderedList' }
  | { type: 'taskList' }
  | { type: 'horizontalRule' }
  | { type: 'image'; src: string; alt: string }
  | { type: 'table' }
  // Layout container blocks
  | { type: 'twoColumnLayout' }
  | { type: 'accordion'; title: string; open: boolean }
  | { type: 'flipCard' }
  | { type: 'carousel' }
  | { type: 'none' }
