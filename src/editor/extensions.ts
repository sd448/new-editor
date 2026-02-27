import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table'
import Image from '@tiptap/extension-image'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyle } from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import { CodeBlockLowlight } from '@tiptap/extension-code-block-lowlight'
import { Placeholder } from '@tiptap/extension-placeholder'
import { all, createLowlight } from 'lowlight'
import { SlashCommand } from './slashCommandExtension'
import { BlockStyle } from './blockStyleExtension'
import { TwoColumnLayout, LayoutColumn } from './extensions/TwoColumnLayoutExtension'
import { Accordion } from './extensions/AccordionExtension'
import { FlipCard, FlipCardSide } from './extensions/FlipCardExtension'
import { Carousel, CarouselSlide } from './extensions/CarouselExtension'

const lowlight = createLowlight(all)

export const editorExtensions = [
  StarterKit.configure({
    codeBlock: false, // replaced by CodeBlockLowlight
    heading: { levels: [1, 2, 3, 4, 5, 6] },
  }),
  CodeBlockLowlight.configure({ lowlight }),
  TaskList,
  TaskItem.configure({ nested: true }),
  Table.configure({ resizable: true }),
  TableRow,
  TableCell,
  TableHeader,
  Image.configure({ inline: false, allowBase64: true }),
  Link.configure({ openOnClick: false, HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' } }),
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  TextStyle,
  Color,
  Highlight.configure({ multicolor: true }),
  Placeholder.configure({
    placeholder: ({ node }) => {
      if (node.type.name === 'heading') return 'Heading'
      return "Type '/' for commands"
    },
    showOnlyCurrent: true,
  }),
  SlashCommand,
  BlockStyle,
  // Layout container blocks (parent + child nodes must all be registered)
  TwoColumnLayout,
  LayoutColumn,
  Accordion,
  FlipCard,
  FlipCardSide,
  Carousel,
  CarouselSlide,
]
