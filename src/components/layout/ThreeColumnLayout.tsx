import { useState, useRef, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
  type DragMoveEvent,
} from '@dnd-kit/core'
import { useEditorContext } from '../../store/editorContext'
import { PaletteColumn } from './PaletteColumn'
import { EditorColumn } from './EditorColumn'
import { FormatColumn } from './FormatColumn'
import type { BlockDefinition } from '../palette/blockDefinitions'

/** ProseMirror node types that act as droppable content containers */
const CONTAINER_TYPES = ['layoutColumn', 'accordion', 'flipCardSide', 'carouselSlide']

/** CSS selectors for the DOM elements that wrap container content areas */
const CONTAINER_SELECTORS =
  '.layout-column, .accordion-body, .flip-card-side, .carousel-slide'

interface ContainerDropResult {
  /** Position at the end of the container's content (for appending) */
  endPos: number
  /**
   * When the container is "empty" (single blank paragraph), we store
   * the { from, to } range of the entire content so the drop can
   * *replace* the placeholder paragraph instead of appending after it.
   */
  replaceRange: { from: number; to: number } | null
}

/**
 * Given viewport coordinates, check whether they land inside a layout
 * container and return drop-position info.
 *
 * Returns `null` when the cursor is not over a recognized container.
 */
function resolveContainerDrop(
  view: { posAtDOM(node: Node, offset: number): number; state: { doc: { resolve(pos: number): any } } },
  x: number,
  y: number,
): ContainerDropResult | null {
  const el = document.elementFromPoint(x, y)
  if (!el) return null

  const container = (el as HTMLElement).closest(CONTAINER_SELECTORS)
  if (!container) return null

  // Find a block-level child inside the container so we can map to a
  // ProseMirror position.  Empty containers always have at least one <p>.
  const blockChild = container.querySelector(
    'p, h1, h2, h3, h4, h5, h6, ul, ol, pre, blockquote, table, div[data-node-view-wrapper]',
  )
  if (!blockChild) return null

  try {
    const pos = view.posAtDOM(blockChild, 0)
    const $pos = view.state.doc.resolve(pos)

    // Walk up the resolved position to find the container node
    for (let d = $pos.depth; d >= 1; d--) {
      const containerNode = $pos.node(d)
      if (CONTAINER_TYPES.includes(containerNode.type.name)) {
        const endPos = $pos.end(d)
        const startPos = $pos.start(d)

        // Detect empty container (single blank paragraph)
        const isEmpty =
          containerNode.childCount === 1 &&
          containerNode.firstChild?.type.name === 'paragraph' &&
          containerNode.firstChild?.textContent === ''

        return {
          endPos,
          replaceRange: isEmpty ? { from: startPos, to: endPos } : null,
        }
      }
    }
  } catch {
    /* posAtDOM failed — element might not be inside the PM tree */
  }

  return null
}

export function ThreeColumnLayout() {
  const { editor } = useEditorContext()
  const [draggingBlock, setDraggingBlock] = useState<BlockDefinition | null>(null)
  const [isOver, setIsOver] = useState(false)

  /** Ref to the DOM element currently highlighted as a drop target */
  const highlightRef = useRef<HTMLElement | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      // Require 8px movement before activating — lets single-clicks place the cursor normally
      activationConstraint: { distance: 8 },
    }),
  )

  /** Remove the data-drop-target attribute from the previously highlighted container */
  const cleanupHighlight = useCallback(() => {
    if (highlightRef.current) {
      highlightRef.current.removeAttribute('data-drop-target')
      highlightRef.current = null
    }
  }, [])

  /* ── Drag lifecycle handlers ─────────────────────────────────────────── */

  function handleDragStart(event: DragStartEvent) {
    const blockDef = event.active.data.current?.blockDefinition as BlockDefinition | undefined
    if (blockDef) {
      setDraggingBlock(blockDef)
      // Mark the editor so CSS can subtly highlight all potential drop containers
      editor?.view.dom.setAttribute('data-palette-drag', '')
    }
  }

  function handleDragOver(event: DragOverEvent) {
    setIsOver(event.over?.id === 'editor-drop-zone')
  }

  /**
   * Fires on every pointer move during a drag.
   * We use it to highlight the layout container currently under the cursor.
   * All work is direct DOM manipulation — no React state updates.
   */
  function handleDragMove(event: DragMoveEvent) {
    const startEvent = event.activatorEvent as PointerEvent
    const x = startEvent.clientX + event.delta.x
    const y = startEvent.clientY + event.delta.y

    const el = document.elementFromPoint(x, y)
    const container = el ? (el as HTMLElement).closest(CONTAINER_SELECTORS) : null

    if (container instanceof HTMLElement) {
      if (container !== highlightRef.current) {
        cleanupHighlight()
        container.setAttribute('data-drop-target', '')
        highlightRef.current = container
      }
    } else {
      cleanupHighlight()
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    // ── Clean up visual state ──
    editor?.view.dom.removeAttribute('data-palette-drag')
    cleanupHighlight()
    setDraggingBlock(null)
    setIsOver(false)

    // ── Resolve drop ──
    const { active, over } = event
    if (!over || over.id !== 'editor-drop-zone') return

    const blockDef = active.data.current?.blockDefinition as BlockDefinition | undefined
    if (!blockDef || !editor) return

    // activatorEvent is the pointerdown (drag start). Add delta to get the release position.
    const startEvent = event.activatorEvent as PointerEvent
    const endX = startEvent.clientX + event.delta.x
    const endY = startEvent.clientY + event.delta.y

    const view = editor.view
    const posResult = view.posAtCoords({ left: endX, top: endY })

    // Check whether the cursor is over a layout container's content area
    const containerResult = resolveContainerDrop(view, endX, endY)

    if (containerResult !== null) {
      // The drop landed inside a layout container.

      // If the container is empty, **replace** the placeholder paragraph
      // so the user gets a clean result (no leftover blank line).
      if (containerResult.replaceRange) {
        const { from, to } = containerResult.replaceRange
        editor.chain().focus().insertContentAt({ from, to }, blockDef.insertContent).run()
        return
      }

      // Non-empty container: if posAtCoords found a precise position
      // **inside** the same container, prefer it for between-block placement.
      if (posResult) {
        try {
          const $pos = view.state.doc.resolve(posResult.pos)
          for (let d = $pos.depth; d >= 1; d--) {
            if (CONTAINER_TYPES.includes($pos.node(d).type.name)) {
              editor.chain().focus().insertContentAt(posResult.pos, blockDef.insertContent).run()
              return
            }
          }
        } catch {
          /* resolve failed — fall through to container append */
        }
      }
      // Append at the end of the container's content
      editor.chain().focus().insertContentAt(containerResult.endPos, blockDef.insertContent).run()
      return
    }

    // Not over a layout container — standard behaviour
    if (posResult) {
      editor.chain().focus().insertContentAt(posResult.pos, blockDef.insertContent).run()
    } else {
      // Fallback: append at end of document
      editor.chain().focus().insertContentAt(editor.state.doc.content.size - 1, blockDef.insertContent).run()
    }
  }

  function handleDragCancel() {
    editor?.view.dom.removeAttribute('data-palette-drag')
    cleanupHighlight()
    setDraggingBlock(null)
    setIsOver(false)
  }

  /* ── Render ──────────────────────────────────────────────────────────── */

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragMove={handleDragMove}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex h-screen overflow-hidden bg-slate-100">
        <PaletteColumn />
        <main className="flex-1 flex flex-col items-center overflow-auto py-8 px-4">
          <EditorColumn isOver={isOver} />
        </main>
        <FormatColumn />
      </div>

      <DragOverlay>
        {draggingBlock && (
          <div className="flex items-center gap-2 rounded-lg border border-indigo-300 bg-white px-3 py-2 shadow-xl text-sm font-medium text-slate-700 pointer-events-none">
            {draggingBlock.label}
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}
