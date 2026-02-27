export type BlockId =
  | 'heading1' | 'heading2' | 'heading3'
  | 'heading4' | 'heading5' | 'heading6'
  | 'paragraph' | 'blockquote' | 'codeBlock'
  | 'bulletList' | 'orderedList' | 'taskList'
  | 'horizontalRule' | 'image' | 'table'
  | 'video' | 'file' | 'url' | 'gif' | 'callout'
  // Layout blocks
  | 'twoColumnLayout' | 'accordion' | 'flipCard' | 'carousel' | 'imageGrid'

export interface BlockDefinition {
  id: BlockId
  label: string
  iconName: string
  description: string
  category: 'block' | 'layout'
  // ProseMirror JSON node to insert via insertContentAt
  insertContent: Record<string, unknown>
}

export const BLOCK_DEFINITIONS: BlockDefinition[] = [
  {
    id: 'heading1',
    label: 'Heading 1',
    iconName: 'Heading1',
    description: 'Large section heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 1 },
      content: [{ type: 'text', text: 'Heading 1' }],
    },
  },
  {
    id: 'heading2',
    label: 'Heading 2',
    iconName: 'Heading2',
    description: 'Medium section heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 2 },
      content: [{ type: 'text', text: 'Heading 2' }],
    },
  },
  {
    id: 'heading3',
    label: 'Heading 3',
    iconName: 'Heading3',
    description: 'Small section heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 3 },
      content: [{ type: 'text', text: 'Heading 3' }],
    },
  },
  {
    id: 'heading4',
    label: 'Heading 4',
    iconName: 'Heading4',
    description: 'Sub-section heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 4 },
      content: [{ type: 'text', text: 'Heading 4' }],
    },
  },
  {
    id: 'heading5',
    label: 'Heading 5',
    iconName: 'Heading5',
    description: 'Minor heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 5 },
      content: [{ type: 'text', text: 'Heading 5' }],
    },
  },
  {
    id: 'heading6',
    label: 'Heading 6',
    iconName: 'Heading6',
    description: 'Smallest heading',
    category: 'block',
    insertContent: {
      type: 'heading',
      attrs: { level: 6 },
      content: [{ type: 'text', text: 'Heading 6' }],
    },
  },
  {
    id: 'paragraph',
    label: 'Paragraph',
    iconName: 'AlignLeft',
    description: 'Plain text paragraph',
    category: 'block',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'New paragraph' }],
    },
  },
  {
    id: 'blockquote',
    label: 'Blockquote',
    iconName: 'Quote',
    description: 'Indented quote block',
    category: 'block',
    insertContent: {
      type: 'blockquote',
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'A quoted passage...' }],
        },
      ],
    },
  },
  {
    id: 'codeBlock',
    label: 'Code Block',
    iconName: 'Code',
    description: 'Syntax-highlighted code',
    category: 'block',
    insertContent: {
      type: 'codeBlock',
      attrs: { language: 'plaintext' },
      content: [{ type: 'text', text: '// Your code here' }],
    },
  },
  {
    id: 'bulletList',
    label: 'Bullet List',
    iconName: 'List',
    description: 'Unordered list',
    category: 'block',
    insertContent: {
      type: 'bulletList',
      content: [
        {
          type: 'listItem',
          content: [
            { type: 'paragraph', content: [{ type: 'text', text: 'List item' }] },
          ],
        },
      ],
    },
  },
  {
    id: 'orderedList',
    label: 'Ordered List',
    iconName: 'ListOrdered',
    description: 'Numbered list',
    category: 'block',
    insertContent: {
      type: 'orderedList',
      content: [
        {
          type: 'listItem',
          content: [
            { type: 'paragraph', content: [{ type: 'text', text: 'List item' }] },
          ],
        },
      ],
    },
  },
  {
    id: 'taskList',
    label: 'Task List',
    iconName: 'CheckSquare',
    description: 'Checkbox to-do list',
    category: 'block',
    insertContent: {
      type: 'taskList',
      content: [
        {
          type: 'taskItem',
          attrs: { checked: false },
          content: [
            { type: 'paragraph', content: [{ type: 'text', text: 'To-do item' }] },
          ],
        },
      ],
    },
  },
  {
    id: 'horizontalRule',
    label: 'Divider',
    iconName: 'Minus',
    description: 'Horizontal separator line',
    category: 'block',
    insertContent: { type: 'horizontalRule' },
  },
  {
    id: 'image',
    label: 'Image',
    iconName: 'Image',
    description: 'Embed an image',
    category: 'block',
    insertContent: {
      type: 'image',
      attrs: {
        src: 'https://placehold.co/600x300?text=Image',
        alt: 'Placeholder image',
      },
    },
  },
  {
    id: 'table',
    label: 'Table',
    iconName: 'Table',
    description: '2×2 table with headers',
    category: 'block',
    insertContent: {
      type: 'table',
      content: [
        {
          type: 'tableRow',
          content: [
            { type: 'tableHeader', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Header 1' }] }] },
            { type: 'tableHeader', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Header 2' }] }] },
          ],
        },
        {
          type: 'tableRow',
          content: [
            { type: 'tableCell', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Cell 1' }] }] },
            { type: 'tableCell', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Cell 2' }] }] },
          ],
        },
      ],
    },
  },

  // ── New content blocks (placeholders) ─────────────────────────────────────

  {
    id: 'video',
    label: 'Video',
    iconName: 'Play',
    description: 'Embed a video',
    category: 'block',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'Video placeholder' }],
    },
  },
  {
    id: 'file',
    label: 'File',
    iconName: 'Paperclip',
    description: 'Attach a file',
    category: 'block',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'File placeholder' }],
    },
  },
  {
    id: 'url',
    label: 'URL',
    iconName: 'Link',
    description: 'Embed a URL preview',
    category: 'block',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'URL placeholder' }],
    },
  },
  {
    id: 'gif',
    label: 'Gif',
    iconName: 'Image',
    description: 'Insert an animated GIF',
    category: 'block',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'GIF placeholder' }],
    },
  },
  {
    id: 'callout',
    label: 'Callout',
    iconName: 'Info',
    description: 'Highlighted callout box',
    category: 'block',
    insertContent: {
      type: 'blockquote',
      content: [
        {
          type: 'paragraph',
          content: [{ type: 'text', text: 'Callout text' }],
        },
      ],
    },
  },

  // ── Layout blocks ──────────────────────────────────────────────────────────

  {
    id: 'twoColumnLayout',
    label: '2-Column Layout',
    iconName: 'Columns2',
    description: 'Two side-by-side editable columns',
    category: 'layout',
    insertContent: {
      type: 'twoColumnLayout',
      content: [
        { type: 'layoutColumn', content: [{ type: 'paragraph' }] },
        { type: 'layoutColumn', content: [{ type: 'paragraph' }] },
      ],
    },
  },
  {
    id: 'accordion',
    label: 'Accordion',
    iconName: 'ChevronDown',
    description: 'Collapsible section with a title',
    category: 'layout',
    insertContent: {
      type: 'accordion',
      attrs: { title: 'Section Title', open: true },
      content: [{ type: 'paragraph' }],
    },
  },
  {
    id: 'flipCard',
    label: 'Flip Cards',
    iconName: 'FlipHorizontal',
    description: 'Two-sided card — tap to flip',
    category: 'layout',
    insertContent: {
      type: 'flipCard',
      attrs: { activeFace: 'front', minHeight: 200 },
      content: [
        {
          type: 'flipCardSide',
          attrs: { face: 'front' },
          content: [{ type: 'paragraph' }],
        },
        {
          type: 'flipCardSide',
          attrs: { face: 'back' },
          content: [{ type: 'paragraph' }],
        },
      ],
    },
  },
  {
    id: 'carousel',
    label: 'Carousel',
    iconName: 'GalleryHorizontal',
    description: 'Scrollable card deck',
    category: 'layout',
    insertContent: {
      type: 'carousel',
      content: [
        {
          type: 'carouselSlide',
          content: [{ type: 'paragraph' }],
        },
        {
          type: 'carouselSlide',
          content: [{ type: 'paragraph' }],
        },
      ],
    },
  },
  {
    id: 'imageGrid',
    label: 'Image Grid',
    iconName: 'LayoutGrid',
    description: 'Grid layout of images',
    category: 'layout',
    insertContent: {
      type: 'paragraph',
      content: [{ type: 'text', text: 'Image grid placeholder' }],
    },
  },
]

/** Look up a block definition by id */
export const BLOCK_MAP = Object.fromEntries(
  BLOCK_DEFINITIONS.map(b => [b.id, b]),
) as Record<BlockId, BlockDefinition>

/** All blocks in a given category */
export const BLOCKS_BY_CATEGORY = {
  block:  BLOCK_DEFINITIONS.filter(b => b.category === 'block'),
  layout: BLOCK_DEFINITIONS.filter(b => b.category === 'layout'),
}

/** Curated grid items shown in the palette (short labels, one per concept) */
export interface PaletteGridItem {
  definitionId: BlockId
  label: string
  iconName: string
}

export const PALETTE_GRID: PaletteGridItem[] = [
  { definitionId: 'paragraph',      label: 'Text',     iconName: 'AlignLeft' },
  { definitionId: 'heading2',       label: 'Heading',  iconName: 'Heading2' },
  { definitionId: 'bulletList',     label: 'Bullets',  iconName: 'List' },
  { definitionId: 'orderedList',    label: 'Numbered', iconName: 'ListOrdered' },
  { definitionId: 'taskList',       label: 'To do',    iconName: 'CheckSquare' },
  { definitionId: 'blockquote',     label: 'Quote',    iconName: 'Quote' },
  { definitionId: 'codeBlock',      label: 'Code',     iconName: 'Code' },
  { definitionId: 'image',          label: 'Image',    iconName: 'Image' },
  { definitionId: 'horizontalRule', label: 'Divider',  iconName: 'Minus' },
  { definitionId: 'video',          label: 'Video',    iconName: 'Play' },
  { definitionId: 'file',           label: 'File',     iconName: 'Paperclip' },
  { definitionId: 'url',            label: 'URL',      iconName: 'Link' },
  { definitionId: 'gif',            label: 'Gif',      iconName: 'gif' },
  { definitionId: 'callout',        label: 'Callout',  iconName: 'Info' },
]
