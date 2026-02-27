import { useEditorContext } from '../../store/editorContext'
import { BlockTypeSwitcher } from './BlockTypeSwitcher'
import { EmptyPanel } from './EmptyPanel'
import { HeadingPanel } from './HeadingPanel'
import { ParagraphPanel } from './ParagraphPanel'
import { CodeBlockPanel } from './CodeBlockPanel'
import { ImagePanel } from './ImagePanel'
import { TablePanel } from './TablePanel'
import { ListPanel } from './ListPanel'
import { TaskListPanel } from './TaskListPanel'
import { BlockquotePanel } from './BlockquotePanel'
import { HorizontalRulePanel } from './HorizontalRulePanel'
import { BlockStylePanel } from './BlockStylePanel'
import { TextStylePanel } from './TextStylePanel'
import { TwoColumnLayoutPanel } from './TwoColumnLayoutPanel'
import { AccordionPanel } from './AccordionPanel'
import { FlipCardPanel } from './FlipCardPanel'
import { CarouselPanel } from './CarouselPanel'
import type { ActiveBlockType } from '../../types/activeBlock'

/** Block types that support block-level visual styling (background, border, radius) */
const BLOCK_STYLE_TYPES = new Set<ActiveBlockType['type']>([
  'paragraph', 'heading', 'blockquote', 'codeBlock',
  'bulletList', 'orderedList', 'taskList',
  // Layout blocks — bg / border / radius on the outer shell
  'twoColumnLayout', 'accordion', 'flipCard', 'carousel',
])

/** Block types whose content is text — show text colour / decoration / font */
const TEXT_STYLE_TYPES = new Set<ActiveBlockType['type']>([
  'paragraph', 'heading', 'blockquote', 'codeBlock',
  'bulletList', 'orderedList', 'taskList',
  // Note: layout blocks are NOT in TEXT_STYLE_TYPES — text styling belongs on the inner content blocks
])

export function FormatPanel() {
  const { activeBlock, editor } = useEditorContext()

  const renderSpecificPanel = () => {
    switch (activeBlock.type) {
      case 'heading':          return <HeadingPanel />
      case 'paragraph':        return <ParagraphPanel />
      case 'codeBlock':        return <CodeBlockPanel language={activeBlock.language} />
      case 'image':            return <ImagePanel src={activeBlock.src} alt={activeBlock.alt} />
      case 'table':            return <TablePanel />
      case 'bulletList':
      case 'orderedList':      return <ListPanel type={activeBlock.type} />
      case 'taskList':         return <TaskListPanel />
      case 'blockquote':       return <BlockquotePanel />
      case 'horizontalRule':   return <HorizontalRulePanel />
      // Layout panels
      case 'twoColumnLayout':  return <TwoColumnLayoutPanel />
      case 'accordion':        return <AccordionPanel title={activeBlock.title} open={activeBlock.open} />
      case 'flipCard':         return <FlipCardPanel />
      case 'carousel':         return <CarouselPanel />
      default:                 return null
    }
  }

  if (activeBlock.type === 'none') return <EmptyPanel />

  const specificPanel  = renderSpecificPanel()
  const showBlockStyle = BLOCK_STYLE_TYPES.has(activeBlock.type)
  const showTextStyle  = TEXT_STYLE_TYPES.has(activeBlock.type)
  // Use activeBlock.type directly — it matches the Tiptap node name for all styled types
  const nodeType = activeBlock.type

  return (
    <div className="flex flex-col gap-4">

      {/* Block type switcher */}
      {editor && <BlockTypeSwitcher activeBlock={activeBlock} editor={editor} />}

      {/* Block-specific controls (alignment, code language, layout options, etc.) */}
      {specificPanel && (
        <>
          <hr className="border-slate-200" />
          {specificPanel}
        </>
      )}

      {/* Block visual styling — background, border, corner radius */}
      {showBlockStyle && (
        <>
          <hr className="border-slate-200" />
          <BlockStylePanel nodeType={nodeType} />
        </>
      )}

      {/* Text styling — colour, decoration, font */}
      {showTextStyle && (
        <>
          <hr className="border-slate-200" />
          <TextStylePanel nodeType={nodeType} />
        </>
      )}

    </div>
  )
}
