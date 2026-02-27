import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import clsx from 'clsx'
import {
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, Quote, Code, List, ListOrdered, CheckSquare,
  Minus, Image, Table,
  Columns2, ChevronDown, FlipHorizontal, GalleryHorizontal,
  Play, Paperclip, Link, Info, LayoutGrid, GripVertical,
  type LucideIcon,
} from 'lucide-react'
import type { BlockDefinition } from './blockDefinitions'
import { useEditorContext } from '../../store/editorContext'
import { useModalContext, type ModalType } from '../../store/modalContext'

const ICON_MAP: Record<string, LucideIcon> = {
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, Quote, Code, List, ListOrdered, CheckSquare,
  Minus, Image, Table,
  // Layout icons
  Columns2, ChevronDown, FlipHorizontal, GalleryHorizontal, LayoutGrid,
  // New block icons
  Play, Paperclip, Link, Info,
}

interface DraggableBlockItemProps {
  block: BlockDefinition
  /** 'grid' = square icon tile, 'list' = horizontal row with grip handle */
  variant?: 'grid' | 'list'
  /** Override the display label (e.g. "Text" instead of "Paragraph") */
  displayLabel?: string
  /** Override the icon name */
  displayIconName?: string
  /** Layout items get an indigo accent tint */
  accent?: boolean
}

export function DraggableBlockItem({
  block,
  variant = 'list',
  displayLabel,
  displayIconName,
  accent,
}: DraggableBlockItemProps) {
  const { editor } = useEditorContext()
  const { openModal } = useModalContext()
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block.id,
    data: { blockDefinition: block },
  })

  const iconName = displayIconName || block.iconName
  const label = displayLabel || block.label
  const Icon = ICON_MAP[iconName]

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined

  /** Layout container node types where blocks can be dropped / inserted */
  const CONTAINER_TYPES = ['layoutColumn', 'accordion', 'flipCardSide', 'carouselSlide']

  /** Block IDs that open a modal instead of inserting a placeholder directly. */
  const MODAL_BLOCK_IDS: ModalType[] = ['image', 'gif', 'video', 'file', 'url']

  /**
   * Compute where to insert content based on the current editor selection.
   * Returns a position to append at, plus an optional replace-range for the
   * case where we want to swap out a single empty paragraph.
   */
  function computeInsertTarget() {
    if (!editor) return null
    const { $from } = editor.state.selection

    // Inside a layout container — insert within it
    for (let d = $from.depth; d >= 1; d--) {
      const node = $from.node(d)
      if (CONTAINER_TYPES.includes(node.type.name)) {
        const isEmpty =
          node.childCount === 1 &&
          node.firstChild?.type.name === 'paragraph' &&
          node.firstChild?.textContent === ''
        return {
          pos: $from.end(d),
          replaceRange: isEmpty ? { from: $from.start(d), to: $from.end(d) } : null,
        }
      }
    }

    // Sole top-level block is an empty paragraph — replace it
    const parent = $from.parent
    const isEmptyPara = parent.type.name === 'paragraph' && parent.textContent === ''
    if (isEmptyPara && editor.state.doc.childCount === 1) {
      return {
        pos: $from.after(1),
        replaceRange: { from: $from.before(1), to: $from.after(1) },
      }
    }

    // Default — after the top-level block
    return { pos: $from.after(1), replaceRange: null }
  }

  /**
   * Click-to-insert: when the user clicks (without dragging 8px+),
   * either open the appropriate modal (image / gif / video / file)
   * or insert the block directly after the current position.
   */
  function handleClick() {
    if (!editor) return

    const target = computeInsertTarget()
    if (!target) return

    // Blocks that need a modal picker
    if (MODAL_BLOCK_IDS.includes(block.id as ModalType)) {
      openModal(block.id as ModalType, target)
      return
    }

    // Direct insertion
    if (target.replaceRange) {
      editor.chain().focus().insertContentAt(target.replaceRange, block.insertContent).run()
    } else {
      try {
        editor.chain().focus().insertContentAt(target.pos, block.insertContent).run()
      } catch {
        editor.chain().focus().insertContentAt(editor.state.doc.content.size - 1, block.insertContent).run()
      }
    }
  }

  /* ── Grid variant: square icon tile ── */
  if (variant === 'grid') {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        onClick={handleClick}
        className={clsx(
          'flex flex-col items-center gap-1.5 rounded-xl border bg-white p-2',
          'cursor-grab select-none transition-all',
          'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 hover:shadow-sm',
          isDragging && 'opacity-50 shadow-lg scale-95',
        )}
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-50 border border-slate-100">
          {iconName === 'gif' ? (
            <span className="text-xs font-extrabold text-indigo-500">gif</span>
          ) : Icon ? (
            <Icon size={18} className="text-slate-400" />
          ) : null}
        </div>
        <span className="text-[11px] font-medium text-slate-500 text-center leading-tight truncate w-full">
          {label}
        </span>
      </div>
    )
  }

  /* ── List variant: horizontal row with grip handle ── */
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={handleClick}
      className={clsx(
        'flex items-center gap-3 rounded-lg border bg-white px-3 py-2.5',
        'cursor-grab select-none transition-all',
        accent
          ? 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-sm'
          : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-sm',
        isDragging && 'opacity-50 shadow-lg scale-95',
      )}
    >
      {Icon && (
        <div className={clsx(
          'flex items-center justify-center w-9 h-9 rounded-lg shrink-0',
          accent ? 'bg-indigo-50' : 'bg-slate-50',
        )}>
          <Icon size={16} className={clsx(accent ? 'text-indigo-500' : 'text-slate-400')} />
        </div>
      )}
      <span className="text-sm font-medium text-slate-700 flex-1 truncate">{label}</span>
      <GripVertical size={16} className="text-slate-300 shrink-0" />
    </div>
  )
}
